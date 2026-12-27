---
title: "Post Series"
slug: "post-series"
date: 2026-12-27
draft: false
featuredImg: ""
description: "Connect posts that belong together, with a list of all parts and a link to the next one."
tags:
  - Demo
scrolltotop: true
toc: true
---

A series connects posts that should be read in order. For an example, open [Getting Started with Hugo]({{< ref "hugoisforlovers" >}}), the first part of a series of three.

## Create a series

Give each post the same `series` name in its front matter. There is nothing to set in `hugo.toml`.

```yaml {file="content/posts/first-post.md"}
---
title: "Install Hugo"
series: "Learning Hugo"
seriesPart: 1
---
```

```yaml {file="content/posts/second-post.md"}
---
title: "Write a template"
series: "Learning Hugo"
seriesPart: 2
---
```

Every post in the series now shows:

- a box above the text with the name of the series, which part this is, and links to the other parts
- a link to the next part below the text

## Order of the posts

`seriesPart` sets the order. Without it, posts are ordered by date, oldest first. If only some posts have a `seriesPart`, those come first.

| Front matter | Description |
|---|---|
| `series` | Name of the series. Must be the same in every post; upper and lower case don't matter. |
| `seriesPart` | Position in the series, as a number. Optional. |

## Good to know

- The box only appears once a series has at least two published posts. Drafts don't count.
- With more than eight parts, the list starts closed, and opens when selected.
- A post can only belong to one series. If you give it a list of names, the first one is used.
- The texts are translated. To change them, edit `seriesPart` and `nextInSeries` in your `i18n` file.
