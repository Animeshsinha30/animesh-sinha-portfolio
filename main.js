// Main interaction script for Animesh Sinha portfolio

// Helper: select elements
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

document.addEventListener("DOMContentLoaded", () => {

  // ------------------------------
  // Mobile navigation
  // ------------------------------
  const mobileToggle = $("#mobile-menu-toggle");
  const mobileMenu = $("#mobile-menu");

  const closeMobileMenu = () => {
    if (!mobileMenu) return;
    mobileMenu.classList.add("hidden");
  };

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });

    // Close on link click
    $$(".nav-link", mobileMenu).forEach((link) => {
      link.addEventListener("click", () => {
        closeMobileMenu();
      });
    });
  }

  // ------------------------------
  // Smooth scroll (offset handled by scroll-mt utility)
  // ------------------------------
  const navLinks = $$(".nav-link[href^='#']");

  navLinks.forEach((link) => {
    const targetId = link.getAttribute("href")?.slice(1);
    if (!targetId) return;
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    link.addEventListener("click", (e) => {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${targetId}`);
    });
  });

  // ------------------------------
  // Active section highlighting
  // ------------------------------
  const sectionIds = ["hero", "about", "skills", "experience", "projects", "certifications", "contact"];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const linkMap = new Map();
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      const id = href.slice(1);
      linkMap.set(id, link);
    }
  });

  const setActiveLink = (id) => {
    linkMap.forEach((link, sectionId) => {
      if (sectionId === id) {
        link.classList.add("nav-link--active");
      } else {
        link.classList.remove("nav-link--active");
      }
    });
  };

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveLink(id);
          }
        });
      },
      {
        rootMargin: "-50% 0px -50% 0px",
        threshold: 0.2,
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // ------------------------------
  // Scroll-based animations
  // ------------------------------
  const animatedEls = $$(".animate-on-scroll");

  if ("IntersectionObserver" in window && animatedEls.length) {
    const animObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0", "translate-y-6");
            entry.target.classList.add("opacity-100", "translate-y-0");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    animatedEls.forEach((el) => animObserver.observe(el));
  } else {
    // Fallback: make everything visible
    animatedEls.forEach((el) => {
      el.classList.remove("opacity-0", "translate-y-6");
      el.classList.add("opacity-100", "translate-y-0");
    });
  }

  // ------------------------------
  // Contact form helper (draft email)
  // ------------------------------
  const contactForm = $("#contact-form");
  const contactFeedback = $("#contact-feedback");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#name")?.value.trim() || "Friend";
      const email = $("#email")?.value.trim();
      const message = $("#message")?.value.trim();

      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
      const bodyLines = [
        message || "Hi Animesh,",
        "",
        email ? `Reply to: ${email}` : "",
      ].filter(Boolean);
      const body = encodeURIComponent(bodyLines.join("\n"));

      window.location.href = `mailto:animeshsinha030@gmail.com?subject=${subject}&body=${body}`;

      if (contactFeedback) {
        contactFeedback.textContent =
          "Your email client should now open. If it didn't, you can copy your message and send it to animeshsinha030@gmail.com.";
      }
    });
  }

  // ------------------------------
  // Footer year
  // ------------------------------
  const yearSpan = $("#year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});


