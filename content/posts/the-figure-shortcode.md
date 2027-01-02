---
title: 'The "figure" Shortcode'
date: 2023-12-24T12:29:41+08:00
Lastmod: 2027-01-02
ShowLastmod: true
draft: false
featuredImg: ""
description: "Show an image with a caption, a credit, a link or zoom, in the right size for every screen."
tags: 
  - demo
  - image
toc : true
scrolltotop: true
---

The `figure` shortcode shows an image with a caption. It accepts everything that [Hugo's own figure shortcode](https://gohugo.io/shortcodes/figure/) does, and adds more:

- Images are resized and converted to WebP, so visitors download less.
- A blurred preview is shown while the image loads.
- The image can open in full size.

It works without any setting in `hugo.toml`:

```go-html-template
{{</* figure src="images/photo.jpg" alt="A lake between mountains" caption="Our view in the morning" */>}}
```

Leave an empty line before and after the shortcode, also between two figures. Otherwise Hugo treats them as part of a paragraph, and the HTML of the page is not valid.

## Where to put images

| Where the image is | What to write in `src` | Resized |
|---|---|---|
| `assets/images/photo.jpg` | `images/photo.jpg` | Yes |
| In the same folder as the post | `photo.jpg` | Yes |
| `static/images/photo.jpg` | `/images/photo.jpg`, starting with `/` | No |
| Another website | `https://example.com/photo.jpg` | No |

JPEG, PNG and WebP images are resized and converted. SVG and GIF images are shown as they are.

## Parameters

Only `src` is required.

| Parameter | What it does |
|---|---|
| `src` | The image, see above |
| `alt` | Describes the image for people who can't see it. Without it, the title, the caption or the file name is used |
| `title` | A title below the image, in bold |
| `caption` | Text below the image. May contain Markdown |
| `attr` | The name of the photographer or source |
| `attrlink` | A link for that name |
| `link` | The address to open when the image is selected |
| `target` | `_blank` opens that link in a new tab |
| `rel` | The relation with the linked page, such as `nofollow`. See [all values](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel) |
| `class` | The position: `big`, `left` or `right`. See [Position](#position) |
| `width`, `height` | The largest width and height in pixels. The proportions stay the same for images that Hugo resizes |
| `zoom` | `true` opens the image in full size when selected. See [Zoomable figure](#zoomable-figure) |
| `loading` | `lazy` waits until the image is almost in view. Use it for images far down the page |
| `placeholder` | Shown while loading: `blur`, `color` or `none`. Only for JPEG and WebP images that Hugo resizes |
| `sizes` | For experts: replaces the `sizes` attribute |

## Markdown images

If you don't need a caption or a special position, plain Markdown is enough:

```markdown
![A snowy mountain](images/866-1024x768.jpg)
```

![A snowy mountain](images/866-1024x768.jpg)

Images in `assets`, or in the same folder as the post, are resized and converted to WebP, just like a figure. Images after the first one only load when the reader gets near them. This is made in `layouts/_markup/render-image.html`.

## Settings for all figures

The shortcode works without any setting. To change the defaults for the whole site, add this to `hugo.toml`:

```toml {file="hugo.toml"}
[params.figure]
  placeholder = "blur" # "blur", "color" or "none"
  zoom = false         # true opens every figure in the lightbox when clicked
  widths = [480, 768, 1200, 1600] # widths generated for images in assets
```

Zoom also needs the gallery:

```toml {file="hugo.toml"}
[params.gallery]
  enable = true
```

The `placeholder` and `zoom` attributes of a single figure override these settings.

## Zoomable figure

Select the image to see it in full size.

```go-html-template
{{</* figure src="images/866-1024x768.jpg" caption="Click to enlarge" attr="Samuel Zeller" zoom="true" */>}}
```

{{< figure src="images/866-1024x768.jpg" caption="Click to enlarge" attr="Samuel Zeller" zoom="true" >}}

## More examples

### Image from `assets`

```go-html-template
{{</* figure src="images/928-600x400.jpg" alt="A person below a waterfall" caption="From assets/images" */>}}
```

{{< figure src="images/928-600x400.jpg" alt="A person below a waterfall" caption="From assets/images" >}}

### Image from `static`

```go-html-template
{{</* figure src="/images/397-600x400.jpg" alt="Example photo" title="Example photo" caption="From static/images" attr="Lorem Picsum" attrlink="https://picsum.photos/" */>}}
```

{{< figure src="/images/397-600x400.jpg" alt="Example photo" title="Example photo" caption="From static/images" attr="Lorem Picsum" attrlink="https://picsum.photos/" >}}

### Image from another website

```go-html-template
{{</* figure src="https://placehold.co/1600x800" alt="Grey rectangle of 1600 by 800 pixels" width="1600" height="800" caption="From placehold.co" */>}}
```

{{< figure src="https://placehold.co/1600x800" alt="Grey rectangle of 1600 by 800 pixels" width="1600" height="800" caption="From placehold.co" >}}

> Hugo doesn't know the size of images from other websites. Add `width` and `height`, so that the text doesn't move when the image appears.

## Position

These classes only have an effect in windows wider than 1300 pixels. On smaller screens the image is placed between the text.

### `big`: wider than the text

```go-html-template
{{</* figure src="https://placehold.co/1600x800" alt="Grey rectangle of 1600 by 800 pixels" width="1600" height="800" caption="class = big" class="big" */>}}
```

{{< figure src="https://placehold.co/1600x800" alt="Grey rectangle of 1600 by 800 pixels" width="1600" height="800" caption="class = big" class="big" >}}

### `left`: text on the right

```go-html-template
{{</* figure src="https://placehold.co/400x280" alt="Grey rectangle of 400 by 280 pixels" width="400" height="280" caption="class = left" class="left" */>}}
```

{{< figure src="https://placehold.co/400x280" alt="Grey rectangle of 400 by 280 pixels" width="400" height="280" caption="class = left" class="left" >}}

In a libero varius, luctus ligula et, bibendum tortor. Sed sit amet dui malesuada, mattis justo id, ultricies enim. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Aliquam sollicitudin cursus feugiat. Vivamus suscipit ipsum eget lobortis sollicitudin. Fusce vehicula neque tellus. Integer eu posuere quam, id laoreet tortor. Mauris sit amet turpis urna. Donec venenatis tempor dolor, nec laoreet orci aliquet et. Sed condimentum elit eu tristique aliquam.

Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nunc luctus ipsum sit amet nisl maximus pellentesque. Aliquam sollicitudin cursus feugiat. Mauris a arcu placerat dolor iaculis feugiat nec non mi.

### `right`: text on the left

```go-html-template
{{</* figure src="https://placehold.co/400x280" alt="Grey rectangle of 400 by 280 pixels" width="400" height="280" caption="class = right" class="right" */>}}
```

{{< figure src="https://placehold.co/400x280" alt="Grey rectangle of 400 by 280 pixels" width="400" height="280" caption="class = right" class="right" >}}

In a libero varius, luctus ligula et, bibendum tortor. Sed sit amet dui malesuada, mattis justo id, ultricies enim. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Aliquam sollicitudin cursus feugiat. Vivamus suscipit ipsum eget lobortis sollicitudin. Fusce vehicula neque tellus. Integer eu posuere quam, id laoreet tortor. Mauris sit amet turpis urna. Donec venenatis tempor dolor, nec laoreet orci aliquet et. Sed condimentum elit eu tristique aliquam.

Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nunc luctus ipsum sit amet nisl maximus pellentesque. Aliquam sollicitudin cursus feugiat. Mauris a arcu placerat dolor iaculis feugiat nec non mi.

## Resize images in `static`

Hugo only resizes images in `assets` and next to the post. If your images are in `static/images` and you don't want to move them, you can let Hugo treat that folder as part of `assets`:

```toml {file="hugo.toml"}
[[module.mounts]]
source = 'assets'
target = 'assets'

[[module.mounts]]
source = 'static/images'
target = 'assets'
```

An image in `static/images/photo.jpg` is then `src="photo.jpg"`, without a folder or `/`.

## How it works

The shortcode is in `layouts/_shortcodes/figure.html`, and uses the partial `layouts/_partials/figure.html`. For plain Markdown images it is `layouts/_markup/render-image.html`.
