# One UI Translucent Glass (Spicetify Theme)

![Preview](./preview.jpg)

A lightweight, full-window **One UI-inspired translucent Spicetify theme** featuring a floating frosted-glass player pill, borderless rounded translucent panels, circular cover art, and a dynamically blurred album-art backdrop.

## Features

- **Dynamic Blurred Album-Art Backdrop:** Smoothly updates with the current song (`songchange` & `onplaypause`) and caches the last artwork URL for instant boot.
- **Floating One UI Frosted-Glass Pill:** Translucent rounded bottom player bar (`backdrop-filter: blur(36px) saturate(200%)`) with subtle top specular highlight and circular cover art.
- **Borderless Translucent Panels & Gradient Headers:** Left sidebar, middle view, right Now Playing sidebar, and top navigation bar blend seamlessly with smooth vertical gradients.
- **Low-End Laptop Friendly:** Uses a single GPU-composited backdrop layer (`translateZ(0)`) with no heavy live blur on huge scrolling panels.

## Installation

### Option 1: Spicetify Marketplace
Search for **One UI Translucent Glass** in the **Themes** tab of Spicetify Marketplace and click **Install**.

### Option 2: Manual Install (Windows PowerShell)

```powershell
$themeDir = Join-Path $env:APPDATA "spicetify\Themes\OneUI-Glass"
New-Item -ItemType Directory -Force -Path $themeDir | Out-Null
$base = "https://raw.githubusercontent.com/Kiyosenso/oneui-full-glass-spicetify/main"
Invoke-WebRequest "$base/user.css" -OutFile (Join-Path $themeDir "user.css")
Invoke-WebRequest "$base/color.ini" -OutFile (Join-Path $themeDir "color.ini")
Invoke-WebRequest "$base/theme.js" -OutFile (Join-Path $themeDir "theme.js")
spicetify config current_theme OneUI-Glass color_scheme OneUI-Glass inject_css 1 replace_colors 1 inject_theme_js 1
spicetify apply
```

## License

MIT — free for everyone to use and modify.
