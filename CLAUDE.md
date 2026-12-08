# steveqwang.github.io

Steve's personal site. Built with [Astro](https://astro.build), plain CSS, no frontend framework.
Deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Map of the repo

```
src/
  data/profile.ts       ← ALL personal content: About text, experience, skills, education, life, contact links
  i18n/ui.ts            ← interface text (nav, buttons, empty states), English + Chinese
  content/
    blog/tech/          ← technical posts, one .md file each
    blog/essays/        ← essays / non-technical posts (shown under Life)
    blog/invest/        ← investing posts: book notes, methods, market observations
    projects/           ← one .md file per project
    topics/             ← one learning map per direction: agents.md, llm.md, distributed.md, ai-eng.md (classic has none yet)
    library/            ← one .md file per book / video / article on the bookshelf
    travel/             ← one .md file per trip
  data/topics.ts        ← the five tech directions: name, colour, scope, and each one's knowledge tree
  content.config.ts     ← which fields a post / project must have (build fails if one is wrong)
  pages/                ← one file per URL (index = /, about = /about/, blog/… = /blog/…)
  components/ layouts/  ← reusable pieces (header, footer, post list, project card…)
  styles/global.css     ← all styling; colors and fonts are at the top
public/                 ← copied to the site as-is
  Yu_Steve_Wang_Resume.pdf, og.jpg (social share image), favicon.svg
  demos/<name>/index.html  ← standalone HTML pages embedded by projects
resume/                 ← how the resume PDF was generated (not part of the site build)
```

Bilingual text is written as `T('English', '中文')`. Both languages are in the HTML;
the 中文/EN button just switches which one is shown (saved in the browser).
Blog posts and projects are written in **one** language each — set `lang: zh` or `lang: en`.

## Preview the site on your computer

One-time setup:

1. Install Node.js 22 (LTS) from https://nodejs.org (the installer is fine), or `brew install node@22` on a Mac.
2. Check it works:
   ```bash
   node -v
   ```
   It should print `v22.something`.
3. Get the code and install dependencies (like `pip install -r requirements.txt`):
   ```bash
   git clone https://github.com/steveqwang/steveqwang.github.io.git
   ```
   ```bash
   cd steveqwang.github.io
   ```
   ```bash
   npm install
   ```

Every time:

```bash
npm run dev
```

Open http://localhost:4321 . The page reloads automatically when you save a file. `Ctrl+C` stops it.

Before pushing, check that the production build works (this is exactly what GitHub Actions runs):

```bash
npm run build
```

It ends with `Complete!` if all is well. If a post has a bad field, the error names the file and the field.
(Messages like `The collection "blog" does not exist or is empty` are harmless — they just mean there are no posts yet.)

## Add a blog post

1. Pick the folder: `src/content/blog/tech/` for technical posts, `src/content/blog/essays/` for essays,
   `src/content/blog/invest/` for investing posts.
2. Create a file there. **The file name becomes the URL**, so use lowercase English words and hyphens:
   `src/content/blog/tech/garnet-storage-notes.md` → https://steveqwang.github.io/blog/tech/garnet-storage-notes/
   Each tech post sets a `topic`: distributed | agents | llm | classic (传统开发) | ai-eng (AI 开发).
3. Paste this at the top, then write the post below it in normal Markdown:

   ```markdown
   ---
   title: 文章标题
   description: 一句话简介（会显示在列表里和搜索结果里，可以不写）
   date: 2026-12-07
   tags: [Garnet, 存储]
   lang: zh            # zh or en — the language the post is written in
   topic: distributed  # tech posts only: agents | llm | distributed | classic | ai-eng
   format: article     # article = finished long-form, note = learning note / TIL
   draft: false        # true = only visible in `npm run dev`, hidden on the live site
   ---

   正文从这里开始……
   ```

4. Images: put them in `public/images/` and write `![描述](/images/xxx.png)`.
5. Preview with `npm run dev`, then commit and push (see "Deploy").

