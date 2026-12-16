# Seasonal theme

A colour palette that changes every two months, shared by any tool that wants it.

## Files
- `palette.json`: the colours. **Edit this to change them.** Any language can read it.
- `theme.js`: optional helper for web pages.

## Using it in a web page
Serve this folder, then:

    import('/theme/theme.js').then((t) => t.install());

It sets these CSS variables on the root element:

| Variable | Meaning |
|---|---|
| `--season-h0` to `--season-h5` | six hues (degrees) for telling items apart |
| `--season-sat` | saturation (percent) |
| `--season-accent` | main hue (degrees) |

Always give a fallback, so the tool still works without the theme:

    color: hsl(var(--season-accent, 10) var(--season-sat, 75%) 50%);

## Using it elsewhere
Read `palette.json` and pick the entry whose `months` holds the current month (1-12).
Lightness, text and background colours are left to each tool.
