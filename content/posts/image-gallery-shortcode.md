---
title: "Image Gallery Shortcode"
slug: "image-gallery-shortcode"
date: 2026-05-11T10:00:00+05:30
draft: false
ShowLastmod: true
Lastmod: 2027-01-02
featuredImg: ""
description: "Learn how to use the image gallery shortcode to create responsive galleries with thumbnails, captions, and a JavaScript-powered lightbox."
tags:
  - Demo
  - Image
  - Shortcode
toc: true
---

The `gallery` shortcode lets you add a beautiful, responsive image gallery to any page on your Hugo site. You compose it using nested `{{</* figure */>}}` shortcodes — one per image — giving you full control over captions, titles, and links without any extra tooling or third-party libraries.

## What You Get
 
- **Four layouts** — a uniform square grid, justified rows, a swipeable carousel, or masonry
- **Automatic thumbnails** — for images stored in your `/assets` folder, a square smart-cropped thumbnail is generated at build time; a larger version is loaded only when the lightbox opens
- **Lightbox** — clicking any thumbnail opens the full image in a modal overlay with title, caption, previous/next navigation, and keyboard controls
- **Native SVG Support** — `.svg` files are automatically detected and rendered without box shadows so transparent graphics blend perfectly into the page
- **Granular Alignment** — control the vertical alignment of specific images in your masonry layouts using utility classes
- **Works without JavaScript** — thumbnails are normal links to the large image
- **SEO & accessibility built in** — structured data, meaningful alt text, lazy loading, ARIA roles, and URL-hash navigation so every open image has its own linkable URL
- **No external libraries** — pure vanilla JavaScript and SCSS

## Step 1 — Enable the Gallery
 
Before the shortcode will render, add this to your `hugo.toml`:
 
```toml
[params.gallery]
  enable    = true
  thumbnail = "300"    # thumbnail size in pixels — default is 300
  layout    = "grid"   # "grid", "justified", "carousel" or "masonry"
  captions  = "hover"  # "hover", "always" or "none"
```
 
- `enable` — **required**. The gallery will not render without this.
- `thumbnail` — controls the width and height of generated thumbnails in pixels. For justified and carousel galleries it is the height.
- `captions` — when captions are shown. You can override this per gallery with the `captions` parameter.
- `layout` — sets the default layout for all galleries on your site. You can override this per gallery with the `mode` parameter (see below).

## Step 2 — Add a Gallery to Your Content
 
Wrap one or more `{{</* figure */>}}` shortcodes inside `{{</* gallery */>}}`:
 
```go
{{</* gallery */>}}
  {{</* figure src="images/photo1.jpg" title="Sunset" caption="Taken at the coast" */>}}
  {{</* figure src="images/photo2.jpg" title="Mountains" caption="Early morning hike" */>}}
  {{</* figure src="images/photo3.jpg" caption="City lights" */>}}
{{</* /gallery */>}}
```
 
That is all the minimum setup requires. Hugo will generate thumbnails, wire up the lightbox, and output SEO-friendly markup automatically.

## Layout Modes
 
### Grid
 
The default layout. Every image is displayed as a uniform square cell. Images are cropped to fill the square (smart crop — the most interesting part of the image is preserved). Cells are centred when there are fewer images than would fill a full row.
 
```go
{{</* gallery mode="grid" */>}}
  {{</* figure src="images/a.jpg" title="A" caption="First image" */>}}
  {{</* figure src="images/b.jpg" title="B" caption="Second image" */>}}
  {{</* figure src="images/c.jpg" title="C" caption="Third image" */>}}
{{</* /gallery */>}}
```
 
### Justified

Rows of equal height that keep each photo's proportions, without cropping. A good choice for photos in mixed orientations.

{{< gallery mode="justified" id="rows-demo" >}}
{{< figure src="images/10-2500x1667.jpg" title="Coast" caption="Forest by the sea" >}}
{{< figure src="images/866-1024x768.jpg" title="Matterhorn" caption="Mountain at sunrise" >}}
{{< figure src="images/928-600x400.jpg" title="Waterfall" caption="A person below a waterfall" >}}
{{< figure src="images/11-2500x1667.jpg" title="River" caption="Fog over a river" >}}
{{< /gallery >}}

