# Hermit-V2 — *The Minimal Hugo Theme*

Hermit-V2 is a minimal, fast, and actively maintained Hugo theme built for bloggers who want a clean, focused website. It is a maintained fork of [Hermit](https://github.com/Track3/hermit), extending the original with bug fixes, modern Hugo compatibility, and a steady stream of new features — whilst staying true to its minimal roots.

[![Screenshot](https://raw.githubusercontent.com/1bl4z3r/hermit-V2/main/images/screenshot.jpg)](https://1bl4z3r.github.io/hermit-V2)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Demo & Documentation

**Live demo:** <https://1bl4z3r.github.io/hermit-V2>

The demo site doubles as the theme's full documentation — every feature is showcased there. Its source lives in the [staging branch](https://github.com/1bl4z3r/hermit-V2/tree/staging).

[![Homepage animation](https://raw.githubusercontent.com/1bl4z3r/hermit-V2/staging/images/homepage.gif)](https://1bl4z3r.github.io/hermit-V2)


## Requirements

- **Hugo** `v0.170.0` or later. Download the normal version. Older guides ask for "Hugo Extended", but it no longer exists: since `v0.170.0`, every version of Hugo can create WebP images, and styles are compiled by Dart Sass.
- **Dart Sass**, which Hugo uses to compile the theme's SCSS. The simplest way to install it is with [Node.js](https://nodejs.org/):

  ```
  npm install -g sass-embedded
  ```

  Other options are in the [Hugo documentation](https://gohugo.io/functions/css/sass/#dart-sass). Run `hugo env` to check: the output should list `dart-sass`. If it doesn't, the build stops with `Dart Sass not found`; make sure `sass` is on your `PATH`.
- **Deploying with GitHub Actions?** The build needs Dart Sass there too. See the `build-and-deploy-site` job in [the workflow of this site](https://github.com/1bl4z3r/hermit-V2/blob/staging/.github/workflows/staging-workflow.yml).

- **Upgrading from an older version?** See [Upgrading](#upgrading).

- **Debian users:** the Debian repositories may still carry an older Hugo binary. You will need to grab the `v0.170.0`+ binary directly from the [Hugo releases page](https://github.com/gohugoio/hugo/releases). Choose the file without `withdeploy` in its name.


## Installation

> If you don't have a Hugo site yet, create one first:
> ```bash
> hugo new site myblog
> cd myblog
> git init
> ```
> Then proceed with adding the theme below.

Run the following from the root of your Hugo site:

```bash
git clone https://github.com/1bl4z3r/hermit-V2 themes/hermit-v2
```

If your site is already a Git repository, using a submodule makes future updates much simpler:

```bash
git submodule add -b main https://github.com/1bl4z3r/hermit-V2 themes/hermit-v2
```

To pull the latest version at any time:

```bash
git submodule update --remote
```

Then set the theme in your `hugo.toml`:

```toml
theme = "hermit-v2"
```

### Previewing locally

Start the local development server with:
```bash
hugo server -D
```

Your site will be available at `http://localhost:1313`. The `-D` flag includes posts marked
`draft: true` so you can preview content before publishing it.

When you're happy and ready to build for production, run:
```bash
hugo
```

The generated site will be output to the `public/` directory. For hosting and deployment options,
see the [Hugo deployment docs](https://gohugo.io/hosting-and-deployment/).

## Configuration

All site configuration lives in `hugo.toml` (or `hugo.yaml`) in the root of your Hugo project. A fully annotated example is available at [`hugo.toml.example`](https://github.com/1bl4z3r/hermit-V2/blob/main/hugo.toml.example). To see every feature and the setting that enables it, go to [Features and How to Enable Them](https://1bl4z3r.github.io/hermit-V2/en/posts/features/). For a step-by-step guide for beginners, and every option explained, see [Explaining Configs](https://1bl4z3r.github.io/hermit-V2/en/posts/explaining-configs/).

A minimal starting configuration looks like this:

```toml
baseURL        = "https://example.com/"
defaultContentLanguage = "en"
defaultContentLanguageInSubdir = true
theme          = "hermit-v2"
enableRobotsTXT = true

[params]
  homeSubtitle     = "Just a humble blogger."
  code_copy_button = true
  scrollToTop      = true
  shareSocial      = true
```
> **Multilingual sites only:** `defaultContentLanguage` and `defaultContentLanguageInSubdir = true` are only needed if you are running a multilingual site. 
> With `defaultContentLanguageInSubdir = true` set, your site will be served from `/en/` (or whichever language code you set), so visiting `http://localhost:1313` will redirect you there automatically.


> If you are running a **single-language site**, remove these two lines and your site will serve from `/` as expected:
> ```toml
> # Remove these if your site is single-language
> defaultContentLanguage = "en"
> defaultContentLanguageInSubdir = true
> ```

### Navigation Menu

Menu items in the top navigation bar are configured in `hugo.toml` under `[[menus.main]]`. Each entry needs a `name`, a `url`, and a `weight` (which controls display order — lower numbers appear first):
```toml
[[menus.main]]
  name   = "Posts"
  url    = "/posts/"
  weight = 10

[[menus.main]]
  name   = "About"
  url    = "/about/"
  weight = 20
```

The URLs should match the path where that content lives under your `content/` directory.

## Core Features

These have been part of the theme since the original Hermit and remain front and centre.

- Single-column layout with carefully crafted typography for a great reading experience
- Navigation bar that hides as you scroll down — and reappears when you reach the end of a page
- Featured image support, displayed as a dimmed full-page background
- Posts grouped by year, on a single page or split into several
- Extremely lightweight — no third-party frameworks, no unnecessary code
- Syntax highlighting and one-click code copying on all code blocks
- Responsive and retina-ready, scales gracefully from desktop to the smallest phone
- LaTeX support, rendered at build time, and diagram support via Mermaid

## Features

Hermit-V2 builds on the minimal foundation of the original Hermit theme, adding new
capabilities whilst keeping the same lean footprint. Jump to any feature below, or read
through for a full walkthrough with configuration snippets.

**Out of the box**
- [Single-column layout with focused typography](#core-features)
- [Navigation bar that hides on scroll and reappears at the bottom of a page](#core-features)
- [Posts grouped by year, with optional pagination](#pagination)
- [Site search](#search)
- [Syntax highlighting and one-click code copying](#syntax-highlighting)
- [Responsive and retina-ready](#core-features)

**Content & Display**
- [Featured image with optional copyright notice](#featured-image)
- [Image gallery with lightbox](#image-gallery)
- [Admonition and collapsible summary call-out blocks](#admonition--summary-shortcodes)
- [Scroll to Top button](#scroll-to-top)
- [Read time estimate](#read-time)
- [Pinned posts](#pinned-posts)
- [Related posts](#related-posts)
- [Post series](#post-series)
- [Reading progress bar](#reading-progress-bar)
- [Print styling per page](#print-styling)

**Writing & Formatting**
- [Markdown extended inline styles](#markdown-inline-styles)
- [Table of Contents](#table-of-contents)
- [Code block file names, languages and tabs](#code-block-labels--tabs)
- [The `figure` shortcode with automatic WebP conversion](#the-figure-shortcode)
- [LaTeX support via MathJax](#mathjax--latex-support)
- [Diagram support via Mermaid](#mermaid--diagram-support)

**Site Configuration**
- [Multi-line typewriter homepage subtitle](#multi-line-typewriter-homepage-subtitle)
- [Configurable date formats](#configurable-date-formats)
- [Colour palette and accent colour](#colour-palette--accent-colour)
- [Animations toggle](#animations)
- [Post list layout customisation](#list-layout-customisation)
- [Social sharing bar](#social-sharing)
- [Multiple authors](#multiple-authors)
- [Footer customisation](#footer-customisation)
- [Search engine optimisation](#search-engine-optimisation)
- [robots.txt and per-page noIndex controls](#robotstxt--noindex-controls)
- [humans.txt support](#humanstxt-and-brainmade)
- [Speculation Rules API](#speculation-rules-api)
- [Accessibility](#accessibility)

**Customisation**
- [Per-page custom CSS and JS](#custom-css-and-js-per-page)
- [Site-wide SCSS overrides](#site-wide-scss-overrides)
- [Your own icons](#icons)
- [Layout overrides without forking](#layout-overrides)
- [Page-specific footers](#page-specific-footers)

### Image Gallery

Embed a responsive image gallery anywhere in your content using the built-in `gallery` shortcode. Compose it with nested `{{< figure >}}` shortcodes — one per image. For a full demo and complete parameter reference, see the [Image Gallery Shortcode](https://1bl4z3r.github.io/hermit-V2/en/posts/image-gallery-shortcode/) page.

**What you get out of the box:**
- **Four layouts** — square grid, justified rows, a swipeable carousel, and masonry
- **Automatic thumbnails** — local assets (from `/assets`) are resized and converted to WebP at build time, with sharper versions for high-density screens
- **Lightbox** — keyboard and swipe navigation, image counter, download and copy link buttons, and a link for every image that opens it directly
- **Works without JavaScript** — thumbnails are normal links to the large image
- **SEO & accessibility** — `schema.org` structured data, meaningful alt text fallbacks, lazy loading, translated labels, and full keyboard support

**Step 1** — Enable the gallery in `hugo.toml`:

```toml
[params.gallery]
  enable    = true
  thumbnail = "300"    # thumbnail size in px — default is 300
  layout    = "grid"   # site-wide default: "grid", "justified", "carousel" or "masonry"
  captions  = "hover"  # "hover", "always" or "none"
```

**Step 2** — Add a gallery to your content using nested `{{< figure >}}` shortcodes:

```
{{< gallery mode="grid" id="trip" >}}
  {{< figure src="images/photo1.jpg" title="Sunset"    caption="Taken at the coast" >}}
  {{< figure src="images/photo2.jpg" title="Mountains" caption="Early morning hike" >}}
{{< /gallery >}}
```

Switch the layout or show captions below the images:

```
{{< gallery mode="justified" captions="always" id="portraits" >}}
  {{< figure src="images/wide.jpg"     caption="Landscape" >}}
  {{< figure src="images/portrait.jpg" caption="Portrait"  >}}
{{< /gallery >}}
```

The `mode` parameter overrides the site-wide `layout` value from `hugo.toml`, so you can set a sensible default and override it per gallery as needed.

Give each gallery an `id` so that links to its images, such as `#trip-2`, keep working when the page changes.

**Image path conventions:**

| Source | `src` format | Notes |
|---|---|---|
| `assets/` folder | `images/photo.jpg` | Hugo generates thumbnails and WebP automatically |
| `static/` folder | `/images/photo.jpg` | Prefix with `/`; served as-is, no resizing |
| Remote URL | `https://example.com/photo.jpg` | Thumbnail is CSS-scaled; no server-side processing |

Gallery and lightbox colours are customisable [via SCSS variables](#site-wide-scss-overrides) — the full variable list is in the [gallery docs](https://1bl4z3r.github.io/hermit-V2/en/posts/image-gallery-shortcode/#scss-variables). The gallery JavaScript is only loaded on pages that need it.

**Single images** — a `figure` from `/assets` gets several sizes, so phones download smaller files, and a blurred preview while it loads. Add `zoom="true"` to open it in the lightbox:

```
{{< figure src="images/photo.jpg" caption="Click to enlarge" zoom="true" >}}
```

### Featured Image

Set a featured (background) image for any post in the front matter:

```yaml

featuredImg: "images/mountain.jpg"   # assets/images/mountain.jpg

```

The path can be a file in `assets`, a file next to the post, a file in `static` (start with `/`) or a full address. Images in `assets` or next to the post are converted to WebP in several sizes, so phones download a small one. Without `featuredImg`, the first entry of `images` is used.

The image is also used when the post is shared. To share other pictures, list them in `images`.

**Adding a copyright notice** — if your image requires attribution, add `ImgCopyright` to the same front matter. Any valid HTML is accepted:

```yaml

featuredImg: "images/mountain.jpg"
ImgCopyright: "By <a href='https://example.com'>Photographer Name</a>"

```

The notice colours are `$featured-image-text` and `$featured-image-background`, see [Site-wide SCSS Overrides](#site-wide-scss-overrides).

See it [in action here](https://1bl4z3r.github.io/hermit-V2/en/posts/post-with-featured-image/).

### Multiple Authors

Hermit-V2 supports multiple authors on a single site. Each author can have their own bio page, and posts can attribute authorship in three ways. For a working example, see the [Michael Henderson author page](https://1bl4z3r.github.io/hermit-V2/en/michael-henderson/).

First, define the site-level fallback author in `hugo.toml`:

```toml
[params.author]
  name  = "BLZR"
  about = "about-hugo"   # content/about-hugo.md; this page must exist
```

**Scenario 1 — Author with a name and a link to their own bio page:**

```yaml

author: "Michael Henderson"
authorLink: michael-henderson

```

The post byline links to `content/michael-henderson.md`. The page must exist, otherwise the build fails.

**Scenario 2 — Author with a name but no personal link:**

```yaml

author: "Michael Henderson"

```

The byline link falls back to the site-level author page defined in `hugo.toml`.

**Scenario 3 — No author specified in front matter:**

The site-level `[params.author]` values from `hugo.toml` are used entirely.

Author bio pages are regular content pages — create one at `content/<author-slug>.md` and write freely.

### Scroll to Top

A floating button that returns the reader to the top of the page — useful for long posts. The button appears about halfway down the page and hides again when they scroll back up. For full implementation details, see [The New Scroll](https://1bl4z3r.github.io/hermit-V2/en/posts/the-new-scroll/).

**Step 1** — Enable it site-wide in `hugo.toml`:

```toml
[params]
  scrollToTop = true
```

**Step 2** — Enable it on each post where it is needed, in the front matter:

```yaml

scrolltotop: true

```

> Not every page needs this — short posts will be just fine without it.

The button icon is `assets/icons/scrollup.svg`, and its colours are `$scrolltotop-ring` and `$scrolltotop-arrow`, see [Site-wide SCSS Overrides](#site-wide-scss-overrides).

### Admonition & Summary Shortcodes

The `admonition` shortcode lets you add styled call-out banners to any post. Eight types are supported: `note`, `info`, `tip`, `success`, `warning`, `failure`, `danger`, and `bug`. See the [Admonition Shortcode](https://1bl4z3r.github.io/hermit-V2/en/posts/admonition-shortcode/) page for a live demo of each type.

Both `type` and `title` are optional positional parameters — `type` defaults to `note`, and `title` defaults to the type name. Markdown and HTML are both supported inside the banner body.

```
{{< admonition type=tip title="This is a tip" >}}
A **tip** banner — Markdown is supported inside.
{{< /admonition >}}

{{< admonition warning >}}
A warning with no custom title.
{{< /admonition >}}
```

GitHub-style alerts get the same look, without a shortcode. The types are `NOTE`, `TIP`, `IMPORTANT`, `WARNING` and `CAUTION`:

```markdown
> [!NOTE]
> Something worth knowing.
```

The shortcode also doubles as a **collapsible summary** block using `type=summary`:

```
{{< admonition type=summary title="Click to expand" >}}
Details that are hidden by default until the reader expands them.
{{< /admonition >}}
```

### Print Styling

Need a page to look polished when printed? Set `print: true` in the front matter and create a corresponding SCSS file:

**Front matter:**
```yaml

print: true

```

**File to create:** `assets/custom_css/print.scss`

Add any print-specific overrides there. The theme will only include this stylesheet on pages where `print` is enabled.

### Colour Palette & Accent Colour

The entire colour scheme is customisable. See [Site-wide SCSS Overrides](#site-wide-scss-overrides).

For a quick accent colour without touching SCSS, use the `accentColor` param:

```toml
[params]
  accentColor = "#e83e8c"
```

### Multi-line Typewriter Homepage Subtitle

The homepage subtitle supports a typewriter animation effect, including multi-line and long-form content. Enable it in `hugo.toml`:

```toml
[params]
  homeSubtitlePrinter = true
  homeSubtitle        = "Writer. Thinker.\nSometimes both at once."
```

The `\n` character produces a line break mid-animation. Text wrapping is handled consistently across screen sizes.

### Configurable Date Formats

Date formats are defined in a nested map, giving you fine-grained control. They also ship with sensible defaults so a fresh `hugo new site` will work without any extra configuration:

```toml
[params.dateform]
  LongDate      = "Jan 2, 2006"
  ShortDate     = "Jan 2"
  NumDateShort  = "2006-01-02"
  NumDateLong   = "2006-01-02 15:04 -0700"
  CopyrightDate = "2006"
```

`CopyrightDate` controls the year format shown in the footer copyright line.

### Related Posts

Automatically surface related content at the bottom of every post:

```toml
[params.pages]
  relatedPosts = true
```

Hugo's built-in taxonomy matching handles the rest — no extra configuration required.

### Post Series

Group posts into an ordered series by giving them the same `series` name in their front matter:

```yaml
---
series: "Learning Hugo"
seriesPart: 2
---
```

Each post then shows which part it is, with links to the others, and a link to the next part at the end. Without `seriesPart`, posts are ordered by date. More in [Post Series](https://1bl4z3r.github.io/hermit-V2/en/posts/post-series/).

### Search

Search the titles, tags, descriptions and text of all posts and pages:

```toml
[params.search]
  enable = true
  # contentLength = 5000  # characters of each post to search, 0 for all
```

Visitors open it with the button in the header, `/` or `Ctrl+K`. Hugo builds the index, so no external service is needed, and it is only downloaded when someone opens the search. To leave a page out, set `search: false` in its front matter. More in [Site Search](https://1bl4z3r.github.io/hermit-V2/en/posts/search/).

### Pagination

Lists of posts are split into pages by default:

```toml
[pagination]
  pagerSize = 10      # posts per page

[params]
  # paginate = false  # one long page. true also splits the overview of all tags
```

More in [Post Lists](https://1bl4z3r.github.io/hermit-V2/en/posts/post-lists/).

### Reading Progress Bar

Show a thin bar at the top of posts that fills while scrolling:

```toml
[params]
  readingProgress = true
```

It uses CSS only, and is hidden in browsers without support for scroll-driven animations. Set `readingProgress: false` in the front matter to hide it on one post. More in [Reading Features](https://1bl4z3r.github.io/hermit-V2/en/posts/reading-features/).

### Pinned Posts

Highlight important posts at the top of your post list:

```toml
[params]
  pinned        = "Pinned"
  pinnedSVGname = "pin"
```

Then add `pin: true` to the front matter of any post you wish to pin.

### Read Time

Display an estimated reading time on a post. This setting has been moved from `hugo.toml` to page frontmatter to allow you to individually configure if the read time is shown on a page-by-page basis:

```yaml
---
readTime: true
---
```

The separator text can still be configured site-wide in `hugo.toml`:

```toml
[params.pages]
  readTimeSeparator = "·"
```

### Social Sharing

Add a social sharing bar to your posts:

```toml
[params]
  shareSocial = true
```

To customise which platforms are shown, copy `layouts/_partials/social-share.html` to your own `layouts/_partials/` and edit accordingly.

### Search Engine Optimisation

These work without any setting:

- Page titles with the name of the site, such as `My post | My site`
- Structured data (JSON-LD) for the site, posts and breadcrumbs
- `hreflang` links between translations, with `x-default`
- Open Graph and Twitter Card previews
- A sitemap without the pages that are hidden with `noIndex`
- Canonical URLs, also for the pages of a paginated list

See [Search engines and sharing](https://1bl4z3r.github.io/hermit-V2/en/posts/explaining-configs/#search-engines-and-sharing) for what you can set.

### robots.txt & noIndex Controls

Hermit-V2 gives you granular control over search engine indexing. Enable the built-in `robots.txt` template:

```toml
enableRobotsTXT = true
```

For per-page control, use front matter:

```yaml

noIndex: true   # adds a robots meta tag that keeps the page out of search engines
robots: false   # adds the page to robots.txt as "Disallow"

```

To disable indexing across the entire site:

```toml
[params]
  siteNoIndex = true
```

The values of the robots meta tag can be changed for the whole site with `denyRobots` and `allowRobots` under `[params]`.

### humans.txt and brainMade

To publish a `humans.txt` file or configure the site attribution badge, you can expose these variables in your `hugo.toml` under `[params]`. Note that the legacy `humans` variable has been renamed to `brainMade`:

```toml
[params]
  brainMade = ["single", "posts"] # Determines which page types display the attribution badge
  humansTxt = true                # Enables generation of the humans.txt file

```

> **Important**: Site identity files, including your `humans.txt` template, should now be placed in your `assets/identity/` directory to fully utilize Hugo Pipes and correctly map localized output paths for multilingual sites.

### Footer Customisation

To remove the "Made with Hugo / Theme Hermit-V2" line from the footer:

```toml
[params]
  footerHideThemeName = true
```

### Animations

Animations are enabled by default. To disable them site-wide (useful for accessibility or performance preferences):

```toml
[params]
  usesAnimation = false
```

Moving between pages uses a CSS-only [view transition](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API): the page fades and rises while the header stays in place. It is skipped for visitors who prefer reduced motion. The styles are in `assets/scss/_viewtransition.scss`, and the timing is set by the `$page-transition-*` variables in `_variables.scss`. More in [Animations and Page Transitions](https://1bl4z3r.github.io/hermit-V2/en/posts/page-transitions/).

### List Layout Customisation

Control what metadata is shown on the post list page:

```toml
[params]
  listLayout = ["description", "tags", "categories"]
```

Valid values include `description`, `tags`, `categories`, and `legacy` (which restores the original Hermit list style).

### Speculation Rules API

Hermit-V2 includes comprehensive theme-wide support for the [Speculation Rules API](https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API) to achieve near-instant navigation on modern browsers (2026 onwards). This feature allows you to control how the browser pre-loads pages.

You have granular control over this behavior in your `hugo.toml` via the `[params.speculation]` section. 

**Basic terminology:**
- **Preloading Options:** `"prefetch"` (downloads HTML, default), `"prerender"` (downloads HTML + renders page in background), or `"false"` (disable).
- **Eagerness Options:** `"immediate"` (as soon as possible), `"eager"` (slight delay), `"moderate"` (on hover > 200ms, default), `"conservative"` (on mouse/pointer down).

**Configuration Example:**
```toml
[params.speculation]
  enableSpeculation = true      # all that is needed: prefetch, on hover, for the whole site

  # Change what you like. These are examples, not the defaults
  headerEagerness = "eager"     # load the pages in the menu right away
  pinnedArticle = "prerender"   # also prepare pinned posts in the background
  taxonomies = "false"          # leave tag pages out
  crossOrigin = true            # also links to other websites, never prerendered
```

All settings and their defaults are in [hugo.toml.example](hugo.toml.example), and [Speculation Rules API](https://1bl4z3r.github.io/hermit-V2/en/posts/speculation-rules-api/) explains them.

### Accessibility

These work without any setting:

- A "Skip to content" link that only appears when a visitor presses Tab
- One focus ring for everything that can be selected with the keyboard
- Names for screen readers on navigation areas and icon links
- Animations are skipped for visitors who prefer reduced motion

The colours are `$focus-ring`, `$skip-link-text`, `$skip-link-background` and `$skip-link-border`, see [Site-wide SCSS Overrides](#site-wide-scss-overrides). [Accessibility](https://1bl4z3r.github.io/hermit-V2/en/posts/reading-features/#accessibility) explains what you can do in your own posts.

## Typography & Content Formatting
> **Links**: Links to other websites open in a new tab. Links to a content file, such as `[About](about.md)`, get the address of that page. This is implemented via [markup partial](https://github.com/1bl4z3r/hermit-V2/blob/main/layouts/_markup/render-link.html)

### Markdown Inline Styles

Standard Markdown inline styles work out of the box. A number of extended styles require additional Goldmark configuration in `hugo.toml`. See the [Typography page](https://1bl4z3r.github.io/hermit-V2/en/posts/typography/) for a live rendering of each.

| Syntax | Renders as | Requires config? |
|--|--|--|
| `**strong**` | **strong** | No |
| `*emphasis*` | *emphasis* | No |
| `` `code` `` | `code` | No |
| `[Link](https://example.com)` | Link | No |
| `~~strikethrough~~` | ~~strikethrough~~ | Yes |
| `++inserted text++` | inserted text | Yes |
| `==marked text==` | marked text | Yes |
| `subscript~2~text` | subscript₂text | Yes |
| `superscript^6^text` | superscript⁶text | Yes |
| `:joy:` | 😂 | `enableEmoji = true` |
| `<cite>HTML tag</cite>` | HTML tag | `unsafe = true` |

To enable the extended styles, add the following to `hugo.toml`:

```toml
enableEmoji = true

[markup]
  [markup.goldmark]
    [markup.goldmark.renderer]
      unsafe = true
    [markup.goldmark.extensions]
      strikethrough = false
      [markup.goldmark.extensions.extras]
        [markup.goldmark.extensions.extras.insert]
          enable = true
        [markup.goldmark.extensions.extras.delete]
          enable = true
        [markup.goldmark.extensions.extras.mark]
          enable = true
        [markup.goldmark.extensions.extras.subscript]
          enable = true
        [markup.goldmark.extensions.extras.superscript]
          enable = true
```

> `strikethrough` is set to `false` here to hand off rendering to the `extras.delete` extension, which handles the `~~text~~` convention more reliably.

### Table of Contents

The theme can show a Table of Contents next to a post, in windows at least 1300 pixels wide. Enable it in the front matter of the post:

```yaml
---
toc: true
---
```

By default it includes level 2 and level 3 headings as an unordered list. Customise this in `hugo.toml`:

```toml
[markup]
  [markup.tableOfContents]
    startLevel = 2
    endLevel   = 3
    ordered    = false
```

See the [Hugo docs](https://gohugo.io/methods/page/tableofcontents/) for the full range of options.

### Syntax Highlighting

Hermit-V2 supports three approaches to syntax highlighting.

**1. Fenced code blocks (backtick syntax)**

The standard Markdown approach — specify the language after the opening triple backtick:

````
```javascript
var sum = parseInt(num1) + parseInt(num2)
alert("Sum = " + sum)
```
````

**2. Code blocks without backticks**

Indent your code block by four spaces for plain, unhighlighted preformatted text:

```
    dt = {5:4, 1:6, 6:3}
    sorted_dt = {key: value for key, value in sorted(dt.items())}
```

**3. The `highlight` shortcode**

For fine-grained control — line numbers, line ranges, a custom starting line number — use Hugo's `highlight` shortcode:

```
{{< highlight css "linenos=table,linenostart=5" >}}
.chroma .hl { display: block; width: 100%; background-color: #55595ebb }
{{< /highlight >}}
```

To change the colour of highlighted lines, edit `LineHighlight` in `assets/scss/_syntax.scss`.

### Code Block Labels & Tabs

Add a file name above a code block with `file`, and show the language of every code block with `codeLanguage = true` under `[params]`:

````
```toml {file="hugo.toml"}
[params]
  codeLanguage = true
```
````

To show an example in several languages, put the code blocks in `{{< tab "Name" >}}` shortcodes inside `{{< tabs >}}`. See [Code Blocks and Tabs](https://1bl4z3r.github.io/hermit-V2/en/posts/code-blocks/) for examples.

### The `figure` Shortcode

Hermit-V2 extends Hugo's built-in `figure` shortcode to automatically convert local images to WebP format (with a JPG fallback), wrap them in a `<picture>` tag, and support lazy loading. For the full attribute reference and live examples, see [The Figure Shortcode](https://1bl4z3r.github.io/hermit-V2/en/posts/the-figure-shortcode/).

```
{{< figure src="images/photo.jpg" alt="A scenic view" caption="Caption text" loading="lazy" >}}
```

Plain Markdown images, `![A scenic view](images/photo.jpg)`, are resized and converted to WebP too.

**Image source conventions:**

| Source | `src` format | Notes |
|--|-|-|
| `assets/` folder | `images/photo.jpg` | Hugo converts to WebP automatically |
| `static/` folder | `/images/photo.jpg` | Prefix with `/`; no WebP conversion |
| Remote URL | `https://example.com/photo.jpg` | No processing |

**Layout classes** (take effect when page width exceeds 1300px):

| Class | Behaviour |
|-|-|
| _(none)_ | Behaves like a standard Markdown image |
| `big` | Breaks out of the content column width |
| `left` | Floats image left; text wraps around it |
| `right` | Floats image right; text wraps around it |

**Mounting `static/` as an assets directory** (to enable WebP conversion for images stored in `static/`):

```toml
[[module.mounts]]
source = 'assets'
target = 'assets'

[[module.mounts]]
source = 'static/images'
target = 'assets'
```

### MathJax — LaTeX Support

LaTeX is converted to MathML when the site is built, so no math script is loaded in the browser. For a full demo, see the [MathJax Support Demo](https://1bl4z3r.github.io/hermit-V2/en/posts/mathjax-support/).

**Step 1** — Enable Goldmark's passthrough extension so Hugo doesn't mangle LaTeX delimiters:

```toml
[markup]
  [markup.goldmark]
    [markup.goldmark.extensions]
      [markup.goldmark.extensions.passthrough]
        enable = true
        [markup.goldmark.extensions.passthrough.delimiters]
          block  = [['\[', '\]'], ['$$', '$$']]
          inline = [['\(', '\)']]
```

**Step 2** — Enable LaTeX globally or per-page:

```toml
# Site-wide in hugo.toml
[params]
  global_mathjax = true
```

```yaml
# Per-page in front matter

mathjax: true

```

To render LaTeX in the browser with MathJax instead, set `mathjaxLib` to a MathJax build:

```toml
[params]
  mathjaxLib = "https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-chtml.js"
```

### Mermaid — Diagram Support

Mermaid diagrams are rendered natively. Use a fenced code block with `mermaid` as the language identifier:

````
```mermaid
flowchart TD
  A[Start] --> B{Is it working?}
  B -- Yes --> C[Great!]
  B -- No  --> D[Debug]
```
````

The theme loads a fixed version of Mermaid from a CDN. To use another version, or your own copy:

```toml
[params]
  mermaidLib = "https://your-cdn.example.com/mermaid/mermaid.esm.min.mjs"
```

See the [Typography page](https://1bl4z3r.github.io/hermit-V2/en/posts/typography/) for a live diagram example.

## Customisation

### Custom CSS and JS (per-page)

You can load custom CSS and JS on specific pages only — handy for things like a bespoke contact form or a one-off interactive element. See [About Hugo](https://1bl4z3r.github.io/hermit-V2/en/about-hugo/) for a working example.

Declare the files in the page's front matter:

```yaml

custom_css: ["custom_css/contact.css"]
custom_js:  ["custom_js/contact.js"]

```

Place the files in the corresponding `assets` subdirectories:

- `assets/custom_css/<file>.css`
- `assets/custom_js/<file>.js`

If the files are in a subdirectory, include the relative path in the front matter value.

### Site-wide SCSS Overrides

Create `assets/scss/_settings.scss` in your site. It replaces the file of the theme with the same name, and lists only what you change:

```scss
@forward "colors" with (
  $text: #ffffff,
  $html-background: #1b1d23
);
@forward "fonts" with (
  $fonts: (Georgia, serif)
);
@forward "variables";
```

Keep the three lines, in this order. The names and their defaults are in:

| File | Purpose |
|---|---|
| [`_colors.scss`](assets/scss/_colors.scss) | All colour variables |
| [`_fonts.scss`](assets/scss/_fonts.scss) | Font stacks |
| [`_variables.scss`](assets/scss/_variables.scss) | Sizes, spacing and timing |

For your own CSS, create `assets/scss/_userstyles.scss`. It comes last and wins over everything else. Start it with `@use "settings" as *;` to use the variables above.

> **Do you have copies of theme stylesheets?** See [Upgrading](#upgrading).

[Change colours, fonts and sizes](https://1bl4z3r.github.io/hermit-V2/en/posts/explaining-configs/#change-colours-fonts-and-sizes) explains this step by step.

### Icons

Each icon is an SVG file in [`assets/icons`](assets/icons). Put a file in `assets/icons` of your site to add an icon, or to replace one with the same name. Its name can be used for social links. The theme joins all icons into one file, which browsers download once.

Use `currentColor` as the colour in the file, so that the icon gets the colour of the text. An icon with a mistake in it is left out, and Hugo shows a warning with its name.

### Layout Overrides

Any file in your site's `layouts/` directory takes precedence over the theme's equivalent. This lets you customise the theme without forking it, which keeps upgrades painless. Common overrides:

| File | Purpose |
|---|---|
| `layouts/_partials/comments.html` | Swap in a different comment system |
| `layouts/_partials/analytics.html` | Use an analytics platform other than Google Analytics |
| `layouts/_partials/extra-head.html` | Inject HTML into every page's `<head>` |
| `layouts/_partials/extra-foot.html` | Inject HTML just before every closing `</body>` tag |

### Page-specific Footers

Create any of the following partials in `layouts/_partials/` to inject content into the footer of specific page types:

| File | Applies to |
|---|---|
| `index-footer.html` | Homepage / landing page |
| `list-footer.html` | Post list pages |
| `single-footer.html` | Single pages (non-articles) |
| `posts-footer.html` | Individual post/article pages |

## Social Icons

Social links are configured in `hugo.toml` under `[[params.socialLinks]]`. Add one block per platform. The `name` field must exactly match a value from the table below:
```toml
[[params.socialLinks]]
  name = "github"
  url  = "https://github.com/yourusername"

[[params.socialLinks]]
  name = "x"
  url  = "https://x.com/yourhandle"

[[params.socialLinks]]
  name = "email"
  url  = "mailto:you@example.com"
```

| | | | | |
|-|-|-|-|-|
| `email` | `codepen` | `facebook` | `github` | `gitlab` |
| `instagram` | `linkedin` | `slack` | `stackoverflow` | `telegram` |
| `x` | `youtube` | `shutterstock` | `freepik` | `adobestock` |
| `dreamstime` | `dribbble` | `behance` | `123rf` | `paypal` |
| `twitch` | `qq` | `mastodon` | `discord` | `matrix` |
| `etsy` | `tiktok` | `imgur` | `bluesky` | `xmpp` |
| `medium` | `medium_alt` | `pixelfed` | `ko-fi` | `threads` |
| `wechat` | `sourcehut` | `codeberg` | `rss` | `twitter` |

Need an icon that isn't listed? Put its SVG file in `assets/icons` of your site — see [Icons](#icons).

## Site Identity & Favicons

>**Important**: While placing identity files in the `static/` directory is currently supported as a fallback, this behavior will be deprecated in future releases. To take advantage of Hugo's asset pipeline, templating, and full multilingual support, you are strongly urged to place all site identity files in `assets/identity/`

Use a tool like [RealFaviconGenerator](https://realfavicongenerator.net/) to produce your base favicon files, and place them into your site's `assets/identity/` folder. The theme automatically detects these files, applies the necessary Hugo pipes (minification or templating), and securely links them in your site's `<head>`.

#### Required Files & Considerations
Place the following exact filenames in the `assets/identity/` directory for automatic processing:

|File Name                | Dimensions	  | Special Considerations                                                              |
|-------------------------|---------------|-------------------------------------------------------------------------------------|
| `favicon.svg`           | Vector (Any)  | Minified automatically. Serves as the primary icon for modern browsers.             |
| `favicon.ico`           | 48x48px       | Served as-is. Acts as a fallback for legacy browsers.                               |
| `favicon-32x32.png`     | 32x32px       | Served as-is. Standard resolution for desktop browser tabs.                         |
| `favicon-16x16.png`     | 16x16px       | Served as-is. Standard resolution for desktop browser tabs.                         |
| `apple-touch-icon.png`  | 180x180px     | Served as-is. Utilized by iOS devices for home screen shortcuts.                    |
| `icon-monochrome.svg`   | Vector (Any)  | Minified automatically. Injects your site's themeColor for Safari pinned tabs.      |
| `site.webmanifest`      | NA            | Executed as a Hugo template. Generates unique output paths for multilingual sites.  |
| `humans.txt`            | NA            | Executed as a Hugo template. Generates unique output paths for multilingual sites.  |

#### A Note on site.webmanifest Images
The image files required inside your `site.webmanifest` file are not listed in the table above, as their naming and inclusion depend entirely on your per-user configuration.

You should place these supplementary manifest images in your `assets/identity/` folder and ensure the paths declared inside your `site.webmanifest` correctly point to them.

### Post front matter

When you create a new post with `hugo new posts/post-title.md`, Hugo generates a file with
minimal front matter. Here is a more complete example showing the fields Hermit-V2 recognises:
```yaml
---
title: "My First Post"
date: 2025-01-01T09:00:00+00:00
draft: false
description: "A short summary shown on the post list page."
tags: ["hugo", "blogging"]
categories: ["general"]
featuredImg: "images/mountain.jpg"   # picture behind the post, from assets/images
readTime: true       # show estimated reading time for this post
scrolltotop: true    # show scroll-to-top button on this post
mathjax: false       # enable LaTeX rendering on this post
---
```

- Set `draft: true` while you're still writing. Draft posts are hidden in production builds  but visible when running `hugo server -D` locally.
- `description` is shown on the post listing page and used in Open Graph metadata.
- All fields except `title` and `date` are optional. [Settings of one page](https://1bl4z3r.github.io/hermit-V2/en/posts/explaining-configs/#settings-of-one-page) lists every field.

## Managing Content
> **Enhanced Archetypes:** Default archetype templates for both article and non-article pages have been enhanced, providing you with fully populated, ready-to-use front matter right out of the box when using the `hugo new` command.

```bash
# Create a new page
hugo new page-title.md

# Create a new blog post
hugo new posts/post-title.md
```
Regular pages live in `content/`, and blog posts live in `content/posts/`.

## Translations

The theme is built with i18n in mind. Translations for English, Spanish, French, Italian, German, and Simplified Chinese are included in the [staging branch](https://github.com/1bl4z3r/hermit-V2/tree/staging/i18n). They are not part of the theme you install. Copy the file of your language to the `i18n` folder of your site. Without any of these files, the labels are in English.

To add your own language:

1. Create `i18n/<language-code>.toml` — find your RFC 5646 language code [here](https://gist.github.com/msikma/8912e62ed866778ff8cd)
2. Copy the [English translation keys](https://github.com/1bl4z3r/hermit-V2/blob/staging/i18n/en.toml) and translate the `other = "..."` values into your language

## Upgrading

| If you have | Do this |
|---|---|
| Hugo older than `0.170.0` | Update Hugo and install Dart Sass, see [Requirements](#requirements) |
| `_colors.scss`, `_variables.scss` or another theme stylesheet in `assets/scss` | Move your changes to `_settings.scss` and delete the copies, see [Site-wide SCSS Overrides](#site-wide-scss-overrides). Otherwise the build can stop with `Undefined variable` |
| `_userstyles.scss` that uses theme variables | Add `@use "settings" as *;` as the first line |
| A copy of `svg.html` with your own icons | Put each icon in `assets/icons` and delete the copy, see [Icons](#icons) |
| Copies of other theme layouts | Compare them with the new versions. Since Hugo `0.146.0`, `_default` is removed, `partials` is called `_partials` and `shortcodes` is called `_shortcodes`, see the [migration overview](https://gohugo.io/templates/new-templatesystem-overview/) |

These defaults changed. To get the old behaviour back:

| Now | Before |
|---|---|
| Lists of posts are split into pages | `paginate = false` under `[params]` |
| Search covers the first 5,000 characters of each post | `contentLength = 0` under `[params.search]` |
| Preloading only downloads pages, when the visitor points at a link | See [Speculation Rules API](#speculation-rules-api) |

## Contributing

Work on the `staging` branch and open pull requests against it. It has the theme, the demo site and the translations.

Don't edit `main`. It has only the files people need to install the theme, and is updated automatically. On each push to `staging`, a [workflow](https://github.com/1bl4z3r/hermit-V2/blob/staging/.github/workflows/staging-workflow.yml):

1. Builds test sites with only the theme files, on the oldest and newest supported Hugo. Any warning stops it
2. Builds and publishes the demo site
3. Copies the theme files to `main`

To run the first step yourself, in Git Bash on Windows:

```
bash .github/scripts/test-theme.sh
```

It only tests files that Git knows, so run `git add` on new files first. `.github/scripts/theme-files.sh` decides which files go to `main`.

## Sites Using Hermit-V2

There's a community-maintained list of sites built with Hermit-V2 over on the [Wiki](https://github.com/1bl4z3r/hermit-V2/wiki#sites-using-hermit-v2). It's a great place to find inspiration or see how others have extended the theme.

To add, edit, or remove your site from the list, [raise an issue](https://github.com/1bl4z3r/hermit-V2/issues) using the format below.

Copy the block, fill in the details, and paste it as the body of your issue:
```
Add to / Remove from Sites using hermit-V2

**Site Name**
<Name of your site>

**Site URL**
<URL of your site>

**Action**
<Add / Edit / Remove>

**Description** *(required for Add or Edit)*
<A brief description of your site>
```

## Feedback & Issues

Found a bug? A feature that isn't quite working? Have a suggestion? Please [raise an issue](https://github.com/1bl4z3r/hermit-V2/issues) using the format below so the maintainer can understand and act on it quickly.

Copy the block, fill in the details, and paste it as the body of your issue:
```
[BUG/FEEDBACK] - <Brief Title>

**Description**
<Describe the bug or feedback in detail so the maintainer can understand it>

**To Reproduce**
<Step-by-step instructions to reproduce the issue>

**Expected Behaviour**
<What you expected to happen>

**Screenshots** *(optional)*
<Attach any screenshots that help illustrate the problem>

**Hugo Information**
- Hugo version: <output of `hugo version` or `hugo.exe version`>
```

For general feedback and open-ended conversations that don't fit the above, the [Discussions](https://github.com/1bl4z3r/hermit-V2/discussions) section is the right place.

## Acknowledgements

- [normalize.css](https://necolas.github.io/normalize.css/) — [MIT](https://github.com/necolas/normalize.css/blob/master/LICENSE.md)
- [animate.css](https://daneden.github.io/animate.css/) — [MIT](https://github.com/daneden/animate.css/blob/master/LICENSE)
- [feather](https://feathericons.com/) — [MIT](https://github.com/feathericons/feather/blob/master/LICENSE)
- [code-copy.js](assets/js/code-copy.js) — [Tom Spencer](https://www.tomspencer.dev/blog/2018/09/14/click-to-copy-code/)
- [Everyone who has raised an issue](https://github.com/1bl4z3r/hermit-V2/issues?q=)
- [Everyone who has submitted a PR](https://github.com/1bl4z3r/hermit-V2/pulls?q=)