(() => {
  "use strict";

  // Each channel maps to a live YouTube search query. The embedded player is
  // told to load that search as a "playlist" (listType=search), so it always
  // reflects whatever is actually broadcasting live right now — nothing here
  // is a fixed/hardcoded video that could go stale.
  const CHANNELS = [
    { id: "all",        icon: "📡", label: "All Live Sports",     query: "live sports" },
    { id: "football",   icon: "⚽", label: "Football / Soccer",   query: "live football match" },
    { id: "basketball", icon: "🏀", label: "Basketball",          query: "live basketball game" },
    { id: "cricket",    icon: "🏏", label: "Cricket",              query: "live cricket match" },
    { id: "tennis",     icon: "🎾", label: "Tennis",               query: "live tennis match" },
    { id: "combat",     icon: "🥊", label: "Boxing / MMA",         query: "live boxing MMA fight" },
    { id: "baseball",   icon: "⚾", label: "Baseball",             query: "live baseball game" },
    { id: "amfootball", icon: "🏈", label: "American Football",   query: "live NFL football game" },
    { id: "motorsport", icon: "🏁", label: "Motorsport",           query: "live F1 racing" },
    { id: "esports",    icon: "🎮", label: "Esports",              query: "live esports tournament" },
    { id: "hockey",     icon: "🏒", label: "Hockey",                query: "live hockey game" },
    { id: "golf",       icon: "⛳", label: "Golf",                  query: "live golf tournament" },
  ];

  const rail = document.getElementById("rail");
  const grid = document.getElementById("channel-grid");
  const player = document.getElementById("player");
  const nowPlayingTitle = document.getElementById("now-playing-title");
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");

  function embedUrlFor(query) {
    const params = new URLSearchParams({
      listType: "search",
      list: query,
      autoplay: "0",
      rel: "0",
      modestbranding: "1",
    });
    return `https://www.youtube.com/embed?${params.toString()}`;
  }

  function tune(query, label) {
    player.src = embedUrlFor(query);
    nowPlayingTitle.textContent = label;
    document.title = `${label} · LiveRail`;
  }

  function setActiveChannel(id) {
    rail.querySelectorAll(".channel").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.id === id);
    });
  }

  function renderRail() {
    CHANNELS.forEach((ch, i) => {
      const btn = document.createElement("button");
      btn.className = "channel" + (i === 0 ? " active" : "");
      btn.dataset.id = ch.id;
      btn.innerHTML = `
        <span class="channel-num">${String(i + 1).padStart(2, "0")}</span>
        <span class="channel-icon">${ch.icon}</span>
        <span>${ch.label}</span>
      `;
      btn.addEventListener("click", () => {
        setActiveChannel(ch.id);
        tune(ch.query, ch.label);
        searchInput.value = "";
      });
      rail.appendChild(btn);
    });
  }

  function renderGrid() {
    // Skip the first (All) and current default when building the "other channels" grid
    CHANNELS.slice(1).forEach((ch) => {
      const card = document.createElement("button");
      card.className = "card";
      card.innerHTML = `
        <span class="card-icon">${ch.icon}</span>
        <span class="card-title">${ch.label}</span>
        <span class="card-sub">tune in →</span>
      `;
      card.addEventListener("click", () => {
        setActiveChannel(ch.id);
        tune(ch.query, ch.label);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      grid.appendChild(card);
    });
  }

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = searchInput.value.trim();
    if (!q) return;
    setActiveChannel(""); // clear rail selection for custom searches
    tune(`${q} live`, q);
  });

  renderRail();
  renderGrid();
  tune(CHANNELS[0].query, CHANNELS[0].label);

  // ---------- PWA install prompt ----------
  let deferredPrompt = null;
  const installBtn = document.getElementById("install-btn");

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.hidden = false;
  });

  installBtn.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.hidden = true;
  });

  window.addEventListener("appinstalled", () => {
    installBtn.hidden = true;
  });

  // ---------- Service worker ----------
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {
        /* offline shell is a nice-to-have, not critical path */
      });
    });
  }
})();
