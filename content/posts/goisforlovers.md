+++
title = "(Hu)go Template Primer"
description = "How Hugo templates work: variables, conditions, loops, pipes and partials, with examples you can copy."
series = "Learning Hugo"
seriesPart = 2
tags = ["golang", "templates", "themes", "development"]
date = 2014-04-02
Lastmod = 2027-01-02
ShowLastmod = true
toc = true
scrolltotop = true
+++

Hugo uses the [html/template](https://pkg.go.dev/html/template) library of the Go language. A template is an HTML file with instructions between double braces. This part explains the instructions you need most. You don't have to know Go.

## Basic syntax

Everything between `{{` and `}}` is an instruction. Hugo replaces it with the result.

```go-html-template
<title>{{ .Title }}</title>
```

Functions come first, followed by their values, separated by spaces. Parentheses group things together.

```go-html-template
{{ add 1 2 }}
{{ mul (add 1 2) 3 }}
```

The result is 3 and 9.

A comment is not shown in the page:

```go-html-template
{{/* This is a comment */}}
```

A minus sign removes the white space on that side:

```go-html-template
<p>
  {{- .Title -}}
</p>
```

## The dot

The dot is the most important thing to understand. It stands for **the thing you are working with now**. At the start of a template that is the page, so `.Title` is the title of the page.

Inside `range` and `with`, the dot changes. Use `$` to get back to the page:

```go-html-template
{{ range .Params.tags }}
  <li>{{ . }} is a tag of {{ $.Title }}</li>
{{ end }}
```

Here `{{ . }}` is one tag, and `{{ $.Title }}` is still the title of the page.

## Variables

Create a variable with `:=`. Change it later with `=`.

```go-html-template
{{ $greeting := "Hello" }}
{{ if .IsHome }}
  {{ $greeting = "Welcome" }}
{{ end }}
<p>{{ $greeting }}</p>
```

## Conditions

```go-html-template
{{ if .Description }}
  <p>{{ .Description }}</p>
{{ else if .Summary }}
  <div>{{ .Summary }}</div>
{{ else }}
  <p>No description.</p>
{{ end }}
```

These values count as false: `false`, `0`, `nil`, an empty text, and an empty list or map. Everything else is true.

Combine conditions with `and`, `or` and `not`. They come first too:

```go-html-template
{{ if and .Description (not .Draft) }}
  <p>{{ .Description }}</p>
{{ end }}
```

Compare with `eq` (equal), `ne` (not equal), `lt` (less than) and `gt` (greater than):

```go-html-template
{{ if gt .WordCount 1000 }}<p>This is a long read.</p>{{ end }}
```

### with

`with` does two things: it checks that a value exists, and makes it the dot. This is shorter than `if`:

```go-html-template
{{ with .Description }}
  <p>{{ . }}</p>
{{ end }}
```

## Loops

`range` repeats something for each item in a list. Use `else` for an empty list.

```go-html-template
<ul>
  {{ range .Site.RegularPages }}
    <li><a href="{{ .RelPermalink }}">{{ .Title }}</a></li>
  {{ else }}
    <li>No pages yet.</li>
  {{ end }}
</ul>
```

To number the items, ask for the index, which starts at 0:

```go-html-template
{{ range $index, $tag := .Params.tags }}
  {{ add $index 1 }}. {{ $tag }}
{{ end }}
```

Show only the newest five pages:

```go-html-template
{{ range first 5 .Site.RegularPages.ByDate.Reverse }}
  <p>{{ .Title }}</p>
{{ end }}
```

## Pipes

A pipe, `|`, passes a result to the next function, as its **last** value. These two lines do the same:

```go-html-template
{{ upper (truncate 20 .Title) }}
{{ .Title | truncate 20 | upper }}
```

Pipes are useful for a fallback value:

```go-html-template
{{ .Params.subtitle | default "No subtitle" }}
```

## Safe output

Hugo escapes text, so that HTML in a title can't break your page. If a text contains HTML that you trust, such as a setting you wrote yourself, use `safeHTML`:

```go-html-template
{{ .Site.Params.footerText | safeHTML }}
```

Never do this with text from people you don't trust.

## Your own settings

Settings of a page are in its front matter, and you read them with `.Params`:

```yaml
---
title: "My post"
subtitle: "A short story"
---
```

```go-html-template
{{ with .Params.subtitle }}<p>{{ . }}</p>{{ end }}
```

Settings of the site are in `hugo.toml` under `[params]`, and you read them with `.Site.Params`:

```toml {file="hugo.toml"}
[params]
  footerText = "Made with <strong>Hugo</strong>"
```

## Partials

A partial is a piece of template that you can use in several places. Save it in `layouts/_partials`, and include it by name. The dot at the end passes the page to the partial. Without it, the partial doesn't know which page it is on.

```go-html-template
{{ partial "footer.html" . }}
```

If a partial gives the same result on every page, let Hugo remember it. This makes building faster:

```go-html-template
{{ partialCached "footer.html" . }}
```

## More

- [Introduction to templating](https://gohugo.io/templates/introduction/) in Hugo's documentation
- [All functions](https://gohugo.io/functions/) and [all page methods](https://gohugo.io/methods/page/)

The next part uses all of this to create a theme.
