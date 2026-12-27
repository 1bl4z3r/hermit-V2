---
title: "Explaining Configs"
slug : "explaining-configs"
date: 2023-10-22
draft: false
featuredImg: ""
description : "The Hitchhiker's Guide to Hermit - V2 Configuration"
tags: 
  - Demo
pin: true
scrolltotop : true
toc : true
readTime : true
ShowLastmod : true
Lastmod : 2026-12-27
---
> Looking for one feature? [Features and How to Enable Them]({{< ref "features" >}}) lists them all, with links to examples.

## Configuration in `hugo.toml`

`hugo.toml` represents Global configuration for Hermit - V2. It is indicative on the changes to make the theme tailored to your personal preferences.

`baseURL` : The absolute URL (protocol, host, path, and trailing slash) of your published site.
- `locale` : A language tag as defined by RFC 5646. This value is used to populate:
	- The `<language>` element in the internal RSS template
	- The lang attribute of the `<html>` element in the internal alias template
- `title` - Title of the Site
- `theme` - Sets all layouts to be from the instaled theme (Use "hermit-v2" to adapt hermit-v2's theme)
- `enableRobotsTXT` - Enables robots.txt generation using [template](https://github.com/1bl4z3r/hermit-V2/blob/main/layouts/robots.txt). By default, set to `false`.
- `enableGitInfo` : Enable .GitInfo object for each page (if the Hugo site is versioned by Git). This will then update the Lastmod parameter for each page using the last git commit date for that content file.
  > Side-effect : Affects `.Lastmod` parameter in Pages

- `hasCJKLanguage` : If Chinese/Japanese/Korean is your main content language, enable this to make wordCount works right.
- `markup.highlight.codeFences` : Set to true to enable syntax highlighting in code fences with a language tag in markdown.
- `markup.highlight.noClasses` : Set to `false` to use CSS classes to format your highlighted code.
- `services.rss.limit` : Maximum number of items in the RSS feed.
- `pagination.pagerSize` : Number of posts or tags on each page of a list, when `paginate` is on. Hugo's default is 10.
- `copyright` : This message is only used by the RSS template.
- `enableEmoji` : Enables shorthand emojis in content files. [Info](https://gohugo.io/functions/emojify/)
- `[services]`
	- `[services.disqus] shortname` : To enable Disqus.
	- `[services.googleAnalytics] id` : Enter Google Analytics UA code to invoke inbuilt Google Analytics.
- `[params.author]`
	- `name` : Name of Site-wide or default author.
	- `about` : Name of the about page of the Site-wide or default author.
- `[taxonomies]`
	- `tag = "tags"` : Allows to specify taxonomy to be shown as tags
	- `category = "categories"` : Allows to specify taxonomy to be shown as categories. This is disabled by default
- `[params]`
	- `description` : Put in default description for meta description.
	- `images` : Used to display image for site, when sharing the page as link to social media (like Twitter)
	- `themeColor`: Populates theme color meta and various elements of the site. If not present, `#494f5c` will be used.
	- `accentColor`: Populates accent color for various elements of the site. If not present, it will use declarations in **/themes/hermit-V2/assets/scss/_colors.scss**.
	- `homeSubtitle` : Displays subtitle in Homepage.
	- `footerCopyright` : Custom copyright for footer.
	- `bgImg` : Homepage background-image URL.
	- `gitUrl` : Prefix of link to the git commit detail page. GitInfo must be enabled.
	- `justifyContent` : Set "text-align: justify" to `.content`. Toggling this option needs to rebuild SCSS, requires Dart Sass.
	- `code_copy_button` : Turn on/off the code-copy-button for code-fields.
	- `homeSubtitlePrinter` : Allows homeSubtitle to be shown with printer animation effect.
	- `scrollToTop` : Enables Scroll to Top button Site wide.
	- `global_mathjax` : Enable global_mathjax to true, if you want LaTeX support sitewide (if you have technical page)
	- `legacyLayout` : Enables legacy layout (where post info is below content)
	- `shareSocial` : Enables Social sharing links to share pages to social media.
	- `googleTagManager` : Enables scripts for [Google Tag Manager](https://tagmanager.google.com/)
	- `tagSymbol` : Specify a symbol for Tags. Default is `#`
	- `categorySymbol` : Specify a symbol for Categories. Default is `⊲`
	- `pinned` : Display the name of 'Pinned Posts'. If none provided, there is no separate section, and pinned posts are listed with the others. See [Post Lists]({{< ref "post-lists" >}})
	- `pinnedSVGname` : Specify what icon should be displayed before a pinned post. The icon must be present in `svg.html`
	- `listLayout` : Control what rendering to be shown in various list view
		- `legacy` - Display legacy view, where Tags and Categories are grouped by date. Else Tags and Categories are sorted by number of posts/articles with each tag/category is descending order.
		- `description` - To show/hide posts' description in list view
		- `tags` - To show/hide posts' tags in list view
		- `categories` - To show/hide posts' categories in list view
	- `brainMade` : Shows a badge 'BrainMade' on Posts and/or Single pages. Configurable by specifying where badge is to be shown. Read more: [brainmade.org](https://brainmade.org/)
	- `humansTxt` : Configure if humans.txt is enabled for the site or not
	- `denyRobots` : Specify what directives to follow when denying crawlers. Default is **noindex, nofollow, noarchive**
	- `allowRobots` : Specify what directives to follow when allowing crawlers. Default is **index, follow**
	- `siteNoIndex` : When set to true, whole site will have ___noindex, nofollow, noarchive___ (unless specified by `denyRobots`) added to robots meta tag. Else, robots tag will have ___index, follow___ (unless specified by `allowRobots`) applied to whole site
	- `noIndexPages` : Specify on which pages crawlers will be denied. Pages specified will have ___noindex, nofollow, noarchive___ (unless specified by `denyRobots` added to robots meta tag. Use **Page title** to select pages. Useful for the pages generated by Hugo. (Eg. for [List of Tags]({{<ref "/tags">}}), use ___Tags___)
	- `footerHideThemeName` : When set to true, links to Hugo and Hermit-V2 would be removed from footer section
	- `usesAnimation` : When set to false, animations are disabled site-wide, including the transitions between pages. See [Animations and Page Transitions]({{< ref "page-transitions" >}})
	- `paginate` : When set to true, long post and tag lists are split into pages. See [Post Lists]({{< ref "post-lists#pagination" >}})
	- `readingProgress` : When set to true, posts show a thin bar at the top that fills while scrolling. It is CSS only, and hidden in browsers without support. See [Reading Features]({{< ref "reading-features" >}})
	- `codeLanguage` : When set to true, the language is shown above code blocks. See [Code Blocks and Tabs]({{< ref "code-blocks" >}})
	- `mathjaxLib` : LaTeX is rendered at build time by default. Set this to a MathJax library, such as `https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js`, to render it in the browser instead
		- If library is in `/assets` folder, use `<FOLDER (if any)/<Library_Name.js>`
		- If library is in `/static` folder, use `/<FOLDER (if any)/<Library_Name.js>`. Notice leading "/"
		- If you have different CDN or site, use the absolute URL
	- `mermaidLib` : Provides Mermaid library to the theme. If not provided, `https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.esm.min.mjs` will be used
		- If library is in `/assets` folder, use `<FOLDER (if any)/<Library_Name.js>`
		- If library is in `/static` folder, use `/<FOLDER (if any)/<Library_Name.js>`. Notice leading "/"
		- If you have different CDN or site, use the absolute URL
	- `params.pages` : Holds configuration items for pages.
		- `readTimeSeparator` : Specifies Separator between wordCount and readTime.
		- `LastmodOpen` : Specify the symbol for opening of **Last Modified** section. Defaults to **"["**
		- `LastmodClose` : Specify the symbol for closing of **Last Modified** section. Defaults to **"]"**
		- `lastUpdatedOn` : Show what should be shown in section of Last Modified. Defaults to **"Last updated on: "**
		- `relatedPosts` : Add a related content section to all single posts page.
	- `[params.search]` Refer to [Site Search]({{< ref "search" >}})
		- `enable` : Set to `true` to add a search button to the header and homepage. `/` and `Ctrl+K` open it too.
		- `contentLength` : Number of characters of each post to search. Defaults to `0`, which searches everything.
	- `[params.gallery]` Refer to [Image Gallery Shortcode]({{< ref "image-gallery-shortcode" >}})
  		- `enable` : Set to `true` to activate the image gallery shortcode functionality site-wide.
  		- `thumbnail` : Size (in pixels) of the thumbnails, or their height in justified and carousel galleries. Defaults to "300".
		- `layout` : Defines what would be default gallery layout sitewide. Defaults to "grid". Layout can be "grid", "justified", "carousel" or "masonry"; and can be changed on per gallery-shortcode basis.
		- `captions` : When captions are shown on thumbnails: "hover", "always" or "none". Defaults to "hover".
		- `lightboxSize` : Longest side (in pixels) of the image shown in the lightbox. Defaults to 2048.
		- `download` / `share` : Set to `false` to remove the download or copy link button from the lightbox.
	- `[params.figure]` Refer to [The "figure" Shortcode]({{< ref "the-figure-shortcode" >}})
		- `placeholder` : Shown while an image loads: "blur", "color" or "none". Defaults to "blur".
		- `zoom` : Set to `true` to open every figure in the lightbox when clicked. Needs `[params.gallery]` to be enabled.
		- `widths` : Widths (in pixels) generated for images in `assets`.
	- `[params.schema]`
		- `publisherType` : Who publishes the site, for search engines: "Organization" (default) or "Person".
	- `[params.dateform]` These parameters accept Go's time formatting strings. Refer to Hugo's `dateFormat` function documentation for more examples on how to format these strings.
		- `LongDate`: Used for displaying a full, human-readable date, typically including the month name, day, and year (e.g., "Jan 2, 2006"). Primarily used on single post pages in the header for the publication date. Defaults to `"Jan 2, 2006"`.
		- `ShortDate`: Used for a concise date representation, typically month and day (e.g., "Jan 2"). Used in list views (blog index, tag/category lists). Defaults to `"Jan 2"`.
		- `NumDateShort`: Used for a short, numerical date format (e.g., "2006-01-02"). Used for Git commit author dates in post metadata. Defaults to `"2006-01-02"`.
		- `NumDateLong`: Used for a numerical date and time format, including timezone (e.g., "2006-01-02 15:04 -0700"). Used for the main post date/time and last modified date/time in post metadata. Defaults to `"2006-01-02 15:04 -0700"`.
		- `CopyrightDate` : Used for configuring the date format for Copyright in footer. Defaults to format `2006`, shows year.
	- `[params.speculation]`	: [Explanation]({{< relref "speculation-rules-api.md" >}}) 
		- `enableSpeculation`	: Enables the Speculation script for the site. If disabled below variables are not to be considered
		- `headerLinks`			: Enables the Speculation script for the header links with the provided type of Speculation (Options are prefetch, prerender, false). These are specified in `Menus` section in hugo.toml
		- `headerEagerness`		: Specify the eagerness of `Menu` links. If headerLinks = false, this variable is not to be considered. (Options are immediate, eager, moderate, conservative). Default : eager
		- `taxonomies`			: Enables the Speculation script for the site taxonomies (/tags /categories) with the provided type of Speculation (Options are prefetch, prerender, false)
		- `taxonomyCount`		: Number of articles in each Tag or categories to be prefetched or prerendered. If taxonomies = false, this variable is not to be considered
		- `taxonomyEagerness`	: Specify the eagerness of articles in each Tag or categories. If taxonomies = false, this variable is not to be considered. (Options are immediate, eager, moderate, conservative). Default : eager
		- `taxonomyCAEagerness`	: Specify the catch all eagerness of articles in each Tag or categories which are beyond the taxonomyCount. If taxonomies = false, this variable is not to be considered. (Options are immediate, eager, moderate, conservative). Default : conservative
		- `articles`			: Enables the Speculation script for the article pages with the provided type of Speculation (Options are prefetch, prerender, false)	
		- `articleFolder`		: Specify the custom folder for article pages (default : posts). If articles = false, this variable is not to be considered
		- `articleCount`		: Number of article pages to be prefetched or prerendered. If articles = false, this variable is not to be considered
		- `articleEagerness`	: Specify the eagerness of article pages. If articles = false, this variable is not to be considered. (Options are immediate, eager, moderate, conservative). Default : eager
		- `articleCAEagerness`	: Specify the catch all eagerness of articles which are beyond the articleCount. If articles = false, this variable is not to be considered. (Options are immediate, eager, moderate, conservative). Default : conservative
		- `pinnedArticle`		: Enables the Speculation script for the pinned articles.
		- `pinnedArticleEagerness` : Specify the eagerness of pinned articles. If pinnedArticle = false, this variable is not to be considered.
		- `crossOrigin`			: Enables the Speculation script for the offsite links. Use Prefetch only. (Options are true, false). Default is false
		- `crossOriginEagerness`: Specify the eagerness of Cross Origin links. If crossOrigin = false, this variable is not to be considered. (Options are immediate, eager, moderate, conservative). Default : conservative
		- `sameOriginEagerness` : Specify the eagerness of Same Origin links. Speculation is hardcoded to prerender.
	-  `[params.socialLinks]` Refer [README](https://github.com/1bl4z3r/hermit-V2#social-icons)
		- `name` : Name of the social page.
		- `url` : URL of your account.
	- `[menu]` : Display menu items in Homepage as well as in menubar. To make more menu items, use [[menu.main]]

## Configuration in page Frontmatter
  
  As described in Hugo docs

  > Front matter allows you to keep metadata attached to an instance of a content type—i.e., embedded inside a content file—and is one of the many features that gives Hugo its strength.

- `title` : Page's title
- `slug` : A slug is the part of a URL that identifies a particular page on a website in an easy-to-read form.
- `date` : Date of creation of the page.
- `draft` : If you want to un-publish the page.
- `featuredImg` : To have a unique image for the page. Shown as background image. Can be toggled to fullscreen with special button in menu.
- `ImgCopyright` : Optional. Use this to provide copyright text or attribution for the image specified in `featuredImg`. If provided, this text will be displayed with the featured image, typically at the bottom, allowing you to credit the image source or creator.
- `description` : Description for the Page.
- `tags` : Allows to define tags.
- `categories` : Allows to define categories.
- `author` : Allows to specify page author.
- `authorLink` : Allows to supply separate author bio.
- `scrolltotop` : Toggles scroll to top button for that particular page.
- `mathjax` : Enable Per-Page LaTeX support.
- `toc` : Enables Table of Contents, in windows at least 1300 pixels wide.
- `custom_css` : Allows to supply custom CSS by placing the css files in `/assets/custom_css/`, eg. `custom_css: ["custom_css/contact.css"]`. CSS will be invoked for that page only.
- `custom_js` : Allows to supply custom JS by placing the js files in `/assets/custom_js/`, eg. `custom_js: ["custom_js/contact.js"]`. JS will be invoked for that page only.
- `ShowLastmod` : This enables Last modification date of the given Page.
- `Lastmod` : REQUIRED (If `ShowLastmod=true`). Enter Last modified date of the Page.
- `comments` : Set to **true** to show comments on a page outside `posts`. Posts always show them, if Disqus is configured.
- `series` : Name of the series the post belongs to. Posts with the same name link to each other. See [Post Series]({{< ref "post-series" >}})
- `seriesPart` : Position of the post in its series. Posts without it come last, ordered by date.
- `search` : Set to **false** to leave the page out of the search results. Pages with `noIndex` are left out too.
- `readingProgress` : Set to **false** to hide the reading progress bar on that page.
- `pin` : Specify if the post should be shown as pinned
- `print` : Pages which has `print: true` will have additional css from print styling. The CSS file should be created by user in `/assets/custom_css/print.scss`. [Guide to printer-friendly pages](https://www.sitepoint.com/css-printer-friendly-pages)
- `robots` : Set to **false** to add page Disallow entry in robots.txt. Check [robots.txt](https://1bl4z3r.github.io/hermit-V2/robots.txt)
- `noIndex` : When set to true, the page has ___noindex, nofollow, noarchive___ (unless specified by `denyRobots` added to robots meta tag. Else, robots tag will have ___index, follow___ (unless specified by `allowRobots`)
- `keywords` : Specify keywords for your article. It will be used to populate[ Structured Data Site names schema](https://developers.google.com/search/docs/appearance/site-names)
- `readTime` : Toggle Reading time for articles. *Note: This setting was moved from `hugo.toml` to page frontmatter to allow you to individually configure if the read time is shown on a page-by-page basis.*

### Last Modified Date

If `ShowLastmod:true` :
- If `enableGitInfo = true`, then Git Hash will be shown in `[...]` after Date.
- If `enableGitInfo = false`, then:
	- If `Lastmod` is not provided or `Lastmod` has same value as `Date`, error will be thrown.
	- If `Lastmod` is provided or `Lastmod` is different from `Date`, value of `Lastmod` will be displayed in `[...]` after Date.

If `ShowLastmod` is not provided. User response defaults to false. It is equivalent to providing `ShowLastmod:false`.

### Enable ScrolltoTop button

To enable scroll to top, **you must enable `scrollToTop` in hugo.toml and `scrolltotop` in Page Frontmatter**. This is to prevent scroll to top button from showing if the page has very less content. If you feel that for the content, you need scroll to top button, follow below steps:
  1. Open hugo.toml and set `scrollToTop = true`
  2. Open the Markdown content file and set `scrolltotop : true` in Page Frontmatter

### Support for Guest Authors

If blog has more than one author or if you want to invite Guest Authors, here's how to do.

- If author is not Site Author:
  1. Update `author` to the Author's name in Page Frontmatter.
  2. Create a markdown file in `/content` directory. (eg. `author-1.md`)
  3. Add the markdown file to Page Frontmatter as `authorLink` (eg. `authorLink = author-1`)
- If `authorLink` is not provided, but `author` is provided. Link will be referenced to Site author's page as defined in `author.about` in hugo.toml
- If Neither `author` nor `authorLink` is provided. Author will be referenced to Site author (as defined in `author.name`) and the link will referenced to Site author's page as defined in `author.about` in hugo.toml
