+++
title = "Getting Started with Hugo"
description = "Create a website with Hugo in a few minutes: install it, make a site, write a page and publish it."
series = "Learning Hugo"
seriesPart = 1
tags = ["hugo", "development"]
date = 2014-04-02
Lastmod = 2027-01-02
ShowLastmod = true
toc = true
scrolltotop = true
+++

Hugo turns text files into a website. You write in Markdown, and Hugo creates the HTML pages. This first part shows how to make a small site. To set up a site with this theme, follow [Your first site]({{< ref "explaining-configs#your-first-site" >}}) instead.

## Step 1. Install Hugo

Hugo is one program. Choose your system on the [installation page](https://gohugo.io/installation/), and install the **standard** edition. There used to be an "extended" edition too, but it was removed in Hugo 0.170.0, because the standard edition can now do the same. Some themes, such as this one, also need [Dart Sass](https://gohugo.io/functions/css/sass/#dart-sass) for their styles.

Then check that Hugo works:

```sh
hugo version
```

## Step 2. Create a site

```sh
hugo new site quickstart
cd quickstart
```

Hugo creates these folders:

| Folder | Contents |
|---|---|
| `content` | Your pages, in Markdown |
| `layouts` | Templates, which decide how pages look |
| `assets` | Images, styles and scripts that Hugo processes |
| `static` | Files that are copied without changes |
| `themes` | Themes made by others |
| `archetypes` | The starting text of new pages |

The settings are in `hugo.toml`.

## Step 3. Add a theme

A new site has no design, so Hugo can't show anything yet. Hugo can create a simple theme to start with:

```sh
hugo new theme mytheme
```

Tell Hugo to use it:

```toml {file="hugo.toml"}
baseURL = "https://example.org/"
locale = "en-us"
title = "My New Hugo Site"
theme = "mytheme"
```

## Step 4. Write a page

```sh
hugo new content posts/hello.md
```

Open `content/posts/hello.md` in a text editor. The part between the `+++` lines is the front matter, which holds the settings of the page. Write your text below it:

```markdown {file="content/posts/hello.md"}
+++
title = "Hello"
date = 2026-01-01
draft = true
+++

This is my **first** page.
```

## Step 5. See the result

```sh
hugo server --buildDrafts
```

Open `http://localhost:1313` in your browser. Change the text and save the file: the browser shows the new version at once. Press `Ctrl+C` to stop.

`--buildDrafts` is needed because the page is a draft. Drafts are not published.

## Step 6. Publish

Change `draft = true` to `draft = false`, and run:

```sh
hugo
```

The finished site is in the `public` folder. Any web host can serve it. Hugo's documentation has [instructions for many hosts](https://gohugo.io/host-and-deploy/).

## Next

The next part explains how templates work.
