---
title: "Reading Features"
slug: "reading-features"
date: 2026-12-27
draft: false
featuredImg: ""
description: "Help readers find their way in long posts: progress bar, table of contents, reading time and related posts."
tags:
  - Demo
scrolltotop: true
toc: true
readTime: true
---

This post has all of these features turned on. On a wide screen, select the list icon in the menu bar to see the table of contents.

## Progress bar

A thin bar at the top of the window fills while you scroll through a post.

```toml {file="hugo.toml"}
[params]
  readingProgress = true
```

To hide it on one post, use its front matter:

```yaml
---
readingProgress: false
---
```

The bar uses your `accentColor`. It is made with CSS only, and doesn't show in browsers without support for [scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations).

## Table of contents

Turn it on in the front matter of a post:

```yaml
---
toc: true
---
```

A button in the menu bar opens it next to the text. There is only room for it in windows at least 1300 pixels wide, so it isn't available on phones and tablets.

It lists headings of level 2 and 3. You can change that in `hugo.toml`:

```toml {file="hugo.toml"}
[markup]
  [markup.tableOfContents]
    startLevel = 2
    endLevel = 4
```

## Reading time

Shows how long the post takes to read, next to the number of words. It is based on 220 words a minute.

```yaml
---
readTime: true
---
```

You can change the text between the word count and the time:

```toml {file="hugo.toml"}
[params.pages]
  readTimeSeparator = " · Reading time: "
```

If you write in Chinese, Japanese or Korean, also set `hasCJKLanguage = true` at the top of `hugo.toml`, so words are counted correctly.

## Related posts

Shows up to five similar posts below the text, under the title "See Also".

```toml {file="hugo.toml"}
[params.pages]
  relatedPosts = true
```

Hugo decides which posts are similar, mainly by their tags. You can adjust this with [Hugo's settings for related content](https://gohugo.io/content-management/related-content/).

## Scroll to top

A button that brings the reader back to the top. See [The New Scroll]({{< ref "the-new-scroll" >}}).
