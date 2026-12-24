# developedbymo.dev

My portfolio. Plain HTML, CSS and JavaScript, with no framework, no dependencies and no build step.

| File | What it does |
| --- | --- |
| `index.html` | All the content and styles. The CSS is inline so the first response can paint the page. |
| `js/hero.js` | The 3D "mo". A tube mesh swept along the SVG path in `index.html`, drawn with WebGL2. If it fails to load, the flat drawing stays. |
| `js/site.js` | The signature game, click-to-load videos, copy button and data counter. |
| `sw.js` | Caches the site so repeat visits are instant and work offline. |

## Run it

```bash
python3 -m http.server
```

Then open http://localhost:8000.

## Deploy

GitHub Pages serves this folder as it is. In Settings → Pages, set the source to "Deploy from a branch", then `main` and `/ (root)`.

## Good to know

- The hero drawing, the 3D model and the signature game all read the same `<path id="mo">`. Change that path and all three change. `favicon.svg` and `favicon-light.svg` have their own copies.
- Visitors with a cached copy get new scripts and images on the visit after a change. To push one out straight away, bump `CACHE` in `sw.js`.

- Light and dark follow the visitor's system until they press the button in the header. The colours are at the top of the styles in `index.html`. There's also a green palette that replaces both: use `<html lang="en" data-palette="sage">`; the 3D letters follow along. The favicon, share image and `theme-color` are set separately.
- The blueprint behind the hero is one 600 × 400 SVG tile, `<pattern id="plan">`. `--plan` and `--plan-strength` set its colour and how visible it is.
- To change the portrait, replace `img/mostafa.avif` and `img/mostafa.webp` (square, 840 × 840).
- The CV link appears twice in `index.html`: in the hero and in the contact section.

## Credits

Brand icons are from [Simple Icons](https://simpleicons.org) (CC0).

## Fonts

[Dela Gothic One](https://github.com/syakuzen/DelaGothic) and [Recursive](https://github.com/arrowtype/recursive), both under the SIL Open Font License, subset to basic Latin.
