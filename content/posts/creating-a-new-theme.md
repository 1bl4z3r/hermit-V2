---
author: "Michael Henderson"
authorLink: michael-henderson
date: 2014-09-28
Lastmod: 2027-01-02
ShowLastmod: true
title: Creating a New Theme
description: "Build a small Hugo theme from nothing, one file at a time."
series: Learning Hugo
seriesPart: 3
tags:
  - themes
  - development
toc: true
scrolltotop: true
---

This tutorial creates a small theme with a homepage, a list of posts and a page for each post. You need to know some HTML, and the [template basics]({{< ref "goisforlovers" >}}) from the previous part.

> Michael Henderson wrote the original tutorial in 2014. It was rewritten in 2027 for current versions of Hugo.

## How Hugo chooses a template

Hugo looks at the kind of page, and searches for the template that fits best:

| Page | Example | Template |
|---|---|---|
| Homepage | `/` | `home.html` |
| List of pages | `/posts/`, `/tags/hugo/` | `list.html` |
| One page | `/posts/first/` | `single.html` |

All of them are placed inside `baseof.html`, which holds the parts that every page shares.

If a template doesn't exist, Hugo builds the site without those pages and shows a warning.

## Create the site

```sh
hugo new site zafta
cd zafta
```

A theme is a folder in `themes`. Create `themes/zafta/layouts/_partials` and `themes/zafta/assets/css`. Then tell Hugo to use the theme:

```toml {file="hugo.toml"}
baseURL = "https://example.org/"
locale = "en-us"
title = "Zafta"
theme = "zafta"

[[menus.main]]
  name = "Posts"
  pageRef = "/posts"
  weight = 10
```

> `hugo new theme zafta` creates a complete example theme. Here you write the files yourself, so that you know what each one does.

## Add some content

You need a few pages to see what you are doing.

```markdown {file="content/posts/first.md"}
---
title: "First post"
date: 2026-01-01
tags: ["hugo"]
---

This is the first post.
```

```markdown {file="content/posts/second.md"}
---
title: "Second post"
date: 2026-02-01
tags: ["hugo", "themes"]
---

This is the second post.
```

## The frame of every page

`baseof.html` is the frame. `block` marks a place that other templates can fill.

```go-html-template {file="themes/zafta/layouts/baseof.html"}
<!DOCTYPE html>
<html lang="{{ site.Language.Locale }}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{{ if .IsHome }}{{ site.Title }}{{ else }}{{ .Title }} | {{ site.Title }}{{ end }}</title>
  <meta name="description" content="{{ .Description | default site.Title }}">
  <link rel="canonical" href="{{ .Permalink }}">
  {{ with resources.Get "css/main.css" | minify | fingerprint }}
    <link rel="stylesheet" href="{{ .RelPermalink }}" integrity="{{ .Data.Integrity }}">
  {{ end }}
</head>
<body>
  {{ partial "header.html" . }}
  <main>
    {{ block "main" . }}{{ end }}
  </main>
  {{ partial "footer.html" . }}
</body>
</html>
```

`minify` makes the stylesheet smaller. `fingerprint` adds a code to its name that changes with the contents, so visitors never see an old version.

## Header and footer

```go-html-template {file="themes/zafta/layouts/_partials/header.html"}
<header>
  <a href="{{ site.Home.RelPermalink }}">{{ site.Title }}</a>
  <nav>
    {{ range site.Menus.main }}
      <a href="{{ .URL }}"{{ if $.IsMenuCurrent "main" . }} aria-current="page"{{ end }}>{{ .Name }}</a>
    {{ end }}
  </nav>
</header>
```

```go-html-template {file="themes/zafta/layouts/_partials/footer.html"}
<footer>
  <p>&copy; {{ now.Year }} {{ site.Title }}</p>
</footer>
```

## The homepage

Show the text of the homepage, if there is any, and the five newest posts:

```go-html-template {file="themes/zafta/layouts/home.html"}
{{ define "main" }}
  <h1>{{ site.Title }}</h1>
  {{ .Content }}
  <h2>Newest posts</h2>
  <ul>
    {{ range first 5 site.RegularPages.ByDate.Reverse }}
      <li><a href="{{ .RelPermalink }}">{{ .Title }}</a></li>
    {{ end }}
  </ul>
{{ end }}
```

`define "main"` fills the block with the same name in `baseof.html`.

## Lists

This template is used for `/posts/`, and for the pages of tags. Hugo splits long lists into pages for you:

```go-html-template {file="themes/zafta/layouts/list.html"}
{{ define "main" }}
  <h1>{{ .Title }}</h1>
  {{ .Content }}
  <ul>
    {{ range .Paginator.Pages }}
      <li>
        <a href="{{ .RelPermalink }}">{{ .Title }}</a>
        {{ if not .Date.IsZero }}
          <time datetime="{{ .Date.Format "2006-01-02" }}">{{ .Date | time.Format ":date_long" }}</time>
        {{ end }}
      </li>
    {{ end }}
  </ul>
  {{ partial "pagination.html" . }}
{{ end }}
```

`pagination.html` is built into Hugo. You don't have to write it.

## One page

```go-html-template {file="themes/zafta/layouts/single.html"}
{{ define "main" }}
  <article>
    <h1>{{ .Title }}</h1>
    {{ if not .Date.IsZero }}
      <time datetime="{{ .Date.Format "2006-01-02" }}">{{ .Date | time.Format ":date_long" }}</time>
    {{ end }}
    {{ .Content }}
    {{ with .GetTerms "tags" }}
      <ul>
        {{ range . }}<li><a href="{{ .RelPermalink }}">{{ .LinkTitle }}</a></li>{{ end }}
      </ul>
    {{ end }}
  </article>
{{ end }}
```

## Styles

```css {file="themes/zafta/assets/css/main.css"}
body {
  max-width: 40rem;
  margin: 2rem auto;
  padding: 0 1rem;
  font-family: system-ui, sans-serif;
  line-height: 1.6;
}

header {
  display: flex;
  justify-content: space-between;
}
```

## Look at the result

```sh
hugo server
```

Open `http://localhost:1313`. Leave the command running while you work: the browser updates each time you save a template.

Two options help when something doesn't look right:

| Command | What it does |
|---|---|
| `hugo server --disableFastRender` | Builds every page again after a change, not only the ones you look at |
| `hugo build --printPathWarnings --printUnusedTemplates` | Reports pages with the same address, and templates that are never used |

## Where to go from here

- Add a `404.html` template for addresses that don't exist.
- Change how links, images and headings are made with [render hooks](https://gohugo.io/render-hooks/).
- Read [the templates of Hermit - V2](https://github.com/1bl4z3r/hermit-V2/tree/staging/layouts) for a larger example.
