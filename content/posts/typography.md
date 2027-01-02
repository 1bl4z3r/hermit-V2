---
title: "Typography"
slug : 'typography'
date: 2023-07-22T14:36:33+05:30
draft: false
featuredImg: ""
description : 'How to format text in Markdown, and what each element looks like in this theme.'
tags: 
  - Demo
  - Typography
pin: true
ShowLastmod : true
Lastmod : 2027-01-02
toc : true
scrolltotop : true
mathjax : true
---

Posts are written in Markdown. This page shows what you can write, and how it looks. To make a new paragraph, leave an empty line.

## Footnotes

```markdown
Text that links to footnote has [^1]

Footnote text (at the bottom of the article):
[^1]: From : [https://www.markdownguide.org/extended-syntax/#footnotes](https://www.markdownguide.org/extended-syntax/#footnotes)
```
Text that links to footnote has [^1]

## Inline styles

|Inline styles                |When rendered                                  |
|-----------------------------|-----------------------------------------------|
|`**strong**`                 |**strong**                                     |
|`__strong__`                 |__strong__                                     |
|`*emphasis*`                 |*emphasis*                                     |
|`_emphasis_`                 |_emphasis_                                     |
|`***strong & emphasis***`    |***strong and emphasis***                      |
|`` `code` ``                 |`code`                                         |
|`~~strikethrough~~`[^7]      |~~strikethrough~~                              |
|`++inserted text++`[^7]      |++inserted text++                              |
|`==marked text==`[^7]        |==marked text==                                |
|`subscript~2~text`[^7]       |subscript~2~text                               |
|`superscript^6^text`[^7]     |superscript^6^text                             |
|`:joy:`[^2]                  |:joy:                                          |
|`<cite>HTML tag</cite>`[^3]  |<cite>HTML tag</cite>                          |
|`\(LaTeX\)`[^4]              |\(LaTeX\)                                      |
|`[Link](https://example.com)`|[Link](https://example.com)                    |

> To use HTML tags, add following to `hugo.toml`
> ```toml
> [markup]
>   [markup.goldmark]
>     [markup.goldmark.renderer]
>       unsafe = true
> ```

> To use deleted text, inserted text, mark text, subscript, and superscript elements in Markdown, add following to `hugo.toml`
> ```toml
> [markup]
>   [markup.goldmark]
>     [markup.goldmark.renderer]
>       unsafe = true
>     [markup.goldmark.extensions]
>       strikethrough = false
>       [markup.goldmark.extensions.extras]
>         [markup.goldmark.extensions.extras.insert]
>           enable = true
>         [markup.goldmark.extensions.extras.delete]
>           enable = true
>         [markup.goldmark.extensions.extras.mark]
>           enable = true
>         [markup.goldmark.extensions.extras.subscript]
>           enable = true
>         [markup.goldmark.extensions.extras.superscript]
>           enable = true
> ```
## Headings

The title of the post is the level 1 heading of the page. Start with level 2 in your text, and don't skip levels. Screen readers and search engines use them to understand the page.

```markdown
## Heading 2 
### Heading 3
#### Heading 4 
##### Heading 5 
###### Heading 6 
```
## Heading 2 
### Heading 3 
#### Heading 4 
##### Heading 5 
###### Heading 6 

Table of Contents returns an unordered list of level 2 and level 3 headings by default. You can adjust this in your site configuration. [^6]

```toml
[markup]
  [markup.tableOfContents]
    endLevel = 3
    ordered = false
    startLevel = 2
```

## Quotes

```markdown
> First line
> Another line (To keep the quote together, blank lines inside the quote must contain the > character.)
>
> > Nested line
>
> Last line (The space between the > and the quoted text is optional.)
>
> --- Citation remarks
```
> First line
> Another line (To keep the quote together, blank lines inside the quote must contain the > character.)
>
> > Nested line
>
> Last line (The space between the > and the quoted text is optional.)
>
> --- Citation remarks

A quote can also be a [note or warning]({{< ref "admonition-shortcode#notes-in-plain-markdown" >}}).

## Tables

```markdown
| Left-Aligned  | Center Aligned  | Right Aligned |
| :------------ | :-------------: | ------------: |
| col 3 is      | some wordy text |         $1600 |
| col 2 is      |    centered     |           $12 |
| zebra stripes |    are neat     |            $1 |
```
| Left-Aligned  | Center Aligned  | Right Aligned |
| :------------ | :-------------: | ------------: |
| col 3 is      | some wordy text |         $1600 |
| col 2 is      |    centered     |           $12 |
| zebra stripes |    are neat     |            $1 |

## Lists

```markdown
* Unordered list item 1.
* Unordered list item 2.

1. ordered list item 1.
2. ordered list item 2.
   + sub-unordered list item 1.
   + sub-unordered list item 2.
     + [x] something is DONE.
     + [ ] something is NOT DONE.
```
* Unordered list item 1.
* Unordered list item 2.

1. ordered list item 1.
2. ordered list item 2.
   + sub-unordered list item 1.
   + sub-unordered list item 2.
     + [x] something is DONE.
     + [ ] something is NOT DONE.

## Code

Indent a line with four spaces to show it as code:

    dt = {5:4, 1:6, 6:3}
    sorted_dt = {key: value for key, value in sorted(dt.items(), key=lambda item: item[1])}
    print(sorted_dt)

Use three backticks and the name of the language to add colours. [Code Blocks and Tabs]({{< ref "code-blocks" >}}) shows more options.

```javascript
var num1, num2, sum
num1 = prompt("Enter first number")
num2 = prompt("Enter second number")
sum = parseInt(num1) + parseInt(num2) // "+" means "add"
alert("Sum = " + sum)  // "+" means combine into a string
```

Or use the [`highlight` shortcode](https://gohugo.io/shortcodes/highlight/):

```go-html-template
{{</* highlight css "linenos=table,linenostart=5" */>}}
/* LineHighlight */ .chroma .hl { display: block; width: 100%;background-color: #55595ebb }
{{</* /highlight */>}}
```

{{< highlight css "linenos=table,linenostart=5" >}}
/* LineHighlight */ .chroma .hl { display: block; width: 100%;background-color: #55595ebb }
{{< /highlight >}}

To change the colour of highlighted lines, edit `LineHighlight` in `assets/scss/_syntax.scss`.

{{< highlight scss "linenos=table,hl_lines=5 23-33,linenostart=1" >}}

html {
  background: $light-grey;
  line-height: 1.6;
  letter-spacing: .06em;
  scroll-behavior: smooth;
}

body,
button,
input,
select,
textarea {
  color: $text;
  font-family: $fonts;
}

pre,
code,
pre tt {
  font-family: $code-fonts;
}

pre {
  padding: .7em 1.1em;
  overflow: auto;
  font-size: .9em;
  line-height: 1.5;
  letter-spacing: normal;
  white-space: pre;
  color: #eee;
  background: $midnightblue;
  border-radius: 4px;
  // -webkit-overflow-scrolling: touch;

  code {
    padding: 0;
    margin: 0;
    background: $midnightblue;
  }
}

code {
  color: #eee;
  background: $highlight-grey;
  border-radius: 3px;
  padding: 0 3px;
  margin: 0 4px;
  word-wrap: break-word;
  letter-spacing: normal;
}

blockquote {
  border-left: .25em solid;
  margin: 1em;
  padding: 0 1em;
  font-style: italic;

  cite {
    font-weight: bold;
    font-style: normal;

    &::before {
      content: "—— ";
    }
  }
}
{{< /highlight >}}


## Images

Hugo converts images in `assets` to WebP.[^5]

```markdown
![A person below a waterfall](images/928-600x400.jpg)
```

![A person below a waterfall](images/928-600x400.jpg)

Use the `figure` shortcode to add a caption:

```go-html-template
{{</* figure src="images/928-600x400.jpg" alt="A person below a waterfall" caption="Below the waterfall" loading="lazy" */>}}
```

{{< figure src="images/928-600x400.jpg" alt="A person below a waterfall" caption="Below the waterfall" loading="lazy" >}}

## Diagrams

A code block with the language `mermaid` becomes a diagram. The [Mermaid documentation](https://mermaid.js.org/intro/) explains what you can draw.

````markdown
```mermaid
flowchart TD
  A[Start] --> B{Is it working?}
  B -- Yes --> C[Great!]
  B -- No --> D[Try again]
```
````

A larger example:

```mermaid
  flowchart TD
    accTitle: Newspaper processing workflow
    A["Cron Job Starts at 9 AM"] --> B["Loop Through Each Newspaper"]
    B --> C["Get Newspaper URL and Upload Image"]
    C --> D["Convert Image to Base64 & Calculate Hash"]
    D --> E["Analyze Image Using LLM"]
    E -- If Success --> F["Save Newspaper Data"]
    F --> G["Perform Google Search for Headlines"] & I["Check If Newspaper Already Exists"]
    G --> H["Store Headline Search Results in Database"]
    I -- If Exists --> J["Compare Hash and Update If Needed"]
    I -- If New --> K["Create New Newspaper Entry"]
    J --> L["Update Existing Entry in Database"]
    K --> M["Save New Entry to Database"]
    L --> N["Save or Update Search Results"]
    M --> N
    N --> O["End of Newspaper Process"]
    O -- If All Newspapers Processed --> P["Cron Job Complete"]
```
[^1]: From : [Markdown Guide: Footnotes](https://www.markdownguide.org/extended-syntax/#footnotes)
[^2]: To enable emoji support add `enableEmoji = true` in hugo.toml. [Hugo Docs](https://gohugo.io/quick-reference/emojis/)
[^3]: Hugo leaves out HTML tags unless `unsafe = true` is set, see below.
[^4]: LaTeX support is explained [in this article]({{< relref "mathjax-support.md" >}})
[^5]: See [The "figure" Shortcode]({{< relref "the-figure-shortcode.md" >}})
[^6]: Customize Table of Contents. [Hugo Docs](https://gohugo.io/methods/page/tableofcontents/)
[^7]: To use mentioned features. [Hugo Docs](https://gohugo.io/configuration/markup/#extras)