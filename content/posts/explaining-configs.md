---
title: "Explaining Configs"
slug : "explaining-configs"
date: 2023-10-22
draft: false
featuredImg: ""
description : "Set up your site step by step, without programming knowledge. Every Hermit - V2 setting, what it does, and where to read more."
tags: 
  - Demo
pin: true
scrolltotop : true
toc : true
readTime : true
ShowLastmod : true
Lastmod : 2027-01-02
---

This guide explains every setting of Hermit - V2. You don't need to know how to program: you edit a text file, save it, and look at the result.

- **New here?** Follow [Your first site](#your-first-site) from top to bottom.
- **Looking for one feature?** [Features and How to Enable Them]({{< ref "features" >}}) lists them all.
- **Looking for one setting?** Press `Ctrl+F` (`Cmd+F` on a Mac) and type its name.

## Words used in this guide

| Word | Meaning |
|---|---|
| **Hugo** | The program that turns your text files into a website |
| **Theme** | The design of the site. Hermit - V2 is a theme |
| **`hugo.toml`** | The settings file of your whole site. It is in the main folder of your site |
| **Front matter** | The settings of one page, between two `---` lines at the top of its file |
| **Markdown** | A simple way to format text, for example `**bold**`. See [Typography]({{< ref "typography" >}}) |
| **Shortcode** | A short command in your text that inserts something special, such as a gallery |
| **Partial** | A small piece of the theme's design, such as the footer. You only need these to change how the theme itself works |
| **Build** | What Hugo does when it creates the finished website |

## Your first site

### Step 1: Install the programs

You need **Hugo** 0.170.0 or later, **Dart Sass** and **Git**. The [requirements in the README](https://github.com/1bl4z3r/hermit-V2#requirements) explain how to get them.

You may read elsewhere that you need "Hugo Extended". That version no longer exists. Download the normal one.

To check that they work, open a terminal (on Windows: PowerShell) and run:

```sh
hugo env
```

The answer should show the version of Hugo, and a line with `dart-sass`.

### Step 2: Create the site

Run these commands one at a time. Replace `myblog` with the name of your folder.

```sh
hugo new site myblog
cd myblog
git init
git submodule add -b main https://github.com/1bl4z3r/hermit-V2 themes/hermit-v2
```

You now have a folder with these parts:

| Folder or file | What goes in it |
|---|---|
| `hugo.toml` | The settings of your site |
| `content/` | Your pages. Blog posts go in `content/posts/` |
| `assets/images/` | Your pictures. Create this folder yourself |
| `static/` | Files that should be published without changes, such as a PDF |
| `themes/hermit-v2/` | The theme. Don't change files here, or updates become difficult |

### Step 3: Fill in your settings

Open `hugo.toml` in a text editor, replace everything in it with this, and change the texts between quotes:

```toml {file="hugo.toml"}
baseURL = "https://example.com/"
title = "My Blog"
locale = "en-US"
theme = "hermit-v2"
enableRobotsTXT = true

[params]
  description = "Stories about cooking and travel"
  homeSubtitle = "Hello, I'm Alex."
  scrollToTop = true

[params.author]
  name = "Alex"

[[menu.main]]
  name = "Posts"
  url = "posts/"
  weight = 10
```

### Step 4: Write a post

```sh
hugo new posts/my-first-post.md
```

Open `content/posts/my-first-post.md`. The front matter is at the top. Write your text below the second `---`.

New posts are **drafts**, which are not published. When the post is ready, change `draft: true` to `draft: false`.

### Step 5: Look at the result

```sh
hugo server -D
```

Open `http://localhost:1313` in your browser. The page updates each time you save a file. `-D` also shows your drafts. Press `Ctrl+C` in the terminal to stop.

### Step 6: Publish

```sh
hugo --minify
```

The finished website is now in the `public` folder. Upload the contents of that folder to your web host, or let a service do it for you: Hugo has [guides for GitHub Pages, Netlify and others](https://gohugo.io/host-and-deploy/).

## How to write settings

`hugo.toml` uses a format called TOML. Four rules are enough:

1. Text goes between quotes: `title = "My Blog"`.
2. On and off are `true` and `false`, without quotes: `scrollToTop = true`.
3. A list goes between square brackets: `listLayout = ["description", "tags"]`.
4. A line such as `[params]` starts a group. Every setting below it belongs to that group, until the next group starts.

> [!WARNING] Use each group only once
> If your file already has `[params]`, add new settings to it instead of writing `[params]` again. Settings without a group, such as `title`, must be at the very top, above the first group.

A line that starts with `#` is a note to yourself. Hugo ignores it.

In this guide, `[params.search] enable` means: the setting `enable` in the group `[params.search]`.

```toml {file="hugo.toml"}
[params.search]
  enable = true
```

## Site settings

These go at the very top of `hugo.toml`, above the first group.

| Setting | What it does | Example |
|---|---|---|
| `baseURL` | The address of your site, ending with `/`. If it is wrong, links and styles break after publishing | `"https://example.com/"` |
| `title` | The name of your site | `"My Blog"` |
| `theme` | The folder name of the theme in `themes` | `"hermit-v2"` |
| `locale` | The language and region you write in. Browsers, search engines and the RSS feed use it | `"en-US"` |
| `copyright` | The copyright notice in your RSS feed. For the text at the bottom of the page, use `footerCopyright` | `"© Alex"` |
| `enableRobotsTXT` | Creates a `robots.txt` file, which tells search engines what they may visit. Off by default | `true` |
| `enableEmoji` | Turns codes such as `:joy:` into emoji | `true` |
| `hasCJKLanguage` | Turn on if you write in Chinese, Japanese or Korean, so words are counted correctly | `true` |
| `enableGitInfo` | Takes the "last updated" date of each page from Git. Only works if your site is in a Git repository | `true` |

## Home page and menu

| Setting in `[params]` | What it does |
|---|---|
| `homeSubtitle` | The text below the title. Use `\n` for a new line |
| `homeSubtitlePrinter` | `true` shows that text letter by letter. See [Homepage typewriter]({{< ref "page-transitions#homepage-typewriter" >}}) |
| `bgImg` | A background picture for the home page, such as `"images/photo.jpg"` for `assets/images/photo.jpg`. Hugo makes smaller versions for phones. A full address also works |

**Menu.** Each item is a block of its own. Items with a lower `weight` come first. The `url` is the folder or file name in `content`, without `.md`.

```toml {file="hugo.toml"}
[[menu.main]]
  name = "Posts"
  url = "posts/"
  weight = 10

[[menu.main]]
  name = "About"
  url = "about/"
  weight = 20
```

To put an item in a submenu, give the main item an `identifier`, and use that name as the `parent` of the other:

```toml {file="hugo.toml"}
[[menu.main]]
  identifier = "featured"
  name = "Featured"
  url = "posts/"
  weight = 30

[[menu.main]]
  parent = "featured"
  name = "My best post"
  url = "posts/my-best-post/"
```

**Links to your profiles.** Add one block for each. The [list of names](https://github.com/1bl4z3r/hermit-V2#social-icons) shows which icons there are.

```toml {file="hugo.toml"}
[[params.socialLinks]]
  name = "github"
  url = "https://github.com/yourname"
```

*Made by: [`home.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/home.html), [`menu.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_partials/menu.html), [`social-icons.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_partials/social-icons.html)*

## Author

| Setting in `[params.author]` | What it does |
|---|---|
| `name` | Your name, shown on every post |
| `about` | The page about you. For `content/about.md`, write `"about"`. The page must exist, otherwise the build fails |
| `email` | Optional. Added to the RSS feed, where anyone can read it |

If other people write on your site too, see [Guest authors](#guest-authors).

## Colours and look

| Setting in `[params]` | What it does | If you leave it out |
|---|---|---|
| `accentColor` | The colour of links and highlights | Green |
| `themeColor` | The colour of the browser's own bar on phones | `"#494f5c"` |
| `justifyContent` | `true` makes both edges of the text straight, like in a newspaper | Off |
| `usesAnimation` | `false` turns off animations. See [Animations and Page Transitions]({{< ref "page-transitions" >}}) | On |
| `footerCopyright` | Text at the bottom of each page. May contain HTML | Nothing |
| `footerHideThemeName` | `true` removes "Made with Hugo & Hermit-V2" from the bottom | Off |
| `brainMade` | Shows the [BrainMade](https://brainmade.org/) badge on `"posts"`, other pages (`"single"`) or both: `["single", "posts"]` | No badge |
| `legacyLayout` | `true` moves the post details below the text | Off |

Write colours as a code such as `"#018472"`. Search the web for "colour picker" to find the code of a colour.

**Site icon.** The small picture in the browser tab. Put a square picture called `favicon.svg` in `assets/identity`. [Site Identity & Favicons](https://github.com/1bl4z3r/hermit-V2#site-identity--favicons) lists the other sizes, for phones and older browsers.

**More colours, fonts and sizes.** See [Change colours, fonts and sizes](#change-colours-fonts-and-sizes).

## Lists of posts

See [Post Lists]({{< ref "post-lists" >}}) for examples of all of these.

| Setting | What it does |
|---|---|
| `[params] listLayout` | What each post shows in lists: `"description"`, `"tags"` and `"categories"`. Add `"legacy"` to group the list of tags by year |
| `[params] paginate` | Long lists of posts are split into pages. `false` turns this off, `true` also splits the overview of all tags. See [Pagination]({{< ref "post-lists#pagination" >}}) |
| `[pagination] pagerSize` | The number of posts on each page. Hugo uses 10 if you leave it out |
| `[params] pinned` | The title above pinned posts, such as `"Pinned Posts"`. See [Pinned posts]({{< ref "post-lists#pinned-posts" >}}) |
| `[params] pinnedSVGname` | The icon in front of pinned posts: the name of a file in `assets/icons` |
| `[params] tagSymbol` | The symbol in front of tags. Normally `#` |
| `[params] categorySymbol` | The symbol in front of categories. Normally `⊲` |
| `[taxonomies]` | Turns on tags and categories. See [Enable categories]({{< ref "post-lists#enable-categories" >}}) |

*Made by: [`list.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/list.html), [`taxonomy.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/taxonomy.html), [`pagination.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_partials/pagination.html)*

## Reading a post

| Setting | What it does | Read more |
|---|---|---|
| `[params] readingProgress` | A bar at the top that fills while you scroll | [Progress bar]({{< ref "reading-features#progress-bar" >}}) |
| `[params] scrollToTop` | A button back to the top. Also needs `scrolltotop: true` in the post | [The New Scroll]({{< ref "the-new-scroll" >}}) |
| `[params] shareSocial` | A menu to share the page | |
| `[params.pages] relatedPosts` | Links to similar posts below the text | [Related posts]({{< ref "reading-features#related-posts" >}}) |
| `[params.pages] readTimeSeparator` | The text between the word count and the reading time | [Reading time]({{< ref "reading-features#reading-time" >}}) |
| `[params.pages] lastUpdatedOn` | The text in front of the "last updated" date | [Last modified date](#last-modified-date) |
| `[params.pages] LastmodOpen`, `LastmodClose` | The symbols around that date. Normally `[` and `]` | |
| `[params] gitUrl` | The start of the address of a change in your repository, such as `"https://github.com/you/site/commit/"`. Needs `enableGitInfo` | |

## Search

| Setting in `[params.search]` | What it does |
|---|---|
| `enable` | `true` adds a search button. Readers can also press `/` or `Ctrl+K` |
| `contentLength` | How many characters of each post can be searched. `5000` if you leave it out, which is about 800 words. `0` means all |

Read more in [Site Search]({{< ref "search" >}}).

*Made by: [`search.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_partials/search.html), [`search-index.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_partials/search-index.html)*

## Pictures

Put your pictures in `assets/images`. Hugo then makes smaller copies of them in the WebP format, so phones download less. You can also keep a picture next to its post: make a folder for the post, name the text `index.md`, and put the picture beside it.

There are three ways to show a picture:

| You want | Write | Read more |
|---|---|---|
| Just a picture | `![A red bicycle](images/bicycle.jpg)` | [Markdown images]({{< ref "the-figure-shortcode#markdown-images" >}}) |
| A caption, a size, or text beside it | The `figure` shortcode | [The "figure" Shortcode]({{< ref "the-figure-shortcode" >}}) |
| Several pictures together | The `gallery` shortcode | [Image Gallery Shortcode]({{< ref "image-gallery-shortcode" >}}) |

The text between `[` and `]` describes the picture. Screen readers read it aloud and search engines use it, so always fill it in.

| Setting in `[params.figure]` | What it does |
|---|---|
| `placeholder` | What is shown while a picture loads: `"blur"` (default), `"color"` or `"none"` |
| `zoom` | `true` opens every figure in full size when selected. Needs galleries to be on |
| `widths` | The sizes Hugo makes of each picture, in pixels. Normally `[480, 768, 1200, 1600]` |

| Setting in `[params.gallery]` | What it does |
|---|---|
| `enable` | `true` turns galleries on |
| `layout` | `"grid"` (default), `"justified"`, `"carousel"` or `"masonry"` |
| `thumbnail` | The size of the small pictures. Normally `"300"` |
| `captions` | When captions show: `"hover"` (default), `"always"` or `"none"` |
| `lightboxSize` | The longest side of the full-size picture. Normally `2048` |
| `download`, `share` | `false` removes that button from the full-size view |

Two settings of Hugo itself control the quality of all pictures:

| Setting | What it does |
|---|---|
| `[imaging] resampleFilter` | `"lanczos"` gives sharper pictures than Hugo's default, `"box"`, but takes longer to build |
| `[imaging.webp] method` | A number from `0` to `6`. Higher compresses better and takes longer. Normally `2` |

*Made by: [`figure.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_partials/figure.html), [`gallery.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_shortcodes/gallery.html), [`render-image.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_markup/render-image.html)*

## Notes, code and formulas

| You want | How | Read more |
|---|---|---|
| A note or warning | `> [!NOTE]`, or the `admonition` shortcode | [Notes in plain Markdown]({{< ref "admonition-shortcode#notes-in-plain-markdown" >}}) |
| Code with a file name, or in tabs | `{file="name"}`, or the `tabs` shortcode | [Code Blocks and Tabs]({{< ref "code-blocks" >}}) |
| A formula | LaTeX between `$$` signs | [MathJax Support Demo]({{< ref "mathjax-support" >}}) |
| A diagram | A code block with the language `mermaid` | [Typography]({{< ref "typography" >}}) |

| Setting | What it does |
|---|---|
| `[params] code_copy_button` | `false` removes the copy button from code. On by default |
| `[params] codeLanguage` | `true` shows the language above code |
| `[params] global_mathjax` | `true` allows formulas on every page, instead of only pages with `mathjax: true` |
| `[params] mathjaxLib` | The theme uses a fixed version of MathJax. Only needed to draw formulas in the browser with MathJax, instead of while building |
| `[params] mermaidLib` | The theme uses a fixed version of Mermaid. Only needed for another version or place |
| `[markup.highlight] codeFences` | `true` colours code |
| `[markup.highlight] noClasses` | Keep this `false`, so that code uses the colours of the theme |
| `[markup.goldmark.renderer] unsafe` | `true` allows HTML in your Markdown. Only turn it on if you trust everyone who writes on your site |

`mathjaxLib` and `mermaidLib` accept a full address, a file in `static` (`"/js/library.js"`, starting with `/`) or a file in `assets` (`"js/library.js"`).

*Made by: [`admonition.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_shortcodes/admonition.html), [`render-blockquote.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_markup/render-blockquote.html), [`render-codeblock.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_markup/render-codeblock.html), [`render-passthrough.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_markup/render-passthrough.html)*

## Search engines and sharing

Most of this works without any setting. For every page, the theme creates a title with the name of your site (`My post | My site`), a description, a preview for social media, a sitemap entry, links to translations, and structured data that explains to search engines what the page is.

What you can do to help:

1. Write a `description` for every post. One or two sentences are enough.
2. Add a picture to `images`. It is shown when someone shares the post. See [Image for social media]({{< ref "post-with-featured-image#image-for-social-media" >}}).
3. Describe your pictures, as explained in [Pictures](#pictures).
4. After publishing, add your site to [Google Search Console](https://search.google.com/search-console). Your sitemap is at `sitemap.xml`.

| Setting in `[params]` | What it does |
|---|---|
| `description` | Describes your site. Used for pages without a description of their own |
| `images` | The picture for shared pages that have none: `["images/share.jpg"]`. It is also the background of the home page if there is no `bgImg` |
| `siteNoIndex` | `true` asks search engines to ignore the **whole** site. Useful while you are still building it |
| `noIndexPages` | The **titles** of pages to keep out of search engines. Useful for pages that Hugo creates, such as `["Tags"]` |
| `allowRobots` | For experts: the instruction for normal pages. Normally `"index, follow, max-image-preview:large"` |
| `denyRobots` | For experts: the instruction for hidden pages. Normally `"noindex, nofollow, noarchive"` |
| `humansTxt` | `true` creates a [humans.txt](https://humanstxt.org/) file about who made the site |
| `[params.schema] publisherType` | Who publishes the site: `"Organization"` (default) or `"Person"` |
| `[params.social] twitter` | Your name on X, added to previews there |

To hide a single page, set `noIndex: true` in its front matter. The page also disappears from the sitemap and from the search of your site. Check the result with `hugo --minify`: a hidden page contains the word `noindex`.

> [!NOTE]
> Hiding a page does not protect it. Anyone with the address can still open it.

*Made by: [`site-meta.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_partials/site-meta.html) (description, translations), [`webschema.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_partials/webschema.html) (structured data), [`structure-extra.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_partials/structure-extra.html) (social media), [`sitemap.xml`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/sitemap.xml), [`robots.txt`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/robots.txt)*

## Comments, statistics and RSS

| Setting | What it does |
|---|---|
| `[services.disqus] shortname` | Shows [Disqus](https://disqus.com/) comments below posts |
| `[services.googleAnalytics] id` | Counts visitors with Google Analytics. The code starts with `G-` |
| `[services.rss] limit` | How many posts the RSS feed contains |
| `[params] googleTagManager` | Your [Google Tag Manager](https://tagmanager.google.com/) code, such as `"GTM-XXXXXXXX"` |

Disqus and Google load files from other companies, which slows pages down. In many countries you must also ask visitors for permission first.

*Made by: [`comments.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_partials/comments.html), [`analytics.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_partials/analytics.html), [`rss.xml`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/rss.xml)*

## Dates

To change how dates look, write the date **January 2, 2006** and the time **15:04** the way you want to see them. Hugo copies the pattern. It must be exactly that date.

| You write | You get |
|---|---|
| `"Jan 2, 2006"` | Oct 22, 2023 |
| `"2 January 2006"` | 22 October 2023 |
| `"02/01/2006"` | 22/10/2023 |

| Setting in `[params.dateform]` | Where it is used | If you leave it out |
|---|---|---|
| `LongDate` | Above the title of a post | `"Jan 2, 2006"` |
| `ShortDate` | Lists of posts | `"Jan 2"` |
| `NumDateLong` | The details of a post | `"2006-01-02 15:04 -0700"` |
| `NumDateShort` | The date of a Git change | `"2006-01-02"` |
| `CopyrightDate` | The bottom of the page | `"2006"` |

## Several languages

Skip this if your site has one language. Otherwise, add a block for each language:

```toml {file="hugo.toml"}
defaultContentLanguage = "en"
defaultContentLanguageInSubdir = true

[languages]
  [languages.en]
    title = "My Blog"
    locale = "en-US"
    label = "English"
    weight = 1
  [languages.fr]
    title = "Mon blog"
    locale = "fr"
    label = "Français"
    weight = 2
    [languages.fr.params]
      homeSubtitle = "Bonjour !"
```

| Setting | What it does |
|---|---|
| `defaultContentLanguage` | The main language |
| `defaultContentLanguageInSubdir` | `true` puts the main language in a folder too, such as `/en/` |
| `locale` | The language and region for browsers and search engines |
| `label` | The name of the language |
| `direction` | `"rtl"` for languages written from right to left |
| `weight` | The order of the languages |

To translate a post, add the language to the file name: `my-post.md` and `my-post.fr.md`. Search engines are told that the two belong together.

Words such as "Older" and "Newer" come from the [`i18n` files](https://github.com/1bl4z3r/hermit-V2/tree/staging/i18n). They are not part of the theme you install, so copy the ones you need to the `i18n` folder of your site. Without them, these words are in English.

## Loading pages in advance

The browser can load a page before the visitor opens it, so that it appears at once. To turn it on:

```toml {file="hugo.toml"}
[params.speculation]
  enableSpeculation = true
```

That is enough. Pages are then only downloaded, and only when the visitor points at their link, which uses little data. To change this for a part of the site, use the settings below.

[Speculation Rules API]({{< ref "speculation-rules-api" >}}) explains each part. There are two kinds of values:

- **What to load:** `"prefetch"`, the default, only downloads the page, `"prerender"` also prepares it in the background, and `"false"` turns it off.
- **When to load it** (the names with `Eagerness`): `"immediate"`, `"eager"`, `"moderate"` (when pointing at the link, the default) or `"conservative"` (when pressing it).

| Setting in `[params.speculation]` | Applies to |
|---|---|
| `headerLinks`, `headerEagerness` | The menu |
| `articles`, `articleEagerness` | The newest posts |
| `articleCount` | How many of the newest posts |
| `articleCAEagerness` | All other posts |
| `articleFolder` | The folder with your posts. Normally `"posts"` |
| `pinnedArticle`, `pinnedArticleEagerness` | Pinned posts |
| `taxonomies`, `taxonomyEagerness` | The newest items on tag and category pages |
| `taxonomyCount` | How many of those |
| `taxonomyCAEagerness` | All other links on those pages |
| `sameOrigin`, `sameOriginEagerness` | Links to your own pages inside a post |
| `crossOrigin`, `crossOriginEagerness` | Links to other websites. `crossOrigin` is `true` or `false`, and off by default |

Loading more in advance makes your site feel faster, but uses more of your visitors' data.

*Made by: [`speculation-rules.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_partials/speculation-rules.html)*

## Settings of one page

These go in the front matter, at the top of the page's file. Front matter uses a colon instead of an equals sign:

```yaml {file="content/posts/my-first-post.md"}
---
title: "My first post"
date: 2027-01-02
draft: false
description: "Why I started this blog."
tags:
  - personal
images:
  - images/desk.jpg
toc: true
---

Your text starts here.
```

Only `title` and `date` are really needed.

### Basics

| Setting | What it does |
|---|---|
| `title` | The title of the page |
| `date` | The date of the page. Hugo does not publish pages with a date in the future |
| `draft` | `true` keeps the page out of the published site |
| `description` | A short summary for lists, search engines and shared links |
| `slug` | The last part of the address. `slug: "hello"` gives `/posts/hello/` |
| `tags`, `categories` | Groups the page belongs to |
| `author`, `authorLink` | Who wrote it. See [Guest authors](#guest-authors) |
| `ShowLastmod`, `Lastmod` | Shows when the page was updated. See [Last modified date](#last-modified-date) |

### Pictures of the page

| Setting | What it does |
|---|---|
| `featuredImg` | A picture behind the text. See [Post With Featured Image]({{< ref "post-with-featured-image" >}}) |
| `ImgCopyright` | The credit for that picture |
| `images` | The pictures for shared links |

### Features

| Setting | What it does |
|---|---|
| `toc` | `true` adds a [table of contents]({{< ref "reading-features#table-of-contents" >}}), in windows at least 1300 pixels wide |
| `readTime` | `true` shows the [reading time]({{< ref "reading-features#reading-time" >}}) |
| `readingProgress` | `false` hides the progress bar on this page |
| `scrolltotop` | `true` shows the [scroll to top button]({{< ref "the-new-scroll" >}}). Also needs `scrollToTop` in `hugo.toml` |
| `pin` | `true` keeps the post at the top of the list. See [Pinned posts]({{< ref "post-lists#pinned-posts" >}}) |
| `series`, `seriesPart` | Connects posts that belong together. See [Post Series]({{< ref "post-series" >}}) |
| `mathjax` | `true` allows [formulas]({{< ref "mathjax-support" >}}) on this page |
| `comments` | `true` shows comments on a page outside `posts`. Posts always show them if Disqus is on |

### Being found

| Setting | What it does |
|---|---|
| `noIndex` | `true` keeps the page out of search engines, the sitemap and your own search |
| `search` | `false` only keeps it out of your own [search]({{< ref "search" >}}) |
| `robots` | `false` tells search engines not to visit the page, in `robots.txt`, and removes it from the sitemap. To remove a page from their results, use `noIndex` instead and leave this out: they have to visit the page to see it |
| `keywords` | Words for the structured data. Your tags are used if you leave it out |

### For people who know CSS or JavaScript

| Setting | What it does |
|---|---|
| `custom_css` | Styles for this page only, from `assets/custom_css`: `["custom_css/contact.css"]` |
| `custom_js` | Scripts for this page only, from `assets/custom_js`: `["custom_js/contact.js"]` |
| `print` | `true` adds `assets/custom_css/print.scss` when the page is printed. You create that file yourself |

## Last modified date

To show when a post was updated, add both of these to its front matter:

```yaml
---
date: 2026-05-01
ShowLastmod: true
Lastmod: 2027-01-02
---
```

`Lastmod` must be different from `date`, otherwise the build stops with an error.

If your site is in a Git repository, you can set `enableGitInfo = true` and `gitUrl` in `hugo.toml` instead. The theme then shows a link to the last change.

## Guest authors

1. Create a page about the author, such as `content/maria.md`.
2. Add the author to the front matter of the post:

```yaml
---
author: "Maria"
authorLink: "maria"
---
```

Without `authorLink`, the name links to the page in `[params.author] about`. Without `author`, the post shows your own name.

## When something goes wrong

| Problem | Solution |
|---|---|
| `hugo env` shows `extended` | Your Hugo is too old. [Install the newest version](https://gohugo.io/installation/) |
| `Dart Sass not found` | Install Dart Sass, see [step 1](#step-1-install-the-programs). Then close the terminal and open a new one |
| The post doesn't show | Check that `draft` is `false` and the `date` is not in the future |
| The site has no colours or layout after publishing | `baseURL` must be the exact address of your site, including `https://` and the last `/` |
| `This site has no icon yet` | This is only a reminder. Add a [site icon](#colours-and-look) |
| `Undefined variable` | You have an old copy of a theme file in `assets/scss`. See [If you have a copy of a theme file](#if-you-have-a-copy-of-a-theme-file) |
| `This variable was not declared with !default` | A name in `_settings.scss` is spelled wrong, or belongs in another of the three groups |
| `Icon ... was left out` | An SVG file in `assets/icons` has a mistake in it. Export it again from the program it was made with |
| A setting does nothing | Check that it is in the right group, and that upper and lower case are the same as in this guide |
| `REF_NOT_FOUND`, or a page that could not be found | A link or `authorLink` points to a page that doesn't exist |
| An image `could not be found` | The path starts inside `assets`. For `assets/images/a.jpg`, write `images/a.jpg` |

Still stuck? [Open an issue](https://github.com/1bl4z3r/hermit-V2/issues) and include the message you see and the answer of `hugo version`.

## Change colours, fonts and sizes

For one accent colour, `accentColor` in `hugo.toml` is enough. To change more, create one file in your site. You don't copy or edit anything of the theme.

1. In the folder of your site, create the folders `assets` and `scss`, if they don't exist.
2. In `assets/scss`, create a file called `_settings.scss`. The name must be exact, with the `_`.
3. Put this in it:

```scss {file="assets/scss/_settings.scss"}
@forward "colors" with (
  $text: #ffffff,
  $html-background: #1b1d23
);
@forward "fonts";
@forward "variables";
```

This example makes the text white and the background almost black. Save the file, and the site changes at once if `hugo server` is running.

### How to write it

- The three lines with `@forward` must all be there, in this order.
- The changes for a file go between `with (` and `);`. Each is a name, a colon and a value.
- Put a comma after each change, except the last one.
- Without changes, a line is only `@forward "fonts";`.

Changes to all three look like this:

```scss {file="assets/scss/_settings.scss"}
@forward "colors" with (
  $text: #ffffff
);
@forward "fonts" with (
  $fonts: (Georgia, serif)
);
@forward "variables" with (
  $html-line-height: 1.8,
  $search-width: 800px
);
```

A font name list contains commas, so it needs its own brackets.

### Which names you can use

| File | Contains | Examples |
|---|---|---|
| [`colors`](https://github.com/1bl4z3r/hermit-V2/blob/staging/assets/scss/_colors.scss) | All colours | `$text`, `$html-background`, `$site-header-background`, `$code-background` |
| [`fonts`](https://github.com/1bl4z3r/hermit-V2/blob/staging/assets/scss/_fonts.scss) | The fonts of text and code | `$fonts`, `$code-fonts` |
| [`variables`](https://github.com/1bl4z3r/hermit-V2/blob/staging/assets/scss/_variables.scss) | Sizes, spacing and speed | `$html-line-height`, `$page-transition-distance` |

Open a file to see all names and their normal values. Many colours are based on others: a new `$arsenic` changes the menu bar, the mobile menu and the search window together. You only list what you change, so you keep getting improvements when you update the theme.

### Your own styles

If you know CSS, put your own rules in `assets/scss/_userstyles.scss`. They win over the rules of the theme. To use the colours of the theme in them, start the file with `@use "settings" as *;`:

```scss {file="assets/scss/_userstyles.scss"}
@use "settings" as *;

.content h2 {
  border-bottom: 1px solid $accent;
}
```

### If you have a copy of a theme file

Before Hermit - V2 used Sass modules, you copied `_colors.scss` or `_variables.scss` and edited the copy. Old copies stop the build with `Undefined variable`. Move the lines you changed to `_settings.scss`, as above, and delete the copies.

## Changing how the theme works

You can replace any part of the theme without editing the theme itself. Copy a file from `themes/hermit-v2/layouts` to the same place in the `layouts` folder of your site, and edit the copy. Hugo uses your copy, and your changes survive updates.

| To change | Copy |
|---|---|
| The comment system | [`_partials/comments.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_partials/comments.html) |
| The sharing menu | [`_partials/social-share.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_partials/social-share.html) |
| The bottom of the page | [`_partials/footer.html`](https://github.com/1bl4z3r/hermit-V2/blob/staging/layouts/_partials/footer.html) |

**Icons.** Each icon is a file in [`assets/icons`](https://github.com/1bl4z3r/hermit-V2/blob/staging/assets/icons). To add one, put an SVG file in `assets/icons` of your site. The name of the file is the name of the icon, so `assets/icons/signal.svg` is used by a social link with `name = "signal"`. A file with the name of an existing icon replaces it. Use `currentColor` as the colour in the file, so that the icon gets the colour of the text.

To add something to every page, create `layouts/_partials/extra-head.html` (for the `<head>`) or `layouts/_partials/extra-foot.html` (just before the end of the page).

These articles also explain how a feature is made:

- [The New Scroll]({{< ref "the-new-scroll" >}}): the icon, HTML and CSS of a button
- [Animations and Page Transitions]({{< ref "page-transitions" >}}): the movement between pages
- [Image Gallery Shortcode]({{< ref "image-gallery-shortcode" >}}): galleries and their colours
- [Speculation Rules API]({{< ref "speculation-rules-api" >}}): loading pages in advance
- [MathJax Support Demo]({{< ref "mathjax-support" >}}): formulas
