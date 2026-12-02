# kuosman.github.io

Personal site and blog, built with [Jekyll](https://jekyllrb.com/) and published with GitHub Pages.
The layout, styles and scripts are in `_layouts`, `_includes`, `css` and `js` (no CSS framework, no jQuery).
The original theme was [Beautiful Jekyll](https://deanattali.com/beautiful-jekyll/) by Dean Attali (MIT, see `LICENSE`).

## Preview locally

Needs [Docker Desktop](https://www.docker.com/products/docker-desktop/). Ruby does not have to be installed.

```powershell
docker compose up --build
```

Open http://localhost:4000. The first start builds the image (a few minutes), the next ones take about 30 seconds.
The browser reloads by itself when you save a file. Jekyll rebuilds the whole site on every change, which takes about 20 seconds.

| Command | Description |
| ------ | ---------- |
| ```docker compose up --build``` | build the image and start the preview |
| ```docker compose up -d``` | start the preview in the background |
| ```docker compose logs -f``` | follow Jekyll output and errors |
| ```docker compose down``` | stop the preview |
| ```docker compose build --no-cache``` | rebuild the image (needed if `Gemfile` changes) |

Notes:

- The preview uses `_config.dev.yml` on top of `_config.yml`: `url` is `http://localhost:4000` and the folder
  `pages/vantaa` is left out, because reading its thousands of files through the Windows volume would make every
  rebuild take minutes. So the Vantaa page is missing in the preview. The real site is not affected.
- The site is built from the same gem versions as GitHub Pages (`github-pages` 197, Ruby 2.7), pinned in `Gemfile`.

## Posts and pages

- Posts are in `_posts` and named `YYYY-MM-DD-title.md`. Front matter: `layout: post`, `title`, `subtitle`, `tags`
  (and `gh-repo` / `gh-badge` for the GitHub follow button).
- Pages are in `pages` (the navigation is in `_config.yml` under `navbar-links`).
- The Lego instruction PDFs are not in the repository. They are assets of the GitHub release `legot-pdf`
  and `pages/other/legot.md` links to them (`.../releases/download/legot-pdf/<file>.pdf`).
  To add one: `gh release upload legot-pdf <file>.pdf`.
- The "About me" page is generated from `_data/me.yml` and shown as code. Edit the YAML file, not the page
  (the instructions are at the top of the file).
- Page front matter options: `wide: true` (wide content area), `css-class: cards-table` (tables turn into cards on mobile),
  `lang: fi` (page language).
- The browser tab title is `<site title> - <page title>` and the breadcrumbs are built from the page address and
  the menu in `_config.yml`, so a new menu item gets both without extra work.
- Big files (over 50 MB) do not belong in git. Attach them to a GitHub release and link to the release asset,
  see the post "GitHub release as file storage".
