/* ============================================
   AUTOVERSE — Super Animated
   Heavy GSAP + Lenis + ScrollTrigger
   ============================================ */

// ── Lenis ────────────────────────────────────
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true
});
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// ── Loader ───────────────────────────────────
async function initLoader() {
  const loader = document.getElementById("loader");
  const bar = document.getElementById("loader-bar");
  const pct = document.getElementById("loader-percent");
  if (!loader) return;

  for (let i = 0; i <= 100; i += 4) {
    bar.style.width = i + "%";
    pct.textContent = i + "%";
    await new Promise(r => setTimeout(r, 15));
  }

  gsap.to(loader, {
    opacity: 0, duration: 0.5,
    onComplete: () => { loader.remove(); initAll(); }
  });
}

// ── Particles (multiple colors) ──────────────
function createParticles() {
  const container = document.getElementById("particles");
  if (!container) return;
  const colors = ["#a78bfa", "#7c3aed", "#3b82f6", "#10b981", "#f59e0b"];
  const count = window.innerWidth < 768 ? 20 : 45;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = (4 + Math.random() * 10) + "s";
    p.style.animationDelay = Math.random() * 8 + "s";
    const size = 1 + Math.random() * 3;
    p.style.width = size + "px";
    p.style.height = size + "px";
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    container.appendChild(p);
  }
}

// ── Header ───────────────────────────────────
function initHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 60);
  });
  const btn = document.querySelector(".mobile-menu-btn");
  const links = document.querySelector(".nav-links");
  if (btn && links) {
    btn.addEventListener("click", () => links.classList.toggle("mobile-open"));
    links.querySelectorAll("a").forEach(a =>
      a.addEventListener("click", () => links.classList.remove("mobile-open"))
    );
  }
}

