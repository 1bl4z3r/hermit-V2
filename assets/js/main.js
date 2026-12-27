// Throttle
//
const throttle = (callback, limit) => {
  let timeoutHandler = null;
  return () => {
    if (timeoutHandler == null) {
      timeoutHandler = setTimeout(() => {
        callback();
        timeoutHandler = null;
      }, limit);
    }
  };
};

/**
 * Functions
 */

// Auto Hide Header
//
let header = document.getElementById('site-header');
let lastScrollPosition = window.pageYOffset;

const autoHideHeader = () => {
  let currentScrollPosition = Math.max(window.pageYOffset, 0);
  // Check if the user has scrolled to the bottom of the page.
  const atBottom = window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 1;

  if (atBottom) {
    // If at the bottom, always show the header
    header.classList.remove('slideOutDown');
    header.classList.add('slideInUp');
  } else if (currentScrollPosition > lastScrollPosition) {
    header.classList.remove('slideInUp');
    header.classList.add('slideOutDown');
  } else {
    header.classList.remove('slideOutDown');
    header.classList.add('slideInUp');
  }
  lastScrollPosition = currentScrollPosition;
}

// The menus open and close with the HTML popover attribute. This only adds "close on scroll".
//
const closeMenus = () => {
  ['mobile-menu', 'share-links'].forEach((id) => document.getElementById(id)?.hidePopover?.());
}

if (header !== null) {
  window.addEventListener('scroll', throttle(() => {
    autoHideHeader();
    closeMenus();
  }, 250));
}

// Search: opens with the search button, "/" or Ctrl+K (Cmd+K). The script and the index
// are only downloaded the first time.
//
const searchDialog = document.querySelector('.search-dialog');

const openSearch = () => {
  if (searchDialog.open || document.querySelector('dialog[open]')) return;
  closeMenus();
  searchDialog.showModal();
  if (searchDialog.dataset.script) {
    const script = document.createElement('script');
    script.src = searchDialog.dataset.script;
    script.integrity = searchDialog.dataset.integrity;
    script.crossOrigin = 'anonymous';
    script.onerror = () => {
      searchDialog.querySelector('.search-status').textContent = searchDialog.dataset.failed;
    };
    delete searchDialog.dataset.script;
    document.head.append(script);
  }
};

if (searchDialog !== null) {
  document.querySelectorAll('.search-btn').forEach((button) => button.addEventListener('click', openSearch));
  // A click on the dialog element itself is a click outside its content
  searchDialog.addEventListener('click', (event) => {
    if (event.target === searchDialog || event.target.closest('.search-close')) searchDialog.close();
  });
  document.addEventListener('keydown', (event) => {
    const typing = event.target.closest?.('input, textarea, select, [contenteditable]');
    const slash = event.key === '/' && !typing && !event.ctrlKey && !event.metaKey && !event.altKey;
    const ctrlK = event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey;
    if (slash || ctrlK) {
      event.preventDefault();
      openSearch();
    }
  });
}
