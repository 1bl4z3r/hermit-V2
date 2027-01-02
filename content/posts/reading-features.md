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

## Accessibility

Some visitors use a keyboard instead of a mouse, or a screen reader that reads the page aloud. The theme helps them without any setting:

- **Skip to content.** Press Tab on any post. A small link appears in the corner, which jumps over the menu to the text. It is invisible until then.
- **Focus ring.** A line shows which link or button is selected with the keyboard.
- **Names.** Menus, icons and buttons have a name that screen readers can say.
- **Less movement.** Animations are skipped for visitors who asked for this in the settings of their device.

You can help them too:

- Describe each picture: `![A red bridge in the fog](images/bridge.jpg)`.
- Start the headings in a post with `##`, and don't skip a level.
- Write links that say where they go, such as "the opening hours" instead of "click here".

To change the colours, create `assets/scss/_settings.scss` in your site. These are the normal values:

```scss {file="assets/scss/_settings.scss"}
@forward "colors" with (
  $focus-ring: #eeeeee,
  $skip-link-text: #eeeeee,
  $skip-link-background: #3b3e48,
  $skip-link-border: #018472
);
@forward "fonts";
@forward "variables";
```

[Change colours, fonts and sizes]({{< ref "explaining-configs#change-colours-fonts-and-sizes" >}}) explains this file. The texts are `skipToContent`, `scrollToTop` and `mainMenu` in the [`i18n` files]({{< ref "explaining-configs#several-languages" >}}).
