# andymoran.io

A link hub for [Andy Moran](https://andymoran.io) — software engineer turned
CFP® professional.

Static HTML, hand-written CSS, vanilla JavaScript. No framework, no build step,
no third-party requests except the analytics tag. Served by GitHub Pages.

## Editing

**Links** live in [`assets/js/data.js`](assets/js/data.js). Add an object to the
right section, or set `enabled: false` to hide one without deleting it. Rows are
numbered automatically in the order they appear.

```js
{
  label: 'ipo guide for tech employees',
  note: 'optional muted second line',   // optional
  url: 'https://adastrafp.com/ipo-guide/',
  tag: 'guide',                          // right-hand marker
  icon: 'linkedin',                      // optional, must exist in the sprite
}
```

`utm_source=andymoranio` is appended automatically, and only for hosts listed in
`OWNED_HOSTS`. Write URLs plain — don't add the parameter by hand. Set
`utm: false` on a link to opt it out.

**Name, tagline and bio** live as real HTML in [`index.html`](index.html), not in
`data.js`, so crawlers and social scrapers get them without running JavaScript.

**Icons** are inline SVG `<symbol>`s at the top of `index.html`. Add one there and
reference it by `icon: 'name'` (the sprite ids are prefixed `i-`).

## CFP Board certification marks

The marks are governed by [CFP Board's marks guide](https://www.cfp.net/career-and-growth/market-yourself/how-to-use-the-cfp-marks)
and the rules survive any redesign:

- Always **capitals** — `CFP®`, `CERTIFIED FINANCIAL PLANNER®`. The site's
  lowercase styling does not apply to them; they're wrapped in `.marks`.
- Always an **adjective followed by an approved noun**: *certificant,
  professional, practitioner, certification, mark, exam*. "a CFP®" is not
  allowed; "a CFP® professional" is.
- Registered `®`, not `™`.
- Never in a domain name, URL or email address.
- The ownership attribution in the page footer must stay.

## Structure

```
index.html                 markup, meta, icon sprite, identity copy
assets/css/style.css       all styling; design tokens at the top
assets/js/data.js          link data
assets/js/app.js           rendering, utm, dialog, outbound analytics
assets/fonts/              JetBrains Mono, latin subset, variable woff2
assets/img/                headshot + social card
```

## Local preview

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Credits

Type is [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (OFL).

Previously based on [johnggli/linktree](https://github.com/johnggli/linktree) —
thanks John. None of that code remains after the 2026 rebuild, but the site
lived on it for years.
