document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion && "IntersectionObserver" in window) {
    document.body.classList.add("motion-ready");
    const revealTargets = [
      ...document.querySelectorAll(".project-card"),
      ...document.querySelectorAll("#skills .section-header, #skills .skill-group, #about .section-header, #about .about-grid, #contact .section-header, #contact .contact-card"),
    ];
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
    revealTargets.forEach((target) => {
      target.classList.add("reveal-item");
      revealObserver.observe(target);
    });
  }

  const navbar = document.getElementById("navbar");
  const menuBtn = document.getElementById("menu-btn");
  const menuBtnIcon = menuBtn ? menuBtn.querySelector("i") : null;
  const menu = document.getElementById("primary-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const yearEl = document.getElementById("current-year");

  // Keep footer copyright year current
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky navbar state on scroll
  const handleScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("sticky", window.scrollY > 20);
  };
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });

  // Mobile navigation toggle
  const setMenuOpen = (isOpen) => {
    if (!menu || !menuBtn) return;
    menu.classList.toggle("active", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    if (menuBtnIcon) {
      menuBtnIcon.classList.toggle("fa-bars", !isOpen);
      menuBtnIcon.classList.toggle("fa-xmark", isOpen);
    }
  };

  if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
      const isOpen = menu.classList.contains("active");
      setMenuOpen(!isOpen);
    });

    // Close menu when a navigation link is selected
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    // Close menu with Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("active")) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });

    // Ensure mobile menu resets when resizing to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && menu.classList.contains("active")) {
        setMenuOpen(false);
      }
    });
  }

  // Highlight active navigation link based on visible section
  const sections = document.querySelectorAll("main section[id]");
  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const href = link.getAttribute("href");
            link.classList.toggle("active", href === `#${activeId}`);
          });
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
});
