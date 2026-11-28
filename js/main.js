/* ==========================================================================
   SHIVRATNA EVENTS — main.js
   Navigation + scroll reveal + dynamic content population
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  initMobileNav();
  initMobileAccordion();
  initEscapeToClose();
  initFilterTabs();
  initScrollReveal();
  populateFromData();
  labelPlaceholderImages();
});

/* ── Mobile navigation ───────────────────────────────────────────────────── */
function openMobileNav(toggle, panel) {
  panel.classList.add("open");
  toggle.classList.add("open");
  toggle.setAttribute("aria-expanded", "true");
  document.body.classList.add("nav-open"); /* locks scroll, see style.css */
}

function closeMobileNav(toggle, panel, opts) {
  if (!panel.classList.contains("open")) return;
  panel.classList.remove("open");
  toggle.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("nav-open");
  if (opts && opts.returnFocus) toggle.focus();
}

function initMobileNav() {
  var toggle = document.querySelector(".nav-mobile-toggle");
  var panel  = document.querySelector(".nav-mobile-panel");
  if (!toggle || !panel) return;

  toggle.addEventListener("click", function (e) {
    e.stopPropagation();
    if (panel.classList.contains("open")) {
      closeMobileNav(toggle, panel);
    } else {
      openMobileNav(toggle, panel);
    }
  });

  panel.querySelectorAll("a:not(.nav-mobile-accordion-toggle)").forEach(function (link) {
    link.addEventListener("click", function () {
      closeMobileNav(toggle, panel);
    });
  });

  /* Outside click closes the menu (but not clicks inside the panel/toggle,
     and not clicks on the accordion toggle, which has its own handler) */
  document.addEventListener("click", function (e) {
    if (!panel.classList.contains("open")) return;
    if (panel.contains(e.target) || toggle.contains(e.target)) return;
    closeMobileNav(toggle, panel);
  });
}

/* ── Venues accordion (mobile) ───────────────────────────────────────────── */
function initMobileAccordion() {
  var accordionToggle = document.querySelector(".nav-mobile-accordion-toggle");
  var subMenu = document.querySelector(".nav-mobile-sub");
  if (!accordionToggle || !subMenu) return;

  accordionToggle.addEventListener("click", function (e) {
    e.preventDefault();
    var isOpen = subMenu.classList.toggle("open");
    accordionToggle.classList.toggle("open", isOpen);
    accordionToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

/* ── Close mobile nav on Escape (accessibility) ─────────────────────────── */
function initEscapeToClose() {
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var toggle = document.querySelector(".nav-mobile-toggle");
    var panel  = document.querySelector(".nav-mobile-panel");
    if (toggle && panel && panel.classList.contains("open")) {
      closeMobileNav(toggle, panel, { returnFocus: true });
    }
  });
}

/* ── Gallery filter tabs ─────────────────────────────────────────────────── */
function initFilterTabs() {
  var tabs = document.querySelectorAll(".filter-tab");
  if (!tabs.length) return;

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("active"); });
      tab.classList.add("active");

      var filter = tab.textContent.trim();
      var items  = document.querySelectorAll(".gallery-grid .ph-image");
      items.forEach(function (item) {
        if (filter === "All") {
          item.style.display = "";
        } else {
          var label = (item.getAttribute("data-label") || "").toLowerCase();
          var venue = (item.getAttribute("data-venue") || "").toLowerCase();
          var cat   = (item.getAttribute("data-category") || "").toLowerCase();
          var match = label.includes(filter.toLowerCase()) ||
                      venue.includes(filter.toLowerCase()) ||
                      cat.includes(filter.toLowerCase());
          item.style.display = match ? "" : "none";
        }
      });
    });
  });
}

/* ── Scroll reveal (Meridian-style fade + lift) ─────────────────────────── */
function initScrollReveal() {
  /* Respect prefers-reduced-motion */
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var revealSelectors = [
    ".reveal",
    ".stat-card",
    ".testimonial-card",
    ".stats-block",
    ".venue-card",
    ".service-card",
    ".testimonial-block",
    ".contact-card",
    ".gallery-grid .ph-image",
    ".section-header",
    ".venue-detail-content",
    ".venue-detail-image",
    ".final-cta-section",
    ".filter-tabs",
    ".page-hero-title",
    ".page-hero-desc"
  ].join(",");

  var elements = document.querySelectorAll(revealSelectors);

  /* Apply initial invisible state */
  elements.forEach(function (el, i) {
    el.style.opacity = "0";
    el.style.transform = "translateY(22px)";
    el.style.transition = "opacity 0.55s ease, transform 0.55s ease";
    /* Stagger children of grids */
    var parent = el.parentElement;
    if (parent && (parent.classList.contains("stats-grid") ||
                   parent.classList.contains("venue-grid") ||
                   parent.classList.contains("services-grid") ||
                   parent.classList.contains("testimonials-grid") ||
                   parent.classList.contains("gallery-grid") ||
                   parent.classList.contains("contact-grid"))) {
      var siblings = Array.from(parent.children);
      var idx = siblings.indexOf(el);
      el.style.transitionDelay = (idx * 0.09) + "s";
    }
  });

  /* IntersectionObserver to trigger reveal */
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -80px 0px", threshold: 0.08 });

  elements.forEach(function (el) { observer.observe(el); });

  /* Hero elements appear immediately on load (staggered), not on scroll.
     NOTE: .hero-content and .hero-cards are layout wrappers, not text
     elements — they must never be set to opacity:0 themselves, or their
     children stay invisible even after the children are "revealed". */
  var heroStagger = document.querySelectorAll(
    ".status-badge, .hero-headline, .hero-subtext, .hero-actions, .hero-cards > *"
  );

  heroStagger.forEach(function (el, i) {
    el.style.opacity = "0";
    el.style.transform = "translateY(18px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    el.style.transitionDelay = (0.05 + i * 0.1) + "s";
  });

  /* Trigger on next frame so the transition actually runs */
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      heroStagger.forEach(function (el) {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      });
    });
  });
}

