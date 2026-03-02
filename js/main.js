// Main JS for Portfolio Website
document.addEventListener('DOMContentLoaded', function() {
    // Animate navbar on load
    const nav = document.querySelector('.main-nav');
    if (nav) {
        setTimeout(() => nav.classList.add('nav-loaded'), 100);
    }

    // Animate experience/project sections on load and scroll

    function revealSections() {
        document.querySelectorAll('.experience-block, .about-flex').forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight - 80) {
                section.classList.add('section-visible');
            }
        });
    }
    window.addEventListener('scroll', revealSections);
    revealSections(); // Initial call on load

    // Example: Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.length > 1 && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

// js/main.js (fully updated: nav animation + mobile toggle + click-outside/escape)

document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".main-nav");
  const toggle = document.querySelector("#navToggle");
  const links = document.querySelector("#navLinks");

  // Nav entrance animation class (keeps your existing behavior)
  if (nav) nav.classList.add("nav-loaded");

  // Mobile menu toggle
  function setMenu(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = nav.classList.contains("nav-open");
      setMenu(!isOpen);
    });
  }

  // Close when clicking a link (mobile)
  if (links) {
    links.addEventListener("click", (e) => {
      const target = e.target;
      if (target && target.tagName === "A") {
        setMenu(false);
      }
    });
  }

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (!nav) return;
    if (!nav.classList.contains("nav-open")) return;

    const clickedInside = nav.contains(e.target);
    if (!clickedInside) setMenu(false);
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  // Optional: reveal animations if you use .section-visible elsewhere
  const revealTargets = document.querySelectorAll(".experience-block, .about-flex");
  if (revealTargets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("section-visible");
        }
      },
      { threshold: 0.15 }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }
});
