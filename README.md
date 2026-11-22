# Personal site

Minimal static site (Astro) with bio, English translations of my articles, and slide decks.

```sh
npm install
npm run dev        # http://localhost:4321/
npm run build      # → dist/
```

## Content

- `src/data/profile.ts` — bio, stack, open-source list, publications list
- `src/content/articles/<slug>/index.md` — articles (images next to them in `img/`)
- `src/decks/<slug>.md` — slide decks, images in `public/slides/<slug>/img/`

### Slide format

Plain markdown. `---` on its own line separates slides.

```md
class: title          # optional first line: classes (title, middle, section, image)
# Heading

::: cols              # two columns; optional ratio: `::: cols 1.4fr`
left column
::: |
right column
:::

::: center            # any other word becomes a wrapper class (center, big, muted, card)
centered
:::

???
speaker notes (press N)
```

Keys: ←/→, space, Home/End, F — fullscreen. Long slides shrink to fit automatically. Print the page (⌘P) to get a PDF, one slide per page.

## Deploy

`.github/workflows/deploy.yml` builds the site on every push to `main` and publishes it to GitHub Pages
at `https://typeetfunc.github.io/`.

One-time setup: repo **Settings → Pages → Source: GitHub Actions**.

To serve it from a different place, set `SITE_BASE` / `SITE_URL` (e.g. for a custom domain).
