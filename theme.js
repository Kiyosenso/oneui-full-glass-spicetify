// One UI Full-Window Translucent Glass Theme Script (Optimized & Reliable)
(function OneUIFullGlassTheme() {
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
    if (!window.Spicetify?.Player?.addEventListener || !document.body) {
      setTimeout(bootstrap, 200);
      return;
    }

    ensureBgLayer();

    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) setBackgroundUrl(cached, false);
    } catch (_) {}

    Spicetify.Player.addEventListener("songchange", updateArt);
    Spicetify.Player.addEventListener("onplaypause", updateArt);

    let checks = 0;
    function waitForInitialTrack() {
      if (hasLiveTrack || updateArt() || checks++ >= 30) return;
      setTimeout(waitForInitialTrack, 300);
    }
    waitForInitialTrack();
  }

  bootstrap();
})();
