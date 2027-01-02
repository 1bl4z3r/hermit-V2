---
title: "Site Search"
slug: "search"
date: 2026-12-27
draft: false
featuredImg: ""
description: "Add a search box that looks through titles, tags and the full text of your posts, without an external service."
tags:
  - Demo
  - Search
scrolltotop: true
toc: true
---

Try it: press `/`, or select the magnifying glass in the menu bar.

## Enable search

```toml {file="hugo.toml"}
[params.search]
  enable = true
```

That's all. A search button appears in the menu bar and on the homepage. Hugo creates the search index each time it builds your site, so there is no service to sign up for.

## Using it

| Action | Result |
|---|---|
| `/` or `Ctrl+K` (`Cmd+K` on a Mac) | Opens search |
| Arrow down and arrow up | Moves through the results |
| `Enter` | Opens the first result, or the selected one |
| `Escape`, or a click outside the box | Closes search |

A post is found when it contains **all** the words you type, in any order. Upper case and accents don't matter, so `cafe` also finds "Café". Matches in the title come first, then tags, the description and the text.

## Leave a page out

Set `search` to `false` in the front matter of the page. Pages with `noIndex: true` are left out too.

```yaml {file="content/posts/private-notes.md"}
---
title: "Private notes"
search: false
---
```

> This only hides the page from the search box. Anyone with the link can still open it.

## Large sites

The index holds the text of every post. It is only downloaded when a visitor opens search, so it doesn't slow down your pages. To keep it small, only the first 5,000 characters of each post are searched, which is about 800 words. Titles, tags and descriptions are always searched in full. To change the limit:

```toml {file="hugo.toml"}
[params.search]
  enable = true
  contentLength = 0 # characters of each post. 0 means all
```

## Several languages

Each language has its own index. A language without any content of its own searches the pages of another language instead.

## Change the look

Create `assets/scss/_settings.scss` in your site, and keep the lines you want to change:

```scss {file="assets/scss/_settings.scss"}
@forward "colors" with (
  $search-background: #3b3e48,
  $search-border-color: #7d828a,
  $search-backdrop: rgba(0, 0, 0, 0.6),
  $search-item-hover: rgba(255, 255, 255, 0.08)
);
@forward "fonts";
@forward "variables" with (
  $search-width: 640px
);
```

[Change colours, fonts and sizes]({{< ref "explaining-configs#change-colours-fonts-and-sizes" >}}) explains this file.

## Without JavaScript

Search needs JavaScript. The button is hidden for visitors who have turned it off.
