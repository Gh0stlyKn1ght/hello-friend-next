# Hello Friend Next

A small, Markdown-powered field journal built with Next.js. The homepage leads with the latest entry, the archive lists every post, and the article view switches to a light, book-like reading layout.

![Desktop homepage showing the featured entry and journal index](docs/screenshots/home-desktop.png)

See the [desktop article view](docs/screenshots/article-desktop.png) and [mobile homepage](docs/screenshots/home-mobile.png).

## Run locally

Use Node.js 22 or newer. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). There are no environment variables, accounts, or database to set up.

Press **Ctrl+C** in the terminal to stop the dev server.

### If the dev preview reports a JSON error

If Next.js shows `Unexpected end of JSON input`, stop the dev server and restart it with `npm run dev`. If the error persists, stop it again, delete the generated `.next/dev/` directory from the repository root, then restart and refresh the browser. This clears only development output and leaves Markdown, source files, and the production export untouched. [Next.js issue #96259](https://github.com/vercel/next.js/issues/96259) tracks the dev-server error.

## Write a post

Add a Markdown file to `content/post/`. Its filename becomes the URL slug, so `content/post/field-notes.md` appears at `/post/field-notes/`. Posts sort newest first by `date`. Use YAML or TOML front matter. For example:

```markdown
---
title: Field Notes
date: "2026-11-28"
author: Your Name
description: What I noticed on the walk home.
cover: img/field-notes.jpg
---

Write your entry here.
```

`author` and `cover` are optional. Put cover images in `public/img/` and use `img/your-image.jpg` in the front matter. Edit `content/about.md` and `content/showcase.md` for the other pages. Standard Markdown and GitHub-flavored Markdown render directly. Hugo-specific shortcodes, templates, and RSS configuration aren’t part of this edition.

## Build and test

```sh
npm test
```

This creates the production export and checks the homepage, archive, article, About, Showcase, and bundled assets. To build without running the checks, use `npm run build`.

Deploy the generated `out/` directory to a static host at the site root. The host should serve directory indexes for URLs such as `/post/hello/`. No Node.js server is needed after the build. Rebuild to publish content changes.

## Inspiration and credits

This project started as a fork of [Hello Friend](https://github.com/panr/hugo-theme-hello-friend), the Hugo theme by Radek Kozieł (panr) and its contributors. The pink terminal cursor, the journal’s name, and the sample entry carry forward the original inspiration. The sample entry references *Mr. Robot*, season 1, episode 1. The earlier Hugo implementation remains available [in the project history](https://github.com/Gh0stlyKn1ght/hello-friend-next/tree/05c4ecfd03d75a0c96853737c01ecb538efea62c).

The project code retains the original [MIT license](LICENSE.md). The bundled [Inter](https://github.com/rsms/inter) fonts by Rasmus Andersson and the Inter Project Authors are distributed under the [SIL Open Font License](public/Inter-OFL.txt).