// ── Hero Animations ──────────────────────────
function initHero() {
  const heroBg = document.querySelector(".hero-bg");
  const planet = document.getElementById("planet");
  const words = document.querySelectorAll(".hero-heading .word");
  const label = document.querySelector(".hero-label");
  const tagline = document.querySelector(".hero-tagline");
  const ctas = document.querySelector(".hero-ctas");
  const orbs = document.querySelectorAll(".orb");

  // Background parallax
  if (heroBg) {
    gsap.to(heroBg, {
      yPercent: 25, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
  }

  // Planet: scroll parallax on outer wrapper (y only)
  if (planet) {
    gsap.to(planet, {
      y: -140, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });

    // Float on inner wrapper (no conflict with scroll)
    const planetInner = document.getElementById("planetInner");
    if (planetInner) {
      gsap.to(planetInner, {
        y: 18, duration: 4.5, ease: "sine.inOut", yoyo: true, repeat: -1
      });
    }
  }

  // Orbs parallax
  orbs.forEach((orb, i) => {
    gsap.to(orb, {
      y: -60 * (i + 1), ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
  });

  // Staggered entrance
  const tl = gsap.timeline({ delay: 0.1 });
  if (label) tl.from(label, { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" });
  if (words.length) {
    tl.from(words, {
      y: 80, opacity: 0, rotationX: 40,
      stagger: 0.06, duration: 0.9, ease: "power4.out"
    }, "-=0.4");
  }
  if (tagline) tl.from(tagline, { y: 25, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.5");
  if (ctas) tl.from(ctas.children, { y: 20, opacity: 0, stagger: 0.1, duration: 0.6, ease: "power3.out" }, "-=0.4");
  if (planet) tl.from(planet, { scale: 0.3, opacity: 0, duration: 1.8, ease: "power2.out" }, "-=1.3");
  if (orbs.length) tl.from(orbs, { scale: 0, opacity: 0, stagger: 0.15, duration: 1.2, ease: "power2.out" }, "-=1.2");
}

// ── Tool Page Animations ─────────────────────
function initToolPages() {
  document.querySelectorAll(".tool-page").forEach((page, index) => {
    const direction = page.dataset.animate;
    const text = page.querySelector(".tool-text");
    const visual = page.querySelector(".tool-visual");
    const bgNum = page.querySelector(".tool-bg-number");
    const accentLine = page.querySelector(".tool-accent-line");
    const iconPulse = page.querySelector(".icon-pulse");

    if (!text) return;

    const label = text.querySelector(".label");
    const heading = text.querySelector(".heading-lg");
    const body = text.querySelector(".body-text");
    const features = text.querySelectorAll(".tool-features li");

    const isRight = direction === "slide-right";

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: page,
        start: "top 75%",
        toggleActions: "play none none none"
      }
    });

    // Background number: scale in
    if (bgNum) {
      tl.from(bgNum, { scale: 0.6, opacity: 0, duration: 1.2, ease: "power2.out" }, 0);
    }

    // Accent line: grow from center
    if (accentLine) {
      tl.from(accentLine, { scaleY: 0, transformOrigin: "center", duration: 0.8, ease: "power3.out" }, 0);
    }

    // Label: slide + fade
    if (label) {
      tl.from(label, {
        x: isRight ? -40 : 40, opacity: 0, duration: 0.6, ease: "power3.out"
      }, 0.1);
    }

    // Heading: words clip reveal
    if (heading) {
      tl.from(heading, {
        x: isRight ? -60 : 60, opacity: 0,
        clipPath: isRight ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)",
        duration: 0.9, ease: "power4.out"
      }, 0.15);
    }

    // Body: fade up
    if (body) {
      tl.from(body, { y: 30, opacity: 0, duration: 0.7, ease: "power3.out" }, 0.3);
    }

    // Features: staggered slide
    if (features.length) {
      tl.from(features, {
        x: isRight ? -30 : 30, opacity: 0,
        stagger: 0.08, duration: 0.6, ease: "power3.out"
      }, 0.4);
    }

    // Icon box: scale + rotate
    if (visual) {
      tl.from(visual, {
        scale: 0.6, opacity: 0, rotation: isRight ? 10 : -10,
        duration: 1, ease: "back.out(1.4)"
      }, 0.2);
    }

    // Parallax on scroll for the icon
    if (visual) {
      gsap.to(visual, {
        y: -40, ease: "none",
        scrollTrigger: {
          trigger: page, start: "top bottom", end: "bottom top", scrub: true
        }
      });
    }

    // Parallax bg number
    if (bgNum) {
      gsap.to(bgNum, {
        y: -60, ease: "none",
        scrollTrigger: {
          trigger: page, start: "top bottom", end: "bottom top", scrub: true
        }
      });
    }
  });
}

// ── Section Animations ───────────────────────
function initSections() {
  document.querySelectorAll(".section[data-animate], .section-stats[data-animate]").forEach(section => {
    const type = section.dataset.animate;
    const targets = section.querySelectorAll(
      ".label, .heading-lg, .dark-heading, .body-text, .stat, .step, .testimonial, .contact-form, .form-status"
    );
    if (!targets.length) return;

    let props = {};
    switch (type) {
      case "fade-up": props = { y: 50, opacity: 0 }; break;
      case "stagger-up": props = { y: 60, opacity: 0 }; break;
      case "scale-up": props = { scale: 0.88, opacity: 0, rotation: 1 }; break;
      default: props = { y: 40, opacity: 0 };
    }

    gsap.from(targets, {
      ...props,
      stagger: 0.1,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: section,
        start: "top 75%",
        toggleActions: "play none none none"
      }
    });
  });
}

// ── Counters ─────────────────────────────────
function initCounters() {
  document.querySelectorAll(".stat-number").forEach(el => {
    const target = parseFloat(el.dataset.value);
    gsap.to(el, {
      textContent: target,
      duration: 2.5,
      ease: "power1.out",
      snap: { textContent: 1 },
      scrollTrigger: {
        trigger: el.closest(".section-stats"),
        start: "top 75%",
        toggleActions: "play none none none"
      }
    });
  });
}

// ── Marquee speed on scroll ──────────────────
function initMarquee() {
  const text = document.querySelector(".marquee-text");
  if (!text) return;

  // Speed up marquee when scrolling fast
  gsap.to(text, {
    x: -200, ease: "none",
    scrollTrigger: {
      trigger: ".marquee-section",
      start: "top bottom",
      end: "bottom top",
      scrub: 0.5
    }
  });
}

// ── Contact Form ─────────────────────────────
function initForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = document.getElementById("formStatus");
    const btn = form.querySelector(".btn");
    btn.textContent = "Enviando...";
    btn.disabled = true;

    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("https://n8n.srv906468.hstgr.cloud/webhook/autoverse-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        status.textContent = "¡Mensaje enviado! Nos pondremos en contacto pronto.";
        status.style.color = "#7C3AED";
        form.reset();
        // Success animation
        gsap.from(status, { y: 10, opacity: 0, duration: 0.5, ease: "power3.out" });
      } else { throw new Error(); }
    } catch {
      status.textContent = "Algo salió mal. Intenta de nuevo o contáctanos directamente.";
      status.style.color = "#f43f5e";
    } finally {
      btn.textContent = "Enviar Mensaje";
      btn.disabled = false;
    }
  });
}

// ── Smooth Anchors ───────────────────────────
function initAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -80 }); }
    });
  });
}

// ── Magnetic effect on buttons ───────────────
function initMagnetic() {
  document.querySelectorAll(".btn, .floating-cta").forEach(el => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, { x: x * 0.15, y: y * 0.15, duration: 0.3, ease: "power2.out" });
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" });
    });
  });
}

// ── Reveal accent lines on scroll ────────────
function initAccentLines() {
  document.querySelectorAll(".tool-accent-line").forEach(line => {
    gsap.from(line, {
      scaleY: 0, transformOrigin: "top",
      duration: 1.2, ease: "power3.out",
      scrollTrigger: {
        trigger: line.closest(".tool-page"),
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });
  });
}

// ── Init All ─────────────────────────────────
function initAll() {
  initHero();
  initToolPages();
  initSections();
  initCounters();
  initMarquee();
  initMagnetic();
}

// ── Boot ─────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  createParticles();
  initHeader();
  initForm();
  initAnchors();
  initLoader();
});
