# The Last Lesson — media

Put the **real** files for this game in this folder. Nothing here is generated
by the site: if a file is missing, the site shows an honest "cover art pending"
placeholder instead of fake artwork.

## Required files

| File | Where it appears | Recommended |
|---|---|---|
| `cover.jpg` | Hero, game card, modal banner | 16:9, at least 1280×720 (1920×1080 ideal) |
| `screenshot-1.jpg` | Screenshot gallery | 1920×1080, real in-game capture |
| `screenshot-2.jpg` | Screenshot gallery | 1920×1080, real in-game capture |
| `screenshot-3.jpg` | Screenshot gallery | 1920×1080, real in-game capture |

`.webp` also works; update the file extensions in `src/data/games.js` if you use it.

## Enable them in the site

Open `src/data/games.js` → the `the-last-lesson` entry:

1. `coverImage` already points to `/games/the-last-lesson/cover.jpg`.
2. Uncomment the `screenshots` examples and replace `alt` / `caption` with
   accurate descriptions. Add one object per real screenshot.

```js
screenshots: [
  {
    src: '/games/the-last-lesson/screenshot-1.jpg',
    alt: { en: 'What the player sees', tr: 'Oyuncunun gördüğü şey' },
    caption: { en: 'Short caption', tr: 'Kısa başlık' },
  },
],
```

Rules:

- Use in-game captures only. No mock-ups, concept art or AI images labelled as gameplay.
- Keep `alt` descriptive for screen-reader users.
- Delete a screenshot entry if the file is not real/ready.
