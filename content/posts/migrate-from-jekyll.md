---
date: 2014-03-10
Lastmod: 2027-01-02
ShowLastmod: true
title: Migrate to Hugo from Jekyll
description: "Move a Jekyll site to Hugo: import the posts, move the files, and replace templates and plugins."
tags:
  - hugo
  - development
toc: true
scrolltotop: true
---

Hugo can import the posts of a Jekyll site. The design has to be made again, or you can use a theme. This guide goes through the steps in order.

## Import your posts

Hugo has a command for this. The first folder is your Jekyll site, and the second is a new folder for the Hugo site:

```sh
hugo import jekyll my-jekyll-site my-hugo-site
```

It copies your posts, drafts and other files, and translates the front matter. Your Jekyll site is not changed. The posts are placed in `content/post`. Rename that folder to `content/posts` if you use this theme.

Check a few posts afterwards. Liquid tags, such as `{% include %}`, are not all translated.

## Where files go

Jekyll copies every folder that doesn't start with `_`. In Hugo, each kind of file has its own place:

| Jekyll | Hugo |
|---|---|
| `_posts/2026-01-31-hello.md` | `content/posts/hello.md`, with `date: 2026-01-31` in the front matter |
| `_drafts/` | `content/posts/`, with `draft: true` in the front matter |
| `_layouts/` | `layouts/` |
| `_includes/` | `layouts/_partials/` |
| `_data/` | `data/` |
| `_sass/` | `assets/` |
| `images/`, `CNAME` and other files | `static/` |
| `_config.yml` | `hugo.toml` |
| `_site/` (the finished site) | `public/` |

If your images should be resized by Hugo, put them in `assets` instead of `static`.

## Keep your addresses

Links from other websites should keep working. Jekyll puts the date in the address by default. To do the same in Hugo:

```toml {file="hugo.toml"}
[permalinks.page]
  posts = "/:year/:month/:day/:slug/"
```

If only some addresses change, add the old one to the front matter of the post. Hugo then creates a page that sends visitors to the new address:

```yaml
---
title: "Hello"
aliases:
  - /2014/03/10/hello.html
---
```

## Templates

Jekyll uses Liquid, and Hugo uses Go templates. The ideas are the same:

| | Jekyll | Hugo |
|---|---|---|
| Title of the page | `{{ page.title }}` | `{{ .Title }}` |
| Text of the page | `{{ content }}` | `{{ .Content }}` |
| Title of the site | `{{ site.title }}` | `{{ .Site.Title }}` |
| Your own setting | `{{ page.subtitle }}` | `{{ .Params.subtitle }}` |
| Loop | `{% for post in site.posts %}` | `{{ range .Site.RegularPages }}` |
| Include a file | `{% include footer.html %}` | `{{ partial "footer.html" . }}` |
| Change a value | `{{ page.title \| upcase }}` | `{{ .Title \| upper }}` |

The [Template Primer]({{< ref "goisforlovers" >}}) explains Hugo's templates.

## Plugins

Plugins that add something to your text become shortcodes. Look first if Hugo already has what you need: there are [shortcodes](https://gohugo.io/shortcodes/) for figures, videos and more. This theme adds [galleries]({{< ref "image-gallery-shortcode" >}}), [tabs]({{< ref "code-blocks#tabs" >}}) and [notes]({{< ref "admonition-shortcode" >}}).

A tag to show an image with a caption in Jekyll:

```liquid
{% image full /images/boat.jpg "A boat at sunset" %}
```

becomes:

```go-html-template
{{</* figure class="big" src="/images/boat.jpg" caption="A boat at sunset" */>}}
```

To make your own, create a file in `layouts/_shortcodes`. The name of the file is the name of the shortcode:

```go-html-template {file="layouts/_shortcodes/button.html"}
<a class="button" href="{{ .Get "link" }}">{{ .Inner }}</a>
```

Use it in a post:

```go-html-template
{{</* button link="/contact/" */>}}Contact us{{</* /button */>}}
```

## Before you publish

1. Run `hugo server` and look at each kind of page.
2. Run `hugo --printPathWarnings`, which warns about two pages with the same address.
3. Try a few old addresses.
4. If you use GitHub Pages, follow [Hugo's instructions](https://gohugo.io/host-and-deploy/host-on-github-pages/), because GitHub builds Jekyll sites by itself but not Hugo sites.

Once everything works, you can delete the Jekyll files.
