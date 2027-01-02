---
title: "Post Lists: Pagination, Pinned Posts and Layout"
slug: "post-lists"
date: 2026-12-27
draft: false
featuredImg: ""
description: "Split long lists into pages, keep important posts at the top, and choose what each post shows."
tags:
  - Demo
scrolltotop: true
toc: true
---

These settings change the pages that list your posts, such as [Posts]({{< ref "/posts" >}}) and the pages of each tag.

## Pagination

Long lists are split into pages of 10 posts, grouped by year. Links to the other pages appear below the list. To change the number of posts:

```toml {file="hugo.toml"}
[pagination]
  pagerSize = 20 # posts on each page
```

With `paginate` you choose which lists are split:

| `paginate` under `[params]` | Posts, and the posts of a tag | Overview of all tags |
|---|---|---|
| Left out | Split | One page |
| `true` | Split | Split |
| `false` | One page | One page |

## Pinned posts

Keep important posts at the top of the list. First choose a title for the section:

```toml {file="hugo.toml"}
[params]
  pinned = "Pinned Posts"
  # pinnedSVGname = "pin" # an icon from assets/icons
```

Then pin a post in its front matter:

```yaml {file="content/posts/welcome.md"}
---
title: "Welcome"
pin: true
---
```

Pinned posts are shown on the first page only. Without a `pinned` title in `hugo.toml` there is no separate section, and pinned posts are listed with the others.

## What each post shows

A list shows the title and date of each post. Use `listLayout` to add more:

```toml {file="hugo.toml"}
[params]
  listLayout = ["description", "tags", "categories"]
```

| Value | Effect |
|---|---|
| `description` | Shows the `description` from the front matter |
| `tags` | Shows the tags |
| `categories` | Shows the categories. They must be enabled first, see below |
| `legacy` | Groups the list of all tags by year, instead of sorting it by number of posts |

### Enable categories

Hugo only creates pages for categories if they are in `hugo.toml`:

```toml {file="hugo.toml"}
[taxonomies]
  tag = "tags"
  category = "categories"
```

## Order and dates

The newest posts come first. If a post has a `Lastmod` date later than its `date`, the list uses `Lastmod`, so updated posts move back to the top.

To change how dates look, set `ShortDate`. It uses [Go's date format](https://gohugo.io/functions/time/format/#layout-string), where you write the date January 2, 2006 the way you want it.

```toml {file="hugo.toml"}
[params.dateform]
  ShortDate = "2 Jan"
```
