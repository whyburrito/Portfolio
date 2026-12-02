/* ============================================================
   main.js — nav scroll state, active-link highlight, mobile menu,
   image lightbox. Shared by the home page and case study pages.
   ============================================================ */

(function () {
  "use strict";

  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const links = document.querySelector(".nav__links");
  const navLinks = Array.from(document.querySelectorAll(".nav__link[data-target]"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.target))
    .filter(Boolean);

  /* ---------- Nav background on scroll ---------- */
  function onScrollChrome() {
    if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 40);
  }

  /* ---------- Active link: section nearest the upper third ---------- */
  function updateActiveLink() {
    if (!sections.length) return;

    const marker = window.innerHeight * 0.28;
    let activeId = null;

    for (const section of sections) {
      if (section.getBoundingClientRect().top <= marker) {
        activeId = section.id;
      }
    }

    // Near page bottom: force last section active
    const scrollBottom = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    if (scrollBottom >= docHeight - 40) {
      activeId = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) =>
      link.classList.toggle("is-active", link.dataset.target === activeId)
    );
  }

  function onScroll() {
    onScrollChrome();
    updateActiveLink();
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateActiveLink, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  if (toggle && links) {
    const setOpen = (open) => {
      links.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(!links.classList.contains("is-open"));
    });

    links.addEventListener("click", (e) => {
      if (e.target.closest(".nav__link")) setOpen(false);
    });

    // Close on outside click
    document.addEventListener("click", (e) => {
      if (links.classList.contains("is-open") && !e.target.closest(".nav")) {
        setOpen(false);
      }
    });

    // Close on Escape and return focus to the toggle
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && links.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ---------- Lightbox (certificates, screenshots) ---------- */
  const lightbox = document.getElementById("lightbox");
  if (lightbox && typeof lightbox.showModal === "function") {
    const img = lightbox.querySelector(".lightbox__img");
    const caption = lightbox.querySelector(".lightbox__caption");
    const closeBtn = lightbox.querySelector(".lightbox__close");

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-lightbox]");
      if (!trigger) return;
      e.preventDefault();
      const inner = trigger.querySelector("img");
      img.src = trigger.dataset.lightbox;
      img.alt = inner ? inner.alt : "";
      caption.textContent = trigger.dataset.caption || "";
      caption.hidden = !trigger.dataset.caption;
      lightbox.showModal();
    });

    closeBtn.addEventListener("click", () => lightbox.close());

    // Click on the backdrop (outside the dialog box) closes it
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener("close", () => {
      img.removeAttribute("src");
    });
  }
})();
