/* ═══════════════════════════════════════════════════════════
   FlowAI — JavaScript
   Nav scroll · Scroll reveal · Pricing toggle · Card glow
   ═══════════════════════════════════════════════════════════ */

"use strict";

// ─── 1. Nav: scroll glass effect ─────────────────────────────
(function initNav() {
  const nav = document.getElementById("nav");
  const hamburger = document.getElementById("hamburger");

  const onScroll = () => {
    if (window.scrollY > 20) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll(); // run once on load

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
})();

// ─── 2. Intersection Observer: scroll reveal ─────────────────
(function initReveal() {
  const els = document.querySelectorAll(".reveal");

  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  els.forEach((el) => observer.observe(el));
})();

// ─── 3. Bento card: mousemove glow ───────────────────────────
(function initCardGlow() {
  const cards = document.querySelectorAll(".bento-card, .pricing-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mouse-x", `${x}%`);
      card.style.setProperty("--mouse-y", `${y}%`);
    });
  });
})();

// ─── 4. Pricing toggle: monthly ↔ annual ─────────────────────
(function initPricingToggle() {
  const btnMonthly = document.getElementById("toggle-monthly");
  const btnAnnual = document.getElementById("toggle-annual");
  const priceEls = document.querySelectorAll(".price-amount[data-monthly]");

  if (!btnMonthly || !btnAnnual) return;

  function setPrice(period) {
    priceEls.forEach((el) => {
      const val = el.getAttribute(`data-${period}`);
      if (val === "0") {
        el.textContent = "0";
      } else {
        el.textContent = val;
      }
      // Animate
      el.style.transform = "scale(0.85) translateY(4px)";
      el.style.opacity = "0";
      setTimeout(() => {
        el.style.transition = "transform 0.3s ease, opacity 0.3s ease";
        el.style.transform = "";
        el.style.opacity = "1";
      }, 50);
    });

    btnMonthly.classList.toggle("active", period === "monthly");
    btnAnnual.classList.toggle("active", period === "annual");
  }

  btnMonthly.addEventListener("click", () => setPrice("monthly"));
  btnAnnual.addEventListener("click", () => setPrice("annual"));
})();

// ─── 5. Logo cloud: marquee-style auto-scroll on small screens ─
(function initLogoCloud() {
  const cloud = document.querySelector(".logo-cloud");
  if (!cloud) return;

  // Subtle fade-in each logo with stagger on load
  const logos = cloud.querySelectorAll(".logo-item");
  logos.forEach((logo, i) => {
    logo.style.opacity = "0";
    logo.style.transform = "translateY(8px)";
    setTimeout(
      () => {
        logo.style.transition = "opacity 0.5s ease, transform 0.5s ease";
        logo.style.opacity = "";
        logo.style.transform = "";
      },
      600 + i * 80,
    );
  });
})();

// ─── 6. Number counter animation for stats ────────────────────
(function initCounters() {
  const items = document.querySelectorAll(".stat-number");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const suffix = el.querySelector("span");
        const suffixChar = suffix ? suffix.textContent : "";
        const rawText = el.textContent.replace(suffixChar, "").trim();
        const target = parseFloat(rawText);
        const isDecimal = rawText.includes(".");
        const duration = 1600;
        const start = performance.now();

        const tick = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4); // ease-out quartic
          const current = target * eased;
          const display = isDecimal
            ? current.toFixed(1)
            : Math.floor(current).toLocaleString();
          el.textContent = display;

          if (suffix) {
            el.appendChild(suffix);
          }

          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 },
  );

  items.forEach((el) => observer.observe(el));
})();

// ─── 7. Particle trail on primary CTA ────────────────────────
(function initCtaParticle() {
  const btn = document.getElementById("cta-primary");
  if (!btn) return;

  btn.addEventListener("click", (e) => {
    for (let i = 0; i < 8; i++) {
      const p = document.createElement("span");
      p.style.cssText = `
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: hsl(${260 + i * 20}, 80%, 70%);
        transform: translate(-50%, -50%);
        animation: particle-fly 0.7s ease-out forwards;
      `;
      document.body.appendChild(p);
      const angle = (i / 8) * Math.PI * 2;
      const dist = 40 + Math.random() * 40;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist;
      p.style.setProperty("--tx", `${tx}px`);
      p.style.setProperty("--ty", `${ty}px`);
      setTimeout(() => p.remove(), 800);
    }
  });

  // Inject particle keyframe
  const style = document.createElement("style");
  style.textContent = `
    @keyframes particle-fly {
      0%   { opacity: 1; transform: translate(-50%, -50%) translate(0, 0) scale(1); }
      100% { opacity: 0; transform: translate(-50%, -50%) translate(var(--tx), var(--ty)) scale(0); }
    }
  `;
  document.head.appendChild(style);
})();

// ─── 8. Active nav link highlighting ─────────────────────────
(function initActiveNav() {
  const sections = ["hero", "features", "pricing"].map((id) =>
    document.getElementById(id),
  );
  const navLinks = {
    features: document.getElementById("nav-features"),
    pricing: document.getElementById("nav-pricing"),
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && navLinks[entry.target.id]) {
          Object.values(navLinks).forEach(
            (l) => l && l.removeAttribute("style"),
          );
          navLinks[entry.target.id].style.color = "var(--purple-light)";
        }
      });
    },
    { threshold: 0.4 },
  );

  sections.forEach((s) => s && observer.observe(s));
})();

console.log("🚀 FlowAI — loaded successfully");
