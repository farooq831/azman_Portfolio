/**
 * Azman Niazi Portfolio — Interactive Media, Video Cinema & Gallery Engine
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  /* ========================================================================
     SVG ICON HELPERS
     ======================================================================== */
  const SOCIAL_ICONS = {
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
  };

  const ARROW_UP_RIGHT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M7 7h10v10"/></svg>`;
  const CHEVRON_DOWN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;
  const PLAY_ICON = `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="8 5 19 12 8 19 8 5"/></svg>`;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ========================================================================
     TOAST & COPY-TO-CLIPBOARD
     ======================================================================== */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function setupCopyButtons() {
    document.addEventListener("click", async (event) => {
      const btn = event.target.closest("[data-copy]");
      if (!btn) return;
      const value = btn.getAttribute("data-copy");
      const label = btn.getAttribute("data-copy-label") || "Value";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const temp = document.createElement("textarea");
          temp.value = value;
          temp.style.position = "fixed";
          temp.style.opacity = "0";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          temp.remove();
        }
        showToast(`${label} copied: ${value}`);
      } catch (_) {
        showToast(`${label}: ${value}`);
      }
    });
  }

  /* ========================================================================
     MODAL / LIGHTBOX / VIDEO PLAYER STATE
     ======================================================================== */
  const modal = document.getElementById("detailModal");
  const modalDialog = document.getElementById("modalDialog");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  let activeLightbox = null; // { items, index, renderer }

  function openModal(html, wide = false) {
    if (!modal || !modalBody) return;
    if (modalDialog) modalDialog.classList.toggle("modal-dialog--wide", wide);
    modalBody.innerHTML = html;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    // Pause & clear any active video playback
    const vid = modalBody?.querySelector("video");
    if (vid) {
      vid.pause();
      vid.removeAttribute("src");
      vid.load();
    }
    activeLightbox = null;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function navigateLightbox(delta) {
    if (!activeLightbox || activeLightbox.items.length < 2) return;
    const len = activeLightbox.items.length;
    activeLightbox.index = (activeLightbox.index + delta + len) % len;
    activeLightbox.renderer(activeLightbox.items, activeLightbox.index);
  }

  function setupModal() {
    if (!modal) return;
    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal || event.target.closest("[data-close-modal]")) {
        closeModal();
        return;
      }
      if (event.target.closest("[data-lb-prev]")) {
        navigateLightbox(-1);
        return;
      }
      if (event.target.closest("[data-lb-next]")) {
        navigateLightbox(1);
      }
    });
    document.addEventListener("keydown", (event) => {
      if (!modal.classList.contains("is-open")) return;
      if (event.key === "Escape") closeModal();
      else if (event.key === "ArrowLeft") navigateLightbox(-1);
      else if (event.key === "ArrowRight") navigateLightbox(1);
    });

    // Mobile Swipe Left / Right inside Cinema Video & Lightbox Modal
    let touchStartX = 0;
    let touchStartY = 0;
    modal.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches.length) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    modal.addEventListener(
      "touchend",
      (e) => {
        if (!activeLightbox || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          navigateLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  /* ========================================================================
     RENDER PROFILE & HERO
     ======================================================================== */
  function renderProfile() {
    const p = DATA.profile;
    const cvBtn = document.getElementById("downloadCvBtn");
    if (cvBtn && p.cvUrl) {
      cvBtn.setAttribute("href", p.cvUrl);
      if (p.cvUrl.toLowerCase().endsWith(".pdf")) {
        cvBtn.setAttribute("download", "Azman-Sikander-Khan-Niazi-CV.pdf");
        cvBtn.removeAttribute("target");
      }
    }

    const socialsEl = document.getElementById("profileSocials");
    if (!socialsEl) return;
    socialsEl.innerHTML = p.socials
      .map((item) => {
        const isExternal = item.href.startsWith("http");
        const attrs = isExternal ? `target="_blank" rel="noopener noreferrer"` : "";
        return `
          <a href="${escapeHtml(item.href)}" class="social-btn" title="${escapeHtml(item.label)} — ${escapeHtml(item.handle)}" aria-label="${escapeHtml(item.label)}" ${attrs}>
            ${SOCIAL_ICONS[item.id] || ARROW_UP_RIGHT}
          </a>
        `;
      })
      .join("");
  }

  function renderHero() {
    const kpiGrid = document.getElementById("kpiGrid");
    if (kpiGrid) {
      kpiGrid.innerHTML = DATA.hero.kpis
        .map((kpi) => {
          const isNumeric = typeof kpi.value === "number";
          return `
          <div class="kpi-item">
            <span class="kpi-value" ${isNumeric ? `data-target="${kpi.value}"` : ""} data-prefix="${escapeHtml(kpi.prefix)}" data-suffix="${escapeHtml(kpi.suffix)}">${escapeHtml(kpi.prefix)}${escapeHtml(kpi.value)}${escapeHtml(kpi.suffix)}</span>
            <span class="kpi-label">${escapeHtml(kpi.label)}</span>
          </div>
        `;
        })
        .join("");
    }

    const pillarsGrid = document.getElementById("pillarsGrid");
    if (pillarsGrid) {
      pillarsGrid.innerHTML = DATA.hero.pillars
        .map((pillar) => {
          const isCoral = pillar.theme === "coral";
          const patternSvg = isCoral
            ? `<svg class="pillar-card__pattern" viewBox="0 0 320 220" preserveAspectRatio="none" fill="none" aria-hidden="true">
                <path d="M-20 40C60 10 120 110 200 70C260 40 295 85 340 55" stroke="currentColor" stroke-width="2.4"/>
                <path d="M-20 115C75 75 135 185 225 135C275 107 305 150 340 125" stroke="currentColor" stroke-width="2.4"/>
                <path d="M-20 185C85 150 155 225 245 185C285 168 315 198 340 182" stroke="currentColor" stroke-width="2.4"/>
              </svg>`
            : `<svg class="pillar-card__pattern" viewBox="0 0 320 220" preserveAspectRatio="none" fill="none" aria-hidden="true">
                <polyline points="-10,180 48,70 108,175 168,55 232,175 292,45 340,130" stroke="currentColor" stroke-width="2.4"/>
                <polyline points="-10,220 60,120 124,215 186,105 248,215 312,95 345,165" stroke="currentColor" stroke-width="2.2"/>
              </svg>`;

          const iconSvg =
            pillar.icon === "layers"
              ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`
              : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`;

          return `
            <button type="button" class="pillar-card pillar-card--${pillar.theme}" data-scroll-target="${escapeHtml(pillar.scrollTarget)}" data-tab-target="${escapeHtml(pillar.tabTarget)}">
              ${patternSvg}
              <div class="pillar-card__top">
                <span class="pillar-card__icon">${iconSvg}</span>
                <span class="pillar-card__arrow" aria-hidden="true">${ARROW_UP_RIGHT}</span>
              </div>
              <div class="pillar-card__content">
                <h3 class="pillar-card__title">${escapeHtml(pillar.title)}</h3>
                <p class="pillar-card__desc">${escapeHtml(pillar.description)}</p>
              </div>
            </button>
          `;
        })
        .join("");

      pillarsGrid.addEventListener("click", (event) => {
        const card = event.target.closest("[data-scroll-target]");
        if (!card) return;
        const targetId = card.getAttribute("data-scroll-target");
        const tabTarget = card.getAttribute("data-tab-target");
        if (targetId === "creative-studio" && tabTarget) {
          switchStudioTab(tabTarget);
        } else if (targetId === "reels" && tabTarget) {
          applyVideoFilter(tabTarget);
        }
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    }

    // Intro Spotlight interactions
    const introBtn = document.getElementById("openIntroCardBtn");
    if (introBtn) {
      introBtn.addEventListener("click", () => openImageLightbox(DATA.strategyDecks, 0));
    }
    const playFeaturedBtn = document.getElementById("playFeaturedReelBtn");
    if (playFeaturedBtn) {
      playFeaturedBtn.addEventListener("click", () => {
        const featuredIdx = DATA.videos.findIndex((v) => v.id === "skans-experiences-vs-ai");
        openVideoModal(DATA.videos, featuredIdx >= 0 ? featuredIdx : 0);
      });
    }
  }

  /* ========================================================================
     RENDER ACHIEVEMENTS WITH REAL INSTAGRAM/META PROOF SCREENSHOTS
     ======================================================================== */
  function renderAchievements() {
    const container = document.getElementById("achievementsList");
    if (!container) return;

    container.innerHTML = DATA.achievements
      .map(
        (item) => `
        <button type="button" class="achievement-card reveal" data-achievement-id="${escapeHtml(item.id)}">
          <div class="proof-thumb">
            <img src="${escapeHtml(item.screenshot)}" alt="${escapeHtml(item.title)} verified dashboard screenshot" loading="lazy" />
            <span class="proof-thumb__badge">${escapeHtml(item.metric)}</span>
          </div>

          <div class="achievement-body">
            <div class="achievement-top-row">
              <h3 class="achievement-title">${escapeHtml(item.title)}</h3>
              <span class="achievement-tag">${escapeHtml(item.metricSub)}</span>
            </div>
            <p class="achievement-headline">${escapeHtml(item.headline)}</p>
            <p class="achievement-context">${escapeHtml(item.context)}</p>
          </div>

          <span class="achievement-arrow" aria-hidden="true">${ARROW_UP_RIGHT}</span>
        </button>
      `
      )
      .join("");

    container.addEventListener("click", (event) => {
      const card = event.target.closest("[data-achievement-id]");
      if (!card) return;
      const item = DATA.achievements.find((a) => a.id === card.getAttribute("data-achievement-id"));
      if (item) openAchievementModal(item);
    });
  }

  function openAchievementModal(item) {
    activeLightbox = null;
    openModal(
      `
      <div class="modal-eyebrow">${escapeHtml(item.platform)} · ${escapeHtml(item.format)}</div>
      <h3 class="modal-title" id="modalTitle">${escapeHtml(item.title)} — ${escapeHtml(item.metric)}</h3>

      <div class="modal-proof-layout">
        <a href="${escapeHtml(item.screenshot)}" target="_blank" rel="noopener noreferrer" title="Open full screenshot in new tab">
          <img class="modal-proof-img" src="${escapeHtml(item.screenshot)}" alt="${escapeHtml(item.title)} full proof screenshot" />
        </a>
        <div>
          <p class="modal-desc">${escapeHtml(item.breakdown.summary)}</p>
          <div class="modal-stats">
            ${item.breakdown.stats
              .map(
                (s) => `
              <div class="modal-stat">
                <div class="modal-stat__val">${escapeHtml(s.value)}</div>
                <div class="modal-stat__label">${escapeHtml(s.label)}</div>
              </div>
            `
              )
              .join("")}
          </div>
          <h4 class="modal-section-label">Verified Campaign Execution</h4>
          <ul class="modal-list">
            ${item.breakdown.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="modal-cta-bar">
        <span style="font-size:0.82rem; color:#a8a29e;">Click the screenshot to open full resolution · Ready to scale your brand?</span>
        <a href="#contact" class="btn btn--coral" data-close-modal>Start a Campaign ${ARROW_UP_RIGHT}</a>
      </div>
    `,
      true
    );
  }

  /* ========================================================================
     RENDER ALL 15 PLAYABLE VIDEO REELS + CINEMA VIDEO MODAL
     ======================================================================== */
  let currentVideoList = DATA.videos;

  function renderVideos(filter = "all") {
    const grid = document.getElementById("videoReelsGrid");
    if (!grid) return;

    currentVideoList =
      filter === "all" ? DATA.videos : DATA.videos.filter((v) => v.category === filter);

    grid.innerHTML = currentVideoList
      .map(
        (v, idx) => `
        <button type="button" class="video-card" data-video-idx="${idx}" data-video-src="${escapeHtml(v.videoUrl)}">
          <img class="video-card__poster" src="${escapeHtml(v.posterUrl)}" alt="${escapeHtml(v.title)}" loading="lazy" />
          <video class="video-card__preview" muted loop playsinline preload="none" aria-hidden="true"></video>
          <div class="video-card__scrim" aria-hidden="true"></div>
          <div class="video-card__top">
            <span class="video-badge ${v.featured ? "video-badge--featured" : ""}">${escapeHtml(v.badge)}</span>
            <span class="video-duration">${escapeHtml(v.duration)}</span>
          </div>
          <span class="video-card__play" aria-hidden="true">${PLAY_ICON}</span>
          <div class="video-card__bottom">
            <span class="video-card__client">${escapeHtml(v.client)}</span>
            <span class="video-card__title">${escapeHtml(v.title)}</span>
            <span class="video-card__sound-hint">PREVIEW · CLICK FOR SOUND</span>
          </div>
        </button>
      `
      )
      .join("");
  }

  function applyVideoFilter(filter) {
    const bar = document.getElementById("videoFilters");
    if (bar) {
      bar.querySelectorAll(".filter-chip").forEach((chip) => {
        const active = chip.getAttribute("data-video-filter") === filter;
        chip.classList.toggle("is-active", active);
        chip.setAttribute("aria-selected", String(active));
      });
    }
    renderVideos(filter);
  }

  function openVideoModal(list, index) {
    const v = list[index];
    if (!v) return;
    activeLightbox = { items: list, index, renderer: openVideoModal };

    openModal(
      `
      <div class="modal-eyebrow">${escapeHtml(v.client)} · ${escapeHtml(v.categoryLabel)} · ${escapeHtml(v.duration)}</div>
      <h3 class="modal-title" id="modalTitle">${escapeHtml(v.title)}</h3>
      <video
        class="modal-cinema-video"
        src="${escapeHtml(v.videoUrl)}"
        poster="${escapeHtml(v.posterUrl)}"
        controls
        autoplay
        playsinline
        preload="metadata"
      ></video>
      <p class="modal-desc">${escapeHtml(v.description)}</p>
      <div class="modal-cta-bar" style="margin-top:16px;">
        <div class="exp-tags">
          ${v.tools.map((t) => `<span class="exp-tag">${escapeHtml(t)}</span>`).join("")}
        </div>
        <button type="button" class="btn btn--coral" data-request-reel-title="${escapeHtml(v.title)}" style="padding:10px 16px; font-size:0.8rem;">
          <span>Want a Reel Like This?</span>
          ${ARROW_UP_RIGHT}
        </button>
      </div>
      <div class="modal-nav-row">
        <button type="button" class="modal-nav-btn" data-lb-prev>&larr; Prev Reel</button>
        <span class="modal-counter">${index + 1} / ${list.length}</span>
        <button type="button" class="modal-nav-btn" data-lb-next>Next Reel &rarr;</button>
      </div>
      <p class="modal-swipe-hint">Tip: Use &larr; / &rarr; keys or swipe left/right to browse all ${list.length} reels</p>
    `,
      true
    );
  }

  function setupVideoInteractions() {
    const bar = document.getElementById("videoFilters");
    if (bar) {
      bar.addEventListener("click", (event) => {
        const chip = event.target.closest("[data-video-filter]");
        if (!chip) return;
        applyVideoFilter(chip.getAttribute("data-video-filter"));
      });
    }

    const grid = document.getElementById("videoReelsGrid");
    if (grid) {
      grid.addEventListener("click", (event) => {
        const card = event.target.closest("[data-video-idx]");
        if (!card) return;
        const idx = Number(card.getAttribute("data-video-idx"));
        openVideoModal(currentVideoList, idx);
      });

      // Desktop Hover-to-Preview Silent Motion Loop
      const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (supportsHover) {
        let hoverTimer = null;
        grid.addEventListener("pointerenter", (event) => {
          const card = event.target.closest(".video-card");
          if (!card || card.contains(event.relatedTarget)) return;
          const preview = card.querySelector(".video-card__preview");
          const src = card.getAttribute("data-video-src");
          if (!preview || !src) return;
          clearTimeout(hoverTimer);
          hoverTimer = setTimeout(() => {
            if (!preview.getAttribute("src")) preview.setAttribute("src", src);
            preview.play().then(() => card.classList.add("is-previewing")).catch(() => {});
          }, 120);
        }, true);

        grid.addEventListener("pointerleave", (event) => {
          const card = event.target.closest(".video-card");
          if (!card || card.contains(event.relatedTarget)) return;
          clearTimeout(hoverTimer);
          card.classList.remove("is-previewing");
          const preview = card.querySelector(".video-card__preview");
          if (preview) preview.pause();
        }, true);
      }
    }

    // "Want a Reel Like This?" pre-fills Contact form & scrolls cleanly
    document.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-request-reel-title]");
      if (!btn) return;
      const title = btn.getAttribute("data-request-reel-title");
      closeModal();
      prefillContactBrief("Freelance / Video & UGC", `Hi Azman, I loved your "${title}" reel and would like to create a similar video style for my brand. Here are my details:`);
    });
  }

  /* ========================================================================
     CREATIVE GALLERY: STRATEGY DECKS (8), DIGITAL DESIGNS (5), PHOTOGRAPHY (14)
     ======================================================================== */
  function openImageLightbox(items, index) {
    const item = items[index];
    if (!item) return;
    activeLightbox = { items, index, renderer: openImageLightbox };

    const eyebrow = item.deck
      ? `${item.deck} · ${item.slideNum}`
      : item.category
      ? `${item.client} · ${item.category}`
      : `Photography · ${item.tag}`;

    const desc = item.caption || `Captured on location by Azman Niazi (${item.tag}).`;

    openModal(
      `
      <div class="modal-eyebrow">${escapeHtml(eyebrow)}</div>
      <h3 class="modal-title" id="modalTitle">${escapeHtml(item.title)}</h3>
      <div class="modal-lightbox-img-wrap">
        <img class="modal-lightbox-img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" />
      </div>
      <p class="modal-desc" style="margin-bottom:0;">${escapeHtml(desc)}</p>
      <div class="modal-nav-row">
        <button type="button" class="modal-nav-btn" data-lb-prev>&larr; Previous</button>
        <span class="modal-counter">${index + 1} / ${items.length}</span>
        <button type="button" class="modal-nav-btn" data-lb-next>Next &rarr;</button>
      </div>
    `,
      true
    );
  }

  function renderStudioTab(tab = "strategy") {
    const stage = document.getElementById("studioStage");
    if (!stage) return;

    if (tab === "strategy") {
      stage.innerHTML = `
        <div class="deck-grid">
          ${DATA.strategyDecks
            .map(
              (s, idx) => `
            <button type="button" class="deck-card" data-gallery="strategy" data-idx="${idx}">
              <div class="deck-card__media">
                <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.title)}" loading="lazy" />
                <span class="deck-card__tag">${escapeHtml(s.deck)} · ${escapeHtml(s.slideNum)}</span>
              </div>
              <div class="deck-card__info">
                <h3 class="deck-card__title">${escapeHtml(s.title)}</h3>
                <p class="deck-card__caption">${escapeHtml(s.caption)}</p>
              </div>
            </button>
          `
            )
            .join("")}
        </div>
      `;
    } else if (tab === "designs") {
      stage.innerHTML = `
        <div class="designs-grid">
          ${DATA.designs
            .map(
              (d, idx) => `
            <button type="button" class="design-card" data-gallery="designs" data-idx="${idx}">
              <div class="design-card__media ${d.darkCanvas ? "design-card__media--contain" : ""}">
                <img src="${escapeHtml(d.image)}" alt="${escapeHtml(d.title)}" loading="lazy" />
              </div>
              <div class="design-card__info">
                <div class="design-card__meta">
                  <span>${escapeHtml(d.category)}</span>
                  <span>${escapeHtml(d.client)}</span>
                </div>
                <h3 class="deck-card__title">${escapeHtml(d.title)}</h3>
                <p class="deck-card__caption">${escapeHtml(d.caption)}</p>
              </div>
            </button>
          `
            )
            .join("")}
        </div>
      `;
    } else if (tab === "photography") {
      stage.innerHTML = `
        <div class="photo-grid">
          ${DATA.photography
            .map(
              (ph, idx) => `
            <button type="button" class="photo-card" data-gallery="photography" data-idx="${idx}">
              <img src="${escapeHtml(ph.image)}" alt="${escapeHtml(ph.title)}" loading="lazy" />
              <div class="photo-card__overlay">
                <span class="photo-card__title">${escapeHtml(ph.title)}</span>
                <span class="photo-card__tag">${escapeHtml(ph.tag)}</span>
              </div>
            </button>
          `
            )
            .join("")}
        </div>
      `;
    }
  }

  function switchStudioTab(tab) {
    const bar = document.getElementById("studioTabs");
    if (bar) {
      bar.querySelectorAll(".filter-chip").forEach((chip) => {
        const active = chip.getAttribute("data-studio-tab") === tab;
        chip.classList.toggle("is-active", active);
        chip.setAttribute("aria-selected", String(active));
      });
    }
    renderStudioTab(tab);
  }

  function setupStudioInteractions() {
    const bar = document.getElementById("studioTabs");
    if (bar) {
      bar.addEventListener("click", (event) => {
        const chip = event.target.closest("[data-studio-tab]");
        if (!chip) return;
        switchStudioTab(chip.getAttribute("data-studio-tab"));
      });
    }

    const stage = document.getElementById("studioStage");
    if (stage) {
      stage.addEventListener("click", (event) => {
        const card = event.target.closest("[data-gallery]");
        if (!card) return;
        const gallery = card.getAttribute("data-gallery");
        const idx = Number(card.getAttribute("data-idx"));
        if (gallery === "strategy") openImageLightbox(DATA.strategyDecks, idx);
        else if (gallery === "designs") openImageLightbox(DATA.designs, idx);
        else if (gallery === "photography") openImageLightbox(DATA.photography, idx);
      });
    }
  }

  /* ========================================================================
     RENDER EXPERIENCE TIMELINE
     ======================================================================== */
  function renderExperience() {
    const list = document.getElementById("experienceList");
    if (!list) return;

    list.innerHTML = DATA.experience
      .map((exp, idx) => {
        const openByDefault = idx < 2;
        return `
          <article class="exp-card reveal ${openByDefault ? "is-open" : ""}">
            <button type="button" class="exp-trigger" aria-expanded="${openByDefault}">
              <div class="exp-main">
                <div class="exp-title-row">
                  <h3 class="exp-company">${escapeHtml(exp.company)}</h3>
                  ${exp.current ? `<span class="exp-badge-current">Current</span>` : ""}
                </div>
                <div class="exp-role">${escapeHtml(exp.role)}</div>
                <p class="exp-summary">${escapeHtml(exp.summary)}</p>
                <div class="exp-period-row">
                  <span>${escapeHtml(exp.period)}</span>
                  <span>·</span>
                  <span>${escapeHtml(exp.location)}</span>
                </div>
              </div>
              <span class="exp-chevron" aria-hidden="true">${CHEVRON_DOWN}</span>
            </button>

            <div class="exp-details">
              <div class="exp-details__inner">
                <div class="exp-details__content">
                  <ul class="exp-bullets">
                    ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
                  </ul>
                  <div class="exp-tags">
                    ${exp.tags.map((t) => `<span class="exp-tag">${escapeHtml(t)}</span>`).join("")}
                  </div>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    list.addEventListener("click", (event) => {
      const trigger = event.target.closest(".exp-trigger");
      if (!trigger) return;
      const card = trigger.closest(".exp-card");
      const willOpen = !card.classList.contains("is-open");
      card.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
      syncExpandAllButton();
    });

    const toggleAllBtn = document.getElementById("toggleAllExpBtn");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        const cards = list.querySelectorAll(".exp-card");
        const allOpen = Array.from(cards).every((c) => c.classList.contains("is-open"));
        cards.forEach((c) => {
          c.classList.toggle("is-open", !allOpen);
          const trigger = c.querySelector(".exp-trigger");
          if (trigger) trigger.setAttribute("aria-expanded", String(!allOpen));
        });
        syncExpandAllButton();
      });
    }
  }

  function syncExpandAllButton() {
    const list = document.getElementById("experienceList");
    const btn = document.getElementById("toggleAllExpBtn");
    if (!list || !btn) return;
    const cards = list.querySelectorAll(".exp-card");
    const allOpen = Array.from(cards).every((c) => c.classList.contains("is-open"));
    btn.textContent = allOpen ? "Collapse All" : "Expand All";
  }

  /* ========================================================================
     RENDER TOOLS STACK
     ======================================================================== */
  function getToolIconContent(tool) {
    switch (tool.iconType) {
      case "capcut":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7l14 10M5 17L19 7"/><rect x="3" y="5" width="18" height="14" rx="3" stroke-opacity="0.25"/></svg>`;
      case "davinci":
        return `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="7.5" r="3.4" fill="#F46C38"/><circle cx="7.8" cy="15.2" r="3.4" fill="#C5FF41"/><circle cx="16.2" cy="15.2" r="3.4" fill="#38BDF8"/></svg>`;
      case "canva":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M16.5 8.5a5.5 5.5 0 1 0 0 7"/></svg>`;
      case "meta":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 14.5c0-3.2 2.1-6.5 4.2-6.5 1.9 0 3.1 2.2 3.3 2.7.2-.5 1.4-2.7 3.3-2.7 2.1 0 4.2 3.3 4.2 6.5 0 1.9-1.1 3-2.5 3-1.8 0-3-1.8-5-4.7-2 2.9-3.2 4.7-5 4.7-1.4 0-2.5-1.1-2.5-3Z"/></svg>`;
      case "adsmanager":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l5-5 4 4 9-9"/><polyline points="15 7 21 7 21 13"/></svg>`;
      case "googleads":
        return `<svg viewBox="0 0 24 24" fill="none"><path d="M5.5 18.5L12 5.5" stroke="#FBBC04" stroke-width="3.2" stroke-linecap="round"/><path d="M12 5.5L18.5 18.5" stroke="#4285F4" stroke-width="3.2" stroke-linecap="round"/><circle cx="5.5" cy="18.5" r="2.2" fill="#34A853"/></svg>`;
      case "youtube":
        return `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="9.5 7.5 17 12 9.5 16.5 9.5 7.5"/></svg>`;
      case "aiwrite":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z"/></svg>`;
      case "aivideo":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="14" height="14" rx="2.5"/><path d="M17 10l4-2.5v9L17 14"/><circle cx="10" cy="12" r="2"/></svg>`;
      case "dropbox":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 5 7.5 12 12 19 7.5 12 3"/><polyline points="5 12.5 12 17 19 12.5"/><polyline points="7 16.5 12 20 17 16.5"/></svg>`;
      case "workspace":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>`;
      case "office":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`;
      default:
        return escapeHtml(tool.badge);
    }
  }

  function renderTools(filter = "all") {
    const grid = document.getElementById("toolsGrid");
    if (!grid) return;

    const items = filter === "all" ? DATA.tools : DATA.tools.filter((t) => t.category === filter);
    grid.innerHTML = items
      .map(
        (tool) => `
        <div class="tool-card">
          <div class="tool-icon" style="background:${tool.bg}; color:${tool.fg}; border:1px solid ${tool.border};">
            ${getToolIconContent(tool)}
          </div>
          <div class="tool-info">
            <h3 class="tool-name">${escapeHtml(tool.name)}</h3>
            <p class="tool-sub">${escapeHtml(tool.subtitle)}</p>
          </div>
        </div>
      `
      )
      .join("");
  }

  function setupToolsFilters() {
    const bar = document.getElementById("toolsFilters");
    if (!bar) return;
    bar.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-tool-filter]");
      if (!chip) return;
      const filter = chip.getAttribute("data-tool-filter");
      bar.querySelectorAll(".filter-chip").forEach((c) => {
        const active = c === chip;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-selected", String(active));
      });
      renderTools(filter);
    });
  }

  /* ========================================================================
     RENDER EDUCATION & CONTACT
     ======================================================================== */
  function renderEducation() {
    const list = document.getElementById("educationList");
    if (!list) return;
    list.innerHTML = DATA.education
      .map(
        (edu) => `
        <article class="edu-card reveal ${edu.featured ? "edu-card--featured" : ""}">
          <div class="edu-main">
            <h3 class="edu-degree">${escapeHtml(edu.degree)}</h3>
            <p class="edu-school">${escapeHtml(edu.institution)}</p>
            <p class="edu-focus">${escapeHtml(edu.focus)}</p>
          </div>
          <span class="edu-period">${escapeHtml(edu.period)}</span>
        </article>
      `
      )
      .join("");
  }

  function setupContactForm() {
    const chipsWrap = document.getElementById("inquiryChips");
    const typeInput = document.getElementById("inquiryTypeInput");
    if (chipsWrap && typeInput) {
      chipsWrap.innerHTML = DATA.inquiryTypes
        .map(
          (type, idx) => `
          <button type="button" class="inquiry-chip ${idx === 0 ? "is-selected" : ""}" role="radio" aria-checked="${idx === 0}" data-inquiry="${escapeHtml(type)}">
            ${escapeHtml(type)}
          </button>
        `
        )
        .join("");

      chipsWrap.addEventListener("click", (event) => {
        const chip = event.target.closest("[data-inquiry]");
        if (!chip) return;
        chipsWrap.querySelectorAll(".inquiry-chip").forEach((c) => {
          const selected = c === chip;
          c.classList.toggle("is-selected", selected);
          c.setAttribute("aria-checked", String(selected));
        });
        typeInput.value = chip.getAttribute("data-inquiry");
      });
    }

    const form = document.getElementById("contactForm");
    const statusEl = document.getElementById("formStatus");
    const submitBtn = document.getElementById("submitBtn");
    if (!form) return;

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const inquiryType = typeInput ? typeInput.value : "General Inquiry";

      if (!name || !email || !message) {
        if (statusEl) {
          statusEl.textContent = "Please fill in your name, email, and project message.";
          statusEl.className = "form-note is-error";
        }
        showToast("Please complete all required fields.");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (statusEl) {
          statusEl.textContent = "Please enter a valid email address.";
          statusEl.className = "form-note is-error";
        }
        return;
      }

      const endpoint = DATA.profile.formEndpoint;
      if (endpoint) {
        if (submitBtn) submitBtn.disabled = true;
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              name,
              email,
              inquiryType,
              message,
              _subject: `[Portfolio · ${inquiryType}] New message from ${name}`,
            }),
          });
          const data = await res.json().catch(() => ({}));
          if (res.ok && data.success !== "false") {
            form.reset();
            if (statusEl) {
              statusEl.textContent = "Message sent directly to Azman's inbox! He will reply shortly.";
              statusEl.className = "form-note is-success";
            }
            showToast("Message sent to Azman!");
          } else {
            throw new Error("Endpoint error");
          }
        } catch (_) {
          triggerMailtoFallback(name, email, inquiryType, message, statusEl);
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      } else {
        triggerMailtoFallback(name, email, inquiryType, message, statusEl);
      }
    });
  }

  function triggerMailtoFallback(name, email, inquiryType, message, statusEl) {
    const subject = encodeURIComponent(`[Portfolio · ${inquiryType}] Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Hi Azman,\n\nInquiry Type: ${inquiryType}\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`
    );
    window.location.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;
    if (statusEl) {
      statusEl.textContent = `Opening your email app addressed to ${DATA.profile.email} — or message 0312-2800200 on WhatsApp.`;
      statusEl.className = "form-note is-success";
    }
    showToast("Email draft opened for Azman!");
  }

  /* ========================================================================
     TRUST MARQUEE, TESTIMONIALS, SERVICES & QR SHARE MODAL
     ======================================================================== */
  function renderTrustAndTestimonials() {
    const track = document.getElementById("trustMarqueeTrack");
    if (track && Array.isArray(DATA.trustBrands)) {
      const itemsHtml = DATA.trustBrands
        .map(
          (b) => `
          <div class="trust-pill">
            <span class="trust-pill__name">${escapeHtml(b.name)}</span>
            <span class="trust-pill__tag">${escapeHtml(b.tag)}</span>
          </div>
        `
        )
        .join("");
      // Duplicate once for seamless infinite loop
      track.innerHTML = itemsHtml + itemsHtml;
    }

    const tGrid = document.getElementById("testimonialsGrid");
    if (tGrid && Array.isArray(DATA.testimonials)) {
      tGrid.innerHTML = DATA.testimonials
        .map(
          (t) => `
          <article class="testimonial-card">
            <div>
              <span class="testimonial-badge">${escapeHtml(t.badge)}</span>
              <p class="testimonial-quote" style="margin-top:10px;">&ldquo;${escapeHtml(t.quote)}&rdquo;</p>
            </div>
            <div class="testimonial-author">
              <strong>${escapeHtml(t.author)}</strong>
              <span>${escapeHtml(t.role)}</span>
            </div>
          </article>
        `
        )
        .join("");
    }
  }

  function renderServices() {
    const grid = document.getElementById("servicesGrid");
    if (!grid || !Array.isArray(DATA.services)) return;

    grid.innerHTML = DATA.services
      .map(
        (svc) => `
        <article class="service-card service-card--${escapeHtml(svc.accent)}">
          <span class="service-tag">${escapeHtml(svc.tag)}</span>
          <h3 class="service-title">${escapeHtml(svc.title)}</h3>
          <p class="service-summary">${escapeHtml(svc.summary)}</p>
          <ul class="service-list">
            ${svc.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
          </ul>
          <button type="button" class="btn btn--coral btn--full" data-book-service="${escapeHtml(svc.id)}" style="padding:10px 14px; font-size:0.8rem;">
            <span>Book This Package</span>
            ${ARROW_UP_RIGHT}
          </button>
        </article>
      `
      )
      .join("");

    grid.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-book-service]");
      if (!btn) return;
      const svc = DATA.services.find((s) => s.id === btn.getAttribute("data-book-service"));
      if (svc) prefillContactBrief(svc.inquiryType, svc.briefPrefill);
    });
  }

  function openQrModal() {
    const url = DATA.profile.portfolioUrl || window.location.href;
    const qrSrc = DATA.profile.qrImage || "assets/portfolio-qr.svg";
    activeLightbox = null;
    openModal(`
      <div class="qr-modal-box">
        <div class="modal-eyebrow" style="margin-bottom:0;">SHARE PORTFOLIO</div>
        <h3 class="modal-title" id="modalTitle" style="padding-right:0; margin-bottom:0;">Scan or Copy Azman's Portfolio</h3>
        <div class="qr-frame">
          <img src="${escapeHtml(qrSrc)}" alt="QR Code for ${escapeHtml(url)}" width="210" height="210" />
        </div>
        <div class="qr-url-pill">${escapeHtml(url)}</div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
          <button type="button" class="btn btn--coral" data-copy="${escapeHtml(url)}" data-copy-label="Portfolio Link">
            <span>Copy Live Link</span>
          </button>
          <button type="button" class="btn btn--ghost-light" id="nativeShareBtn">
            <span>Share via Device</span>
          </button>
        </div>
      </div>
    `);

    const nativeBtn = document.getElementById("nativeShareBtn");
    if (nativeBtn) {
      nativeBtn.addEventListener("click", async () => {
        if (navigator.share) {
          try {
            await navigator.share({
              title: "Azman Niazi — Digital Marketing & Video Editing Portfolio",
              text: "Check out Azman Niazi's video editing, paid ads & social media portfolio:",
              url,
            });
          } catch (_) {}
        } else {
          showToast("Copied link — ready to paste & share!");
          if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).catch(() => {});
        }
      });
    }
  }

  function setupQrTriggers() {
    document.getElementById("openQrModalBtn")?.addEventListener("click", openQrModal);
    document.getElementById("footerShareBtn")?.addEventListener("click", openQrModal);
  }

  /* ========================================================================
     6 PRO STUDIO FEATURES: LIVE CLOCK, GLOBAL MAP, COLOR GRADER, ROI ESTIMATOR
     ======================================================================== */
  function setupLiveClock() {
    const clockEl = document.getElementById("livePktClock");
    if (!clockEl) return;
    function update() {
      try {
        const timeStr = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Karachi",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        clockEl.textContent = `${timeStr} PKT`;
      } catch (_) {
        clockEl.textContent = "PKT";
      }
    }
    update();
    setInterval(update, 30000);
  }

  const GLOBAL_REGIONS = {
    hq: {
      title: "Pakistan Creative HQ · Rawalpindi & Islamabad",
      desc: "Full-cycle directing, filming, DaVinci/Premiere post-production, institutional growth & national newsroom alumni (HUM News, PTV).",
      stat: "Production Base",
    },
    na: {
      title: "North America · USA & Canada Campaigns",
      desc: "Meta Ads targeting, influencer partnerships, lifestyle IGC video editing & email conversion flows for North American consumers.",
      stat: "Tier-1 Growth",
    },
    eu: {
      title: "UK & Europe · Cross-Border Paid Social",
      desc: "Localized ad creatives, multi-market Meta Business Suite testing & YouTube SEO optimized for UK and European audiences.",
      stat: "EU & UK Reach",
    },
    mena: {
      title: "Middle East & GCC · High-Engagement Reels",
      desc: "Scroll-stopping short-form reels, brand identity visuals & high-affinity creator outreach across MENA markets.",
      stat: "GCC Expansion",
    },
    apac: {
      title: "Asia Pacific · Multi-Market Content Scaling",
      desc: "Regionalized social calendars, influencer seeding & performance creative iteration tailored to diverse APAC niches.",
      stat: "35+ Countries",
    },
    anz: {
      title: "Australia & New Zealand · Lifestyle & Ecommerce",
      desc: "Cozy aesthetic product storytelling, Instagram growth, creator IGC vaults & YouTube packaging for ANZ audiences.",
      stat: "ANZ Lifestyle",
    },
  };

  function setupGlobalMap() {
    const card = document.getElementById("globalMapCard");
    if (!card) return;
    const titleEl = document.getElementById("mapRegionTitle");
    const descEl = document.getElementById("mapRegionDesc");
    const statEl = document.getElementById("mapRegionStat");

    function selectRegion(key) {
      const info = GLOBAL_REGIONS[key];
      if (!info) return;
      if (titleEl) titleEl.textContent = info.title;
      if (descEl) descEl.textContent = info.desc;
      if (statEl) statEl.textContent = info.stat;

      card.querySelectorAll(".region-pill[data-region]").forEach((p) => {
        const active = p.getAttribute("data-region") === key;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-selected", String(active));
      });
      card.querySelectorAll(".map-pin[data-region]").forEach((pin) => {
        pin.classList.toggle("is-active", pin.getAttribute("data-region") === key);
      });
    }

    card.addEventListener("click", (event) => {
      const target = event.target.closest("[data-region]");
      if (target) selectRegion(target.getAttribute("data-region"));
    });
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        const target = event.target.closest(".map-pin[data-region]");
        if (target) {
          event.preventDefault();
          selectRegion(target.getAttribute("data-region"));
        }
      }
    });
  }

  function setupColorGrader() {
    const stage = document.getElementById("graderStage");
    const range = document.getElementById("graderRange");
    const presets = document.getElementById("graderPresets");
    const beforeImg = document.getElementById("graderBeforeImg");
    const afterImg = document.getElementById("graderAfterImg");
    if (!stage || !range) return;

    const updateSplit = (val) => {
      stage.style.setProperty("--split", `${val}%`);
    };
    range.addEventListener("input", () => updateSplit(range.value));

    if (presets && beforeImg && afterImg) {
      presets.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-grade-src]");
        if (!btn) return;
        const src = btn.getAttribute("data-grade-src");
        const alt = btn.getAttribute("data-grade-alt") || "";
        beforeImg.setAttribute("src", src);
        afterImg.setAttribute("src", src);
        afterImg.setAttribute("alt", alt);
        presets.querySelectorAll("[data-grade-src]").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
      });
    }
  }

  function setupRoiEstimator() {
    const card = document.getElementById("roiEstimatorCard");
    if (!card) return;
    const range = document.getElementById("roiBudgetRange");
    const display = document.getElementById("roiBudgetDisplay");
    const tickMin = document.getElementById("roiTickMin");
    const tickMid = document.getElementById("roiTickMid");
    const tickMax = document.getElementById("roiTickMax");
    const out1Label = document.getElementById("roiOut1Label");
    const out1Val = document.getElementById("roiOut1Val");
    const out2Label = document.getElementById("roiOut2Label");
    const out2Val = document.getElementById("roiOut2Val");
    const out3Val = document.getElementById("roiOut3Val");
    const applyBtn = document.getElementById("roiApplyBtn");

    let currency = "USD";
    let goal = "views";

    function fmtNum(n) {
      if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
      if (n >= 1000) return `${Math.round(n / 1000)}K`;
      return String(Math.round(n));
    }

    function recalc() {
      const raw = Number(range.value);
      const usdEquivalent = currency === "USD" ? raw : raw / 280;
      display.textContent = currency === "USD" ? `$${raw.toLocaleString()} / mo` : `PKR ${raw.toLocaleString()} / mo`;

      const viewsLow = Math.round(usdEquivalent * 360 * 1000) / 1000;
      const viewsHigh = Math.round(usdEquivalent * 840 * 1000) / 1000;
      const followsLow = Math.max(40, Math.round(usdEquivalent * 1.3));
      const followsHigh = Math.max(90, Math.round(usdEquivalent * 2.8));
      const leadsLow = Math.max(15, Math.round(usdEquivalent * 0.22));
      const leadsHigh = Math.max(35, Math.round(usdEquivalent * 0.55));

      if (goal === "views") {
        out1Label.textContent = "Projected Video Views";
        out1Val.textContent = `${fmtNum(viewsLow)} – ${fmtNum(viewsHigh)}`;
        out2Label.textContent = "Est. Profile Follows";
        out2Val.textContent = `+${followsLow.toLocaleString()} – ${followsHigh.toLocaleString()}`;
      } else if (goal === "followers") {
        out1Label.textContent = "Est. Profile Follows";
        out1Val.textContent = `+${Math.round(followsLow * 1.25).toLocaleString()} – ${Math.round(followsHigh * 1.3).toLocaleString()}`;
        out2Label.textContent = "Projected Reel Reach";
        out2Val.textContent = `${fmtNum(viewsLow * 0.8)} – ${fmtNum(viewsHigh * 0.85)}`;
      } else {
        out1Label.textContent = "Est. Qualified Inquiries";
        out1Val.textContent = `${leadsLow} – ${leadsHigh} / mo`;
        out2Label.textContent = "Supporting Brand Views";
        out2Val.textContent = `${fmtNum(viewsLow * 0.5)} – ${fmtNum(viewsHigh * 0.55)}`;
      }

      if (usdEquivalent < 350) out3Val.textContent = "6–8 Reels + 4 Ad Tests";
      else if (usdEquivalent < 1200) out3Val.textContent = "10–14 Reels + 8 Ad Tests";
      else out3Val.textContent = "16+ Reels + Full Funnel";
    }

    card.querySelectorAll(".currency-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-currency");
        if (next === currency) return;
        currency = next;
        card.querySelectorAll(".currency-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        if (currency === "PKR") {
          range.min = "6000";
          range.max = "300000";
          range.step = "2000";
          range.value = "30000";
          tickMin.textContent = "PKR 6K";
          tickMid.textContent = "PKR 150K";
          tickMax.textContent = "PKR 300K+";
        } else {
          range.min = "100";
          range.max = "3000";
          range.step = "50";
          range.value = "500";
          tickMin.textContent = "$100";
          tickMid.textContent = "$1,500";
          tickMax.textContent = "$3,000+";
        }
        recalc();
      });
    });

    card.querySelectorAll("[data-goal]").forEach((pill) => {
      pill.addEventListener("click", () => {
        goal = pill.getAttribute("data-goal");
        card.querySelectorAll("[data-goal]").forEach((p) => {
          const active = p === pill;
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-selected", String(active));
        });
        recalc();
      });
    });

    range.addEventListener("input", recalc);
    recalc();

    if (applyBtn) {
      applyBtn.addEventListener("click", () => {
        const goalName = goal === "views" ? "Brand Video Views" : goal === "followers" ? "Follower Growth" : "Leads & Inquiries";
        prefillContactBrief(
          "Paid Ads & Growth",
          `Hi Azman, I used your Campaign Estimator:\n- Goal: ${goalName}\n- Monthly Budget: ${display.textContent}\n- Target Outcome: ${out1Val.textContent}\n\nLet's discuss launching this campaign!`
        );
      });
    }
  }

  function prefillContactBrief(inquiryLabel, messageText) {
    const chipsWrap = document.getElementById("inquiryChips");
    const typeInput = document.getElementById("inquiryTypeInput");
    const msgBox = document.getElementById("contactMessage");
    const form = document.getElementById("contactForm");
    if (chipsWrap && typeInput) {
      chipsWrap.querySelectorAll(".inquiry-chip").forEach((c) => {
        const match = c.getAttribute("data-inquiry") === inquiryLabel;
        c.classList.toggle("is-selected", match);
        c.setAttribute("aria-checked", String(match));
      });
      typeInput.value = inquiryLabel;
    }
    if (msgBox) {
      msgBox.value = messageText;
    }
    if (form) {
      form.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => document.getElementById("contactName")?.focus(), 450);
    }
    showToast("Campaign brief pre-filled below!");
  }

  /* ========================================================================
     SCROLL REVEAL, KPI COUNT-UP, PROGRESS BAR, NAV SPY & MOBILE BAR
     ======================================================================== */
  function setupScrollEffects() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.02, rootMargin: "0px 0px 80px 0px" }
      );
      revealEls.forEach((el) => revealObserver.observe(el));

      document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", () => {
          const id = link.getAttribute("href").slice(1);
          const target = document.getElementById(id);
          if (target) {
            target.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
          }
        });
      });
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    const kpiGrid = document.getElementById("kpiGrid");
    if (kpiGrid && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let animated = false;
      const kpiObserver = new IntersectionObserver(
        (entries) => {
          if (animated) return;
          if (entries.some((e) => e.isIntersecting)) {
            animated = true;
            kpiGrid.querySelectorAll(".kpi-value[data-target]").forEach((el) => {
              const target = Number(el.getAttribute("data-target"));
              const prefix = el.getAttribute("data-prefix") || "";
              const suffix = el.getAttribute("data-suffix") || "";
              if (!Number.isFinite(target)) return;
              const duration = 900;
              const start = performance.now();
              function tick(now) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.max(1, Math.round(target * eased));
                el.textContent = `${prefix}${current}${suffix}`;
                if (progress < 1) requestAnimationFrame(tick);
                else el.textContent = `${prefix}${target}${suffix}`;
              }
              requestAnimationFrame(tick);
            });
            kpiObserver.disconnect();
          }
        },
        { threshold: 0.35 }
      );
      kpiObserver.observe(kpiGrid);
    }

    const progressEl = document.getElementById("scrollProgress");
    const mobileBar = document.getElementById("mobileQuickBar");
    const profileCardEl = document.getElementById("profileCard");
    const sections = Array.from(document.querySelectorAll("main .section[id]"));
    const navPills = Array.from(document.querySelectorAll(".nav-pill[data-section]"));

    function updateOnScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressEl && docHeight > 0) {
        progressEl.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
      }

      if (mobileBar && profileCardEl) {
        const cardBottom = profileCardEl.getBoundingClientRect().bottom;
        mobileBar.classList.toggle("is-visible", cardBottom < 40);
      }

      let currentId = sections[0]?.id || "home";
      const offset = scrollTop + 180;
      for (const sec of sections) {
        if (sec.offsetTop <= offset) currentId = sec.id;
      }
      if (window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40) {
        currentId = sections[sections.length - 1]?.id || currentId;
      }
      // Map education to contact or tools if education isn't in floating nav
      const navTarget = currentId === "education" ? "tools" : currentId;

      navPills.forEach((pill) => {
        pill.classList.toggle("is-active", pill.getAttribute("data-section") === navTarget);
      });
    }

    window.addEventListener("scroll", updateOnScroll, { passive: true });
    updateOnScroll();
  }

  /* ========================================================================
     INIT
     ======================================================================== */
  function init() {
    renderProfile();
    renderHero();
    renderTrustAndTestimonials();
    renderAchievements();
    renderVideos("all");
    setupVideoInteractions();
    renderStudioTab("strategy");
    setupStudioInteractions();
    renderExperience();
    renderTools("all");
    setupToolsFilters();
    renderEducation();
    renderServices();
    setupQrTriggers();
    setupLiveClock();
    setupGlobalMap();
    setupColorGrader();
    setupRoiEstimator();
    setupModal();
    setupContactForm();
    setupCopyButtons();
    setupScrollEffects();

    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
