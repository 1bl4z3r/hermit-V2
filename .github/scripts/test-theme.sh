#!/bin/bash
# Builds new sites with only the theme files, as someone who installs the theme from main would.
# The demo site can't show a missing file, because it has the files that main doesn't have.
# Any warning or error fails the test. Usage: test-theme.sh [path to hugo]
set -euo pipefail
hugo="${1:-hugo}"
root="$(git rev-parse --show-toplevel)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

mkdir -p "$work/theme/hermit-v2"
(cd "$root" && bash .github/scripts/theme-files.sh | tar -cf - -T -) | tar -xf - -C "$work/theme/hermit-v2"

new_site() { # name, settings
  local site="$work/$1"
  mkdir -p "$site/content/posts" "$site/assets/identity" "$site/assets/images"
  cp "$root/assets/identity/favicon.svg" "$site/assets/identity/"
  cp "$root/assets/images/928-600x400.jpg" "$site/assets/images/photo.jpg"
  printf 'baseURL = "https://example.com/blog/"\ntitle = "Test"\ntheme = "hermit-v2"\n%s\n' "$2" > "$site/hugo.toml"
  (cd "$site" && "$hugo" new content --themesDir "$work/theme" posts/from-archetype.md > /dev/null)
  cat > "$site/content/posts/everything.md" <<'POST'
---
title: "Everything"
date: 2026-01-01
tags: ["one"]
featuredImg: "images/photo.jpg"
series: "Parts"
seriesPart: 1
toc: true
scrolltotop: true
---
## Heading

![A photo](images/photo.jpg)

{{< figure src="images/photo.jpg" alt="A photo" caption="Caption" >}}

> [!NOTE]
> A note.

```js
let a = 1;
```
POST
  sed 's/Everything/Second part/; s/seriesPart: 1/seriesPart: 2/' "$site/content/posts/everything.md" > "$site/content/posts/second.md"
}

build() { # name
  echo "Building: $1"
  "$hugo" build --source "$work/$1" --themesDir "$work/theme" --buildDrafts --minify --panicOnWarning > "$work/$1.log" 2>&1 || { cat "$work/$1.log"; exit 1; }
  grep -q 'class="\?skip-link' "$work/$1/public/posts/everything/index.html"
  grep -rq '<use href=' "$work/$1/public/posts/everything/index.html"
  test -n "$(find "$work/$1/public/icons" -name 'sprite.*.svg')"
}

# No settings at all
new_site defaults ''
# Every optional feature, and changed Sass settings
new_site features '
enableRobotsTXT = true
[taxonomies]
  tag = "tags"
  category = "categories"
[params]
  accentColor = "#e83e8c"
  images = ["images/photo.jpg"]
  scrollToTop = true
  shareSocial = true
  readingProgress = true
  codeLanguage = true
  justifyContent = true
  homeSubtitle = "Hello"
  homeSubtitlePrinter = true
  pinned = "Pinned"
  paginate = true
  brainMade = ["single", "posts"]
  [params.pages]
    relatedPosts = true
  [params.search]
    enable = true
  [params.gallery]
    enable = true
  [params.speculation]
    enableSpeculation = true'
mkdir -p "$work/features/assets/scss"
printf '@forward "colors" with ($text: #fefefe);\n@forward "fonts";\n@forward "variables" with ($table-width: auto);\n' > "$work/features/assets/scss/_settings.scss"
printf '@use "settings" as *;\n.mine { color: $text; }\n' > "$work/features/assets/scss/_userstyles.scss"

build defaults
build features
grep -q '\.mine{color:#fefefe}' "$work"/features/public/css/*.css
echo "The theme builds with $("$hugo" version | cut -d' ' -f2)"
