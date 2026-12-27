---
title: "Features and How to Enable Them"
slug: "features"
date: 2026-12-27
draft: false
featuredImg: ""
description: "Every feature of Hermit-V2, the setting that turns it on, and where to read more."
tags:
  - Demo
scrolltotop: true
toc: true
---

This page lists what the theme can do and how to switch each feature on. Settings go in your site's `hugo.toml`, unless the table says **front matter**, which is the block at the top of a post.

A feature that is not in your `hugo.toml` uses the default shown here, so you only need to add what you want to change.

## Finding posts

| Feature | How to enable it | Default |
|---|---|---|
| [Search]({{< ref "search" >}}) | `enable = true` under `[params.search]` | Off |
| [Pagination]({{< ref "post-lists#pagination" >}}) | `paginate = true` under `[params]` | Off |
| [Pinned posts]({{< ref "post-lists#pinned-posts" >}}) | `pinned = "Pinned Posts"` under `[params]`, and `pin: true` in the front matter | Off |
| [Descriptions and tags in lists]({{< ref "post-lists#what-each-post-shows" >}}) | `listLayout = ["description", "tags"]` under `[params]` | Titles and dates only |
| [Post series]({{< ref "post-series" >}}) | `series: "Name"` in the front matter | Off |
| [Related posts]({{< ref "reading-features#related-posts" >}}) | `relatedPosts = true` under `[params.pages]` | Off |

## Reading

| Feature | How to enable it | Default |
|---|---|---|
| [Reading progress bar]({{< ref "reading-features#progress-bar" >}}) | `readingProgress = true` under `[params]` | Off |
| [Table of contents]({{< ref "reading-features#table-of-contents" >}}) | `toc: true` in the front matter | Off |
| [Reading time]({{< ref "reading-features#reading-time" >}}) | `readTime: true` in the front matter | Off |
| [Scroll to top button]({{< ref "the-new-scroll" >}}) | `scrollToTop = true` under `[params]`, and `scrolltotop: true` in the front matter | Off |

## Writing

| Feature | How to enable it | Default |
|---|---|---|
| [File names above code]({{< ref "code-blocks#file-name" >}}) | `{file="name"}` after the language | Always available |
| [Languages above code]({{< ref "code-blocks#language" >}}) | `codeLanguage = true` under `[params]` | Off |
| [Tabs]({{< ref "code-blocks#tabs" >}}) | `tabs` and `tab` shortcodes | Always available |
| [Copy button on code]({{< ref "code-blocks#copy-button" >}}) | `code_copy_button` under `[params]` | On |
| [Notes and warnings]({{< ref "admonition-shortcode" >}}) | `admonition` shortcode | Always available |
| [LaTeX formulas]({{< ref "mathjax-support" >}}) | Goldmark passthrough, and `mathjax: true` in the front matter | Off |
| [Mermaid diagrams]({{< ref "typography" >}}) | A code block with the language `mermaid` | Always available |

## Images

| Feature | How to enable it | Default |
|---|---|---|
| [Figures]({{< ref "the-figure-shortcode" >}}) | `figure` shortcode | Always available |
| [Galleries]({{< ref "image-gallery-shortcode" >}}) | `enable = true` under `[params.gallery]` | Off |
| [Click to zoom]({{< ref "the-figure-shortcode#zoomable-figure" >}}) | `zoom="true"` on a figure. Needs galleries to be enabled | Off |
| [Featured image]({{< ref "post-with-featured-image" >}}) | `featuredImg` in the front matter | Off |

## Site

| Feature | How to enable it | Default |
|---|---|---|
| [Animations and page transitions]({{< ref "page-transitions" >}}) | `usesAnimation` under `[params]` | On |
| [Typewriter on the homepage]({{< ref "page-transitions#homepage-typewriter" >}}) | `homeSubtitlePrinter = true` under `[params]` | Off |
| [Loading pages in advance]({{< ref "speculation-rules-api" >}}) | `enableSpeculation = true` under `[params.speculation]` | Off |
| Share menu | `shareSocial = true` under `[params]` | Off |
| Accent colour | `accentColor = "#018472"` under `[params]` | Green |

Every setting is described in [Explaining Configs]({{< ref "explaining-configs" >}}).

## A starting point

This turns on the most popular features. Copy it into your `hugo.toml` and remove what you don't need.

```toml {file="hugo.toml"}
[pagination]
  pagerSize = 10

[params]
  code_copy_button = true
  codeLanguage     = true
  readingProgress  = true
  scrollToTop      = true
  shareSocial      = true
  paginate         = true
  pinned           = "Pinned Posts"
  listLayout       = ["description", "tags"]

  [params.search]
    enable = true

  [params.gallery]
    enable = true

  [params.pages]
    relatedPosts = true
```

> If your `hugo.toml` already has one of these tables, such as `[params]`, add the settings to it. TOML doesn't allow the same table twice.
