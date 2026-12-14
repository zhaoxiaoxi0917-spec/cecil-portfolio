/* CECIL ZHAO V3.2 — Playful Cinema Scroll-Narrative Controller
 * Features: 24fps SMPTE Timecode HUD, Top Film-Reel Progress, Compact Chapter Rail,
 * Sticky Scrollytelling Stage, Horizontal Scroll-Linked 35mm Contact Strip & Draggable Wipe Sliders.
 */
(function () {
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function formatSMPTE(ratio) {
    // Map full page scroll (0..1) to a crisp 03:24:00 (204s @ 24fps) cinema reel timecode
    const totalFrames = Math.round(ratio * 204 * 24);
    const ff = totalFrames % 24;
    const totalSec = Math.floor(totalFrames / 24);
    const ss = totalSec % 60;
    const mm = Math.floor(totalSec / 60) % 60;
    const pad = n => String(n).padStart(2, "0");
    return `00:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
  }

  function initScrollProgressAndTimecode() {
    const bar = document.getElementById("reel-progress-bar");
    const tcVal = document.getElementById("tc-smpte-val");
    const tcHud = document.querySelector(".tc-hud");
    if (!bar && !tcVal) return;
    let ticking = false;
    function update() {
      ticking = false;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      if (bar) bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      if (tcVal) tcVal.textContent = formatSMPTE(ratio);
      if (tcHud) tcHud.classList.toggle("is-visible", window.scrollY > 180);
    }
    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  function initChapterRail() {
    const railLinks = Array.from(document.querySelectorAll(".chapter-rail a[href^='#']"));
    const tcAct = document.getElementById("tc-act-label");
    if (!railLinks.length) return;
    const sections = railLinks
      .map(a => ({ a, el: document.querySelector(a.getAttribute("href")), label: a.textContent.trim() }))
      .filter(x => x.el);

    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = "#" + entry.target.id;
          railLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === id));
          const hit = sections.find(s => s.a.getAttribute("href") === id);
          if (tcAct && hit) tcAct.textContent = hit.label;
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

    sections.forEach(s => io.observe(s.el));
  }

  function initReveals() {
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!els.length) return;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      els.forEach(el => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    els.forEach(el => io.observe(el));
  }

  function initStickyScrolly() {
    document.querySelectorAll("[data-scrolly-root]").forEach(root => {
      const steps = Array.from(root.querySelectorAll("[data-scrolly-step]"));
      const plates = Array.from(root.querySelectorAll("[data-scrolly-plate]"));
      const dots = Array.from(root.querySelectorAll("[data-scrolly-dot]"));
      const hudCode = root.querySelector("[data-hud-code]");
      const hudLabel = root.querySelector("[data-hud-label]");
      if (!steps.length || !plates.length) return;

      let currentIdx = -1;
      function activate(idx) {
        if (idx === currentIdx || idx < 0 || idx >= plates.length) return;
        currentIdx = idx;
        steps.forEach((s, i) => s.classList.toggle("active", i === idx));
        dots.forEach((d, i) => d.classList.toggle("active", i === idx));
        plates.forEach((p, i) => {
          const isAct = i === idx;
          p.classList.toggle("active", isAct);
          const vid = p.querySelector("video");
          if (vid) {
            if (isAct && !prefersReduced) {
              vid.play().catch(() => {});
            } else {
              vid.pause();
            }
          }
        });
        const st = steps[idx];
        if (hudCode && st.dataset.code) hudCode.textContent = st.dataset.code;
        if (hudLabel && st.dataset.label) hudLabel.textContent = st.dataset.label;
      }

      steps.forEach((s, i) => s.addEventListener("click", () => activate(i)));
      dots.forEach((d, i) => d.addEventListener("click", () => {
        activate(i);
        steps[i].scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
      }));

      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const i = steps.indexOf(entry.target);
              if (i !== -1) activate(i);
            }
          });
        }, { rootMargin: "-38% 0px -42% 0px", threshold: 0 });
        steps.forEach(s => io.observe(s));

        const secIO = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) {
              root.querySelectorAll("video").forEach(v => v.pause());
            } else if (currentIdx >= 0 && !prefersReduced) {
              const v = plates[currentIdx] && plates[currentIdx].querySelector("video");
              if (v) v.play().catch(() => {});
            }
          });
        }, { threshold: 0.05 });
        secIO.observe(root);
      }
      activate(0);
    });
  }

  function initHorizontalFilmstrip() {
    if (prefersReduced) return;
    const bands = Array.from(document.querySelectorAll("[data-filmstrip-band]"));
    if (!bands.length) return;
    let ticking = false;
    function update() {
      ticking = false;
      const vh = window.innerHeight;
      bands.forEach(band => {
        const track = band.querySelector("[data-filmstrip-track]");
        const vp = band.querySelector(".filmstrip-viewport");
        if (!track || !vp) return;
        const rect = band.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const startY = vh * 0.82;
        const span = Math.max(1, startY + rect.height * 0.65);
        const progress = Math.min(1, Math.max(0, (startY - rect.top) / span));
        const maxShift = Math.max(0, track.scrollWidth - vp.clientWidth);
        const shift = -progress * maxShift;
        track.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
      });
    }
    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  function initCompareSliders() {
    document.querySelectorAll("[data-wipe-slider]").forEach(stage => {
      const range = stage.querySelector(".wipe-range");
      if (!range) return;
      function setVal(v) {
        const clamped = Math.min(96, Math.max(4, Number(v)));
        stage.style.setProperty("--wipe", clamped + "%");
      }
      range.addEventListener("input", () => setVal(range.value));
      setVal(range.value || 52);
    });
  }

  function initHeroParallax() {
    if (prefersReduced) return;
    const bg = document.querySelector("[data-hero-parallax]");
    if (!bg) return;
    let ticking = false;
    function update() {
      ticking = false;
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      const scale = 1 + Math.min(0.08, y * 0.00012);
      const shift = Math.min(48, y * 0.08);
      bg.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
    }
    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
  }

  window.CecilScrolly = {
    initAll() {
      initScrollProgressAndTimecode();
      initChapterRail();
      initReveals();
      initStickyScrolly();
      initHorizontalFilmstrip();
      initCompareSliders();
      initHeroParallax();
    }
  };
})();
