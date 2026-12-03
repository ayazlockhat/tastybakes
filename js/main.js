/**
 * Tasty Bakes — Shared Interactive Controller
 * Handles sticky header, responsive mobile drawer, reactive gallery filtering,
 * accessible lightbox modal with swipe & keyboard nav, and scroll reveals.
 */

(function () {
  "use strict";

  const rootPrefix = document.documentElement.dataset.rootPrefix || "";

  function resolveAsset(path) {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    return `${rootPrefix}${path.replace(/^\/+/, "")}`;
  }

  /* ========================================================================
     1. Sticky Header Elevation & Mobile Drawer
     ======================================================================== */
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const toggleBtn = document.getElementById("navToggle");
    const drawer = document.getElementById("mobileDrawer");
    const backdrop = document.getElementById("mobileBackdrop");

    if (header) {
      const updateScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      };
      updateScroll();
      window.addEventListener("scroll", updateScroll, { passive: true });
    }

    if (!toggleBtn || !drawer) return;

    const MENU_SVG =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
    const CLOSE_SVG =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>';

    toggleBtn.innerHTML = MENU_SVG;

    function setMenuOpen(open) {
      drawer.classList.toggle("is-open", open);
      if (backdrop) backdrop.classList.toggle("is-open", open);
      toggleBtn.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
      toggleBtn.innerHTML = open ? CLOSE_SVG : MENU_SVG;
    }

    toggleBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.contains("is-open");
      setMenuOpen(!isOpen);
    });

    if (backdrop) {
      backdrop.addEventListener("click", () => setMenuOpen(false));
    }

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && drawer.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  /* ========================================================================
     2. Lightbox Modal (Accessible + Keyboard + Mobile Swipe)
     ======================================================================== */
  let lightboxState = {
    items: [],
    index: 0,
    lastFocused: null,
  };

  function ensureLightboxDOM() {
    let modal = document.getElementById("tbLightbox");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "tbLightbox";
    modal.className = "lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "lightboxTitle");
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `
      <div class="lightbox-dialog">
        <button type="button" class="lightbox-close" id="lightboxClose" aria-label="Close preview">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
        </button>
        <div class="lightbox-image-wrap" id="lightboxImageWrap">
          <button type="button" class="lightbox-nav lightbox-nav--prev" id="lightboxPrev" aria-label="Previous creation">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <img src="" alt="" class="lightbox-image" id="lightboxImage" />
          <button type="button" class="lightbox-nav lightbox-nav--next" id="lightboxNext" aria-label="Next creation">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
        <div class="lightbox-info">
          <div>
            <span class="lightbox-tag" id="lightboxTag"></span>
            <h3 class="lightbox-title" id="lightboxTitle"></h3>
            <p class="lightbox-desc" id="lightboxDesc"></p>
            <p class="lightbox-counter" id="lightboxCounter"></p>
          </div>
          <div class="lightbox-actions">
            <a href="#" class="btn btn--primary" id="lightboxOrderLink">
              Request Something Similar &rarr;
            </a>
            <button type="button" class="btn btn--ghost" id="lightboxDismiss">
              Continue Browsing
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = modal.querySelector("#lightboxClose");
    const dismissBtn = modal.querySelector("#lightboxDismiss");
    const prevBtn = modal.querySelector("#lightboxPrev");
    const nextBtn = modal.querySelector("#lightboxNext");
    const imageWrap = modal.querySelector("#lightboxImageWrap");

    closeBtn.addEventListener("click", closeLightbox);
    dismissBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", () => stepLightbox(-1));
    nextBtn.addEventListener("click", () => stepLightbox(1));

    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeLightbox();
    });

    // Mobile swipe navigation
    let touchStartX = 0;
    imageWrap.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0].screenX;
      },
      { passive: true }
    );
    imageWrap.addEventListener(
      "touchend",
      (event) => {
        const deltaX = event.changedTouches[0].screenX - touchStartX;
        if (Math.abs(deltaX) > 45) {
          stepLightbox(deltaX < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    window.addEventListener("keydown", (event) => {
      if (!modal.classList.contains("is-open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") stepLightbox(-1);
      if (event.key === "ArrowRight") stepLightbox(1);
    });

    return modal;
  }

  function renderLightboxItem() {
    const modal = ensureLightboxDOM();
    const item = lightboxState.items[lightboxState.index];
    if (!item) return;

    const imgEl = modal.querySelector("#lightboxImage");
    const tagEl = modal.querySelector("#lightboxTag");
    const titleEl = modal.querySelector("#lightboxTitle");
    const descEl = modal.querySelector("#lightboxDesc");
    const counterEl = modal.querySelector("#lightboxCounter");
    const orderLink = modal.querySelector("#lightboxOrderLink");
    const prevBtn = modal.querySelector("#lightboxPrev");
    const nextBtn = modal.querySelector("#lightboxNext");

    imgEl.src = resolveAsset(item.image);
    imgEl.alt = item.title;
    tagEl.textContent = item.occasion || item.category;
    titleEl.textContent = item.title;
    descEl.textContent = item.description || "";
    counterEl.textContent =
      lightboxState.items.length > 1
        ? `Item ${lightboxState.index + 1} of ${lightboxState.items.length}`
        : "";

    const params = new URLSearchParams();
    if (item.category) params.set("category", item.category);
    if (item.title) params.set("item", item.title);
    if (item.flavour) params.set("flavour", item.flavour);
    orderLink.href = `${resolveAsset("Pages/Order/order.html")}?${params.toString()}`;

    const showNav = lightboxState.items.length > 1;
    prevBtn.style.display = showNav ? "inline-flex" : "none";
    nextBtn.style.display = showNav ? "inline-flex" : "none";
  }

  function openLightbox(items, index) {
    const modal = ensureLightboxDOM();
    lightboxState.items = items;
    lightboxState.index = index;
    lightboxState.lastFocused = document.activeElement;
    renderLightboxItem();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector("#lightboxClose");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const modal = document.getElementById("tbLightbox");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lightboxState.lastFocused && typeof lightboxState.lastFocused.focus === "function") {
      lightboxState.lastFocused.focus();
    }
  }

  function stepLightbox(direction) {
    const total = lightboxState.items.length;
    if (total <= 1) return;
    lightboxState.index = (lightboxState.index + direction + total) % total;
    renderLightboxItem();
  }

  /* ========================================================================
     3. Reactive Gallery & Homepage Showcase Renderer
     ======================================================================== */
  function createBakeCard(item, index, list) {
    const card = document.createElement("figure");
    card.className = "bake-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Inspect ${item.title}`);

    card.innerHTML = `
      <div class="bake-card-media">
        <img src="${resolveAsset(item.image)}" alt="${item.title}" loading="lazy" />
        <span class="bake-card-zoom" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
        </span>
      </div>
      <figcaption class="bake-card-caption">
        <span class="bake-card-tag">${item.occasion}</span>
        <h3 class="bake-card-title">${item.title}</h3>
        <p class="bake-card-desc">${item.description}</p>
      </figcaption>
    `;

    const triggerOpen = () => openLightbox(list, index);
    card.addEventListener("click", triggerOpen);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        triggerOpen();
      }
    });

    return card;
  }

  function initHomeShowcase() {
    const grid = document.getElementById("featuredShowcaseGrid");
    const tabsContainer = document.getElementById("showcaseFilterTabs");
    const data = window.TASTY_BAKES_DATA;
    if (!grid || !data) return;

    function renderFilter(filterKey) {
      const items =
        filterKey === "all"
          ? data.items.filter((item) => item.featured)
          : data.items.filter((item) => item.category === filterKey);

      grid.innerHTML = "";
      items.forEach((item, index) => {
        grid.appendChild(createBakeCard(item, index, items));
      });
    }

    if (tabsContainer) {
      tabsContainer.querySelectorAll(".filter-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          tabsContainer.querySelectorAll(".filter-tab").forEach((b) => {
            b.classList.remove("is-active");
            b.setAttribute("aria-selected", "false");
          });
          btn.classList.add("is-active");
          btn.setAttribute("aria-selected", "true");
          renderFilter(btn.dataset.filter || "all");
        });
      });
    }

    renderFilter("all");
  }

  function initCategoryGalleryPage() {
    const grid = document.getElementById("categoryGalleryGrid");
    const data = window.TASTY_BAKES_DATA;
    if (!grid || !data) return;

    const categoryKey = grid.dataset.category;
    const items =
      categoryKey === "all"
        ? data.items
        : data.items.filter((item) => item.category === categoryKey);

    grid.innerHTML = "";
    items.forEach((item, index) => {
      grid.appendChild(createBakeCard(item, index, items));
    });
  }

  /* ========================================================================
     4. Scroll Reveal Animations
     ======================================================================== */
  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     5. Footer Year Stamp
     ======================================================================== */
  function initFooterYear() {
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* Initialize Everything on DOM Ready */
  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initHomeShowcase();
    initCategoryGalleryPage();
    initScrollReveal();
    initFooterYear();
  });
})();
