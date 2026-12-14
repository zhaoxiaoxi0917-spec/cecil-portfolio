/* CECIL ZHAO V3.0 — Scroll-Narrative Controller (Progress Rail, Chapter Spy, Sticky Stage & Auto-Pause Video) */
(function () {
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initScrollProgress() {
    const bar = document.getElementById("reel-progress-bar");
    if (!bar) return;
    let ticking = false;
    function update() {
      ticking = false;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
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
    if (!railLinks.length) return;
    const sections = railLinks
      .map(a => ({ a, el: document.querySelector(a.getAttribute("href")) }))
      .filter(x => x.el);

    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = "#" + entry.target.id;
          railLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === id));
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
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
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

      // Click support on steps & HUD dots
      steps.forEach((s, i) => s.addEventListener("click", () => activate(i)));
      dots.forEach((d, i) => d.addEventListener("click", () => {
        activate(i);
        steps[i].scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
      }));

      // Scroll-driven activation via IntersectionObserver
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

        // Auto-pause sticky stage video whenever entire scrolly section leaves viewport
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

  function initAmbientVideos() {
    // Pause any autoplaying ambient video when offscreen (Rule: strict media performance budget)
    const vids = Array.from(document.querySelectorAll("video[data-ambient-video]"));
    if (!vids.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const v = entry.target;
        if (entry.isIntersecting && !prefersReduced) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.15 });
    vids.forEach(v => io.observe(v));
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
      initScrollProgress();
      initChapterRail();
      initReveals();
      initStickyScrolly();
      initAmbientVideos();
      initHeroParallax();
    }
  };
})();
