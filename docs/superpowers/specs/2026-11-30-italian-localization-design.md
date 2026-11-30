# Plan: Bilingual (English + Italian) italianolab.com

## Context
The user wants italianolab.com (Jekyll site on GitHub Pages, Minimal Mistakes remote theme 4.24.0) to work in **both English and Italian**. English stays exactly where it is. Italian copies go under `/it/` and a language switcher links the two.

The work goes **one section at a time**. After each section I stop and ask the user to review it. **Only the user commits.** I never run `git commit`. Branch: `feat/italian-localization`.

Decisions made:
- Italian URLs use Italian slugs (`/it/chi-sono/`, `/it/contatti/` …).
- Italian text uses the informal "tu".
- English stays the default at `/`, with no automatic redirect based on browser language.

## Approach
Hand-built i18n using front matter and Liquid. GitHub Pages' built-in builder doesn't allow i18n plugins such as jekyll-polyglot, and the repo has no Actions workflow, so a plugin would mean changing the deploy setup.
- Every page gets `lang: en|it`, plus a shared `ref:` key that pairs the two translations of a page.
- Italian pages also get `locale: it-IT`.
- The theme includes are already copied locally in `_includes/` and `_layouts/`, and they read `site.locale` about 96 times. Each of those files gets `{% assign locale = page.locale | default: site.locale %}` at the top, and every `site.data.ui-text[site.locale]` becomes `site.data.ui-text[locale]`. Same for `<html lang>` in `_layouts/default.html` and `og:locale` in `_includes/seo.html`.

## Sections (each one ends with a stop for review; the user commits)
0. **Plumbing**
   - Locale variable swap in the includes and layouts.
   - Fill in the blank Italian strings in `_data/ui-text.yml` (it block, ~line 325: skip_links, menu_label, search_label, comments_title …).
   - `_data/navigation.yml`: add a `main_it` list. `_includes/masthead.html` picks the list by `page.lang`, links the site title to `/` or `/it/`, and adds an EN | IT switcher (finds the counterpart page by `ref` in `site.pages`).
   - `_data/i18n.yml`: per-language subtitle, description and author bio. Masthead, seo and author-profile read from it, falling back to `_config.yml`.
   - hreflang `<link rel="alternate">` tags in `_includes/head/custom.html`.
   - Add `lang: en` and `ref:` to the existing English pages.
1. **Homepage**: `_pages/it/home.md` → `/it/` (hero, excerpt, 4 feature cards, linked to the Italian pages)
2. **About** → `/it/chi-sono/`
3. **Back-end** → `/it/back-end/`
4. **Front-end** → `/it/front-end/`
5. **Coding / Specialized software** → `/it/sviluppo-software/`
6. **Architecture** → `/it/ingegneria-architettonica/`
7. **SketchUp Ruby API** → `/it/sketchup-ruby-api/`
8. **Development tools** → `/it/strumenti-di-sviluppo/`
9. **Portfolio** → `/it/progetti-personali/`
10. **Contact** → `/it/contatti/` (form labels; same Formspree endpoint)
11. **Cookie banner**: `assets/js/cookie-consent.js` picks its text from `document.documentElement.lang`

Italian pages live in `_pages/it/`. They copy the English front matter (galleries, images, author_profile) and change only the text, title, permalink, `lang`, `locale` and `ref`. Code snippets, product names and image paths stay as they are. Skipped: the 2014 "Hello World" placeholder post.

Before the first section, I also write a short design note to `docs/superpowers/specs/2026-11-30-italian-localization-design.md` for the user to commit.

## Verification (every section)
- `bundle exec jekyll build` runs with no errors. If the remote theme can't be fetched offline, I'll say so.
- `bundle exec jekyll serve`, then check both URLs: Italian text, `<html lang="it">`, the Italian menu, a switcher that goes to the right counterpart, and English pages unchanged.
- `git diff --stat` shown to the user. They review it and commit.
