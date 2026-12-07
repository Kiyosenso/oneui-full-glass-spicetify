# One UI Full-Window Translucent Glass (Spicetify Extension)

![Preview](./preview.jpg)

A lightweight, performance-friendly Spicetify extension that renders a dynamically blurred album-art backdrop behind the entire Spotify window and turns the **left sidebar**, **middle main view**, **right Now Playing sidebar**, and **top navigation bar** into smooth, borderless translucent glass.

Designed to pair cleanly with the **One UI Translucent Pill & Rounded UI** Marketplace snippet without breaking icons, buttons, or Now Playing cover art.

## Features

- **Dynamic Album-Art Backdrop:** Automatically updates from the currently playing track's cover art (`songchange` & `onplaypause`) and caches the last cover URL for instant appearance on startup.
- **Full-Window Translucency:** Softly tints the left library bar, main content view, right sidebar, and cards while keeping text and icons crisp.
- **Smooth Gradient Headers:** Replaces the harsh top navigation seam and sticky Home header tint with smooth vertical translucent gradients.
- **Low-End Laptop Friendly:** Uses a single GPU-composited background layer (`translateZ(0)`) with no live `backdrop-filter` blur on scrolling panels and no CSS variable overrides that break contrast icons.

## Installation

### Windows (PowerShell)

```powershell
$extDir = Join-Path $env:APPDATA "spicetify\Extensions"
New-Item -ItemType Directory -Force -Path $extDir | Out-Null
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/Kiyosenso/oneui-full-glass-spicetify/main/oneui-full-glass.js" -OutFile (Join-Path $extDir "oneui-full-glass.js")
spicetify config extensions oneui-full-glass.js
spicetify apply
```

### macOS / Linux

```bash
EXT_DIR="${XDG_CONFIG_HOME:-$HOME/.config}/spicetify/Extensions"
mkdir -p "$EXT_DIR"
curl -fsSL "https://raw.githubusercontent.com/Kiyosenso/oneui-full-glass-spicetify/main/oneui-full-glass.js" -o "$EXT_DIR/oneui-full-glass.js"
spicetify config extensions oneui-full-glass.js
spicetify apply
```

*(Tip: Restart Spotify cleanly if it was open during `spicetify apply`.)*

## Customization

Edit `--oneui-panel-tint` or the `filter` line in `oneui-full-glass.js` to adjust transparency or background brightness, then run `spicetify apply`:

```css
--oneui-panel-tint: rgba(12, 12, 16, 0.56); /* lower alpha = more see-through */
```

## Uninstall

```bash
spicetify config extensions oneui-full-glass.js-
spicetify apply
```

## License

MIT — free for everyone to use and modify.
