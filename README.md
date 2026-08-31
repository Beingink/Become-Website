# Become® — Homepage Redesign

A redesign of the become.team homepage, restructured around the "living consultancy" brief: the studio's 13-year track record stays on the page, but a live editorial layer sits on top of it — a current-appearance strip, a weekly activity rail, and a dedicated space for internal tools and thinking.

## What changed vs. the current homepage

1. **Sharper hero CTAs** — "Explore our work" / "Talk to a founder"
2. **Live announcement strip** — a swappable module just below the hero, currently showing a founder conference appearance
3. **This Week at Become** — a horizontally-scrolling rail of short, current updates (client conversations, projects in flight, upcoming launches)
4. **Become Experiments** — a dedicated, individually-credited space for internal tools like Emerge, separate from client work
5. **Two-path contact section** — a free fit call for prospective projects, and a paid Founder Office Hours session for a single specific question

Every accent color on the page (brass / moss green / indigo) maps to one of the three proof types the brief describes — established, living, and intellectual proof — so the color-coding is structural, not decorative.

## Files

```
index.html      – markup and content
styles.css      – all styling (design tokens live at the top, in :root)
script.js       – nav behavior, scroll reveals, the weekly rail controls, testimonial carousel
```

No build step, no dependencies. It's a static site — open `index.html` in a browser, or push the folder to GitHub Pages.

## Viewing it locally

Just open `index.html` directly, or serve it so relative paths and fonts behave exactly as they will in production:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Publishing with GitHub Pages

1. Push this folder to a repo.
2. In the repo, go to **Settings → Pages**.
3. Under **Source**, pick the branch (usually `main`) and root folder.
4. Save — GitHub will give you a live URL a minute or two later.

## Placeholder content to replace before shipping

A few sections carry example copy that should be swapped for the real thing:

- **Live announcement strip** — currently shows a placeholder conference, date, and city for Harish. Update or remove this module per the next actual appearance.
- **Become Experiments / Emerge** — the one-sentence description of what Emerge solves is a placeholder. Swap in Gayathri's actual description.
- **Testimonials** — reworded from the original client quotes rather than copied verbatim; worth checking each one against what the client actually said and re-approving before publishing.

## Design tokens

Colors, type, and spacing are all defined as CSS custom properties at the top of `styles.css` (`:root`), so palette or font changes only need to happen in one place.
