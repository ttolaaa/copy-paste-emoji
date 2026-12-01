# Little Emoji

A white-and-mint, responsive copy-paste library with 402 curated emojis, symbols, and kaomoji, including 90 trending black-and-white aesthetic symbols. The top 24 are featured on the home page. Includes search, categories, favorites, recent copies, and a combination collector.

## Run

Requires Node.js; no dependencies or install step.

```sh
node server.js
```

Open http://localhost:3000. To use another port, set the `PORT` environment variable.

```sh
node --check app.js
node --check server.js
```

Click an emoji to copy it, use its heart button to save it, or enable **Collect a combo** to copy several together. Click an item in the combo tray to remove it. Press `/` to focus search. Favorites and the 48 most recently copied emojis are stored locally in your browser.

Clipboard copying requires localhost or HTTPS and browser clipboard permission. Storage and clipboard errors are reported in the page. Emoji appearance and support depend on your device's fonts. The optional Google Fonts stylesheet enhances typography; system fonts work offline.
