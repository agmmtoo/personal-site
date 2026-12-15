# agmmtoo — personal site

Built with [Astro](https://docs.astro.build), starting from the official blog template
(`npm create astro@latest -- --template blog`). Static output, deployed to
<https://agmmtoo.pages.dev>.

## Commands

| Command          | Action                                       |
| :--------------- | :------------------------------------------- |
| `yarn install`   | Install dependencies (Node 22.23.4 or later) |
| `yarn dev`       | Dev server at `localhost:4321`               |
| `yarn build`     | Build the static site to `./dist/`           |
| `yarn preview`   | Serve `./dist/` locally                      |
| `yarn check`     | Type-check `.astro` and `.ts` files          |

## Where things live

- `src/content/posts/` — writing, one Markdown (or MDX) file per post. Frontmatter:
  `title`, `description`, `pubDate`, optional `updatedDate` and `tags`.
- `src/data/projects.json` — projects, in display order. `featured` puts one on the
  landing page, `hidden` keeps it off the site, and `repo` overrides the GitHub repo
  (default `agmmtoo/<slug>`) whose README becomes the project page.
- `src/content.config.ts` — schemas for both of the above.
- `src/styles/global.css` — colors (light and `.dark`), spacing and typography.
- `src/data/resume.ts` — the short public profile behind `/resume/`, the home page's About
  section, `/llms.txt` and the JSON-LD. The full resume lives on LinkedIn: keep email, phone,
  employers and detailed history out of this file (the repo is public).
- `src/consts.ts` — site title, description and social links.

## Build-time network access

The build fetches each project's README from GitHub, plus the latest commit of this repo
for the footer. If either fails, the build still succeeds: a project page falls back to
its description, and the footer leaves out the "Updated on" line. Set `GITHUB_TOKEN` to
avoid GitHub API rate limits on shared CI machines.