/* ── Populate content from data.js ──────────────────────────────────────── */
function populateFromData() {
  if (typeof SE === "undefined") return;

  /* Stats strip */
  var statValues = document.querySelectorAll("[data-stat]");
  statValues.forEach(function (el) {
    var key = el.getAttribute("data-stat");
    if (SE.stats[key]) el.textContent = SE.stats[key];
  });

  /* Hero stat card */
  var heroStatValue = document.querySelector("[data-hero-stat-value]");
  if (heroStatValue) heroStatValue.textContent = SE.hero.statValue;

  var heroStatDesc = document.querySelector("[data-hero-stat-desc]");
  if (heroStatDesc) heroStatDesc.textContent = SE.hero.statDesc;

  /* Hero testimonial card — pick the one marked hero: true */
  var heroT = SE.testimonials.find(function (t) { return t.hero; });
  if (heroT) {
    var hq = document.querySelector("[data-hero-quote]");
    var ha = document.querySelector("[data-hero-attribution]");
    if (hq) hq.textContent = "\u201c" + heroT.quote + "\u201d";
    if (ha) ha.textContent = "\u2014 " + heroT.name + ", " + heroT.event;
  }

  /* Testimonials section — static Meridian-style markup already in HTML
     (stars, avatar initials, dark middle card). We only sync text content
     from data.js here, never replace the DOM structure. */
  var testimonialBlocks = document.querySelectorAll(".testimonials-grid .testimonial-block");
  var sectionTs = SE.testimonials.filter(function (t) { return !t.hero; }).slice(0, testimonialBlocks.length);
  testimonialBlocks.forEach(function (block, i) {
    var t = sectionTs[i];
    if (!t) return;
    var quoteEl = block.querySelector(".quote");
    var nameEl = block.querySelector(".attribution-name");
    var metaEl = block.querySelector(".attribution-meta");
    var avatarEl = block.querySelector(".avatar");
    if (quoteEl) quoteEl.textContent = "\u201c" + t.quote + "\u201d";
    if (nameEl) nameEl.textContent = t.name;
    if (metaEl) metaEl.textContent = t.event + " \u00b7 " + (t.venue === "lawns" ? "Shivratna Lawns" : "Shiv Sagar");
    if (avatarEl) {
      var initials = t.name.split(" ").map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
      avatarEl.textContent = initials;
    }
  });

  /* Venue card meta */
  var lawnsCapEl    = document.querySelector("[data-venue-capacity='lawns']");
  var lawnsParEl    = document.querySelector("[data-venue-parking='lawns']");
  var ssCapEl       = document.querySelector("[data-venue-capacity='shiv-sagar']");
  var ssParEl       = document.querySelector("[data-venue-parking='shiv-sagar']");
  if (lawnsCapEl)  lawnsCapEl.textContent  = SE.venues.lawns.capacity;
  if (lawnsParEl)  lawnsParEl.textContent  = SE.venues.lawns.parking;
  if (ssCapEl)     ssCapEl.textContent     = SE.venues.shivSagar.capacity;
  if (ssParEl)     ssParEl.textContent     = SE.venues.shivSagar.parking;

  /* Footer — sync address/phone display text from data.js */
  document.querySelectorAll("[data-footer-phone-lawns]").forEach(function(el) {
    el.textContent = SE.contact.phoneDisplay;
  });
  document.querySelectorAll("[data-footer-phone-ss]").forEach(function(el) {
    el.textContent = SE.contact.phoneDisplay;
  });
  document.querySelectorAll("[data-footer-address-lawns]").forEach(function(el) {
    el.textContent = SE.venues.lawns.address;
  });
  document.querySelectorAll("[data-footer-address-ss]").forEach(function(el) {
    el.textContent = SE.venues.shivSagar.address;
  });

  /* Gallery grid — fallback data attrs for filtering. Each page already
     hardcodes its own data-venue / data-category / data-label per item,
     so we only ever fill in what's missing rather than overwrite it —
     this keeps index.html's 9-item preview and gallery.html's 12-item
     grid from clobbering each other through one shared data source. */
  if (typeof SE.galleryItems !== "undefined") {
    var galleryPlaceholders = document.querySelectorAll(".gallery-grid .ph-image");
    galleryPlaceholders.forEach(function (el, i) {
      var item = SE.galleryItems[i];
      if (!item) return;
      if (!el.getAttribute("data-venue"))    el.setAttribute("data-venue", item.venue);
      if (!el.getAttribute("data-category")) el.setAttribute("data-category", item.category);
      if (!el.getAttribute("data-label"))    el.setAttribute("data-label", item.label);
    });
  }
}

/* ── Accessible labels for CSS placeholder images ───────────────────────
   .ph-image elements are gradient placeholders standing in for real
   photography. Until real <img> tags (with proper alt text) replace
   them, expose their descriptive data-label to assistive tech so the
   page isn't a wall of unlabeled decorative blocks for screen readers. */
function labelPlaceholderImages() {
  document.querySelectorAll(".ph-image[data-label]").forEach(function (el) {
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", el.getAttribute("data-label"));
  });
}
