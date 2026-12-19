# reasoned-beliefs: post package (social-content sc-20261219-does-the-average-american-hold-any-belie)

DRAFT for David's review. Nothing here has been published, deployed, pushed or posted.

| What | Where |
|---|---|
| Post (draft: true) | `src/data/blog/en/reasoned-beliefs.md` |
| Charts: Vega-Lite v6 specs, SVG, PNG, `alt.json` | `static/assets/blog/reasoned-beliefs/charts/` |
| Data behind both charts (transcribed from Wattenberg 2019 Tables 1 and 3a) | `static/assets/blog/reasoned-beliefs/data/` |
| OG card 1200x630, X card 1200x600 (SVG + PNG) | `static/assets/blog/reasoned-beliefs/og.*`, `x-card.*` |
| Social copy (X, LinkedIn, HN) + distribution plan | `social.md` |
| Checklist report, headline candidates, sources | `checklist.md` |

## Rebuild

```sh
cd static/assets/blog/reasoned-beliefs/charts
for c in levels knowledge; do for e in svg png; do ~/.dotfiles/bin/chart build $c.vl.json --out $c.$e --force; done; done
cd .. && rsvg-convert -w 1200 -h 630 og.svg -o og.png && rsvg-convert -w 1200 -h 600 x-card.svg -o x-card.png
```

## Before publishing

- Read the post for voice; the opening line "I went into this expecting to write a much meaner post" is David's stated suspicion from the idea record, not an invented anecdote. Cut it if it doesn't fit.
- Flip `draft: true` to `false` only after review.
- Build the site locally (`npm run build`); this package was not built (no node_modules in the fresh worktree).
