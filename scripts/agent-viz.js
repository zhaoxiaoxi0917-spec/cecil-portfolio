/* CECIL ZHAO V3.0 — Interactive Multi-Agent & Dual-Skill Pipeline Visualizer
 * Visualizes L0-L3 Compute Tiering, 9-Agent Pipeline (A00-A07 + Expert) & New Flagship Dual-Engine
 * (0-zxx-script-doctor V1.1 -> 1-zxx-director-oc V3.0). Pure SVG + Vanilla JS, Zero External Dependencies.
 */
(function () {
  const NODES = [
    {
      id: "script-doc",
      short: "0-ScriptDoctor",
      zh: "剧本医生与风格圣经",
      sub: "0-zxx-script-doctor · V1.1",
      tier: "L3 + L0 · FLAGSHIP UPSTREAM",
      kind: "flagship",
      x: 24, y: 24, w: 176, h: 68,
      summary: "新旗舰上游工坊：先跑本地 0-Token 剧本排雷统计脚本，在零改核心剧情、零改一字英文原声台词的前提下，补全跳步动作、核查实图缺口并确立整剧风格圣经。",
      input: "原始粗放剧本（.docx / .txt / .md）+ 既有资产表",
      output: "《剧本审计排雷单》+《整剧风格圣经 Series Bible》+《专业故事剧本》",
      gate: "7 维缺陷排雷 · 原声逐字零改 · 超长台词自然顺延并锁跨段站位",
      cmd: "python3 -B skills/0-zxx-script-doctor/scripts/audit_script.py --script EP.docx --out-dir ./audit",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills/blob/main/skills/0-zxx-script-doctor/SKILL.md"
    },
    {
      id: "a00",
      short: "A00 · Showrunner",
      zh: "制片总控中枢",
      sub: "zxx_a00 · 原子认领队列",
      tier: "L3 · ORCHESTRATION",
      kind: "normal",
      x: 232, y: 24, w: 158, h: 68,
      summary: "全集滚动制作总控：管理四层算力路由与原子任务认领状态机，确保全剧只查一次双源资产库、按段独立执笔、按集批审与疑难镜头升级。",
      input: "Series Bible + 故事剧本 + 项目工单状态",
      output: "分集派工单 · 跨段状态接力表 · workflow.py 认领锁",
      gate: "单段独立上下文 · 禁跳级越权提交 · 变更自动触发依赖重审",
      cmd: "python3 -B -m unittest discover -s skills/01-短剧全流程制作总控/tests -p \"test_workflow.py\" -v",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills/blob/main/agents/zxx_a00.md"
    },
    {
      id: "a02",
      short: "A02 · Dramaturgy",
      zh: "剧本研究与分段",
      sub: "zxx_a02 · 原声冻结账本",
      tier: "L3 · DRAMATURGY",
      kind: "normal",
      x: 422, y: 24, w: 158, h: 68,
      summary: "拆解戏剧因果、三层角色知情边界（谁何时看见什么）与对白时长预算，调用 freeze_ledger.py 生成不可篡改的原声台词主账本。",
      input: "专业故事剧本 + 场次清单",
      output: "frozen_ledger.json + 分段首末态交接卡",
      gate: "禁止未见先知穿帮 · 逐字逐标点锁死英文原声",
      cmd: "python3 -B skills/1-zxx-director-oc/scripts/freeze_ledger.py --help",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills/blob/main/agents/zxx_a02.md"
    },
    {
      id: "a04",
      short: "A04 · Director OC",
      zh: "大师级导演工作台",
      sub: "1-zxx-director-oc · V3.0",
      tier: "L3 · FLAGSHIP DIRECTOR CORE",
      kind: "flagship",
      x: 612, y: 24, w: 184, h: 68,
      summary: "新旗舰导演核心：采用 A/B/C/D 四级规则治理（破除僵化模板壳），执行两轮共创或直出；具备状态机分镜表、动态实光叙事、极简纯绑定与情绪弧线直写，按 15 专题按需查章。",
      input: "原声账本 + 已核实图 + 按需专题知识（read_reference.py）",
      output: "逐镜状态机分镜表 + A 轨七栏 / B 轨自由电影提示词",
      gate: "A 级硬底线零妥协 · 去焦距黑话 · 两段式高密度微表演 · 单向空间轴线锁",
      cmd: "python3 -B skills/1-zxx-director-oc/scripts/read_reference.py light frame omt",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills/blob/main/skills/1-zxx-director-oc/SKILL.md"
    },
    {
      id: "expert",
      short: "Expert · Blocking",
      zh: "疑难调度与摄影会诊",
      sub: "zxx_expert · 180° 空间专项",
      tier: "L3 · SPECIALIST ESCALATION",
      kind: "normal",
      x: 828, y: 24, w: 152, h: 68,
      summary: "专攻多人群像换轴、车厢阻抗、硬核动作戏与成片穿帮返修；必要时联动 Blender 3D 灰模实测摄影机机位与 180° 轴线拓扑。",
      input: "A04 升级疑难段 / 穿帮帧切片",
      output: "修正平面调度方案 · 180° 轴线锁定表 · 局部单镜返修处方",
      gate: "人与落点同框锁 · 严禁扩散修改非指定镜头",
      cmd: "python3 -B skills/1-zxx-director-oc/scripts/read_reference.py vow lake",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills/blob/main/agents/zxx_expert.md"
    },
    {
      id: "a03",
      short: "A03 · Art Vision",
      zh: "影视美术与实图审核",
      sub: "zxx_a03 · 04/05 资产工坊",
      tier: "L2 · MULTIMODAL VISION",
      kind: "normal",
      x: 320, y: 142, w: 184, h: 68,
      summary: "视觉多模态逐张审图：判定原图复用、TARGET/CHANGE/PROTECTED 局部精修、180° 反打机位补图或日夜改光，从源头拦截脏底图与造型漂移。",
      input: "剧场动作清单 + 现有场景/人设/道具实图",
      output: "实图锚点表 + 16:9 场景/道具补图与局改提示词",
      gate: "手搓实图优先 · 保持 16:9 原画幅 · 单责隔离防参考图污染",
      cmd: "python3 -B skills/04-短剧场景资产制作/SKILL.md（对照 05 资产画廊规范）",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills/blob/main/skills/05-图像资产提示词/SKILL.md"
    },
    {
      id: "a05",
      short: "A05 · QA Critic",
      zh: "独立导演质检裁决",
      sub: "zxx_a05 · 隔离上下文复审",
      tier: "L3 · INDEPENDENT QA",
      kind: "normal",
      x: 612, y: 142, w: 184, h: 68,
      summary: "彻底贯彻“运动员与裁判隔离”：以全新上下文对照原始剧本、实图与成稿做 100 分制独立审读，发现 P0 缺口定向退回 A04 返修，通过则签发 SHA-256 凭据。",
      input: "L0 硬校验通过的七栏定稿 + 原声账本 + 实图清单",
      output: "Diff-Only 质检报告 + SHA-256 不可篡改签发凭据",
      gate: "制作准确性 >=58/60 · 导演艺术性 >=37/40 · 任一 P0 一票否决",
      cmd: "python3 -B -m unittest discover -s skills/03-短剧独立导演质检/tests -v",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills/blob/main/agents/zxx_a05.md"
    },
    {
      id: "a06",
      short: "A06 · Delivery",
      zh: "分集打包与交付",
      sub: "zxx_a06 · 哈希核验归档",
      tier: "L3 · RELEASE PACKAGING",
      kind: "normal",
      x: 828, y: 142, w: 152, h: 68,
      summary: "核对每段 SHA-256 批准指纹与实际字节一致性，整理逐段纯文本 TXT、资产映射表与投产清单，绝不放行未审批草稿。",
      input: "A05 签发凭据 + 定稿分镜文本",
      output: "分集交付包（逐段 TXT + 资产台账 + JSON 编译输入）",
      gate: "批准字节校验失败自动熔断 · 仅限已签发段落入包",
      cmd: "python3 -B skills/03-短剧独立导演质检/scripts/approval.py --help",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills/blob/main/agents/zxx_a06.md"
    },
    {
      id: "a01",
      short: "A01 · Asset Index",
      zh: "资产锁定与索引",
      sub: "zxx_a01 · 全剧单次查库",
      tier: "L1 · FLASH EXECUTION",
      kind: "normal",
      x: 24, y: 260, w: 176, h: 68,
      summary: "轻算力高速采集：按集登记人设造型版本与来源，手搓图严格优先于机跑图，跨集复用同一资产路径避免重复查库与版本漂移。",
      input: "项目资产表 + 云端资产库",
      output: "全剧统一资产索引 JSON + 带脸资产 IP 槽标记",
      gate: "全剧仅查一次库 · 凡含人脸必标记 IP 槽防 PrivacyInformation 报错",
      cmd: "sync_and_match_assets.py（8 线程双源对齐与审图看板）",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills/blob/main/agents/zxx_a01.md"
    },
    {
      id: "a07",
      short: "A07 · Batch Video",
      zh: "极速投产与超分归档",
      sub: "zxx_a07 · 1080p 并发下载",
      tier: "L1 · FLASH DISPATCH",
      kind: "normal",
      x: 808, y: 260, w: 172, h: 68,
      summary: "接管定稿提示词执行 0-Token JSON 批量编译、防重台账核验与 12 路并发 1080p 超分成片自动下载验收，默认 Draft-First 零误扣费。",
      input: "A06 签发交付包 + 资产槽位映射",
      output: "投产回执台账（WFId）+ ffprobe 验收 1080p 分集成片",
      gate: "Draft-First 未授权绝不提交 · 禁止降级 480p · SHA-256 防重复扣费",
      cmd: "batch_compile_and_preflight -> cdp_submit -> 12x 1080p download + ffprobe",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-production-workflow"
    },
    {
      id: "l0-gate",
      short: "L0 · Deterministic",
      zh: "0-Token 确定性脚本层",
      sub: "shot_table_check · qa_check · 105 单测",
      tier: "L0 · 0-TOKEN PYTHON ENGINE",
      kind: "l0",
      x: 232, y: 374, w: 544, h: 64,
      summary: "全栈确定性底座（零 LLM 算力消耗、毫秒级执行）：涵盖剧本自动排雷、状态机逐镜入/出状态双向回核、英文原声冻结比对、R20 摄影器材防线与 105/105 自动化单元测试。",
      input: "任意原始剧本 / 逐镜分镜表 / 七栏提示词 TXT",
      output: "毫秒级 PASS/FAIL 诊断报告（仅真炸成片的硬错亮 P0 红灯）",
      gate: "19/19 OC 状态机单测 + 60/60 V5 校验单测 + 12/12 质检单测 + 14/14 队列单测",
      cmd: "python3 -B -m unittest discover -s skills/1-zxx-director-oc/tests -v  # 19/19 OK in 0.04s",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills"
    }
  ];

  const EDGES = [
    { id: "e1", from: "script-doc", to: "a00", d: "M 200 58 L 232 58", groups: ["all", "dual"] },
    { id: "e2", from: "a00", to: "a02", d: "M 390 58 L 422 58", groups: ["all"] },
    { id: "e3", from: "a02", to: "a04", d: "M 580 58 L 612 58", groups: ["all", "dual"] },
    { id: "e4", from: "a00", to: "a01", d: "M 270 92 L 270 294 L 200 294", groups: ["all"] },
    { id: "e5", from: "a01", to: "a03", d: "M 200 280 L 296 280 L 296 176 L 320 176", groups: ["all", "dual"] },
    { id: "e6", from: "a03", to: "a04", d: "M 504 176 L 560 176 L 560 72 L 612 72", groups: ["all", "dual"] },
    { id: "e7", from: "a04", to: "expert", d: "M 796 48 L 828 48", groups: ["all", "expert"], feedback: true },
    { id: "e8", from: "expert", to: "a04", d: "M 828 70 L 796 70", groups: ["all", "expert"], feedback: true },
    { id: "e9", from: "a04", to: "l0-gate", d: "M 672 92 L 672 126 L 584 126 L 584 374", groups: ["all", "dual", "gate"] },
    { id: "e10", from: "l0-gate", to: "a05", d: "M 648 374 L 648 210", groups: ["all", "gate"] },
    { id: "e11", from: "a05", to: "a04", d: "M 730 142 L 730 92", groups: ["all", "gate"], feedback: true },
    { id: "e12", from: "a05", to: "a06", d: "M 796 176 L 828 176", groups: ["all", "gate"] },
    { id: "e13", from: "a06", to: "a07", d: "M 904 210 L 904 260", groups: ["all"] },
    { id: "e14", from: "script-doc", to: "l0-gate", d: "M 112 92 L 112 406 L 232 406", groups: ["all", "dual", "gate"] },
    { id: "e15", from: "a07", to: "l0-gate", d: "M 808 310 L 740 310 L 740 374", groups: ["all", "gate"] }
  ];

  const PRESETS = {
    all: {
      label: "全链路总览 (11 节点)",
      activeNodes: NODES.map(n => n.id),
      defaultSelect: "a04"
    },
    dual: {
      label: "新旗舰双引擎 (Script Doctor → OC V3.0)",
      activeNodes: ["script-doc", "a00", "a02", "a03", "a04", "l0-gate"],
      defaultSelect: "script-doc"
    },
    gate: {
      label: "0-Token 硬门禁与 QA 闭环",
      activeNodes: ["script-doc", "a04", "l0-gate", "a05", "a06", "a07"],
      defaultSelect: "l0-gate"
    },
    expert: {
      label: "高难空间调度会诊 (180° 轴线)",
      activeNodes: ["a04", "expert", "l0-gate"],
      defaultSelect: "expert"
    }
  };

  function mount(containerId, opts) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const initialPreset = (opts && opts.preset) || "all";

    el.innerHTML = `
      <div class="agent-viz-wrap">
        <div class="agent-viz-toolbar">
          <div>
            <div class="mono" style="color:var(--terracotta-hi);margin-bottom:4px;">INTERACTIVE ARCHITECTURE · MULTI-AGENT &amp; DUAL-SKILL PIPELINE</div>
            <div style="font-size:13px;color:var(--ink-dark-2);">点击任意 Agent 或 Skill 节点查看算力层级、输入/输出契约、硬门禁规则与可执行命令</div>
          </div>
          <div class="agent-viz-filters" role="tablist" aria-label="工作流视图筛选">
            ${Object.entries(PRESETS).map(([k, p]) => `
              <button type="button" class="viz-filter-btn ${k === initialPreset ? "active" : ""}" data-preset="${k}">${p.label}</button>
            `).join("")}
          </div>
        </div>
        <div class="agent-viz-body">
          <div class="agent-viz-canvas-pane">
            <svg class="agent-viz-svg" viewBox="0 0 1004 460" role="img" aria-label="AI 短剧多 Agent 与双旗舰 Skill 协同架构图">
              <defs>
                <marker id="arrow-${containerId}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 7 4 L 0 7 z" fill="rgba(243,240,233,0.42)"/>
                </marker>
                <marker id="arrow-hi-${containerId}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 7 4 L 0 7 z" fill="#C87F67"/>
                </marker>
              </defs>
              <!-- 4 Compute Tier Swimlanes -->
              <rect class="viz-lane-bg" x="10" y="10" width="984" height="104"/>
              <text class="viz-lane-label" x="20" y="108">L3 FLAGSHIP CREATION &amp; ORCHESTRATION · 主力创作 / 总控 / 裁决</text>

              <rect class="viz-lane-bg" x="10" y="124" width="984" height="108"/>
              <text class="viz-lane-label" x="20" y="226">L2 VISION REVIEW &amp; L3 INDEPENDENT QA · 视觉审图 / 隔离质检 / 交付封存</text>

              <rect class="viz-lane-bg" x="10" y="242" width="984" height="106"/>
              <text class="viz-lane-label" x="20" y="342">L1 FLASH EXECUTION · 轻算力单次查库与 1080p 批量投产归档</text>

              <rect class="viz-lane-bg" x="10" y="358" width="984" height="92"/>
              <text class="viz-lane-label" x="20" y="444">L0 DETERMINISTIC PYTHON ENGINE · 0-TOKEN 毫秒级硬校验（105/105 UNIT TESTS PASS）</text>

              <!-- Edges & Signal Pulses -->
              <g data-edges>
                ${EDGES.map(e => `
                  <path class="viz-edge ${e.feedback ? "viz-edge--feedback" : ""}" data-edge="${e.id}" data-from="${e.from}" data-to="${e.to}" data-groups="${e.groups.join(",")}" d="${e.d}" marker-end="url(#${e.feedback ? `arrow-hi-${containerId}` : `arrow-${containerId}`})"/>
                  <path class="viz-pulse ${e.feedback ? "viz-pulse--terra" : ""}" data-pulse="${e.id}" data-groups="${e.groups.join(",")}" d="${e.d}"/>
                `).join("")}
              </g>

              <!-- Nodes -->
              <g data-nodes>
                ${NODES.map(n => `
                  <g class="viz-node ${n.kind === "flagship" ? "viz-node--flagship" : n.kind === "l0" ? "viz-node--l0" : ""}" data-node="${n.id}" tabindex="0" role="button" aria-label="${n.short} ${n.zh}">
                    <rect class="viz-node-rect" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}"/>
                    <text class="viz-node-badge" x="${n.x + 12}" y="${n.y + 18}">${n.short}</text>
                    <text class="viz-node-title" x="${n.x + 12}" y="${n.y + 39}">${n.zh}</text>
                    <text class="viz-node-sub" x="${n.x + 12}" y="${n.y + 56}">${n.sub}</text>
                  </g>
                `).join("")}
              </g>
            </svg>
          </div>
          <aside class="agent-viz-inspector" data-inspector aria-live="polite"></aside>
        </div>
        <div class="agent-viz-legend">
          <span>■ 陶土红框 = 新旗舰双引擎（0-ScriptDoctor V1.1 &amp; 1-DirectorOC V3.0）</span>
          <span>┄ 虚线路径 = 质检退回返修 / 疑难镜头会诊回环</span>
          <span>ALL 105 PYTHON UNIT TESTS VERIFIED ON GITHUB</span>
        </div>
      </div>
    `;

    const inspector = el.querySelector("[data-inspector]");
    const nodeEls = Array.from(el.querySelectorAll("[data-node]"));
    const edgeEls = Array.from(el.querySelectorAll("[data-edge]"));
    const pulseEls = Array.from(el.querySelectorAll("[data-pulse]"));
    const filterBtns = Array.from(el.querySelectorAll("[data-preset]"));

    let activePreset = initialPreset;
    let selectedId = PRESETS[initialPreset].defaultSelect;

    function renderInspector(nodeId) {
      const n = NODES.find(x => x.id === nodeId) || NODES[0];
      selectedId = n.id;
      nodeEls.forEach(g => g.classList.toggle("is-selected", g.dataset.node === n.id));
      edgeEls.forEach(p => {
        const linked = p.dataset.from === n.id || p.dataset.to === n.id;
        p.classList.toggle("is-highlight", linked);
      });

      inspector.innerHTML = `
        <div>
          <span class="inspector-tier">${n.tier}</span>
          <h3 class="inspector-name">${n.zh}</h3>
          <div class="inspector-code">${n.short} · ${n.sub}</div>
          <p class="inspector-desc">${n.summary}</p>
          <div class="inspector-io">
            <div class="inspector-row"><strong>INPUT · 上游输入契约</strong>${n.input}</div>
            <div class="inspector-row"><strong>OUTPUT · 核心交付物</strong>${n.output}</div>
            <div class="inspector-row"><strong>HARD GATE · 红线与验收</strong>${n.gate}</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <div class="mono" style="color:var(--stone);margin-bottom:6px;">VERIFIED COMMAND / INTERFACE</div>
            <div class="inspector-cmd">${n.cmd}</div>
          </div>
          <a class="link-underline" style="color:var(--paper);align-self:flex-start;" href="${n.repoUrl}" target="_blank" rel="noopener">在 GitHub 查看规范源码 ↗</a>
        </div>
      `;
    }

    function applyPreset(presetKey) {
      activePreset = presetKey;
      const p = PRESETS[presetKey] || PRESETS.all;
      filterBtns.forEach(b => b.classList.toggle("active", b.dataset.preset === presetKey));
      nodeEls.forEach(g => {
        const keep = p.activeNodes.includes(g.dataset.node);
        g.classList.toggle("is-dimmed", !keep);
      });
      edgeEls.forEach(e => {
        const groups = (e.dataset.groups || "").split(",");
        const keep = groups.includes(presetKey);
        e.classList.toggle("is-dimmed", !keep);
      });
      pulseEls.forEach(pl => {
        const groups = (pl.dataset.groups || "").split(",");
        pl.style.display = groups.includes(presetKey) ? "" : "none";
      });
      renderInspector(p.defaultSelect);
    }

    nodeEls.forEach(g => {
      g.addEventListener("click", () => renderInspector(g.dataset.node));
      g.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          renderInspector(g.dataset.node);
        }
      });
    });

    filterBtns.forEach(b => {
      b.addEventListener("click", () => applyPreset(b.dataset.preset));
    });

    applyPreset(initialPreset);
  }

  window.CecilAgentViz = { mount };
})();
