/* CECIL ZHAO V4.1 — Tactile Cinema Interaction, Floating Dock, ⌘K Index & Darkroom Monitor Controller
 * Features:
 *   - Top Film-Reel Progress & 24fps SMPTE Timecode in Bottom-Center Cinema Dock (Zero Collisions)
 *   - ⌘K Director's Index Command Palette (Instant jump to Works / Live Review Studio / 2D·3D Previs / 8 Agents)
 *   - Custom Whisper-Quiet Darkroom Monitor Players (2px Terracotta Scrub + Shot Ticks + Viewfinder Safe-Zone Reticle)
 *   - Sticky Scrollytelling Stage
 *   - Interactive Left/Right Draggable 35mm Contact Strip (Pointer Drag + Inertia + Prev/Next + Scrub Bar + Click-vs-Drag)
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

  function initScrollProgressAndDock() {
    const bar = document.getElementById("reel-progress-bar");
    const tcVal = document.getElementById("dock-smpte-val") || document.getElementById("tc-smpte-val");
    const dock = document.getElementById("cinema-dock");
    let ticking = false;
    function update() {
      ticking = false;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      if (bar) bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      if (tcVal) tcVal.textContent = formatSMPTE(ratio);
      if (dock) dock.classList.toggle("is-visible", window.scrollY > 220);
    }
    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();

    if (!dock) return;
    const dockLinks = Array.from(dock.querySelectorAll("a[href^='#']"));
    const sections = dockLinks
      .map(a => ({ a, el: document.querySelector(a.getAttribute("href")) }))
      .filter(x => x.el);

    if ("IntersectionObserver" in window && sections.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            dockLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === id));
          }
        });
      }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
      sections.forEach(s => io.observe(s.el));
    }

    // Recede dock gently while user interacts with embedded iframes or playing videos
    document.addEventListener("mouseover", e => {
      if (e.target.closest(".live-embed-shell, .dm-shell")) {
        dock.classList.add("is-receded");
      }
    });
    document.addEventListener("mouseout", e => {
      if (e.target.closest(".live-embed-shell, .dm-shell")) {
        dock.classList.remove("is-receded");
      }
    });
  }

  /* ⌘K Director's Index Command Palette */
  function initCommandPalette() {
    const backdrop = document.getElementById("cmdk-modal");
    if (!backdrop) return;
    const input = backdrop.querySelector("#cmdk-input");
    const listEl = backdrop.querySelector("#cmdk-list");
    const closeBtn = backdrop.querySelector("#cmdk-close");

    const INDEX_ITEMS = [
      { title: "ZXX 审片台 V6（全屏交互演示）", sub: "《我的乞丐丈夫》EP14-S04/S06 · 视频×剧本×七栏提示词×手搓资产×AI 定点返修", tag: "LIVE APP", action: () => window.CecilUI && CecilUI.openPrevisModal("assets/lab/zxx_review_studio_demo.html", "ZXX 审片台 V6 · 《我的乞丐丈夫》EP14 实时批注与 AI 定点返修工作台") },
      { title: "交互式 2D 导演站位板 V2.0（暗房蓝图）", sub: "可拖拽角色/机位 · ARRI 物理视锥 · 实时 180° 轴线校验 · EP14/EP12/EP15 真实 6 场", tag: "LIVE APP", action: () => window.CecilUI && CecilUI.openPrevisModal("assets/lab/beggar_2d_blocking_board.html", "ZXX 导演交互式 2D 站位板 V2.0 · 《我的乞丐丈夫》实战站位") },
      { title: "离线 3D 光学预演器 V2.0（《一生相隔》19 段）", sub: "Three.js 685KB 单文件离线预演 · 24–85mm 真实镜头视锥与双监视器", tag: "LIVE 3D", action: () => window.CecilUI && CecilUI.openPrevisModal("assets/lab/lifetime_apart_3d_previs.html", "《一生相隔》EP07–EP10 全 19 段真实 3D 导演站位与光学预演") },
      { title: "《我的乞丐丈夫》EP14 圣殿高燃打戏（98.5 S+）", sub: "尾鳍蹬左柱翻背刺杀海兽 + 祭坛微距物理隔口 OS + 3 档成片切换", tag: "CASE 01", action: () => { jumpAndSelect("#act-agent-case", () => clickEl('[data-ep-tab="beggar"]')); } },
      { title: "《一生相隔》EP09 完整一整集黄金模版（96.5 分）", sub: "欧洲 14 世纪四阶物理真光 · 2.6s 无声落泪 · 19 段 3D 预演全绿", tag: "CASE 02", action: () => { jumpAndSelect("#act-agent-case", () => clickEl('[data-ep-tab="lifetime"]')); } },
      { title: "《这次叫我的名字》16:9 横屏电影成片", sub: "1920×1080 流媒体宽银幕 EP06 (90s) / EP05 (108s) 双人纵深调度", tag: "16:9 WIDE", action: () => { jumpAndSelect("#act-agent-case", () => clickEl('[data-ep-tab="widescreen"]')); } },
      { title: "8-Agent 实时协同拓扑 & 单集异常闭环模拟器", sub: "黄金流 8 步 vs 异常拦截与 Targeted Return 外科返修 6 步推演", tag: "TAB 01", action: () => { jumpAndSelect("#act-workflow", () => window.CecilAgentViz && CecilAgentViz.focusDeck("graph", "a05")); } },
      { title: "8 大隔离 Agent 完整技术档案 × 6 大工程铁律", sub: "zxx_a00 / a03 / dp / a04 / a05 / expert / a07 / fastcut 职责禁区与四态契约", tag: "TAB 02", action: () => { jumpAndSelect("#act-workflow", () => window.CecilAgentViz && CecilAgentViz.focusDeck("philosophy")); } },
      { title: "自研产品台：内嵌 ZXX 审片台 × 2D 站位板 × 23 MCP", sub: "在工作台内直接操作审片台、2D 站位板、4 桶分诊与达芬奇多轨桥", tag: "TAB 03", action: () => { jumpAndSelect("#act-workflow", () => window.CecilAgentViz && CecilAgentViz.focusDeck("products", "review")); } },
      { title: "反上下文膨胀 × 三层记忆量化实测面板", sub: "EP14 实测 53KB → 3.7KB (-93%) · 1s 0-Token 抽卡 · 离线四步 Dreaming", tag: "TAB 04", action: () => { jumpAndSelect("#act-workflow", () => window.CecilAgentViz && CecilAgentViz.focusDeck("context")); } },
      { title: "35mm 可拖拽胶片抽帧画廊", sub: "鼠标惯性拖拽 / 键盘 ← → 翻片 / Kodak 边码暗房看片体验", tag: "35MM REEL", action: () => jumpAndSelect("#act-filmstrip") }
    ];

    function clickEl(sel) { const x = document.querySelector(sel); if (x) x.click(); }
    function jumpAndSelect(hash, cb) {
      close();
      const target = document.querySelector(hash);
      if (target) target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
      if (cb) setTimeout(cb, 120);
    }

    let filtered = INDEX_ITEMS.slice();
    let activeIdx = 0;

    function renderList() {
      listEl.innerHTML = filtered.map((it, idx) => `
        <button type="button" class="cmdk-item ${idx === activeIdx ? "is-active" : ""}" data-cmdk-idx="${idx}">
          <div>
            <div class="cmdk-item-title">${it.title}</div>
            <div class="cmdk-item-sub">${it.sub}</div>
          </div>
          <span class="cmdk-item-tag">${it.tag}</span>
        </button>
      `).join("") || `<div style="padding:18px;text-align:center;color:var(--stone);font-size:13px;">未找到匹配项，试试输入“审片台”“EP14”“2D”“Agent”</div>`;

      listEl.querySelectorAll("[data-cmdk-idx]").forEach(btn => {
        btn.addEventListener("click", () => {
          const item = filtered[Number(btn.dataset.cmdkIdx)];
          if (item) { close(); item.action(); }
        });
      });
    }

    function open() {
      backdrop.classList.add("is-open");
      input.value = "";
      filtered = INDEX_ITEMS.slice();
      activeIdx = 0;
      renderList();
      setTimeout(() => input.focus(), 20);
    }

    function close() {
      backdrop.classList.remove("is-open");
    }

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      filtered = q ? INDEX_ITEMS.filter(it => (it.title + " " + it.sub + " " + it.tag).toLowerCase().includes(q)) : INDEX_ITEMS.slice();
      activeIdx = 0;
      renderList();
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); activeIdx = (activeIdx + 1) % Math.max(1, filtered.length); renderList(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); activeIdx = (activeIdx - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length); renderList(); }
      else if (e.key === "Enter" && filtered[activeIdx]) { e.preventDefault(); const it = filtered[activeIdx]; close(); it.action(); }
      else if (e.key === "Escape") { close(); }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (backdrop.classList.contains("is-open")) close(); else open();
      } else if (e.key === "Escape" && backdrop.classList.contains("is-open")) {
        close();
      }
    });

    document.querySelectorAll("[data-open-cmdk]").forEach(b => b.addEventListener("click", open));
    if (closeBtn) closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", e => { if (e.target === backdrop) close(); });
  }

  /* Whisper-Quiet Custom Darkroom Monitor Video Players */
  function initDarkroomMonitors() {
    document.querySelectorAll("[data-dm-player]").forEach(shell => {
      const vid = shell.querySelector("video");
      const playBtn = shell.querySelector("[data-dm-play]");
      const muteBtn = shell.querySelector("[data-dm-mute]");
      const vfBtn = shell.querySelector("[data-dm-vf]");
      const vfLayer = shell.querySelector(".dm-vf");
      const scrub = shell.querySelector(".dm-scrub");
      const rail = shell.querySelector(".dm-rail");
      const fill = shell.querySelector(".dm-fill");
      const tcEl = shell.querySelector("[data-dm-tc]");
      if (!vid) return;

      const fmt = s => {
        const v = Math.max(0, Number(s) || 0);
        return String(Math.floor(v / 60)).padStart(2, "0") + ":" + String(Math.floor(v % 60)).padStart(2, "0");
      };

      function sync() {
        const d = vid.duration || 1;
        const t = vid.currentTime || 0;
        if (fill) fill.style.width = Math.min(100, (t / d) * 100) + "%";
        if (tcEl) tcEl.textContent = `${fmt(t)} / ${fmt(vid.duration || 0)}`;
        if (playBtn) playBtn.textContent = vid.paused ? "▶ PLAY" : "❚❚ PAUSE";
      }

      function togglePlay() {
        if (vid.paused) vid.play().catch(() => {}); else vid.pause();
      }

      vid.addEventListener("click", togglePlay);
      vid.addEventListener("timeupdate", sync);
      vid.addEventListener("loadedmetadata", sync);
      vid.addEventListener("play", sync);
      vid.addEventListener("pause", sync);
      if (playBtn) playBtn.addEventListener("click", togglePlay);
      if (muteBtn) {
        muteBtn.addEventListener("click", () => {
          vid.muted = !vid.muted;
          muteBtn.textContent = vid.muted ? "MUTE" : "SOUND";
        });
      }
      if (vfBtn && vfLayer) {
        vfBtn.addEventListener("click", () => {
          const on = vfLayer.classList.toggle("on");
          vfBtn.classList.toggle("is-on", on);
        });
      }
      if (scrub && rail) {
        scrub.addEventListener("click", e => {
          const r = rail.getBoundingClientRect();
          const frac = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
          if (vid.duration) vid.currentTime = frac * vid.duration;
          sync();
        });
      }
      sync();
    });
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
            if (isAct && !prefersReduced) vid.play().catch(() => {});
            else vid.pause();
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

  /* Interactive 35mm Contact Sheet */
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
      function getMaxScroll() { return Math.max(0, vp.scrollWidth - vp.clientWidth); }
      function getActiveCellIndex() {
        if (!cells.length) return 0;
        const center = vp.scrollLeft + vp.clientWidth * 0.35;
        let best = 0, bestDist = Infinity;
        cells.forEach((cell, idx) => {
          const dist = Math.abs(cell.offsetLeft + cell.offsetWidth * 0.5 - center);
          if (dist < bestDist) { bestDist = dist; best = idx; }
        });
        return best;
      }

      function syncHUD(announce) {
        const max = getMaxScroll();
        const ratio = max > 0 ? Math.min(1, Math.max(0, vp.scrollLeft / max)) : 0;
        if (scrubRange && document.activeElement !== scrubRange) scrubRange.value = String(Math.round(ratio * 1000));
        const activeIdx = getActiveCellIndex();
        if (counterEl && total > 0) {
          const pad = n => String(n).padStart(2, "0");
          counterEl.textContent = `${pad(activeIdx + 1)} / ${pad(total)}`;
        }
        if (prevBtn) prevBtn.disabled = vp.scrollLeft <= 4;
        if (nextBtn) nextBtn.disabled = max > 0 && vp.scrollLeft >= max - 4;
        if (announce && statusEl && activeIdx !== lastAnnounced && total > 0) {
          lastAnnounced = activeIdx;
          statusEl.textContent = `底片 ${activeIdx + 1} / ${total}`;
        }
      }

      let settleTimer = null;
      vp.addEventListener("scroll", () => {
        if (!rafScroll) {
          rafScroll = true;
          requestAnimationFrame(() => { rafScroll = false; syncHUD(false); });
        }
        clearTimeout(settleTimer);
        settleTimer = setTimeout(() => syncHUD(true), 160);
      }, { passive: true });

      function stepBy(dir) {
        const cardW = (cells[0] ? cells[0].offsetWidth : 300) + 18;
        const step = Math.max(cardW, Math.round(vp.clientWidth * 0.65));
        vp.scrollBy({ left: dir * step, behavior: prefersReduced ? "auto" : "smooth" });
      }
      if (prevBtn) prevBtn.addEventListener("click", () => stepBy(-1));
      if (nextBtn) nextBtn.addEventListener("click", () => stepBy(1));
      if (scrubRange) scrubRange.addEventListener("input", () => { vp.scrollLeft = (Number(scrubRange.value) / 1000) * getMaxScroll(); });
      vp.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); stepBy(1); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); stepBy(-1); }
      });

      let isPointerDown = false, hasDragged = false, startX = 0, startScrollLeft = 0, lastX = 0, lastTime = 0, velocity = 0, momentumId = 0;
      function cancelMomentum() { if (momentumId) { cancelAnimationFrame(momentumId); momentumId = 0; } }
      function runMomentum() {
        if (Math.abs(velocity) < 0.25) { momentumId = 0; vp.classList.remove("is-gliding"); return; }
        vp.scrollLeft -= velocity * 16;
        velocity *= 0.92;
        momentumId = requestAnimationFrame(runMomentum);
      }

      vp.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        cancelMomentum();
        isPointerDown = true; hasDragged = false;
        startX = e.clientX; lastX = e.clientX; lastTime = performance.now();
        startScrollLeft = vp.scrollLeft; velocity = 0;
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
        velocity = (e.clientX - lastX) / Math.max(1, now - lastTime);
        lastX = e.clientX; lastTime = now;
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
      track.addEventListener("dragstart", (e) => e.preventDefault());
      vp.addEventListener("click", (e) => {
        if (vp.dataset.suppressClick === "1") { e.preventDefault(); e.stopPropagation(); }
      }, true);
      vp.addEventListener("wheel", (e) => {
        if (e.shiftKey && Math.abs(e.deltaY) > 0) { e.preventDefault(); vp.scrollLeft += e.deltaY; }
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
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
  }

  window.CecilScrolly = {
    initAll() {
      initScrollProgressAndDock();
      initCommandPalette();
      initDarkroomMonitors();
      initReveals();
      initStickyScrolly();
      initHorizontalFilmstrip();
      initCompareSliders();
      initHeroParallax();
    },
    initCompareSliders
  };
})();