### Carousel

One row that scrolls sideways and snaps to each image. This example also uses `captions="always"`.

{{< gallery mode="carousel" captions="always" id="carousel-demo" >}}
{{< figure src="images/866-1024x768.jpg" title="Matterhorn" caption="Mountain at sunrise" >}}
{{< figure src="images/10-2500x1667.jpg" title="Coast" caption="Forest by the sea" >}}
{{< figure src="images/11-2500x1667.jpg" title="River" caption="Fog over a river" >}}
{{< figure src="images/928-600x400.jpg" title="Waterfall" caption="A person below a waterfall" >}}
{{< /gallery >}}

> Remote images have unknown proportions, so justified and carousel galleries show them cropped to 3:2.

### Masonry
 
Images keep their natural height, creating a staggered, Pinterest-style layout. Useful when your images have varying aspect ratios and you want to show them without cropping. Sparse rows (fewer images than fill the full width) are centred.
 
```go
{{</* gallery mode="masonry" */>}}
  {{</* figure src="images/landscape.jpg" caption="Wide shot" */>}}
  {{</* figure src="images/portrait.jpg" caption="Tall shot" */>}}
{{</* /gallery */>}}
```
{{< admonition warning "Important note on Masonry" >}}
Browsers don't fully support masonry layouts yet, so this layout is experimental. For a site that many people visit, use grid, which is the default, or justified.

Browser support can be checked from [Masonry layout - MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Grid_lanes)
{{< /admonition >}}
 
> **Tip:** The `mode` parameter always overrides the `layout` value you set in `hugo.toml`. Set `layout` to whichever mode you use most often, then use `mode` on the shortcodes where you need something different.

## The `gallery` Parameters

| Parameter  | Required | Description |
|------------|----------|-------------|
| `mode`     | No       | `grid`, `justified`, `carousel` or `masonry`. Defaults to `layout` in `hugo.toml`. |
| `captions` | No       | `hover`, `always` or `none`. Defaults to `captions` in `hugo.toml`. |
| `id`       | No       | Name used in links to an image: `id="trip"` gives `#trip-1`, `#trip-2` and so on. Recommended, because without it the name depends on the gallery's position on the page. Must be unique on the page, and different from the heading links. |

## The `figure` Parameters
 
Each `{{</* figure */>}}` inside a gallery accepts the following parameters:
 
