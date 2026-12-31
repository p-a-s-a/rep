/**
 * ============================================================================
 * NEOPASS — Etkileşim & Galeri Motoru (script.js)
 * ============================================================================
 */

(function () {
  "use strict";

  const DATA = window.NEOPASS_DATA;
  if (!DATA) return;

  const state = {
    activeGalleryCategory: "Tümü",
    activeBlogTag: "Tümü",
    filteredArtworks: [...DATA.artworks],
    lightboxIndex: 0,
    currentPostId: null
  };

  // DOM referansları
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileDrawerMeta = document.getElementById("mobile-drawer-meta");

  const heroLead = document.getElementById("hero-lead");
  const heroFeatured = document.getElementById("hero-featured");

  const galleryFilters = document.getElementById("gallery-filters");
  const galleryGrid = document.getElementById("gallery-grid");

  const blogFilters = document.getElementById("blog-filters");
  const blogGrid = document.getElementById("blog-grid");

  const aboutContent = document.getElementById("about-content");

  const contactEmailLink = document.getElementById("contact-email-link");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const socialList = document.getElementById("social-list");
  const footerCopy = document.getElementById("footer-copy");

  // Lightbox elemanları
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxCode = document.getElementById("lightbox-code");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCategory = document.getElementById("lightbox-category");
  const lightboxYear = document.getElementById("lightbox-year");
  const lightboxMedium = document.getElementById("lightbox-medium");
  const lightboxDimensions = document.getElementById("lightbox-dimensions");
  const lightboxStory = document.getElementById("lightbox-story");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxClose = document.getElementById("lightbox-close");

  // Blog Okuyucu elemanları
  const readerModal = document.getElementById("reader-modal");
  const readerScrollContainer = document.getElementById("reader-scroll-container");
  const readerProgressBar = document.getElementById("reader-progress-bar");
  const readerMeta = document.getElementById("reader-meta");
  const readerTitle = document.getElementById("reader-title");
  const readerExcerpt = document.getElementById("reader-excerpt");
  const readerCover = document.getElementById("reader-cover");
  const readerCoverWrap = document.getElementById("reader-cover-wrap");
  const readerBody = document.getElementById("reader-body");
  const readerFooter = document.getElementById("reader-footer");
  const readerClose = document.getElementById("reader-close");

  const toast = document.getElementById("toast");
  let toastTimer = null;

  /* --------------------------------------------------------------------------
     Yardımcı Fonksiyonlar
     -------------------------------------------------------------------------- */
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("visible");
    }, 2800);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function padZero(num) {
    return String(num).padStart(2, "0");
  }

  /* --------------------------------------------------------------------------
     Hero ve Genel Bilgiler
     -------------------------------------------------------------------------- */
  function renderHero() {
    heroLead.textContent = DATA.site.tagline;
    mobileDrawerMeta.textContent = DATA.site.location;
    footerCopy.innerHTML = `&copy; ${DATA.site.year} ${escapeHTML(DATA.site.name)}. Tüm hakları saklıdır.`;

    const featured = DATA.artworks.find((a) => a.featured) || DATA.artworks[0];
    if (!featured) return;

    heroFeatured.innerHTML = `
      <div class="museum-frame">
        <img src="${escapeHTML(featured.image)}" alt="${escapeHTML(featured.title)} — ${escapeHTML(featured.medium)}" />
      </div>
      <figcaption class="featured-plaque">
        <span class="featured-plaque-title">${escapeHTML(featured.title)}</span>
        <span class="featured-plaque-meta">${escapeHTML(featured.code)} &middot; ${escapeHTML(featured.category)} &middot; ${escapeHTML(featured.year)}</span>
      </figcaption>
    `;

    heroFeatured.addEventListener("click", () => {
      state.activeGalleryCategory = "Tümü";
      state.filteredArtworks = [...DATA.artworks];
      renderGalleryFilters();
      renderGallery();
      const idx = state.filteredArtworks.findIndex((a) => a.id === featured.id);
      openLightbox(idx >= 0 ? idx : 0);
    });
  }

  /* --------------------------------------------------------------------------
     Sanat Galerisi & Kategori Filtresi
     -------------------------------------------------------------------------- */
  function renderGalleryFilters() {
    const counts = { Tümü: DATA.artworks.length };
    DATA.artworks.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });

    galleryFilters.innerHTML = Object.entries(counts)
      .map(
        ([cat, count]) => `
        <button
          type="button"
          class="filter-btn ${state.activeGalleryCategory === cat ? "active" : ""}"
          role="tab"
          aria-selected="${state.activeGalleryCategory === cat}"
          data-category="${escapeHTML(cat)}"
        >
          <span>${escapeHTML(cat)}</span>
          <span class="filter-count">${padZero(count)}</span>
        </button>
      `
      )
      .join("");

    galleryFilters.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeGalleryCategory = btn.dataset.category;
        state.filteredArtworks =
          state.activeGalleryCategory === "Tümü"
            ? [...DATA.artworks]
            : DATA.artworks.filter((a) => a.category === state.activeGalleryCategory);
        renderGalleryFilters();
        renderGallery();
      });
    });
  }

  function renderGallery() {
    galleryGrid.innerHTML = state.filteredArtworks
      .map((art, idx) => {
        const spanClass =
          state.activeGalleryCategory === "Tümü"
            ? art.layout === "wide"
              ? "span-wide"
              : "span-narrow"
            : "";

        return `
          <article
            class="art-card ${spanClass}"
            data-ratio="${escapeHTML(art.ratio || "landscape")}"
            data-index="${idx}"
            tabindex="0"
            role="button"
            aria-label="${escapeHTML(art.title)} eserini incele"
          >
            <div class="art-frame">
              <div class="art-image-wrap">
                <img src="${escapeHTML(art.image)}" alt="${escapeHTML(art.title)} — ${escapeHTML(art.medium)}" loading="lazy" />
              </div>
            </div>
            <div class="art-plaque">
              <div>
                <span class="art-code">${escapeHTML(art.code)} &middot; ${escapeHTML(art.category)}</span>
                <h3 class="art-title">${escapeHTML(art.title)}</h3>
                <p class="art-subtitle">${escapeHTML(art.medium)}</p>
              </div>
              <span class="art-year">${escapeHTML(art.year)}</span>
            </div>
          </article>
        `;
      })
      .join("");

    galleryGrid.querySelectorAll(".art-card").forEach((card) => {
      const idx = Number(card.dataset.index);
      card.addEventListener("click", () => openLightbox(idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     Tam Ekran Müze Lightbox
     -------------------------------------------------------------------------- */
  function updateLightboxContent() {
    const list = state.filteredArtworks;
    const art = list[state.lightboxIndex];
    if (!art) return;

    lightboxImage.src = art.image;
    lightboxImage.alt = `${art.title} — ${art.medium}`;
    lightboxCounter.textContent = `${padZero(state.lightboxIndex + 1)} / ${padZero(list.length)}`;
    lightboxCode.textContent = art.code;
    lightboxTitle.textContent = art.title;
    lightboxCategory.textContent = art.category;
    lightboxYear.textContent = art.year;
    lightboxMedium.textContent = art.medium;
    lightboxDimensions.textContent = art.dimensions;
    lightboxStory.textContent = art.story;
  }

  function openLightbox(index) {
    state.lightboxIndex = index;
    updateLightboxContent();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  function stepLightbox(delta) {
    const len = state.filteredArtworks.length;
    if (!len) return;
    state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
    updateLightboxContent();
  }

  lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  lightboxNext.addEventListener("click", () => stepLightbox(1));
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* --------------------------------------------------------------------------
     Blog / Yazılar & Etiket Filtresi
     -------------------------------------------------------------------------- */
  function renderBlogFilters() {
    const counts = { Tümü: DATA.posts.length };
    DATA.posts.forEach((p) => {
      counts[p.tag] = (counts[p.tag] || 0) + 1;
    });

    blogFilters.innerHTML = Object.entries(counts)
      .map(
        ([tag, count]) => `
        <button
          type="button"
          class="filter-btn ${state.activeBlogTag === tag ? "active" : ""}"
          role="tab"
          aria-selected="${state.activeBlogTag === tag}"
          data-tag="${escapeHTML(tag)}"
        >
          <span>${escapeHTML(tag)}</span>
          <span class="filter-count">${padZero(count)}</span>
        </button>
      `
      )
      .join("");

    blogFilters.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeBlogTag = btn.dataset.tag;
        renderBlogFilters();
        renderBlog();
      });
    });
  }

  function renderBlog() {
    const posts =
      state.activeBlogTag === "Tümü"
        ? DATA.posts
        : DATA.posts.filter((p) => p.tag === state.activeBlogTag);

    blogGrid.innerHTML = posts
      .map((post, idx) => {
        const isFeatured = state.activeBlogTag === "Tümü" && idx === 0 && post.featured;
        return `
          <article
            class="blog-card ${isFeatured ? "featured-post" : ""}"
            data-post-id="${escapeHTML(post.id)}"
            tabindex="0"
            role="button"
            aria-label="${escapeHTML(post.title)} yazısını oku"
          >
            <div class="blog-thumb">
              <img src="${escapeHTML(post.cover)}" alt="${escapeHTML(post.title)}" loading="lazy" />
            </div>
            <div class="blog-content">
              <div class="blog-meta">
                <span class="blog-tag">${escapeHTML(post.tag)}</span>
                <span>&middot;</span>
                <span>${escapeHTML(post.date)}</span>
                <span>&middot;</span>
                <span>${escapeHTML(post.readTime)}</span>
              </div>
              <h3 class="blog-title">${escapeHTML(post.title)}</h3>
              <p class="blog-excerpt">${escapeHTML(post.excerpt)}</p>
              <span class="blog-cta">Yazıyı Oku <span aria-hidden="true">&rarr;</span></span>
            </div>
          </article>
        `;
      })
      .join("");

    blogGrid.querySelectorAll(".blog-card").forEach((card) => {
      const id = card.dataset.postId;
      card.addEventListener("click", () => openReader(id));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openReader(id);
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     Odaklanmış Blog Okuma Penceresi
     -------------------------------------------------------------------------- */
  function openReader(postId) {
    const idx = DATA.posts.findIndex((p) => p.id === postId);
    if (idx === -1) return;
    const post = DATA.posts[idx];
    state.currentPostId = post.id;

    readerMeta.innerHTML = `
      <span class="tag">${escapeHTML(post.tag)}</span>
      <span>&middot;</span>
      <span>${escapeHTML(post.date)}</span>
      <span>&middot;</span>
      <span>${escapeHTML(post.readTime)}</span>
    `;
    readerTitle.textContent = post.title;
    readerExcerpt.textContent = post.excerpt;

    if (post.cover) {
      readerCover.src = post.cover;
      readerCover.alt = post.title;
      readerCoverWrap.style.display = "block";
    } else {
      readerCoverWrap.style.display = "none";
    }

    const paragraphsHTML = post.content
      .map((para, pIdx) => {
        const quoteBlock =
          pIdx === 1 && post.quote
            ? `<blockquote>“${escapeHTML(post.quote)}”</blockquote>`
            : "";
        return `<p>${escapeHTML(para)}</p>${quoteBlock}`;
      })
      .join("");

    readerBody.innerHTML = paragraphsHTML;

    const prevPost = DATA.posts[idx - 1];
    const nextPost = DATA.posts[idx + 1];

    readerFooter.innerHTML = `
      ${
        prevPost
          ? `<button type="button" class="reader-nav-btn" data-open-post="${escapeHTML(prevPost.id)}">&larr; ${escapeHTML(prevPost.title)}</button>`
          : `<span></span>`
      }
      ${
        nextPost
          ? `<button type="button" class="reader-nav-btn" data-open-post="${escapeHTML(nextPost.id)}">${escapeHTML(nextPost.title)} &rarr;</button>`
          : `<span></span>`
      }
    `;

    readerFooter.querySelectorAll("[data-open-post]").forEach((btn) => {
      btn.addEventListener("click", () => openReader(btn.dataset.openPost));
    });

    readerScrollContainer.scrollTop = 0;
    readerProgressBar.style.width = "0%";
    readerModal.classList.add("open");
    readerModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    readerClose.focus();

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", `#yazi-${post.id}`);
    }
  }

  function closeReader() {
    readerModal.classList.remove("open");
    readerModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    state.currentPostId = null;

    if (window.history && window.history.replaceState && window.location.hash.startsWith("#yazi-")) {
      window.history.replaceState(null, "", "#yazilar");
    }
  }

  readerClose.addEventListener("click", closeReader);
  readerModal.addEventListener("click", (e) => {
    if (e.target === readerModal) closeReader();
  });

  readerScrollContainer.addEventListener("scroll", () => {
    const el = readerScrollContainer;
    const max = el.scrollHeight - el.clientHeight;
    const ratio = max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0;
    readerProgressBar.style.width = `${ratio}%`;
  });

  /* --------------------------------------------------------------------------
     Hakkımda & Sade İletişim
     -------------------------------------------------------------------------- */
  function renderAbout() {
    const bioHTML = `
      <p class="about-statement">${escapeHTML(DATA.about.statement)}</p>
      ${DATA.about.paragraphs.map((p) => `<p class="about-bio">${escapeHTML(p)}</p>`).join("")}
      <h3 class="timeline-heading">SERGİ &amp; SÜREÇ KRONOLOJİSİ</h3>
      <ul class="timeline-list">
        ${DATA.about.timeline
          .map(
            (item) => `
          <li class="timeline-item">
            <span class="timeline-year">${escapeHTML(item.year)}</span>
            <span class="timeline-event">${escapeHTML(item.event)}</span>
            <span class="timeline-place">${escapeHTML(item.place)}</span>
          </li>
        `
          )
          .join("")}
      </ul>
    `;
    aboutContent.insertAdjacentHTML("beforeend", bioHTML);
  }

  function renderContact() {
    contactEmailLink.textContent = DATA.site.email;
    contactEmailLink.href = `mailto:${DATA.site.email}`;

    socialList.innerHTML = DATA.socials
      .map(
        (s) => `
        <li>
          <a href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHTML(s.name)}</span>
            <span class="social-arrow" aria-hidden="true">&nearr;</span>
          </a>
        </li>
      `
      )
      .join("");

    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.site.email);
        showToast("E-posta adresi panoya kopyalandı.");
      } catch {
        showToast(`E-posta: ${DATA.site.email}`);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Gezinme, Mobil Menü, Scroll Reveal & Klavye Kısayolları
     -------------------------------------------------------------------------- */
  function setupNavigation() {
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const toggleDrawer = (forceClose = false) => {
      const isOpen = forceClose ? false : !mobileDrawer.classList.contains("open");
      mobileDrawer.classList.toggle("open", isOpen);
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
      document.body.classList.toggle("modal-open", isOpen);
    };

    menuToggle.addEventListener("click", () => toggleDrawer());
    mobileDrawer.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => toggleDrawer(true));
    });

    const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));
    const sections = navLinks
      .map((l) => document.getElementById(l.dataset.section))
      .filter(Boolean);

    if ("IntersectionObserver" in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              navLinks.forEach((l) =>
                l.classList.toggle("active", l.dataset.section === entry.target.id)
              );
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));

      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
      );
      document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
    } else {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    }

    document.addEventListener("keydown", (e) => {
      if (lightbox.classList.contains("open")) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
      } else if (readerModal.classList.contains("open")) {
        if (e.key === "Escape") closeReader();
      } else if (mobileDrawer.classList.contains("open") && e.key === "Escape") {
        toggleDrawer(true);
      }
    });

    if (window.location.hash.startsWith("#yazi-")) {
      const targetId = window.location.hash.replace("#yazi-", "");
      openReader(targetId);
    }
  }

  /* --------------------------------------------------------------------------
     Başlat
     -------------------------------------------------------------------------- */
  renderHero();
  renderGalleryFilters();
  renderGallery();
  renderBlogFilters();
  renderBlog();
  renderAbout();
  renderContact();
  setupNavigation();
})();