### Interactive components in a post (MDX)

Name the file `.mdx` instead of `.md`. Put the component in `src/components/mdx/`
(an `.astro` file with HTML, CSS and a `<script>`), then import and use it in the post:

```mdx
---
title: …
---
import RingDemo from '../../../components/mdx/RingDemo.astro';

Some text, then the live demo:

<RingDemo />
```

Everything else about the post works the same as a `.md` post.

Tags get their own pages automatically (`/blog/tags/<tag>/`), and new posts show up on the home page,
the blog list and the RSS feed (`/rss.xml`) without any other change.

## Add a project

Each project is one file in `src/content/projects/`. There are two kinds.

**A. A link to somewhere else** (a GitHub repo, an app, a talk…):

```markdown
---
title: Project name
description: One or two sentences about what it is.
date: 2026-12-07
tags: [Python, Agents]
link: https://github.com/steveqwang/xxx
repo: https://github.com/steveqwang/xxx   # optional
featured: true      # show on the home page
lang: en
---
```

**B. A standalone HTML page embedded in the site** (e.g. the Garnet learning roadmap):

1. Make a folder `public/demos/garnet-roadmap/` and put your HTML file in it, **renamed to `index.html`**.
   If it uses other files (images, .js, .css), put them in the same folder and reference them with relative paths.
2. Create `src/content/projects/garnet-roadmap.md`:
   ```markdown
   ---
   title: Garnet 学习路线
   description: 一句话介绍
   date: 2026-12-07
   tags: [Garnet, 交互]
   embed: /demos/garnet-roadmap/
   featured: true
   lang: zh
   ---

   （可选）这里可以写一段背景介绍，会显示在嵌入页面下方。
   ```
3. Result: a card on /projects/ that opens https://steveqwang.github.io/projects/garnet-roadmap/ — your page in a frame, with an
   "Open full screen" button that opens the raw page at `/demos/garnet-roadmap/`.

Optional fields: `status: wip` shows the card with an "In progress" badge and no link; `draft: true` hides it on the live site.
If no project has `featured: true`, the home page shows the newest ones.

## Knowledge map (/tech/ → 知识体系)

Directions, in order: 分布式 (distributed), Agent (agents), LLM (llm), 传统开发 (classic), AI 开发 (ai-eng).
Each direction in `src/data/topics.ts` is a tree: `branches` (e.g. 复制与共识) → subjects (`L(...)`).
A subject with `post: 'tech/<file-name>'` shows as written and links to the post once that file exists;
one with neither `post` nor `href` shows as 规划中. To write up a planned subject: add the post
(format: note), then put its id in that subject's `post`. Add branches and planned subjects freely.

## Add a learning map to a topic page

Each direction has a page at `/topics/<id>/` (ids: `agents`, `llm`, `distributed`, `classic`, `ai-eng`).
It shows the learning map, then every post and project whose `topic` matches.
To fill in the map, create `src/content/topics/<id>.md`:

```markdown
---
core: 一句话说明这个主题的核心问题（显示在地图顶部）
updated: 2026-12-07
lang: zh
---

## 第一阶段：……
- ……
```

Until that file exists the page shows an "in progress" note instead.

## Add a book (or video, article, podcast) to the Library

One file per item in `src/content/library/`, e.g. `antifragile.md`:

```markdown
---
title: 反脆弱
author: Nassim Nicholas Taleb
kind: book          # book | video | podcast | article | essay
shelf: life         # life | tech | investing | other
cover: 短词          # optional: what the cover shows when the title is long (a video or article)
insight: 一两句话：它给我的核心启发
link: https://...   # optional
date: 2026-12-07    # optional, newest first
---

（可选）更长的读书笔记写在这里，会显示在条目下方。
```

## Add a trip

One file per trip in `src/content/travel/`, e.g. `2025-10-japan.md`:

