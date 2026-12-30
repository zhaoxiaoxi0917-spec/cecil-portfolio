/* CECIL ZHAO V4.0 — Shared Shell (Navigation, Footer, Mobile Drawer, Gallery Lightbox, 3D Previs Modal & Email Copy) */
(function () {
  const NAV_ITEMS = [
    { key: "home", label: "Home", zh: "首页", href: "index.html" },
    { key: "films", label: "Films", zh: "作品库", href: "films.html" },
    { key: "directing", label: "Directing", zh: "导演", href: "directing.html" },
    { key: "writing", label: "Writing", zh: "编剧", href: "writing.html" },
    { key: "visual", label: "Visual Development", zh: "视觉开发", href: "visual.html" },
    { key: "ai-studio", label: "AI Studio", zh: "AI 工作室", href: "ai-studio.html" },
    { key: "about", label: "About", zh: "关于", href: "about.html" }
  ];

  let activeGallery = [];
  let activeGalleryIdx = -1;

  function renderNav(activeKey, variant) {
    const mount = document.getElementById("site-nav");
    if (!mount) return;
    const cls = variant === "dark" ? "site-nav site-nav--dark"
              : variant === "solid-dark" ? "site-nav site-nav--solid-dark"
              : "site-nav";
    const linksHtml = NAV_ITEMS.map(item =>
      `<a href="${item.href}" class="${item.key === activeKey ? "active" : ""}">${item.label}</a>`
    ).join("");
    const drawerLinksHtml = NAV_ITEMS.concat([{ key: "resume", label: "Resume & PDF", zh: "个人履历与简历", href: "resume.html" }]).map(item =>
      `<a href="${item.href}">${item.zh}<span>${item.label}</span></a>`
    ).join("");

    mount.innerHTML = `
      <header class="${cls}">
        <div class="wrap nav-inner">
          <a class="nav-brand" href="index.html" aria-label="Cecil Zhao Home">CECIL ZHAO</a>
          <nav class="nav-links" aria-label="Primary Navigation">${linksHtml}</nav>
          <a class="nav-resume-btn" href="resume.html">RESUME ↓</a>
          <div class="nav-mobile-actions">
            <a class="nav-resume-btn" style="display:inline-flex;padding:6px 10px;" href="resume.html">RESUME</a>
            <button type="button" class="nav-menu-btn" id="open-drawer-btn" aria-expanded="false" aria-controls="mobile-drawer">MENU</button>
          </div>
        </div>
      </header>
      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <div>
          <div class="drawer-top">
            <span class="nav-brand">CECIL ZHAO</span>
            <button type="button" class="lb-close" id="close-drawer-btn">CLOSE ✕</button>
          </div>
          <nav class="drawer-nav" aria-label="Mobile Navigation">${drawerLinksHtml}</nav>
        </div>
        <div class="mono" style="color:var(--stone);">BEIJING · 1533427918@QQ.COM</div>
      </div>
    `;

    const drawer = document.getElementById("mobile-drawer");
    const openBtn = document.getElementById("open-drawer-btn");
    const closeBtn = document.getElementById("close-drawer-btn");
    if (openBtn && drawer && closeBtn) {
      openBtn.addEventListener("click", () => {
        drawer.classList.add("open");
        drawer.setAttribute("aria-hidden", "false");
        openBtn.setAttribute("aria-expanded", "true");
      });
      closeBtn.addEventListener("click", () => {
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
        openBtn.setAttribute("aria-expanded", "false");
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;
    mount.innerHTML = `
      <footer class="site-footer">
        <div class="wrap">
          <div class="foot-top">
            <div>
              <div class="mono" style="color:var(--terracotta-hi);margin-bottom:10px;">INQUIRIES · DIRECTING &amp; MULTI-AGENT WORKFLOW COLLABORATION</div>
              <button type="button" class="foot-mail-btn" data-copy-email="1533427918@qq.com" title="点击复制邮箱">1533427918@qq.com</button>
              <div class="mono" style="color:var(--stone);margin-top:10px;">BEIJING · 点击邮箱即可一键复制 · AI 影视导演 / 多 Agent 系统架构</div>
            </div>
            <div class="foot-actions">
              <a class="btn-paper" href="resume.html">个人履历与 PDF 下载 ↓</a>
              <a class="btn-ghost-dark" href="https://github.com/zhaoxiaoxi0917-spec" target="_blank" rel="noopener">GITHUB 主页 ↗</a>
            </div>
          </div>
          <div class="foot-links-row">
            <div class="foot-repo-list">
              <a href="https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills" target="_blank" rel="noopener">ai-drama-director-skills ↗</a>
              <a href="https://github.com/zhaoxiaoxi0917-spec/ai-drama-production-workflow" target="_blank" rel="noopener">ai-drama-production-workflow ↗</a>
              <a href="https://github.com/zhaoxiaoxi0917-spec/zhao-xiaoxi-director-25" target="_blank" rel="noopener">zhao-xiaoxi-director-25 ↗</a>
            </div>
            <div class="foot-repo-list">
              <a href="assets/docs/Cecil_Zhao_Director_Resume_A_Public.pdf" download>简历 PDF · A版（导演）↓</a>
              <a href="assets/docs/Cecil_Zhao_Workflow_Resume_B_Public.pdf" download>简历 PDF · B版（工作流）↓</a>
            </div>
          </div>
          <div class="foot-bottom mono">
            <span>© 2026 CECIL ZHAO · 赵松杰 · AI FILM DIRECTOR &amp; AGENT SYSTEMS ARCHITECT</span>
            <span>PUBLIC EDITION · PERSONAL PHONE REDACTED FOR PRIVACY</span>
          </div>
        </div>
      </footer>
      <dialog class="lightbox" id="global-lightbox" aria-label="媒体放大查看">
        <div class="lb-head">
          <span class="mono" id="lb-title" style="color:var(--stone);">ARCHIVE PLATE</span>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="mono" id="lb-nav-wrap" style="display:none;gap:6px;align-items:center;">
              <button type="button" class="lb-close" id="lb-prev-btn" aria-label="上一张">← PREV</button>
              <span id="lb-counter" style="color:var(--stone);padding:0 4px;">01/01</span>
              <button type="button" class="lb-close" id="lb-next-btn" aria-label="下一张">NEXT →</button>
            </span>
            <button type="button" class="lb-close" id="lb-close-btn">CLOSE (ESC) ✕</button>
          </div>
        </div>
        <div class="lb-body" id="lb-body"></div>
      </dialog>
      <div class="toast" id="site-toast" role="status" aria-live="polite"></div>
    `;

    // Global delegated clicks
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy-email]");
      if (btn) {
        const email = btn.getAttribute("data-copy-email");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).catch(() => {});
        }
        showToast("已复制邮箱：" + email);
      }

      const zoomEl = e.target.closest("[data-lightbox-img]");
      if (zoomEl) {
        const group = zoomEl.getAttribute("data-lightbox-group");
        if (group) {
          const peers = Array.from(document.querySelectorAll(`[data-lightbox-group="${group}"]`));
          activeGallery = peers.map(el => ({
            src: el.getAttribute("data-lightbox-img"),
            title: el.getAttribute("data-lightbox-title") || "IMAGE ARCHIVE"
          }));
          activeGalleryIdx = peers.indexOf(zoomEl);
        } else {
          activeGallery = [];
          activeGalleryIdx = -1;
        }
        openImageLightbox(zoomEl.getAttribute("data-lightbox-img"), zoomEl.getAttribute("data-lightbox-title") || "IMAGE ARCHIVE");
      }

      const previsBtn = e.target.closest("[data-open-previs]");
      if (previsBtn) {
        openPrevisModal(
          previsBtn.getAttribute("data-open-previs") || "assets/lab/previs_3d_public.html",
          previsBtn.getAttribute("data-previs-title") || "ZXX 3D PREVIS STUDIO · 离线 Three.js 光学预演沙盒"
        );
      }
    });

    const lb = document.getElementById("global-lightbox");
    const closeBtn = document.getElementById("lb-close-btn");
    const prevBtn = document.getElementById("lb-prev-btn");
    const nextBtn = document.getElementById("lb-next-btn");

    function closeLb() {
      if (!lb) return;
      const v = lb.querySelector("video");
      if (v) v.pause();
      lb.classList.remove("lightbox--wide");
      lb.close();
    }

    function stepGallery(delta) {
      if (!activeGallery.length) return;
      activeGalleryIdx = (activeGalleryIdx + delta + activeGallery.length) % activeGallery.length;
      const item = activeGallery[activeGalleryIdx];
      openImageLightbox(item.src, item.title);
    }

    if (prevBtn) prevBtn.addEventListener("click", () => stepGallery(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => stepGallery(1));

    if (lb && closeBtn) {
      closeBtn.addEventListener("click", closeLb);
      lb.addEventListener("click", (e) => {
        if (e.target === lb) closeLb();
      });
      lb.addEventListener("keydown", (e) => {
        if (!activeGallery.length) return;
        if (e.key === "ArrowLeft") { e.preventDefault(); stepGallery(-1); }
        if (e.key === "ArrowRight") { e.preventDefault(); stepGallery(1); }
      });
    }
  }

  function showToast(msg) {
    const t = document.getElementById("site-toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
  }

  function syncGalleryNav() {
    const navWrap = document.getElementById("lb-nav-wrap");
    const counter = document.getElementById("lb-counter");
    if (!navWrap) return;
    if (activeGallery.length > 1 && activeGalleryIdx >= 0) {
      navWrap.style.display = "inline-flex";
      const pad = n => String(n).padStart(2, "0");
      if (counter) counter.textContent = `${pad(activeGalleryIdx + 1)} / ${pad(activeGallery.length)}`;
    } else {
      navWrap.style.display = "none";
    }
  }

  function openImageLightbox(src, title) {
    const lb = document.getElementById("global-lightbox");
    const lbTitle = document.getElementById("lb-title");
    const lbBody = document.getElementById("lb-body");
    if (!lb || !lbBody) return;
    lb.classList.remove("lightbox--wide");
    lbTitle.textContent = title;
    lbBody.innerHTML = `<img class="lb-img" src="${src}" alt="${title}">`;
    syncGalleryNav();
    if (!lb.open) lb.showModal();
  }

  function openPrevisModal(src, title) {
    const lb = document.getElementById("global-lightbox");
    const lbTitle = document.getElementById("lb-title");
    const lbBody = document.getElementById("lb-body");
    if (!lb || !lbBody) return;
    activeGallery = [];
    activeGalleryIdx = -1;
    syncGalleryNav();
    lb.classList.add("lightbox--wide");
    lbTitle.textContent = title;
    lbBody.innerHTML = `
      <div style="width:100%;height:78vh;min-height:480px;background:#090B0A;border:1px solid rgba(243,240,233,0.18);">
        <iframe src="${src}" title="${title}" style="width:100%;height:100%;border:0;display:block;" loading="eager"></iframe>
      </div>
    `;
    if (!lb.open) lb.showModal();
  }

  function openScreeningLightbox(opts) {
    const lb = document.getElementById("global-lightbox");
    const lbTitle = document.getElementById("lb-title");
    const lbBody = document.getElementById("lb-body");
    if (!lb || !lbBody) return;
    activeGallery = [];
    activeGalleryIdx = -1;
    syncGalleryNav();
    lb.classList.remove("lightbox--wide");
    lbTitle.textContent = opts.kicker || "SCREENING ROOM";
    const isVert = opts.aspect === "9:16";
    lbBody.innerHTML = isVert ? `
      <div style="display:grid;grid-template-columns:minmax(240px,360px) 1fr;gap:32px;align-items:start;">
        <div style="background:#0B0D0C;border:1px solid rgba(243,240,233,0.16);">
          <video controls playsinline preload="metadata" poster="${opts.poster || ""}" style="width:100%;aspect-ratio:9/16;background:#000;">
            <source src="${opts.video}" type="video/mp4">
          </video>
        </div>
        <div>
          <div class="mono" style="color:var(--terracotta-hi);margin-bottom:10px;">${opts.meta || ""}</div>
          <h3 class="serif-en" style="font-size:28px;line-height:1.2;margin-bottom:8px;">${opts.title}</h3>
          <div style="font-size:15px;color:rgba(243,240,233,0.78);line-height:1.8;margin-bottom:20px;">${opts.summary || ""}</div>
          <div class="mono" style="color:var(--stone);border-top:1px solid rgba(243,240,233,0.16);padding-top:14px;margin-bottom:20px;">${opts.role || ""}</div>
          ${opts.detailHref ? `<a class="btn-paper" href="${opts.detailHref}">查看完整导演案例拆解 →</a>` : ""}
        </div>
      </div>
    ` : `
      <div>
        <video controls playsinline preload="metadata" poster="${opts.poster || ""}" style="width:100%;max-height:70vh;background:#000;">
          <source src="${opts.video}" type="video/mp4">
        </video>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;gap:16px;flex-wrap:wrap;">
          <div>
            <h3 class="serif-en" style="font-size:22px;">${opts.title}</h3>
            <div style="font-size:14px;color:var(--stone);">${opts.summary || ""}</div>
          </div>
          ${opts.detailHref ? `<a class="btn-paper" href="${opts.detailHref}">进入项目详情 →</a>` : ""}
        </div>
      </div>
    `;
    if (!lb.open) lb.showModal();
  }

  window.CecilUI = { renderNav, renderFooter, showToast, openImageLightbox, openPrevisModal, openScreeningLightbox };
})();
