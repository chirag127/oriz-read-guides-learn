---
okf_version: "0.3"
title: Oriz blog learn knowledge
description: Content layout, frontmatter contract, migration record and decisions for the learn hub (oriz.in/blog/learn/).
license: "MIT"
---

# Oriz blog learn knowledge

The learn hub covers learning, science and culture: exams, study skills, English, languages, science and space, history, culture and festivals, books and reading. It is not a YMYL hub.

- [Site](site.md): Astro static site, MDX content collection, URLs, checks, deploy and gotchas.
- [Decisions](decisions.md): content layout, frontmatter fields, MDX components, migration choices and what is still open.

## Where this repo lives (2026-12-11)

- Repository `chirag127/oriz-blog-learn`. It is a Git submodule of the blog umbrella `chirag127/oriz-guides` at `hubs/oriz-blog-learn/`. The umbrella is itself inside the top umbrella `chirag127/oriz-root` (at `guides/`).
- Local path: `C:/ws/repos/own/public/oriz-in/guides/hubs/oriz-blog-learn`. The old path `repos/own/public/oriz-blog-learn` is gone.
- `README.md` and `AGENTS.md` at the repo root give the same location and the agent rules.
- The repo has no relative paths to sibling repos. Kit packages come from the tarballs in `vendor/`.
- Shared blog rules, taxonomy and cross-hub checks live in the umbrella's `okf/`. Commit and push here first, then bump the pointer in the umbrella.

## Layout

- `content/<category>/<subcategory>/<slug>.mdx`: one post per file. Post URLs are flat, `/blog/<slug>/`, from the frontmatter `slug`.
- `migration.json`: every old item that belongs to this hub, with `old_path`, `old_url_guess`, `new_slug` and `status` (`migrated`, `merged` or `pending`).
- The site (Astro static output at `/blog/learn/`) lives in this repo: `src/`, `content/`. See [Site](site.md).
