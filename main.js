/* =============================================
   SportZone — script.js
   ============================================= */

"use strict";

/* ── 1. Navbar: scroll effect ────────────────── */
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* ── 2. Burger menu (mobile) ─────────────────── */
const burger   = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  navLinks.classList.toggle("open");
});

// Close menu when a link is clicked
navLinks.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    burger.classList.remove("active");
    navLinks.classList.remove("open");
  });
});

/* ── 3. Smooth close on outside click ────────── */
document.addEventListener("click", (e) => {
  if (!navbar.contains(e.target)) {
    burger.classList.remove("active");
    navLinks.classList.remove("open");
  }
});

/* ── 4. Active nav link on scroll ────────────── */
const sections = document.querySelectorAll("section[id], footer[id]");
const links    = document.querySelectorAll(".nav-link");

const activateLink = () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  links.forEach((link) => {
    link.style.color = "";
    link.style.background = "";
    const href = link.getAttribute("href").replace("#", "");
    if (href === current) {
      link.style.color = "var(--primary)";
      link.style.background = "rgba(57,255,20,.1)";
    }
  });
};

window.addEventListener("scroll", activateLink);

/* ── 5. Scroll-reveal animation ─────────────── */
const revealElements = document.querySelectorAll(
  ".feature-card, .court-card, .section-header, .hero-stats, .footer-col"
);

// Add reveal classes dynamically
revealElements.forEach((el, i) => {
  el.classList.add("reveal");
  // stagger cards within the same parent
  const siblings = el.parentElement.querySelectorAll(".reveal");
  const index    = Array.from(siblings).indexOf(el);
  if (index === 1) el.classList.add("reveal-delay-1");
  if (index === 2) el.classList.add("reveal-delay-2");
  if (index === 3) el.classList.add("reveal-delay-3");
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => revealObserver.observe(el));

/* ── 6. Navbar transparent at top ────────────── */
// Ensure navbar starts transparent (applied via CSS; JS re-checks on load)
window.dispatchEvent(new Event("scroll"));

/* ── 7. Court card hover ripple effect ───────── */
document.querySelectorAll(".court-card, .feature-card").forEach((card) => {
  card.addEventListener("mouseenter", (e) => {
    card.style.transition = "all 0.3s ease";
  });
});

/* ── 8. CTA button micro-interaction ────────── */
document.querySelectorAll(".btn-primary").forEach((btn) => {
  btn.addEventListener("mousedown", () => {
    btn.style.transform = "translateY(0) scale(0.97)";
  });
  btn.addEventListener("mouseup", () => {
    btn.style.transform = "";
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "";
  });
});

/* ── 9. Stats counter animation ─────────────── */
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.disconnect();
      }
    });
  },
  { threshold: 0.5 }
);

const statsSection = document.querySelector(".hero-stats");
if (statsSection) statsObserver.observe(statsSection);

function animateCounters() {
  const counters = document.querySelectorAll(".stat-number");
  counters.forEach((counter) => {
    const target = counter.textContent;
    // Only animate pure number values
    const num = parseFloat(target);
    if (isNaN(num)) return;

    const suffix  = target.replace(/[0-9.]/g, "");
    const decimals = target.includes(".") ? 1 : 0;
    const duration = 1500;
    const start    = performance.now();

    const tick = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current  = (num * eased).toFixed(decimals);
      counter.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  });
}