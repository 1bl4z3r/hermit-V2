#!/bin/bash
# Prints the files that belong to the theme, which are the only files on the main branch.
# Everything else in staging (the demo site, its settings, translations and tests) stays in staging.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
git ls-files -- \
  archetypes assets layouts images \
  LICENSE README.md theme.toml hugo.toml.example \
  ':!assets/custom_css' ':!assets/custom_js' ':!assets/images' ':!assets/identity' \
  ':!images/hermit.webp'
