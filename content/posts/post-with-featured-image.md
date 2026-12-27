---
title: "Post With Featured Image"
description: "Show an image behind a post, and use it when the post is shared."
Lastmod: 2026-12-27
date: 2018-10-01T16:15:09+08:00
draft: false
images: 
  - images/866-1024x768.jpg
  - images/928-600x400.jpg
featuredImg: "images/866-1024x768.jpg"
ImgCopyright: "By <a href='https://commons.wikimedia.org/wiki/File:Zermatt_(Unsplash).jpg'>Samuel Zeller</a>"
tags: 
  - Demo
  - Image
---

The image of this post is faintly visible behind the text. Select the image icon in the menu bar to see it in full.

## Add a featured image

Set `featuredImg` in the front matter of the post. There is nothing to turn on in `hugo.toml`.

```yaml {file="content/posts/my-post.md"}
---
title: "My post"
featuredImg: "images/mountain.jpg"
---
```

| Where the image is | What to write |
|---|---|
| `assets/images/mountain.jpg` | `images/mountain.jpg` |
| `static/images/mountain.jpg` | `/images/mountain.jpg` |
| Another website | `https://example.com/mountain.jpg` |

Put the image in `assets` if you can, because Hugo then makes smaller versions of it.

## Credit the photographer

```yaml
---
featuredImg: "images/mountain.jpg"
ImgCopyright: "By <a href='https://example.com'>Photographer Name</a>"
---
```

The credit shows when the image is opened. It can contain HTML.

## Image for social media

`images` sets the pictures shown when someone shares the post, for [Open Graph](https://ogp.me/) and Twitter Cards. You can list more than one.

```yaml
---
images:
  - images/mountain.jpg
  - images/lake.jpg
---
```

If a post has `images` but no `featuredImg`, the first one is also used as the featured image.
