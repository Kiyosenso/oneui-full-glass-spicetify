<div align="center">

# One UI Translucent Glass

**An all-in-one, One UI-inspired Spotify theme for Spicetify — packing the floating frosted-glass player pill, rounded translucent panels, circular cover art, and dynamic blurred album-art backdrop into a single theme (no separate snippet or extension needed).**

![License](https://img.shields.io/github/license/Kiyosenso/oneui-full-glass-spicetify?style=flat-square)
![Stars](https://img.shields.io/github/stars/Kiyosenso/oneui-full-glass-spicetify?style=flat-square)
![Spicetify](https://img.shields.io/badge/Spicetify-Marketplace%20Theme-1DB954?style=flat-square&logo=spotify)

<br />

![One UI Translucent Glass Preview](./preview.jpg)

</div>

---

## ✨ Highlights

| Feature | Details |
| :--- | :--- |
| **Dynamic Blurred Backdrop** | Automatically adapts to the currently playing track's album art (`songchange` & `onplaypause`) with cached cover art for instant boot. |
| **One UI Frosted-Glass Pill** | Floating bottom player bar (`blur(36px) saturate(200%)`) with subtle top specular highlight and circular cover art. |
| **Seamless Translucent Panels** | Borderless rounded (`24px`) left library bar, middle view, and right Now Playing sidebar with smooth gradient top & sticky headers. |
| **Low-End Laptop Friendly** | Uses a single GPU-composited backdrop layer (`translateZ(0)`) instead of heavy live blur on huge scrolling panels. |
| **Icon & Cover Art Safe** | Never overrides contrast CSS variables or strips right-sidebar cover art backgrounds. |

---

## 📦 Installation

### Method 1 — Spicetify Marketplace (Recommended)
1. Open **Spotify** → **Marketplace** → **Themes**.
2. Set the sort dropdown to **Newest** (or **Last Updated**) or search **`One UI Translucent Glass`**.
3. Click **Install**.

### Method 2 — Manual Install (Windows PowerShell)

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

---

## 🎨 Customization

Edit `user.css` to tweak panel translucency or backdrop intensity, then run `spicetify apply`:

```css
:root {
  --oneui-panel-tint: rgba(12, 12, 16, 0.56); /* lower alpha = more see-through */
}
```

---

## 🔄 After a Spotify or Spicetify Update

When Spotify auto-updates on Windows, it replaces its UI bundle (`Apps\xpui\`), which temporarily unpatches Spicetify. The theme itself uses resilient semantic + `data-testid` selectors and a DOM cover-art fallback so it keeps working across UI updates—just run:

```powershell
spicetify backup apply
```

Or run the one-click restore script from this repo:

```powershell
irm "https://raw.githubusercontent.com/Kiyosenso/oneui-full-glass-spicetify/main/restore.ps1" | iex
```

---

## 📄 License

Released under the [MIT License](./LICENSE).
