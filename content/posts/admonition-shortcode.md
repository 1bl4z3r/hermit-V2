---
title: "Admonition Shortcode"
slug : "admonition-shortcode"
date: 2023-10-20T20:06:06+05:30
ShowLastmod : true
Lastmod : 2027-01-02
draft: false
featuredImg: ""
description : 'Highlight a note, tip or warning, or hide details until the reader opens them.'
tags: 
  - Demo
  - Typography
author : blzr
scrolltotop : true
toc : true
mathjax : false
readTime : true
---

The `admonition` shortcode supports **8** types of banners to help you put a notice on your page.

It works without any setting in `hugo.toml`.

*Markdown or HTML format in the content is supported.*

{{< admonition type=note title="This is a note" >}}
A **note** banner
{{< /admonition >}}

{{< admonition info "This is an info" >}}
A **info** banner
{{< /admonition >}}

{{< admonition tip >}}
A **tip** banner
{{< /admonition >}}

{{< admonition success >}}
A **success** banner
{{< /admonition >}}

{{< admonition warning >}}
A **warning** banner
{{< /admonition >}}

{{< admonition failure >}}
A **failure** banner
{{< /admonition >}}

{{< admonition danger >}}
A **danger** banner
{{< /admonition >}}

{{< admonition bug >}}
A **bug** banner
{{< /admonition >}}

The `admonition` shortcode has the following named parameters:

* **type** *[optional]* (**first** positional parameter)

    Type of the `admonition` banner, the default value is `note`.

* **title** *[optional]* (**second** positional parameter)

    Title of the `admonition` banner, the default value is the value of the **type** parameter.

Example `admonition` input:

```markdown
{{</* admonition type=tip title="This is a tip" */>}}
A **tip** banner
{{</* /admonition */>}}
Or
{{</* admonition tip "This is a tip" */>}}
A **tip** banner
{{</* /admonition */>}}
```

The rendered output looks like this:

{{< admonition tip "This is a tip" >}}
A **tip** banner
{{< /admonition >}}

## Notes in plain Markdown

You can also write a note without a shortcode. Start a quote with its type in square brackets. GitHub understands this too, so the text looks right in both places.

```markdown
> [!NOTE]
> Something worth knowing.

> [!WARNING] Before you start
> A note with its own title.

> [!TIP]- Select to open
> This one starts closed. Use `+` instead of `-` to start open.
```

> [!NOTE]
> Something worth knowing.

> [!WARNING] Before you start
> A note with its own title.

> [!TIP]- Select to open
> This one starts closed. Use `+` instead of `-` to start open.

The types are `NOTE`, `TIP`, `IMPORTANT`, `WARNING` and `CAUTION`. `IMPORTANT` looks like `info`, and `CAUTION` like `danger`. Titles, `+` and `-` don't work on GitHub.

This is made in `layouts/_markup/render-blockquote.html`. The shortcode is in `layouts/_shortcodes/admonition.html`.

## Summary
Summary is implemented in the admonition shortcode using type as `summary`.
```markdown
{{</* admonition type=summary title="This is a Summary headline" */>}}
Details for the summary can be entered here
{{</* /admonition */>}}
Or
{{</* admonition summary */>}}
Details for the summary can be entered here (with no title)
{{</* /admonition */>}}
```
The rendered output looks like this:
{{< admonition summary "This is a Summary headline" >}}
Details for the summary can be entered here
{{< /admonition >}}

{{< admonition summary >}}
Details for the summary can be entered here (with no title)
{{< /admonition >}}