```markdown
---
title: 日本关西
month: 2025-10          # year-month
status: visited         # visited | planned
places: [大阪, 京都, 奈良]
summary: 一句话总结（可选）
---

（可选）游记正文。
```

## Privacy

Only things meant to be public go in this repo: everything here is published.
Notion pages about salary, offers, background checks, ventures, stock research or health stay out.
The Investing area (/invest/) holds book notes, methods, market observations and, by the owner's choice,
the current portfolio (`src/data/holdings.ts`): one block per account (A-shares, US, crypto), names, codes and weight as % of that account only.
Never publish amounts, share counts, account details or screenshots of a brokerage app.
The "Principles" essay keeps its 家庭与人际关系 section as a heading only, with a note that it is private.

## Site structure

The header has three areas plus About: **Tech** (`/tech/`: knowledge map, projects, tech books; a new tech post should get a node in the map, or it won't be reachable from /tech/),
**Investing** (`/invest/`: investing posts, investing books) and **Life** (`/life/`: essays, travel, favourite films, life books).
The older pages (`/blog/`, `/projects/`, `/library/`, `/travel/`) still exist so old links keep working.

## Favourite films

`src/data/films.ts`: only titles rated five stars in the owner's Notion film log, with the Douban id.
Shown on /life/ as a poster wall with genre filters. Add or remove a line to change it.

## Motion and interaction

All effects respect "reduce motion" in the visitor's system settings (they switch off).
- Page changes animate with the browser's View Transitions (`@view-transition` in `global.css`);
  a home door morphs into its area hero because both carry the same `view-transition-name`.
- `src/scripts/fx.ts` (loaded on every page) adds opt-in effects by attribute:
  `data-tilt` (leans to the pointer, with a sheen), `data-count` (number counts up),
  `data-reveal` / `data-reveal-child` (rises in when first seen), `data-pills` (the pressed
  outline slides between toggle buttons), `data-glow` (card borders light up near the pointer).
  It also frosts the header on scroll and slides the hover pill in the nav.
- `HeroGem.astro`: the 3D garnet on the home and 404 pages (drag to spin, click for sparks).
- `HeroArt.astro`: the live drawing in each area hero (token grid / walking chart / route).
- The theme button reveals the new theme in a circle (script in `layouts/Base.astro`).

## Travel photos

Up to three per trip, listed under `photos:` in the trip file and stored in `public/images/travel/<trip>/`.
Strip EXIF (GPS, device) before committing. Prefer scenes without people; never publish photos of children.

## Edit your profile / About / contact links

Everything is in `src/data/profile.ts`. To add a social platform, add one line to `links`
(it appears on the Contact page and in the footer). The Microsoft entry under `experience`
started on 2026-12-25 (Steve confirmed). Its level is deliberately not published.
Keep the About page short: a few sentences up top; each job's bullets stay folded under "Details".

## Deploy

The live site deploys automatically whenever `main` changes (`.github/workflows/deploy.yml`).
Safest workflow:

1. Work on a branch:
   ```bash
   git checkout -b my-change
   ```
2. Run `npm run build` locally to make sure it builds.
3. Commit and push:
   ```bash
   git add -A
   ```
   ```bash
   git commit -m "Add post: xxx"
   ```
   ```bash
   git push -u origin my-change
   ```
4. Open a Pull Request on GitHub, look it over, click **Merge**. About a minute later the site is live.
   Progress is visible in the repo's **Actions** tab; a red ✗ there means the build failed and the old site stays online.

For a small change (one post) you can also commit straight to `main`.

One-time GitHub setting (already in place if the site is live): repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Rules for editing this site (for Claude and humans)

- Never invent content: no placeholder posts, fake projects or made-up experience. Empty lists show a "coming soon" state on their own.
- Keep both languages in sync when editing `profile.ts` or `ui.ts`.
- Check mobile (≈390px wide) and both themes after visual changes.
