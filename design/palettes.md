# Colour palettes

Three-colour palettes saved as candidates for the portfolio. Each one uses two
colours for the whole page and keeps the third (the accent) for the things
people should click.

| Palette | Base | Text / dark blocks | Accent (buttons, links) | Status |
|---|---|---|---|---|
| Cream + Ink + Burnt Orange | Cream `#F3EEE3` | Ink Black `#111111` | Burnt Orange `#D9541E` | **In use** |
| Navy + White + Hot Pink | Navy `#0F1B3D` | White `#FFFFFF` | Hot Pink `#FF3D8B` | Saved |
| Charcoal + Sand + Electric Blue | Charcoal `#1E1E1C` | Sand `#D8CBB3` | Electric Blue `#2F6BFF` | Saved |

## How the live palette is applied

- Page background cream `#F3EEE3`; cards `#FBF9F4`.
- Big colour blocks (ticker, featured projects, experience header, contact) are ink `#111111`.
- Photos are grayscale (no colour tint).
- Burnt orange `#D9541E` for buttons, dots, chart highlights and the hero underline.
- Small orange text uses a darker shade, `#B4461B`, so it passes WCAG AA contrast on cream (4.7:1).
- Button hover: `#B4461B`.

## CSS tokens

```css
/* In use */
--cream: #F3EEE3; --ink: #111111; --accent: #D9541E; --accent-text: #B4461B;

/* Saved: navy + white + hot pink */
--navy: #0F1B3D; --white: #FFFFFF; --hot-pink: #FF3D8B;

/* Saved: charcoal + sand + electric blue */
--charcoal: #1E1E1C; --sand: #D8CBB3; --electric-blue: #2F6BFF;
```
