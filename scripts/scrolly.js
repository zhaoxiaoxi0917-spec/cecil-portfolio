/* CECIL ZHAO V4.0 — Tactile Cinema Interaction & Scroll-Narrative Controller
 * Features:
 *   - 24fps SMPTE Timecode HUD & Top Film-Reel Progress
 *   - Compact Vertical Chapter Rail
 *   - Sticky Scrollytelling Stage
 *   - Interactive Left/Right Draggable 35mm Contact Strip (Pointer Drag + Inertia + Trackpad/Touch + Prev/Next + Scrub Bar + Click-vs-Drag)
 *   - Draggable Before/After Curtain Wipe Sliders
 *   - Hero Subtle Parallax (respects prefers-reduced-motion)
 */
(function () {
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function formatSMPTE(ratio) {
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

  /* Interactive 35mm Contact Sheet: Native Scroll + Mouse Grab/Drag with Inertia + Prev/Next + Scrub Bar */
  function initHorizontalFilmstrip() {
    const bands = Array.from(document.querySelectorAll("[data-filmstrip-band]"));
    if (!bands.length) return;

    bands.forEach(band => {
      const vp = band.querySelector(".filmstrip-viewport");
      const track = band.querySelector("[data-filmstrip-track]");
      if (!vp || !track) return;

      const prevBtn = band.querySelector("[data-strip-prev]");
      const nextBtn = band.querySelector("[data-strip-next]");
      const scrubRange = band.querySelector("[data-strip-scrub]");
      const counterEl = band.querySelector("[data-strip-counter]");
      const statusEl = band.querySelector("[data-strip-status]");
      const cells = Array.from(track.querySelectorAll(".strip-cell"));
      const total = cells.length;

      // Scrollability edge fade hints fallback when CSS scroll-driven animations unsupported
      if (!CSS.supports || !CSS.supports("animation-timeline", "scroll()")) {
        if (cells.length >= 2 && "IntersectionObserver" in window) {
          const edgeIO = new IntersectionObserver((entries) => {
            entries.forEach(({ target, intersectionRatio }) => {
              if (target === cells[0]) vp.classList.toggle("more-start", intersectionRatio < 0.98);
              if (target === cells[cells.length - 1]) vp.classList.toggle("more-end", intersectionRatio < 0.98);
            });
          }, { root: vp, threshold: 0.98, rootMargin: "2px" });
          edgeIO.observe(cells[0]);
          edgeIO.observe(cells[cells.length - 1]);
        }
      }

      let rafScroll = false;
      let lastAnnounced = -1;

      function getMaxScroll() {
        return Math.max(0, vp.scrollWidth - vp.clientWidth);
      }

      function getActiveCellIndex() {
        if (!cells.length) return 0;
        const center = vp.scrollLeft + vp.clientWidth * 0.35;
        let best = 0;
        let bestDist = Infinity;
        cells.forEach((cell, idx) => {
          const cellCenter = cell.offsetLeft + cell.offsetWidth * 0.5;
          const dist = Math.abs(cellCenter - center);
          if (dist < bestDist) {
            bestDist = dist;
            best = idx;
          }
        });
        return best;
      }

      function syncHUD(announce) {
        const max = getMaxScroll();
        const ratio = max > 0 ? Math.min(1, Math.max(0, vp.scrollLeft / max)) : 0;
        if (scrubRange && document.activeElement !== scrubRange) {
          scrubRange.value = String(Math.round(ratio * 1000));
        }
        const activeIdx = getActiveCellIndex();
        if (counterEl && total > 0) {
          const pad = n => String(n).padStart(2, "0");
          counterEl.textContent = `${pad(activeIdx + 1)} / ${pad(total)}`;
        }
        if (prevBtn) {
          const atStart = vp.scrollLeft <= 4;
          prevBtn.disabled = atStart;
          if (atStart && document.activeElement === prevBtn && nextBtn) nextBtn.focus();
        }
        if (nextBtn) {
          const atEnd = max > 0 && vp.scrollLeft >= max - 4;
          nextBtn.disabled = atEnd;
          if (atEnd && document.activeElement === nextBtn && prevBtn) prevBtn.focus();
        }
        if (announce && statusEl && activeIdx !== lastAnnounced && total > 0) {
          lastAnnounced = activeIdx;
          statusEl.textContent = `底片 ${activeIdx + 1} / ${total}`;
        }
      }

      let settleTimer = null;
      vp.addEventListener("scroll", () => {
        if (!rafScroll) {
          rafScroll = true;
          requestAnimationFrame(() => {
            rafScroll = false;
            syncHUD(false);
          });
        }
        clearTimeout(settleTimer);
        settleTimer = setTimeout(() => syncHUD(true), 160);
      }, { passive: true });

      // Prev / Next step buttons
      function stepBy(dir) {
        const cardW = (cells[0] ? cells[0].offsetWidth : 300) + 18;
        const step = Math.max(cardW, Math.round(vp.clientWidth * 0.65));
        vp.scrollBy({ left: dir * step, behavior: prefersReduced ? "auto" : "smooth" });
      }
      if (prevBtn) prevBtn.addEventListener("click", () => stepBy(-1));
      if (nextBtn) nextBtn.addEventListener("click", () => stepBy(1));

      // Interactive Scrub Range Slider
      if (scrubRange) {
        scrubRange.addEventListener("input", () => {
          const max = getMaxScroll();
          vp.scrollLeft = (Number(scrubRange.value) / 1000) * max;
        });
      }

      // Keyboard Left/Right on focused viewport
      vp.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          stepBy(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepBy(-1);
        }
      });

      // Mouse Grab-and-Drag with Smooth Momentum Inertia (Touch uses native browser physics!)
      let isPointerDown = false;
      let hasDragged = false;
      let startX = 0;
      let startScrollLeft = 0;
      let lastX = 0;
      let lastTime = 0;
      let velocity = 0;
      let momentumId = 0;

      function cancelMomentum() {
        if (momentumId) {
          cancelAnimationFrame(momentumId);
          momentumId = 0;
        }
      }

      function runMomentum() {
        if (Math.abs(velocity) < 0.25) {
          momentumId = 0;
          vp.classList.remove("is-gliding");
          return;
        }
        vp.scrollLeft -= velocity * 16;
        velocity *= 0.92;
        momentumId = requestAnimationFrame(runMomentum);
      }

      vp.addEventListener("pointerdown", (e) => {
        // Only intercept mouse primary button; let touch/pen use native browser momentum scrolling
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        cancelMomentum();
        isPointerDown = true;
        hasDragged = false;
        startX = e.clientX;
        lastX = e.clientX;
        lastTime = performance.now();
        startScrollLeft = vp.scrollLeft;
        velocity = 0;
      });

      vp.addEventListener("pointermove", (e) => {
        if (!isPointerDown) return;
        const dx = e.clientX - startX;
        if (!hasDragged && Math.abs(dx) > 6) {
          hasDragged = true;
          vp.classList.add("is-dragging");
          try { vp.setPointerCapture(e.pointerId); } catch (_) {}
        }
        if (!hasDragged) return;
        const now = performance.now();
        const dt = Math.max(1, now - lastTime);
        velocity = (e.clientX - lastX) / dt;
        lastX = e.clientX;
        lastTime = now;
        vp.scrollLeft = startScrollLeft - dx;
      });

      function endDrag(e) {
        if (!isPointerDown) return;
        isPointerDown = false;
        vp.classList.remove("is-dragging");
        if (e && typeof e.pointerId === "number" && vp.hasPointerCapture && vp.hasPointerCapture(e.pointerId)) {
          try { vp.releasePointerCapture(e.pointerId); } catch (_) {}
        }
        if (hasDragged) {
          // Flag briefly to suppress click-to-lightbox immediately after a drag gesture
          vp.dataset.suppressClick = "1";
          setTimeout(() => { delete vp.dataset.suppressClick; }, 120);
          if (!prefersReduced && Math.abs(velocity) > 0.15) {
            vp.classList.add("is-gliding");
            momentumId = requestAnimationFrame(runMomentum);
          }
        }
      }

      vp.addEventListener("pointerup", endDrag);
      vp.addEventListener("pointercancel", endDrag);

      // Prevent native image ghost drag when grabbing mouse
      track.addEventListener("dragstart", (e) => e.preventDefault());

      // Suppress lightbox open if user just finished dragging
      vp.addEventListener("click", (e) => {
        if (vp.dataset.suppressClick === "1") {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);

      // Shift+Wheel horizontal scroll assist on desktop mice
      vp.addEventListener("wheel", (e) => {
        if (e.shiftKey && Math.abs(e.deltaY) > 0) {
          e.preventDefault();
          vp.scrollLeft += e.deltaY;
        }
      }, { passive: false });

      window.addEventListener("resize", () => syncHUD(false), { passive: true });
      syncHUD(false);
    });
  }

  function initCompareSliders() {
    document.querySelectorAll("[data-wipe-slider]").forEach(stage => {
      const range = stage.querySelector(".wipe-range");
      if (!range) return;
      function setVal(v) {
        const clamped = Math.min(96, Math.max(4, Number(v)));
        stage.style.setProperty("--wipe", clamped + "%");
        range.value = String(clamped);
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
    },
    initCompareSliders
  };
})();
