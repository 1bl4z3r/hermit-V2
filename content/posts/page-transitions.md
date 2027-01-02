---
title: "Animations and Page Transitions"
slug: "page-transitions"
date: 2026-12-27
draft: false
featuredImg: ""
description: "How the theme moves between pages, how to change it, and how to turn animations off."
tags:
  - Demo
scrolltotop: true
toc: true
---

When you open another page of the site, the old page fades out and the new one fades in while rising a little. The menu bar stays in place. To see it, go to [Posts]({{< ref "/posts" >}}) and come back.

## Turn animations on or off

Animations are on by default. To turn them all off:

```toml {file="hugo.toml"}
[params]
  usesAnimation = false
```

This covers the transitions between pages, the fade when a page loads, the menus and the lightbox. The typewriter on the homepage has its own setting, described below.

Visitors who ask their system for reduced motion don't get page transitions, even when animations are on.

## Change speed and distance

Create `assets/scss/_settings.scss` in your site:

```scss {file="assets/scss/_settings.scss"}
@forward "colors";
@forward "fonts";
@forward "variables" with (
  $page-transition-out-duration: .15s, // old page fades out
  $page-transition-in-duration: .35s,  // new page fades in
  $page-transition-distance: 24px      // how far the new page rises
);
```

[Change colours, fonts and sizes]({{< ref "explaining-configs#change-colours-fonts-and-sizes" >}}) explains this file.

Set the distance to `0px` for a simple fade.

## Homepage typewriter

The subtitle on the homepage can appear letter by letter:

```toml {file="hugo.toml"}
[params]
  homeSubtitle = "Writer. Thinker.\nSometimes both at once."
  homeSubtitlePrinter = true
```

Use `\n` to start a new line. Visitors with reduced motion see the whole text at once.

## Browser support

Transitions use the [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) and need no JavaScript. Browsers that don't support it open pages as usual.
