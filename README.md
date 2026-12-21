# latechlean.github.io

Website for **LA Tech Lean**, live at <https://latechlean.github.io>.

Spring 2025 course materials:
[LATechLean/ITPLxS25](https://github.com/LATechLean/ITPLxS25).

## Running it locally

Requires Ruby and Bundler.

```bash
bundle install
```

```bash
bundle exec jekyll serve
```

The site is then at <http://127.0.0.1:4000>. Restart the server after changing
`_config.yml`.

## Updating the homepage

| File | Section |
| --- | --- |
| `index.markdown` | Headline and the sentence beside it |
| `_data/proof.yml` | Proof stepper, with the goal after each line |
| `_data/research.yml` | Current parts of the research project |
| `_data/mathlib.yml` | Merged pull requests, copied from `farmanb/farmanb.github.io` |
| `_data/talks.yml` | Talks |
| `_data/courses.yml` | Courses |

Check the goals in `proof.yml` in Lean before changing a line.

## Adding a course

1. Add an entry to `_data/courses.yml`.
2. Copy `courses/itpl-s25.markdown` and change its `title`, `meta`, `permalink`,
   `course_id`, coursework, materials and description.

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

Posts with a `course` are listed on that course page. Posts without one are
listed under News on the homepage. The first category is shown as a tag.

## Adding a page

Add a file with `layout: page`, a `title` and a `permalink`. To show it in the
nav, add it to `nav` in `_config.yml`.

## Layout of the repo

```
_data/        homepage content
_layouts/     default, home, page, post, course
_includes/    head, header, footer, lockup, bulldog-lockup, live-proof,
              about, item, links, post-list
_sass/        latechlean.scss (design system), syntax.scss (code blocks)
assets/       main.scss (entry point), live-proof.js, images
courses/      one page per course
_posts/       announcements
```

## Design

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

- Wordmark: `_includes/lockup.html`. The ∀ and ∃ are transformed Archivo
  letters; do not replace them with the Unicode characters.
- Bulldog: `_includes/bulldog-lockup.html` and `assets/bulldog-lockup.svg`.

## Deployment

Pushes to `main` build and deploy via `.github/workflows/build-deploy.yml`. Pull
requests build without deploying. The Pages source must be set to
"GitHub Actions" under Settings → Pages.

## Credits

- Bulldog lockup, favicon, and avatar (`assets/bulldog-lockup.svg`,
  `favicon.png`, `favicon.ico`, `assets/avatar-bulldog.png`): drawn for this
  site.
- Alligator silhouette (`assets/gator-lockup*`): [PhyloPic](https://www.phylopic.org),
  CC0, by Ananth Srinivas.
- Louisiana outline (`assets/avatar-la-forall.png`): Natural Earth, public
  domain.
- Archivo is served from Google Fonts.
