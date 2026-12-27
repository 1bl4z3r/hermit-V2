// Lightbox for galleries and zoomable figures. The markup is in layouts/_partials/lightbox.html.
// Every thumbnail is a normal link to the large image, so it still opens without this script.
(() => {
  const dialog = document.querySelector('dialog.lightbox-overlay');
  if (!dialog?.showModal) return;

  const $ = (selector) => dialog.querySelector(selector);
  const image = $('.lightbox-image');
  const title = $('.lightbox-title');
  const caption = $('.lightbox-caption');
  const download = $('.lightbox-download');
  const share = $('.lightbox-share');
  const status = $('.lightbox-status');

  // Each item knows its group (the images to move between) and its own link, e.g. #gallery-1-3
  const items = new Map();
  let current = null;
  let pushed = false; // whether opening added a history entry
  let opening = false;

  const addGroup = (figures, hashFor) => {
    const group = [];
    figures.forEach((figure) => {
      const link = figure.querySelector('.lightbox-open');
      if (!link) return;
      const item = { figure, link, group, index: group.length };
      item.hash = hashFor(item.index);
      group.push(item);
      items.set(item.hash, item);
      link.addEventListener('click', (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return; // let people open a new tab
        e.preventDefault();
        open(item, true);
      });
    });
  };

  document.querySelectorAll('.image-gallery').forEach((gallery) => {
    addGroup(gallery.querySelectorAll('figure'), (i) => `#${gallery.id}-${i + 1}`);
  });
  document.querySelectorAll('figure[data-zoom]').forEach((figure) => {
    addGroup([figure], () => `#${figure.dataset.zoom}`);
  });

  const show = (item) => {
    const { figure, link, group, index } = item;
    const { width, height } = link.dataset;
    current = item;

    // Known dimensions reserve the right space before the image has loaded
    image.removeAttribute('src');
    for (const [name, value] of Object.entries({ width, height })) {
      value ? image.setAttribute(name, value) : image.removeAttribute(name);
    }
    image.alt = figure.querySelector('img').alt;
    image.src = link.href;

    title.textContent = figure.querySelector('.figure-title')?.textContent ?? '';
    caption.replaceChildren(...(figure.querySelector('figcaption p')?.cloneNode(true).childNodes ?? []));
    $('.lightbox-counter').textContent = group.length > 1 ? `${index + 1} / ${group.length}` : '';
    dialog.querySelectorAll('.lightbox-nav').forEach((button) => { button.hidden = group.length < 2; });
    if (status) status.textContent = '';
  };

  const neighbour = (step) => current.group[(current.index + step + current.group.length) % current.group.length];

  // Load the images on either side once the current one is ready
  image.addEventListener('load', () => {
    if (!current || current.group.length < 2) return;
    [1, -1].forEach((step) => { new Image().src = neighbour(step).link.href; });
  });

  const move = (step) => {
    if (current.group.length < 2) return;
    show(neighbour(step));
    history.replaceState(history.state, '', current.hash);
  };

  // Morphs between the thumbnail and the large image where view transitions are available
  const transition = (from, to, update) => {
    if (!('animate' in dialog.dataset) || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      update();
      return;
    }
    const root = document.documentElement;
    root.classList.add('lightbox-transition');
    from.style.viewTransitionName = 'lightbox-image';
    const run = document.startViewTransition(() => {
      from.style.viewTransitionName = '';
      update();
      to.style.viewTransitionName = 'lightbox-image';
    });
    run.ready.catch(() => {}); // skipped, e.g. because the tab is hidden
    run.finished.finally(() => {
      to.style.viewTransitionName = '';
      root.classList.remove('lightbox-transition');
    });
  };

  const open = async (item, addHistory) => {
    if (opening || dialog.open) return;
    opening = true;
    show(item);
    // Give the image a moment to load so there is something to grow into
    await Promise.race([image.decode().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 250))]);
    transition(item.figure.querySelector('img'), image, () => {
      dialog.showModal();
      opening = false;
    });
    if (addHistory) {
      history.pushState(null, '', item.hash);
      pushed = true;
    }
  };

  const close = () => {
    if (!dialog.open) return;
    const { figure, link } = current;
    transition(image, figure.querySelector('img'), () => {
      dialog.close();
      link.focus(); // the image that was showing last
    });
  };

  // Runs however the dialog was closed: button, backdrop, Esc or the back button
  dialog.addEventListener('close', () => {
    current = null;
    if (!items.has(location.hash)) return;
    if (pushed) {
      history.back();
    } else {
      history.replaceState(null, '', location.pathname + location.search);
    }
    pushed = false;
  });

  dialog.addEventListener('cancel', (e) => { // Esc
    e.preventDefault();
    close();
  });

  // Back, forward and edited links
  window.addEventListener('popstate', () => {
    const item = items.get(location.hash);
    if (!item) {
      pushed = false;
      close();
    } else if (!dialog.open) {
      open(item, false);
    } else if (item !== current) {
      show(item);
    }
  });

  $('.lightbox-close').addEventListener('click', close);
  $('.prev').addEventListener('click', () => move(-1));
  $('.next').addEventListener('click', () => move(1));

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.classList.contains('lightbox-content')) close();
  });

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') move(1);
    if (e.key === 'ArrowLeft') move(-1);
  });

  // Swipe sideways on touch screens, unless zoomed in
  let start = null;
  dialog.addEventListener('pointerdown', (e) => {
    start = e.pointerType === 'touch' && e.isPrimary && (window.visualViewport?.scale ?? 1) <= 1.01 ? e : null;
  });
  dialog.addEventListener('pointercancel', () => { start = null; });
  dialog.addEventListener('pointerup', (e) => {
    if (!start || !e.isPrimary) return;
    const x = e.clientX - start.clientX;
    const y = e.clientY - start.clientY;
    start = null;
    if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.5) move(x < 0 ? 1 : -1);
  });

  download?.addEventListener('click', () => {
    const link = document.createElement('a');
    link.href = current.link.dataset.original;
    link.download = '';
    // Browsers ignore "download" for other sites, so open those in a new tab
    if (link.origin !== location.origin) link.target = '_blank';
    link.click();
  });

  if (share && !navigator.clipboard) share.hidden = true;
  share?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      status.textContent = status.dataset.copied;
    } catch (err) {
      console.error(err);
    }
  });

  // Opened from a shared link
  const linked = items.get(location.hash);
  if (linked) {
    linked.figure.scrollIntoView({ block: 'center', behavior: 'instant' });
    open(linked, false);
  }
})();
