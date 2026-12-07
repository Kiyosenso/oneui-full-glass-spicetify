// One UI Full-Window Translucent Glass (Optimized & Reliable)
(function OneUIFullGlass() {
  const STYLE_ID = "oneui-full-glass-style";
  const BG_ID = "oneui-full-glass-bg";
  const CACHE_KEY = "oneui_glass_last_url_v2";
  let lastAppliedUrl = "";
  let hasLiveTrack = false;

  function resolveImageUrl(uri) {
    if (!uri || typeof uri !== "string") return "";
    if (uri.startsWith("spotify:image:")) {
      return "https://i.scdn.co/image/" + uri.slice("spotify:image:".length);
    }
    return uri;
  }

  function ensureBgLayer() {
    if (!document.body) return null;
    let bg = document.getElementById(BG_ID);
    if (!bg) {
      bg = document.createElement("div");
      bg.id = BG_ID;
      document.body.prepend(bg);
    }
    return bg;
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID) || !document.head) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      :root {
        --oneui-glass-art: none;
        --oneui-panel-tint: rgba(12, 12, 16, 0.56);
      }

      #${BG_ID} {
        position: fixed;
        inset: -40px;
        z-index: 0;
        pointer-events: none;
        background-color: #09090d;
        background-image: var(--oneui-glass-art);
        background-size: cover;
        background-position: center;
        filter: blur(38px) saturate(1.4) brightness(0.45);
        transform: translateZ(0) scale(1.08);
      }

      /* Keep shell transparent so blurred album art shows through */
      .Root__top-container {
        background-color: transparent !important;
      }

      /* Smooth gradient top bar — eliminates the abrupt horizontal seam above panels */
      .Root__globalNav {
        background-color: transparent !important;
        background-image: linear-gradient(
          to bottom,
          rgba(10, 10, 14, 0.58) 0%,
          rgba(10, 10, 14, 0.18) 65%,
          rgba(10, 10, 14, 0) 100%
        ) !important;
        border: none !important;
        box-shadow: none !important;
      }

      /* Borderless translucent left bar, middle view, and right sidebar */
      .Root__nav-bar,
      .Root__main-view,
      .Root__right-sidebar {
        background-color: var(--oneui-panel-tint) !important;
        border: none !important;
        outline: none !important;
      }

      /* Replace the deep green sticky topBar tint in main view with a translucent gradient */
      .Root__main-view .main-topBar-background,
      .Root__main-view .main-topBar-overlay {
        background-color: transparent !important;
        background-image: linear-gradient(
          to bottom,
          rgba(12, 12, 16, 0.40) 0%,
          rgba(12, 12, 16, 0) 100%
        ) !important;
      }

      /* Clear opaque background colors only (never strip background-image on right sidebar!) */
      #Desktop_LeftSidebar_Id,
      .main-yourLibraryX-libraryContainer,
      .main-yourLibraryX-library,
      .Root__main-view .main-view-container,
      .Root__main-view .main-view-container__scroll-node,
      .Root__main-view .main-view-container__scroll-node-child,
      .main-home-homeHeader,
      .main-entityHeader-backgroundColor,
      .main-actionBarBackground-background,
      #Desktop_PanelContainer_Id {
        background-color: transparent !important;
      }

      .Root__main-view .main-home-homeHeader,
      .Root__main-view .main-entityHeader-backgroundColor,
      .Root__main-view .main-actionBarBackground-background {
        background-image: none !important;
      }

      /* Subtle translucent cards */
      .main-card-card,
      .view-homeShortcutsGrid-shortcut {
        background-color: rgba(255, 255, 255, 0.06) !important;
      }

      .main-card-card:hover,
      .view-homeShortcutsGrid-shortcut:hover {
        background-color: rgba(255, 255, 255, 0.12) !important;
      }
    `;
    document.head.appendChild(style);
  }

  function setBackgroundUrl(url, persist) {
    if (!url || url === lastAppliedUrl) return;
    lastAppliedUrl = url;
    document.documentElement.style.setProperty("--oneui-glass-art", `url("${url}")`);
    if (persist) {
      try {
        localStorage.setItem(CACHE_KEY, url);
      } catch (_) {}
    }
  }

  function updateArt() {
    try {
      const meta = Spicetify?.Player?.data?.item?.metadata;
      if (!meta) return false;
      const raw =
        meta.image_xlarge_url ||
        meta.image_large_url ||
        meta.image_url ||
        meta.image_small_url;
      const url = resolveImageUrl(raw);
      if (!url) return false;
      hasLiveTrack = true;
      setBackgroundUrl(url, true);
      return true;
    } catch (_) {
      return false;
    }
  }

  function bootstrap() {
    if (!window.Spicetify?.Player?.addEventListener || !document.head || !document.body) {
      setTimeout(bootstrap, 200);
      return;
    }

    ensureBgLayer();
    injectStyles();

    // Show last cached art immediately while current track metadata hydrates
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) setBackgroundUrl(cached, false);
    } catch (_) {}

    Spicetify.Player.addEventListener("songchange", updateArt);
    Spicetify.Player.addEventListener("onplaypause", updateArt);

    // Poll briefly until initial Player.data.item.metadata is populated on cold start
    let checks = 0;
    function waitForInitialTrack() {
      if (hasLiveTrack || updateArt() || checks++ >= 30) return;
      setTimeout(waitForInitialTrack, 300);
    }
    waitForInitialTrack();
  }

  bootstrap();
})();
