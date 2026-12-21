# latechlean.github.io

Website for **LA Tech Lean**: research, mathlib contributions, talks and courses.

Live at <https://latechlean.github.io>. Materials for the Spring 2025 course
live in a separate repo:
[LATechLean/ITPLxS25](https://github.com/LATechLean/ITPLxS25).

## Running it locally

Requires Ruby and Bundler.

```bash
bundle install
```

```bash
bundle exec jekyll serve
```

The site is then at <http://127.0.0.1:4000>. Pass `--port 4001` if that port is
busy. Edits to posts, pages, layouts and styles rebuild automatically;
**changes to `_config.yml` require restarting the server.**

Note: the Gemfile includes `logger` explicitly. It left Ruby's default gems in
Ruby 4.0, and Jekyll 4.4 still expects it — without it the server won't boot on
Ruby 4.x.

## Updating the homepage

The homepage is assembled by `_layouts/home.html` from the files in `_data/`.
To add an item, copy an existing entry and edit it.

| File | Section |
| --- | --- |
| `index.markdown` | Headline and the sentence beside it |
| `_data/proof.yml` | The proof stepper, with the goal after each line |
| `_data/research.yml` | Research stages |
| `_data/mathlib.yml` | Merged pull requests, copied from `farmanb/farmanb.github.io` |
| `_data/talks.yml` | Talks |
| `_data/courses.yml` | Courses |

The goals in `proof.yml` are text, not live Lean output, so check them in Lean
before changing a line.

## Adding a course

Add an entry to `_data/courses.yml`, then copy `courses/itpl-s25.markdown` and
change its `permalink`, `course_id`, coursework and materials. Posts whose front
matter has the same value under `course` are listed on that course page.

## Adding a post

Create `_posts/YYYY-MM-DD-slug.markdown` with front matter:

```yaml
---
layout: post
title: "Homework 3"
date: 2025-04-15 10:00:00 -0600
categories: homework
course: itpl-s25
---
```

With `course`, the post appears on that course page. Without it, the post appears
in a News section on the homepage, which is hidden while there are no such posts.
The first entry in `categories` is shown as a tag in those lists and on the post
itself. Existing categories are `welcome`, `homework` and `projects`.
Posts appear newest-first automatically; nothing needs registering.

For a standalone page, add a file with `layout: page`, a `title`, and a
`permalink`. To have it appear in the nav, add it to `nav` in
`_config.yml` — the nav is an explicit list, not everything in the repo.

## Layout of the repo

This site does **not** use a gem theme. It was originally stock
[minima](https://github.com/jekyll/minima), but the brand system fought minima's
defaults at every turn, so the theme was replaced with a small one in-repo.
Everything that renders a page is here and editable.

```
_data/        homepage content (see above)
_layouts/     default, home, page, post, course
_includes/    head, header, footer, lockup, bulldog-lockup, live-proof, and
              small list pieces (about, item, links, post-list)
courses/      one page per course
_sass/        latechlean.scss (the whole design system), syntax.scss (code blocks)
assets/       main.scss (entry point), live-proof.js, image assets
_posts/       announcements
```

`assets/main.scss` is the stylesheet entry point; it pulls in the two partials
with `@use`. That requires Dart Sass, which matters for CI — see below.

## The marks

The wordmark is "LA Tech Lean" with two letter substitutions: the **A of LA is
the logical ∀**, the **E of Tech is ∃**.

Both glyphs are real Archivo Bold letters transformed in SVG — the ∀ is an `A`
flipped vertically, the ∃ an `E` mirrored horizontally, each in a box matching
the real letter's advance width so spacing holds at any size. **Do not swap
these for the Unicode characters ∀ (U+2200) and ∃ (U+2203)** — they fall back to
a math font and won't match the surrounding type.

The markup lives in `_includes/lockup.html` and is used at two sizes, set by
the class passed in: `ll-word--header` and `ll-word--footer`.
Change the include and every instance follows.

The nav also carries the **bulldog lockup** (`_includes/bulldog-lockup.html`),
which is a front-facing bulldog face biting down on Lean's turnstile `⊢`, so
that the bulldog is chomping on the goal. It is drawn entirely with straight
edges to match the rest of the system, it is roughly 1.3:1, and it holds down
to 34px tall. The bar runs through the mouth and out of the far cheek, and the
upper lip and the two fangs must paint *over* the bar. The eyes and nose are
cut-outs, whereas the fangs are filled white to match the header panel.

Square uses take the same face on a tile of the page ground.
The favicon crops to the face, with the bar running edge to edge and no stem,
whereas the touch icon and social image show the whole lockup.

### Tokens

| Token | Value |
| --- | --- |
| Pine (headings, rules, dark panels) | `#143a2c` |
| Body text | `#1b2621` |
| Amber accent | `#c8750a` |
| Amber, text-safe on light | `#8a4f00` |
| Amber, on dark panels | `#f0a63a` |
| Page ground | `#f2f5f1` |
| Font | Archivo (400/500/700) |
| Divider | 2px solid pine |
| Corner radius | 0 everywhere |

The system is Modernist: flat, flush left, zero radius, 2px rules, amber used
sparingly.

## Deployment

Pushes to `main` build and deploy via GitHub Actions
(`.github/workflows/build-deploy.yml`). Pull requests build too, but publish
nothing.

The workflow builds from this repo's `Gemfile.lock` rather than using
`actions/jekyll-build-pages`. That is deliberate: the prebuilt action uses the
`github-pages` gem (Jekyll 3.x with LibSass), which does not support the `@use`
rules in `assets/main.scss` and ignores the Jekyll 4.4 pin. Building from the
lockfile keeps CI and local identical.

This requires the repo's **Pages source to be set to "GitHub Actions"** under
Settings → Pages, not "Deploy from a branch".

## Credits

- Bulldog lockup, favicon, and avatar (`assets/bulldog-lockup.svg`,
  `favicon.png`, `favicon.ico`, `assets/avatar-bulldog.png`): drawn for this
  site.
- Alligator silhouette (`assets/gator-lockup*`): [PhyloPic](https://www.phylopic.org),
  CC0, by Ananth Srinivas.
- Louisiana outline (`assets/avatar-la-forall.png`): Natural Earth, public
  domain.
- Archivo is served from Google Fonts.