| Parameter  | Required | Description |
|------------|----------|-------------|
| `src`      | Yes      | Path to the image. See [Image Sources](#image-sources) below. |
| `title`    | No       | Shown as a bold heading in the lightbox above the caption. |
| `caption`  | No       | Descriptive text shown in the lightbox and on thumbnail hover. Supports Markdown. |
| `alt`      | No       | Alt text for the image. Defaults to `title`, then `caption`, then the filename. Always set this when your image conveys meaning not covered by the caption. |
| `attr`     | No       | Attribution or credit line, shown alongside the caption. |
| `attrlink` | No       | URL to link the attribution text to. |
| `link`     | No       | In standalone `{{</* figure */>}}` use (outside a gallery), wraps the image in a link. Inside a gallery, this is used as the lightbox full-resolution URL for static and remote images. |
| `loading`  | No       | Override the loading behaviour. Defaults to `lazy` inside a gallery. Set to `eager` for the first image if it is above the fold. |
| `class`    | No       | CSS class applied to the `<figure>` element. Inside a masonry gallery, you can use `align-top`, `align-center`, or `align-bottom` to override vertical alignment for that specific image. |
 

## Image Sources
 
The shortcode handles three types of image paths:
 
### 1. Local assets (recommended)
 
Images stored in your `/assets` directory. Use the path relative to `assets/`:
 
```go
{{</* figure src="images/photo.jpg" */>}}
```
 
This means the file lives at `your-project/assets/images/photo.jpg`.
 
Hugo's image pipeline processes these at build time:
 
- A square thumbnail is generated and used in the gallery grid
- A WebP version is created (with JPEG fallback via `<picture>`)
- A larger WebP, up to 2048px, is loaded only when the lightbox opens. The original is used for the download button

An image in the same folder as the post works too. Write only its name, such as `src="photo.jpg"`.

### 2. Static files
 
Images stored in your `/static` directory. Prefix the path with `/`:
 
```go
{{</* figure src="/photos/event.jpg" */>}}
```
 
This means the file lives at `your-project/static/photos/event.jpg`.
 
> Static files are served as-is, with their width and height read at build time. They are not resized or converted, so the same file is used for both the thumbnail display and the lightbox.
 
### 3. Remote images
 
Full `http://` or `https://` URLs to images hosted elsewhere:
 
```go
{{</* figure src="https://example.com/photo.jpg" caption="Photo from the web" */>}}
```
 
> Remote images cannot be resized by Hugo. The same URL is used for both thumbnail and lightbox. CSS handles the visual fit.

## Lightbox
 
Clicking any thumbnail opens the lightbox. If you provided a `title` and/or `caption`, they appear below the enlarged image — title in bold, caption underneath.
 
| Control | Action |
|---|---|
| Click thumbnail | Open lightbox at that image |
| `←` / `→` arrow keys | Navigate to previous / next image |
| Swipe left / right | Navigate on touch screens |
| Download button | Save the original image |
| Copy link button | Copy a link that opens this image |
| `Escape` | Close the lightbox |
| Click outside the image | Close the lightbox |
| Browser back button | Close the lightbox |

### Deep-linking to a specific image
 
When you open the lightbox, the URL automatically updates to include a hash like `#gallery-1-2` (gallery ID + image number). Give the gallery an `id`, such as `id="trip"`, for links like `#trip-2` that stay the same if you add other shortcodes to the page. This means:
 
- You can copy and share a URL that opens directly to a specific image
- The browser back button works as expected — pressing back closes the lightbox rather than leaving the page

## Without JavaScript

Every thumbnail is a normal link to the large image. Without JavaScript, clicking one opens the image itself.

## SEO and Accessibility
 
The gallery is built with search engines and assistive technology in mind. Here is what is applied automatically:
 
| Feature | What it does |
|---|---|
| `schema.org/ImageGallery` | Marks the gallery container as a structured data entity for Google Image Search |
| `schema.org/ImageObject` | Marks each figure with its URL, name, and description for rich results |
| `contentUrl` meta | Gives crawlers the full-resolution image URL, even though the thumbnail is what's displayed |
| Meaningful `alt` text | Falls back through `alt` → `title` → `caption` → filename — no image is ever left without a description |
| `loading="lazy"` | Gallery images load only as they scroll into view, improving page speed |
| `decoding="async"` | Images decode off the main thread, keeping the page responsive |
| `role="region"` + `aria-label` | Screen readers announce the gallery as a named landmark |
| Native `<dialog>` lightbox | Keeps keyboard focus inside while open and returns it to the image when closed |
| `aria-live` on caption | Screen readers announce the caption when you navigate between images |
| Real links and buttons | Thumbnails and all lightbox controls work with the keyboard |

## Configuration Reference
 
### `hugo.toml`
 
```toml
[params.gallery]
  enable    = true      # Required — gallery will not render without this
  thumbnail = "300"     # Thumbnail size in px, or row height for justified and carousel. Default: "300"
  layout    = "grid"    # "grid", "justified", "carousel" or "masonry". Default: "grid"
  captions  = "hover"   # "hover", "always" or "none". Default: "hover"
  lightboxSize = 2048   # Longest side of the lightbox image in px. Default: 2048
  download  = true      # Download button in the lightbox. Default: true
  share     = true      # Copy link button in the lightbox. Default: true
```
 
### SCSS Variables
 
All colours and shadows are controlled by SCSS variables. Create `assets/scss/_settings.scss` in your site, and keep the lines you want to change. These are the normal values:

```scss {file="assets/scss/_settings.scss"}
@forward "colors" with (
  // Pictures in the gallery
  $gallery-item-box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1),
  $gallery-item-hover-box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15),
  $gallery-item-caption-background: rgba(0, 0, 0, 0.7),
  $gallery-item-caption-color: #fff,
  // Lightbox
  $lightbox-overlay-background: rgba(0, 0, 0, 0.85), // behind the image
  $lightbox-image-box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3),
  $lightbox-caption-color: #fff,
  $lightbox-close-nav-color: #fff, // close and arrow buttons
  $lightbox-close-color-hover: #ccc,
  $lightbox-nav-background-color: rgba(0, 0, 0, 0.3),
  $lightbox-nav-background-color-hover: rgba(0, 0, 0, 0.6)
);
@forward "fonts";
@forward "variables";
```

[Change colours, fonts and sizes]({{< ref "explaining-configs#change-colours-fonts-and-sizes" >}}) explains this file.

## Full Examples
 
### Basic grid gallery with local assets

```go
{{</* gallery mode="grid" */>}}
  {{</* figure src="images/mountain.jpg"  title="Mountain" caption="Taken at sunrise · John" */>}}
  {{</* figure src="images/ocean.jpg"     title="Ocean"    caption="Pacific coastline" */>}}
  {{</* figure src="images/forest.jpg"    title="Forest"   caption="Autumn colours" */>}}
{{</* /gallery */>}}
```
#### 2 images

{{< gallery mode="grid" id="grid-2-demo" >}}
{{< figure src="images/10-2500x1667.jpg" title="Grid Image 1" caption="Caption for Image 1" >}}
{{< figure src="images/11-2500x1667.jpg" title="Grid Image 2" caption="Caption for Image 2" >}}
{{< /gallery >}}

#### 3 images
{{< gallery mode="grid" id="grid-3-demo" >}}
{{< figure src="images/10-2500x1667.jpg" title="Grid Image 1" caption="Caption for Image 1" >}}
{{< figure src="images/11-2500x1667.jpg" title="Grid Image 2" caption="Caption for Image 2" >}}
{{< figure src="images/928-600x400.jpg"  title="Grid Image 3" caption="Caption for Image 3" >}}
{{< /gallery >}}

#### 4 images
{{< gallery mode="grid" id="grid-4-demo" >}}
{{< figure src="images/10-2500x1667.jpg" title="Grid Image 1" caption="Caption for Image 1" >}}
{{< figure src="images/11-2500x1667.jpg" title="Grid Image 2" caption="Caption for Image 2" >}}
{{< figure src="images/928-600x400.jpg"  title="Grid Image 3" caption="Caption for Image 3" >}}
{{< figure src="images/11-2500x1667.jpg" title="Grid Image 4" caption="Caption for Image 4" >}}
{{< /gallery >}}

#### 5 images
{{< gallery mode="grid" id="grid-5-demo" >}}
{{< figure src="images/10-2500x1667.jpg" title="Grid Image 1" caption="Caption for Image 1" >}}
{{< figure src="images/11-2500x1667.jpg" title="Grid Image 2" caption="Caption for Image 2" >}}
{{< figure src="images/928-600x400.jpg"  title="Grid Image 3" caption="Caption for Image 3" >}}
{{< figure src="images/11-2500x1667.jpg" title="Grid Image 4" caption="Caption for Image 4" >}}
{{< figure src="images/11-2500x1667.jpg" title="Grid Image 5" caption="Caption for Image 5" >}}
{{< /gallery >}}


### Basic Masonry gallery with local assets

```go
{{</* gallery mode="masonry" */>}}
  {{</* figure src="images/mountain.jpg"  title="Mountain" caption="Taken at sunrise · John" */>}}
  {{</* figure src="images/ocean.jpg"     title="Ocean"    caption="Pacific coastline" */>}}
  {{</* figure src="images/forest.jpg"    title="Forest"   caption="Autumn colours" */>}}
{{</* /gallery */>}}
```
#### 2 images
{{< gallery mode="masonry" id="masonry-2-demo" >}}
{{< figure src="images/10-2500x1667.jpg" title="Grid Image 1" caption="Caption for Image 1" >}}
{{< figure src="images/11-2500x1667.jpg" title="Grid Image 2" caption="Caption for Image 2" >}}
{{< /gallery >}}

#### 3 images
{{< gallery mode="masonry" id="masonry-3-demo" >}}
{{< figure src="images/10-2500x1667.jpg" title="Grid Image 1" caption="Caption for Image 1" >}}
{{< figure src="images/11-2500x1667.jpg" title="Grid Image 2" caption="Caption for Image 2" >}}
{{< figure src="images/928-600x400.jpg"  title="Grid Image 3" caption="Caption for Image 3" >}}
{{< /gallery >}}

#### 4 images
{{< gallery mode="masonry" id="masonry-4-demo" >}}
{{< figure src="images/10-2500x1667.jpg" title="Grid Image 1" caption="Caption for Image 1" >}}
{{< figure src="images/11-2500x1667.jpg" title="Grid Image 2" caption="Caption for Image 2" >}}
{{< figure src="images/928-600x400.jpg"  title="Grid Image 3" caption="Caption for Image 3" >}}
{{< figure src="images/11-2500x1667.jpg" title="Grid Image 4" caption="Caption for Image 4" >}}
{{< /gallery >}}

#### 5 images
{{< gallery mode="masonry" id="masonry-5-demo" >}}
{{< figure src="images/10-2500x1667.jpg" title="Grid Image 1" caption="Caption for Image 1" >}}
{{< figure src="images/11-2500x1667.jpg" title="Grid Image 2" caption="Caption for Image 2" >}}
{{< figure src="images/928-600x400.jpg"  title="Grid Image 3" caption="Caption for Image 3" >}}
{{< figure src="images/11-2500x1667.jpg" title="Grid Image 4" caption="Caption for Image 4" >}}
{{< figure src="images/11-2500x1667.jpg" title="Grid Image 5" caption="Caption for Image 5" >}}
{{< /gallery >}}

### Gallery with attribution

Use `attr` and `attrlink` to credit the photographer or source:

```go
{{</* gallery mode="grid" */>}}
  {{</* figure src="images/city.jpg"
      title="City at Night"
      caption="Downtown skyline"
      attr="Jane Smith"
      attrlink="https://example.com/jane" */>}}
  {{</* figure src="images/market.jpg"
      title="Street Market"
      caption="Saturday morning"
      attr="Bob Jones" */>}}
{{</* /gallery */>}}
```

{{< gallery mode="grid" id="credits-demo" >}}
  {{< figure src="images/10-2500x1667.jpg"
      title="FOREST"
      caption="Downtown forest"
      attr="Jane Smith"
      attrlink="https://example.com/jane" >}}
  {{< figure src="images/11-2500x1667.jpg"
      title="LAKE"
      caption="Saturday morning"
      attr="Bob Jones" 
      attrlink="https://example.com/bob" >}}
{{< /gallery >}}

### Gallery using static files

```go
{{</* gallery mode="grid" */>}}
  {{</* figure src="/images/397-600x400.jpg"      title="IMAGE1"  caption="Image 1 from /static folder" */>}}
  {{</* figure src="/android-chrome-192x192.png"  title="IMAGE2"  caption="Image 2 from /static folder" */>}}
  {{</* figure src="/android-chrome-384x384.png"  title="IMAGE3"  caption="Image 3 from /static folder" */>}}
{{</* /gallery */>}}
```
{{< gallery mode="grid" id="static-files-demo" >}}
  {{< figure src="/images/397-600x400.jpg"      title="IMAGE1"  caption="Image 1 from /static folder" >}}
  {{< figure src="/android-chrome-192x192.png"  title="IMAGE2"  caption="Image 2 from /static folder" >}}
  {{< figure src="/android-chrome-384x384.png"  title="IMAGE3"  caption="Image 3 from /static folder" >}}
{{< /gallery >}}

### Gallery with remote images

```go
{{</* gallery mode="masonry" */>}}
    {{</* figure src="https://picsum.photos/seed/gallery-remote1/800/600"  caption="Random 1" */>}}
    {{</* figure src="https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"  caption="Random 2" */>}}
    {{</* figure src="https://picsum.photos/seed/c/800/800"  caption="Random 3" */>}}
    {{</* figure src="https://picsum.photos/seed/another-image/700/500?blur=2"  caption="Random 4" */>}}
    {{</* figure src="https://picsum.photos/seed/gallery-remote3/1024/768"  caption="Random 5" */>}}
    {{</* figure src="https://placehold.co/600x400?text=More+Examples"  caption="Random 6" */>}}
{{</* /gallery */>}}
```
{{< gallery mode="masonry" id="remote-images-demo" >}}
    {{< figure src="https://picsum.photos/seed/gallery-remote1/800/600"  caption="Random 1" >}}
    {{< figure src="https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"  caption="Random 2" >}}
    {{< figure src="https://picsum.photos/seed/c/800/800"  caption="Random 3" >}}
    {{< figure src="https://picsum.photos/seed/another-image/700/500?blur=2"  caption="Random 4" >}}
    {{< figure src="https://picsum.photos/seed/gallery-remote3/1024/768"  caption="Random 5" >}}
    {{< figure src="https://placehold.co/600x400?text=More+Examples"  caption="Random 6" >}}
{{< /gallery >}}

### Masonry Gallery with Custom Alignment and SVGs

You can override the global masonry alignment for specific images using the `class` parameter (`align-top`, `align-center`, or `align-bottom`).
Additionally, any `.svg` image will automatically have its box-shadow removed for a clean, integrated look.

```go
{{</* gallery mode="masonry" */>}}
  {{</* figure src="images/tall-photo.jpg" class="align-top" title="Photo" caption="Default alignment (top)" */>}}
  {{</* figure src="images/transparent-graphic.svg" class="align-center" title="SVG" caption="Centered and shadow-free" */>}}
  {{</* figure src="images/wide-photo.jpg" class="align-bottom" title="Photo" caption="Aligned to bottom" */>}}
{{</* /gallery */>}}

```

{{< gallery mode="masonry" id="alignment-demo" >}}
{{< figure src="images/10-2500x1667.jpg" class="align-top" title="Photo" caption="Default alignment (top)" >}}
{{< figure src="/android-chrome-192x192.png" class="align-center" title="Graphic" caption="Centered" >}}
{{< figure src="images/928-600x400.jpg" class="align-bottom" title="Photo" caption="Aligned to bottom" >}}
{{< /gallery >}}

### Overriding the default layout per gallery

If your `hugo.toml` sets `layout = "grid"` but one particular gallery should be masonry, just set `mode` on that shortcode:

```toml
# hugo.toml, the default for the whole site
[params.gallery]
  enable = true
  layout = "grid"
```

```go
{{</* gallery */>}}                       <!-- uses grid (from hugo.toml) -->
  {{</* figure src="images/a.jpg" */>}}
{{</* /gallery */>}}

{{</* gallery mode="masonry" */>}}        <!-- overrides to masonry just for this gallery -->
  {{</* figure src="images/b.jpg" */>}}
{{</* /gallery */>}}
```

---

## Important Notes

- **Path conventions matter.** A path without a leading `/` (e.g. `images/photo.jpg`) is looked up in `/assets`. A path with a leading `/` (e.g. `/images/photo.jpg`) is looked up in `/static`. If an image is not in `/assets`, the build stops with an error that names the page. If an image is not in `/static`, the page is built, but shows a broken image.
- **Write good captions.** Alt text falls back to the caption if no explicit `alt` is set, so a descriptive caption improves both accessibility and SEO.
- **`loading="lazy"` is the default inside a gallery.** If your first gallery image is visible immediately on page load (above the fold), add `loading="eager"` to that one figure so it does not delay rendering.
- **JavaScript is required for the lightbox.** Without it, clicking a thumbnail opens the large image directly.
- **Gallery JS is only loaded on pages that need it**, which are those with a gallery or a zoomable figure.