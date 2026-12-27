// Search inside the dialog from layouts/_partials/search.html.
// Loaded by main.js the first time the dialog opens.
(() => {
  "use strict";
  const MAX_RESULTS = 50;
  const SNIPPET_LENGTH = 160;
  const WEIGHTS = { title: 10, tags: 5, description: 3, text: 1 };

  const dialog = document.querySelector(".search-dialog");
  const input = dialog.querySelector(".search-input");
  const status = dialog.querySelector(".search-status");
  const list = dialog.querySelector(".search-results");
  let entries = null;

  // Lower case without accents. Every character stays one character, so positions match the original text.
  const fold = (text) =>
    text.replace(/[^\x00-\x7f]/g, (c) => c.normalize("NFD")[0]).replace(/./gs, (c) => {
      const lower = c.toLowerCase();
      return lower.length === 1 ? lower : c;
    });

  const element = (tag, className, ...children) => {
    const node = document.createElement(tag);
    node.className = className;
    node.append(...children);
    return node;
  };

  // Splits text into plain parts and <mark> elements. Never uses innerHTML, so post content cannot inject markup.
  const highlight = (text, terms) => {
    const folded = fold(text);
    const parts = [];
    let position = 0;
    while (position < text.length) {
      let start = -1;
      let length = 0;
      for (const term of terms) {
        const found = folded.indexOf(term, position);
        if (found !== -1 && (start === -1 || found < start || (found === start && term.length > length))) {
          start = found;
          length = term.length;
        }
      }
      if (start === -1) break;
      parts.push(text.slice(position, start), element("mark", "", text.slice(start, start + length)));
      position = start + length;
    }
    parts.push(text.slice(position));
    return parts;
  };

  // The part of the post around the first match, or its description
  const snippet = (entry, terms) => {
    const inDescription = terms.some((term) => entry.folded.description.includes(term));
    const positions = terms.map((term) => entry.folded.text.indexOf(term)).filter((p) => p !== -1);
    if (entry.description && (inDescription || !positions.length)) return entry.description;
    let start = positions.length ? Math.max(0, Math.min(...positions) - 50) : 0;
    if (start > 0) start = entry.text.indexOf(" ", start) + 1 || start;
    const end = start + SNIPPET_LENGTH;
    return (start > 0 ? "… " : "") + entry.text.slice(start, end) + (end < entry.text.length ? " …" : "");
  };

  // Every term must appear somewhere in the post
  const score = (entry, terms) => {
    let total = 0;
    for (const term of terms) {
      let best = 0;
      for (const field in WEIGHTS) {
        if (entry.folded[field].includes(term)) best += WEIGHTS[field];
      }
      if (!best) return 0;
      total += best;
    }
    return total;
  };

  const search = () => {
    if (!entries) return; // runs again once the index has loaded
    const terms = [...new Set(fold(input.value).split(/\s+/).filter(Boolean))];
    if (!terms.length) {
      list.replaceChildren();
      status.textContent = "";
      return;
    }
    const found = entries
      .map((entry) => ({ entry, points: score(entry, terms) }))
      .filter((result) => result.points)
      .sort((a, b) => b.points - a.points);

    status.textContent = found.length ? `${dialog.dataset.count}: ${found.length}` : dialog.dataset.empty;
    list.replaceChildren(
      ...found.slice(0, MAX_RESULTS).map(({ entry }) => {
        const link = element("a", "", element("span", "search-title", ...highlight(entry.title, terms)));
        link.href = entry.url;
        if (entry.date) link.append(element("span", "search-date", entry.date));
        link.append(element("span", "search-snippet", ...highlight(snippet(entry, terms), terms)));
        return element("li", "", link);
      })
    );
    dialog.scrollTop = 0;
  };

  input.addEventListener("input", search);

  dialog.addEventListener("keydown", (event) => {
    const links = [...list.querySelectorAll("a")];
    if (event.key === "Enter" && event.target === input && !event.isComposing) {
      // Closing moves focus to the search button, which this same key press would then activate
      event.preventDefault();
      links[0]?.click();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      const stops = [input, ...links];
      const next = stops.indexOf(document.activeElement) + (event.key === "ArrowDown" ? 1 : -1);
      if (stops[next]) {
        event.preventDefault();
        stops[next].focus();
      }
    }
  });

  // Closed before leaving, so the dialog is not still open after going back
  list.addEventListener("click", (event) => {
    if (event.target.closest("a") && !event.ctrlKey && !event.metaKey && !event.shiftKey) dialog.close();
  });

  const load = async () => {
    try {
      const response = await fetch(dialog.dataset.index);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      entries = (await response.json()).map((entry) => ({
        ...entry,
        folded: {
          title: fold(entry.title),
          tags: fold(entry.tags.join(" ")),
          description: fold(entry.description),
          text: fold(entry.text),
        },
      }));
      search();
    } catch (error) {
      console.error("Search index", error);
      status.textContent = dialog.dataset.failed;
    }
  };
  load();
})();
