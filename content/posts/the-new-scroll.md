---
title: "The New Scroll"
slug : 'the-new-scroll'
date: 2023-08-06T16:07:33+05:30
draft: false
featuredImg: ""
description : 'A button that takes the reader back to the top of a long page, made with CSS only.'
tags: 
  - Demo
  - Typography
scrolltotop : true
toc : true
---

## How to enable it

This button takes the reader back to the top of the page. It is useful for long posts, especially on phones. There are two steps, so that short posts don't get a button they don't need.

### Step 1

Set `scrollToTop` to true in `hugo.toml`

```toml {file="hugo.toml"}
[params]
  scrollToTop = true
```

### Step 2

Set `scrolltotop` to `true` in the front matter of each post that should have the button.

```yaml
---
scrolltotop: true
---
```

## Without JavaScript

The button is made with CSS only, so it works the same with JS disabled. It appears about halfway down the page using a [scroll-driven animation](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations). In browsers that do not support those yet, the button is always visible.

## How it works

### Icon

The icon is in `assets/icons/scrollup.svg`. To use another one, put a file with the same name in `assets/icons` of your site:

{{< highlight html "linenos=table,linenostart=1" >}}
<svg class="scroll" width="45" height="45" viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg">
<path id="st-ring" d="M15 0a15 15 0 1 0 15 15A15.007 15.007 0 0 0 15 0m0 2A13 13 0 1 1 2 15 13.006 13.006 0 0 1 15 2"/>
<path id="st-arrow" d="M9.707 18.707 15 13.414l5.293 5.293a1 1 0 1 0 1.414-1.414l-6-6a1 1 0 0 0-1.414 0l-6 6a1 1 0 0 0 1.414 1.414"/>
</svg>
{{< /highlight >}}

Keep `id="st-ring"` and `id="st-arrow"` in your own icon if you want to set its colours with `$scrolltotop-ring` and `$scrolltotop-arrow`. [Change colours, fonts and sizes]({{< ref "explaining-configs#change-colours-fonts-and-sizes" >}}) explains how.

### HTML

The button is a partial, `layouts/_partials/scroll-to-top.html`. `layouts/baseof.html` adds it to every page:

{{< highlight go-html-template "linenos=table,linenostart=1" >}}
{{ if and (.Site.Params.scrollToTop) (.Params.scrolltotop) }}
{{- $label := i18n "scrollToTop" | default "Back to top" }}
<a href="#" class="scroll-up" title="{{ $label }}" aria-label="{{ $label }}">{{ partial "svg.html" (dict "context" . "name" "scrollup") }}</a>
{{ end }}
{{< /highlight >}}

The label is for screen readers, and appears when the mouse is on the button.

### CSS

The part of `assets/scss/_scrolltotop.scss` that shows and hides the button:

{{< highlight scss "linenos=table,linenostart=1" >}}
@supports (animation-timeline: scroll()) {
    .scroll-up {
        visibility: hidden;
        animation: scrolltotop linear both;
        animation-timeline: scroll(root block);
    }

    @keyframes scrolltotop {
        0%, 45% {
            visibility: hidden;
            opacity: 0;
            transform: translateY(20px);
        }

        50%, 100% {
            visibility: visible;
            opacity: 1;
            transform: translateY(0);
        }
    }
}
{{< /highlight >}}
