---
title: "Code Blocks and Tabs"
slug: "code-blocks"
date: 2026-12-27
draft: false
featuredImg: ""
description: "Show file names and languages above code, copy it with one click, and put several versions of an example in tabs."
tags:
  - Demo
  - Shortcode
scrolltotop: true
toc: true
---

## File name

This works without any setting. Add `file` in braces after the language to show a file name above the code.

````markdown
```toml {file="hugo.toml"}
[params.search]
  enable = true
```
````

```toml {file="hugo.toml"}
[params.search]
  enable = true
```

It works together with Hugo's own options, such as highlighted lines and line numbers.

```go {file="main.go" hl_lines=[6] linenos=table}
package main

import "fmt"

func main() {
	fmt.Println("Hello from Hermit-V2")
}
```

## Language

To show the language above every code block that has one, add this to `hugo.toml`:

```toml {file="hugo.toml"}
[params]
  codeLanguage = true
```

The result:

```js
const greet = (name) => `Hello, ${name}!`;
```

Blocks without a language stay as they are.

```
Just some plain text
```

## Copy button

Highlighted code has a button that copies it. File names and line numbers are not copied. To remove the button:

```toml {file="hugo.toml"}
[params]
  code_copy_button = false
```

## Tabs

This works without any setting. Use the `tabs` shortcode to show the same example in several languages. The first tab is open when the page loads. Tabs work without JavaScript, and the arrow keys switch between them.

````markdown
{{</* tabs label="Package manager" */>}}
{{</* tab "npm" */>}}
```sh
npm install -g sass-embedded
```
{{</* /tab */>}}
{{</* tab "pnpm" */>}}
```sh
pnpm add -g sass-embedded
```
{{</* /tab */>}}
{{</* /tabs */>}}
````

{{< tabs label="Package manager" >}}
{{< tab "npm" >}}
```sh
npm install -g sass-embedded
```
{{< /tab >}}
{{< tab "pnpm" >}}
```sh
pnpm add -g sass-embedded
```
{{< /tab >}}
{{< /tabs >}}

Tabs can hold any Markdown, not only code.

{{< tabs label="Operating system" >}}
{{< tab "Windows" >}}
Install Hugo with `winget`:

```powershell
winget install Hugo.Hugo
```
{{< /tab >}}
{{< tab "macOS" >}}
Install Hugo with [Homebrew](https://brew.sh/):

```sh
brew install hugo
```
{{< /tab >}}
{{< tab "Linux" >}}
Download Hugo from the [releases page](https://github.com/gohugoio/hugo/releases). Packages from your distribution may be older than the version this theme needs.
{{< /tab >}}
{{< /tabs >}}

| Shortcode | Parameter | Description |
|---|---|---|
| `tabs` | `label` | Describes the group to screen readers. Optional. |
| `tab` | `name`, or the first value | Text on the tab. Required. |
