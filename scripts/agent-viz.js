/* CECIL ZHAO V3.2 — Interactive Multi-Agent Command Deck
 * 3 Switchable Tabs:
 *   01. 11-Node Live SVG Pipeline (L0-L3 Compute Tiering & Clickable Inspector)
 *   02. Codex x Antigravity Dual-Platform Engineering Outputs
 *   03. Agent & Skill Evolution Timeline (V1 -> V2 -> V3 Latest) + 3 Real Optimization Cases
 */
(function () {
  const NODES = [
    {
      id: "script-doc",
      short: "0-ScriptDoctor",
      zh: "剧本医生与风格圣经",
      sub: "0-zxx-script-doctor · V1.1",
      tier: "L3 + L0 · FLAGSHIP UPSTREAM",
      engine: "ANTIGRAVITY 原生产出",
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
      engine: "CODEX × ANTIGRAVITY 融合",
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
      engine: "CODEX 状态机沉淀",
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
      engine: "CODEX 骨架 × ANTIGRAVITY V3.0",
      kind: "flagship",
      x: 612, y: 24, w: 184, h: 68,
      summary: "新旗舰导演核心：底层迁入 Codex 12-12 状态机骨架与按专题读章，规则治理融合 A/B/C/D 四级分级并破除僵化模板壳，写词吸收 5-3 电影直写与动态实光。",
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
      engine: "CODEX BLENDER MCP × ANTIGRAVITY",
      kind: "normal",
      x: 828, y: 24, w: 152, h: 68,
      summary: "专攻多人群像换轴、车厢阻抗、硬核动作戏与成片穿帮返修；必要时联动 Blender 3D 灰模实测摄影机机位与 180° 轴线拓扑。",
      input: "A04 升级疑难段 / 穿帮帧切片",
      output: "修正平面调度方案 · Blender 白模预演 · 单镜定向返修处方",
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
      engine: "CODEX 04/05 × ANTIGRAVITY 视觉审查",
      kind: "normal",
      x: 320, y: 142, w: 184, h: 68,
      summary: "视觉多模态逐张审图：判定原图复用、TARGET/CHANGE/PROTECTED 局部精修、180° 反打机位补图或同机位日夜改光，从源头拦截脏底图与造型漂移。",
      input: "剧场动作清单 + 现有场景/人设/道具实图",
      output: "实图锚点表 + 16:9 场景/道具补图与局改提示词",
      gate: "手搓实图优先 · 保持 16:9 原画幅 · 单责隔离防参考图污染",
      cmd: "skills/05-图像资产提示词/SKILL.md（附 10 图视觉标杆对照库）",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills/blob/main/skills/05-图像资产提示词/SKILL.md"
    },
    {
      id: "a05",
      short: "A05 · QA Critic",
      zh: "独立导演质检裁决",
      sub: "zxx_a05 · 隔离上下文复审",
      tier: "L3 · INDEPENDENT QA",
      engine: "CODEX 签发 × ANTIGRAVITY DIFF-ONLY",
      kind: "normal",
      x: 612, y: 142, w: 184, h: 68,
      summary: "贯彻“运动员与裁判隔离”：全新上下文对照原始剧本、实图与成稿做 100 分制独立审读，升级 3 集合审 + Diff-Only 压缩冗长报告，通过则签发 SHA-256 凭据。",
      input: "L0 硬校验通过的定稿 + 原声账本 + 实图清单",
      output: "Diff-Only 精简质检单 + SHA-256 不可篡改签发凭据",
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
      engine: "CODEX SHA-256 字节锁",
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
      engine: "ANTIGRAVITY 轻算力高速执行",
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
      sub: "Fast Video V2.3 · 12 路 1080p",
      tier: "L1 · FLASH DISPATCH",
      engine: "ANTIGRAVITY 抗卡死 CDP + 并发引擎",
      kind: "normal",
      x: 808, y: 260, w: 172, h: 68,
      summary: "接管定稿提示词执行 0-Token JSON 批量编译、抗卡死单连接连发与 12 路并发严格 1080p 超分下载（禁降级 480p、ffprobe 自动验收、Range 断点续传）。",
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
      engine: "CODEX × ANTIGRAVITY 联合回归测试",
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
    all: { label: "全链路总览 (11 节点)", activeNodes: NODES.map(n => n.id), defaultSelect: "a04" },
    dual: { label: "新旗舰双引擎 (Script Doctor → OC V3.0)", activeNodes: ["script-doc", "a00", "a02", "a03", "a04", "l0-gate"], defaultSelect: "script-doc" },
    gate: { label: "0-Token 硬门禁与 QA 闭环", activeNodes: ["script-doc", "a04", "l0-gate", "a05", "a06", "a07"], defaultSelect: "l0-gate" },
    expert: { label: "高难空间调度会诊 (180° 轴线)", activeNodes: ["a04", "expert", "l0-gate"], defaultSelect: "expert" }
  };

  const EVOLUTION = {
    v1: {
      ver: "GENERATION 01 · 第一版（早期单对话与 V3.0–V4.8 探索期）",
      title: "单窗口长 Prompt 摸索：规则堆砌与全手工流水线",
      summary: "早期在单一对话窗口里同时塞入读本、排戏、摄影灯光与格式要求。虽验证了 AI 竖屏短剧的叙事潜力，但在长剧连续生产中集中暴露了上下文遗忘、器材穿帮与手工效率瓶颈。",
      bottlenecks: [
        "单对话上下文过载：写到第 3 段就遗忘第 1 段人物站位与道具朝向，跨镜瞬移频发。",
        "器材黑话直入画面：写进滑轨、摇臂、三脚架等实体词汇，导致画面直接生出摄影机穿帮。",
        "导演既当运动员又当裁判：同一窗口自检流于形式，漏查英文原声错词与知情穿帮。",
        "纯手工查库与填表投产：逐段找图、复制粘贴提示词、手动点下载，单集耗时数小时。"
      ],
      metrics: [
        { v: "0 Tests", k: "无本地确定性脚本校验" },
        { v: "1 Context", k: "单窗口混写混审易遗忘" },
        { v: "~2–3h", k: "单集手工查库填表耗时" }
      ],
      snapshotTitle: "第一版典型返修教训（后固化为 R01–R24 防线）",
      snapshotBody: "早期成片抽帧（如《A Tab Too Far》20 帧复盘）暴露出“只把手机写进文字分镜、没给独立机背道具图”导致亮屏穿帮，以及“只写抽象情绪标签不写微动作”导致人脸僵笑。这些真实踩坑成为第二版工程化的起点。"
    },
    v2: {
      ver: "GENERATION 02 · 第二版（Codex 模块化七栏 V5.0 + 独立质检 + 双引擎初版）",
      title: "工程化破局：Codex 校验器、独立 QA 与 Blender 3D 预演",
      summary: "在 OpenAI Codex 深度工程化：将导演规范拆解为七栏单责架构、6 大视觉成像宪法与 0-Token Python 校验器，同时打通独立上下文 A05 质检、Blender 三维预演与剪贴板 6–12s/段自动投产。",
      bottlenecks: [
        "突破 ①：86 项自动化单测落地（60 项七栏校验 + 12 项 SHA-256 签发 + 14 项队列锁），彻底消灭器材穿帮与原声改动。",
        "突破 ②：独立上下文 A05 质检实战将《A Vow Under Fire》EP08–10 从 82 分精修至 99 分，《Bow Down》EP15 达成 Blender 预演 + 97–98 分闭环。",
        "仍存痛点：固定胶片参数壳偏僵化、>5800 字硬杀高密度精品戏、原始粗放剧本跳步直灌分镜、批量投产中间空档占 68% 且下载存在 480p 降级风险。"
      ],
      metrics: [
        { v: "86/86", k: "Codex V5.0 确定性单测" },
        { v: "82→99", k: "A05 独立质检提分实证" },
        { v: "6–12s/段", k: "单页剪贴板自动化初版" }
      ],
      snapshotTitle: "第二版遗留的“形式合规通胀”反思",
      snapshotBody: "随着剧目量飙升，第二版逐渐出现“2 万字冗长质检报告”与“为过脚本硬凑模板参数”的副作用——过度死板的规则反而束缚了精品剧的动态光影与拆补镜创意，直接催生了第三版融合重构。"
    },
    v3: {
      ver: "GENERATION 03 · 最新版（Antigravity × Codex 融合双旗舰架构 V3.0）",
      title: "双平台合璧：源头剧本医生 + 电影直写导演台 + 抗卡死 1080p 并发引擎",
      summary: "把 Codex 的状态机确定性骨架与 Antigravity 的多 Agent 协同、前端可视化及抗卡死执行深度融合：前置 0-zxx-script-doctor V1.1 源头扫雷，核心升级 1-zxx-director-oc V3.0 释放电影级创造力，下游打通严格 1080p 12 路并发归档。",
      bottlenecks: [
        "上游破源头：0-zxx-script-doctor V1.1 先跑 audit_script.py 0-Token 扫雷，零改剧情与原声，补全跳步并前置核查实图缺口。",
        "核心松绑与加固：1-zxx-director-oc V3.0 建立 A/B/C/D 四级治理，砍掉千剧一律胶片壳与误杀字数上限，引入 shot_table_check.py 状态机防跳变 + 15 专题按需读章 + 5-3 电影直写（19/19 新单测全绿）。",
        "质检与执行飞跃：A05 升级 3 集合审 + Diff-Only（2 万字压至 4000 字精干差量）；Fast Video V2.3 抗卡死单连接连发 + 12 路严格 1080p 超分并发下载与 ffprobe 自动验收。"
      ],
      metrics: [
        { v: "105/105", k: "全栈自动化单测全绿" },
        { v: "12 路", k: "严格 1080p 超分并发验收" },
        { v: "15 Topics", k: "按需读章零上下文膨胀" }
      ],
      snapshotTitle: "最新版实战标志：双旗舰开源上线 + 真实性能诊断回环",
      snapshotBody: "通过审计 36 段真实服务器回执，定位到 10 分 13 秒空档（占提交期 68.1%）与 Data[0].WFId 回执解析 Bug，一次性在 Fast Video V2.3 中完成抗卡死熔断与 strict-1080p 重构；双旗舰 Skill 已全面脱敏推送至 GitHub。"
    }
  };

  function mount(containerId, opts) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const initialPreset = (opts && opts.preset) || "all";
    const initialTab = (opts && opts.tab) || "graph";

    el.innerHTML = `
      <div class="agent-viz-wrap">
        <!-- 3-Tab Command Deck Header -->
        <div class="deck-tabs" role="tablist" aria-label="Agent 架构控制台切换">
          <button type="button" class="deck-tab ${initialTab === "graph" ? "active" : ""}" data-deck-tab="graph">01 · 11-NODE 协同架构图</button>
          <button type="button" class="deck-tab ${initialTab === "platforms" ? "active" : ""}" data-deck-tab="platforms">02 · CODEX × ANTIGRAVITY 双平台产出</button>
          <button type="button" class="deck-tab ${initialTab === "evolution" ? "active" : ""}" data-deck-tab="evolution">03 · AGENT 演进史（V1 → V2 → V3 最新版）与优化案例</button>
        </div>

        <!-- PANE 01: Interactive 11-Node SVG Graph -->
        <div class="deck-pane ${initialTab === "graph" ? "active" : ""}" data-deck-pane="graph">
          <div class="agent-viz-toolbar">
            <div>
              <div class="mono" style="color:var(--terracotta-hi);margin-bottom:4px;">LIVE TOPOLOGY · L0–L3 COMPUTE TIERING</div>
              <div style="font-size:13px;color:var(--ink-dark-2);">点击任意 Agent 或 Skill 节点查看归属引擎（Codex / Antigravity）、输入输出契约与源码</div>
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
                <rect class="viz-lane-bg" x="10" y="10" width="984" height="104"/>
                <text class="viz-lane-label" x="20" y="108">L3 FLAGSHIP CREATION &amp; ORCHESTRATION · 主力创作 / 总控 / 裁决</text>

                <rect class="viz-lane-bg" x="10" y="124" width="984" height="108"/>
                <text class="viz-lane-label" x="20" y="226">L2 VISION REVIEW &amp; L3 INDEPENDENT QA · 视觉审图 / 隔离质检 / 交付封存</text>

                <rect class="viz-lane-bg" x="10" y="242" width="984" height="106"/>
                <text class="viz-lane-label" x="20" y="342">L1 FLASH EXECUTION · 轻算力单次查库与 1080p 批量投产归档</text>

                <rect class="viz-lane-bg" x="10" y="358" width="984" height="92"/>
                <text class="viz-lane-label" x="20" y="444">L0 DETERMINISTIC PYTHON ENGINE · 0-TOKEN 毫秒级硬校验（105/105 UNIT TESTS PASS）</text>

                <g data-edges>
                  ${EDGES.map(e => `
                    <path class="viz-edge ${e.feedback ? "viz-edge--feedback" : ""}" data-edge="${e.id}" data-from="${e.from}" data-to="${e.to}" data-groups="${e.groups.join(",")}" d="${e.d}" marker-end="url(#${e.feedback ? `arrow-hi-${containerId}` : `arrow-${containerId}`})"/>
                    <path class="viz-pulse ${e.feedback ? "viz-pulse--terra" : ""}" data-pulse="${e.id}" data-groups="${e.groups.join(",")}" d="${e.d}"/>
                  `).join("")}
                </g>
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
        </div>

        <!-- PANE 02: Codex x Antigravity Dual-Platform Production Outputs -->
        <div class="deck-pane ${initialTab === "platforms" ? "active" : ""}" data-deck-pane="platforms">
          <div class="platform-board">
            <div class="platform-cols">
              <article class="plat-col plat-col--cx">
                <div class="mono" style="color:var(--stone);">PLATFORM A · OPENAI CODEX</div>
                <h3>Codex 深度工程与确定性底座产出</h3>
                <p style="font-size:13.5px;color:var(--ink-dark-2);line-height:1.75;">侧重严密的 Python 状态机、自动化测试、三维空间预演协议与达芬奇后期工程回核，为 AI 导演提供“零幻觉硬骨架”。</p>
                <ul class="plat-list">
                  <li><strong>12-12 导演状态机与精准读章骨架</strong><code>shot_table_check.py</code>（入状态→出状态防跳变）、<code>freeze_ledger.py</code>（逐字原声冻结）与 <code>read_reference.py</code>（按专题动态加载，不撑爆上下文）。</li>
                  <li><strong>七栏 V5.0 + 独立质检 86 项回归单测</strong><code>validate_prompt.py</code> 60 项单测、<code>approval.py</code> SHA-256 签发凭据 12 项单测与 <code>workflow.py</code> 原子认领队列 14 项单测。</li>
                  <li><strong>Blender MCP 三维空间预演管线</strong>实战产出《Bow Down》EP15、《Stone Husband》EP08 白模机位预演与 EP19 室内夜景光照渲染，验证 180° 轴线与视线夹角。</li>
                  <li><strong>DaVinci Resolve Bridge &amp; FCPXML 1.8 回核</strong>27 工具 Resolve MCP 桥接 + <code>ZXX_Readback_TSV.lua</code> 逐帧一致性核验与 8 轨自动精剪工程编译。</li>
                </ul>
              </article>

              <article class="plat-col plat-col--ag">
                <div class="mono" style="color:var(--terracotta-hi);">PLATFORM B · GOOGLE ANTIGRAVITY</div>
                <h3>Antigravity 多 Agent 编排、视觉审片与全栈交付产出</h3>
                <p style="font-size:13.5px;color:var(--ink-dark-2);line-height:1.75;">侧重多子代理并行协同、多模态视觉逐图审查、内置浏览器实时协同执行、抗卡死批量超分投产与作品集端到端验证。</p>
                <ul class="plat-list">
                  <li><strong>0-zxx-script-doctor V1.1 剧本医生工坊</strong>内置 <code>audit_script.py</code> 0-Token 自动统计排雷、故事逻辑补全、Series Bible 与前置资产修补单。</li>
                  <li><strong>1-zxx-director-oc V3.0 融合大师导演台</strong>整合 Codex 状态机骨架 + 四级治理（A/B/C/D）+ 5-3 电影直写表达，放开误杀字数/后缀拦截并补齐 19/19 回归单测。</li>
                  <li><strong>9-Agent (A00–A07 + Expert) 隔离协同生态</strong>按 L0–L3 四层算力路由分工，配合右侧内置 <code>browser</code> 子代理实现 Draft-First 防误扣费填单与可视化多端走查。</li>
                  <li><strong>Fast Video V2.3 抗卡死投产 &amp; 12 路 1080p 超分归档</strong>修复 <code>Data[0].WFId</code> 回执解析与 68% 提交空档，锁定严格 1080p 超分（禁降级 480p）+ <code>ffprobe</code> 完整性验收与断点续传。</li>
                </ul>
              </article>
            </div>

            <div class="fusion-banner">
              <div>
                <div class="mono" style="color:var(--terracotta-hi);margin-bottom:6px;">DUAL-ENGINE FUSION · 为什么双平台协同有效？</div>
                <h4 class="serif-zh" style="font-size:20px;color:var(--paper);">Codex 负责“绝对准确”，Antigravity 负责“多模态编排与闭环落地”</h4>
              </div>
              <p style="font-size:13.5px;line-height:1.8;color:var(--ink-dark-2);">
                单靠大段自然语言提示词无法保证 60 集连续不漂移，单靠冷冰冰的校验脚本又会扼杀电影表达。将 Codex 锤炼出的确定性状态机与测试驱动开发（TDD），迁入 Antigravity 的多 Agent 视觉审查、内置浏览器实测与快速迭代闭环，构成了今日 105/105 全绿的 V3.0 开源导演工程体系。
              </p>
            </div>
          </div>
        </div>

        <!-- PANE 03: Agent & Skill Evolution Timeline (V1 -> V2 -> V3 Latest) + Real Optimization Cases -->
        <div class="deck-pane ${initialTab === "evolution" ? "active" : ""}" data-deck-pane="evolution">
          <div class="evo-board">
            <div class="evo-stepper" role="tablist" aria-label="选择 Agent 演进代际">
              <button type="button" class="evo-step-btn" data-evo-ver="v1">
                <span class="ver">第一版 · V1（早期摸索期）</span>
                <span class="nm">单窗口长 Prompt 与手工流水线</span>
                <span class="tag">无脚本校验 · 上下文膨胀 · 暴露 4 大痛点</span>
              </button>
              <button type="button" class="evo-step-btn" data-evo-ver="v2">
                <span class="ver">第二版 · V2（Codex 工程化期）</span>
                <span class="nm">七栏 V5.0 × 独立质检 × 3D 预演</span>
                <span class="tag">86 项单测 · 82→99 分质检 · 仍存模板壳</span>
              </button>
              <button type="button" class="evo-step-btn active" data-evo-ver="v3">
                <span class="ver">最新版 · V3（双平台融合旗舰）</span>
                <span class="nm">Script Doctor V1.1 + Director OC V3.0</span>
                <span class="tag">105/105 单测 · 四级治理 · 12 路 1080p 并发</span>
              </button>
            </div>

            <div class="evo-detail-grid" data-evo-detail></div>

            <div class="mono" style="color:var(--terracotta-hi);margin-bottom:12px;">REAL AGENT OPTIMIZATION CASES · 三大核心 Agent 实战优化案例</div>
            <div class="evo-cases-grid">
              <article class="evo-case-card">
                <div class="mono" style="color:var(--stone);">CASE 01 · DIRECTOR AGENT 脱壳重构</div>
                <h4>1-zxx-director-oc：V2.3 → V3.0 融合升级</h4>
                <p>旧版强绑定固定胶片参数与 5,800 字 P0 硬拦截，误杀高密度精品戏且缺乏状态机防跳变。新版迁入 Codex <code>shot_table_check.py</code>，改为 A/B/C/D 四级分级，并吸收 5-3 电影直写与 180° 水边轴线锁。</p>
                <div class="evo-case-delta">RESULT: 19/19 状态机与读章单测全绿 · 6,121 字电影直写零误杀</div>
              </article>

              <article class="evo-case-card">
                <div class="mono" style="color:var(--stone);">CASE 02 · QA AGENT 反通胀瘦身</div>
                <h4>A05 独立导演质检：V1 自审 → V3.1 Diff-Only</h4>
                <p>从“同窗自审漏错”升级为隔离上下文 100 分制硬控（《A Vow Under Fire》实测 82→99 分），再针对 2 万字论文式冗长报告迭代出“3 集合审 + 仅报差量（Diff-Only）”，直击真会炸成片的 P0/P1。</p>
                <div class="evo-case-delta">RESULT: 报告篇幅压缩 75%+ · 签发凭据绑定 SHA-256 防篡改</div>
              </article>

              <article class="evo-case-card">
                <div class="mono" style="color:var(--stone);">CASE 03 · EXECUTION AGENT 耗时重构</div>
                <h4>批量视频投产与超分下载：V1 → V2.3 抗卡死版</h4>
                <p>复盘 36 段云端真实回执，发现反复切页导致 10 分 13 秒停顿空档（占 68.1%）、<code>Data[0].WFId</code> 解析漏抓与 480p 误下风险。重构为单连接抗卡死连发 + 12 路严格 1080p 并发下载与 <code>ffprobe</code> 验收。</p>
                <div class="evo-case-delta">RESULT: 投前审查 0.03s · 严格锁定 1080p · 零 480p 降级漏网</div>
              </article>
            </div>
          </div>
        </div>

        <div class="agent-viz-legend">
          <span>■ 陶土红框 = 新旗舰双引擎（0-ScriptDoctor V1.1 &amp; 1-DirectorOC V3.0）</span>
          <span>CODEX × ANTIGRAVITY 双平台实战演进（V1 → V2 → V3）</span>
          <span>105 / 105 PYTHON UNIT TESTS VERIFIED ON GITHUB</span>
        </div>
      </div>
    `;

    // Deck Tab Switcher
    const deckTabs = Array.from(el.querySelectorAll("[data-deck-tab]"));
    const deckPanes = Array.from(el.querySelectorAll("[data-deck-pane]"));
    deckTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.deckTab;
        deckTabs.forEach(t => t.classList.toggle("active", t.dataset.deckTab === key));
        deckPanes.forEach(p => p.classList.toggle("active", p.dataset.deckPane === key));
      });
    });

    // Graph Node & Preset Logic
    const inspector = el.querySelector("[data-inspector]");
    const nodeEls = Array.from(el.querySelectorAll("[data-node]"));
    const edgeEls = Array.from(el.querySelectorAll("[data-edge]"));
    const pulseEls = Array.from(el.querySelectorAll("[data-pulse]"));
    const filterBtns = Array.from(el.querySelectorAll("[data-preset]"));

    function renderInspector(nodeId) {
      const n = NODES.find(x => x.id === nodeId) || NODES[0];
      nodeEls.forEach(g => g.classList.toggle("is-selected", g.dataset.node === n.id));
      edgeEls.forEach(p => {
        const linked = p.dataset.from === n.id || p.dataset.to === n.id;
        p.classList.toggle("is-highlight", linked);
      });

      inspector.innerHTML = `
        <div>
          <div class="inspector-badges">
            <span class="inspector-tier">${n.tier}</span>
            <span class="inspector-engine">${n.engine}</span>
          </div>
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
      const p = PRESETS[presetKey] || PRESETS.all;
      filterBtns.forEach(b => b.classList.toggle("active", b.dataset.preset === presetKey));
      nodeEls.forEach(g => g.classList.toggle("is-dimmed", !p.activeNodes.includes(g.dataset.node)));
      edgeEls.forEach(e => e.classList.toggle("is-dimmed", !(e.dataset.groups || "").split(",").includes(presetKey)));
      pulseEls.forEach(pl => { pl.style.display = (pl.dataset.groups || "").split(",").includes(presetKey) ? "" : "none"; });
      renderInspector(p.defaultSelect);
    }

    nodeEls.forEach(g => {
      g.addEventListener("click", () => renderInspector(g.dataset.node));
      g.addEventListener("keydown", ev => {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); renderInspector(g.dataset.node); }
      });
    });
    filterBtns.forEach(b => b.addEventListener("click", () => applyPreset(b.dataset.preset)));
    applyPreset(initialPreset);

    // Evolution V1 -> V2 -> V3 Logic
    const evoBtns = Array.from(el.querySelectorAll("[data-evo-ver]"));
    const evoDetail = el.querySelector("[data-evo-detail]");
    function renderEvo(ver) {
      const d = EVOLUTION[ver] || EVOLUTION.v3;
      evoBtns.forEach(b => b.classList.toggle("active", b.dataset.evoVer === ver));
      evoDetail.innerHTML = `
        <div>
          <div class="mono" style="color:var(--terracotta-hi);margin-bottom:8px;">${d.ver}</div>
          <h3 class="serif-zh" style="font-size:22px;color:var(--paper);margin-bottom:10px;">${d.title}</h3>
          <p style="font-size:14px;line-height:1.8;color:var(--ink-dark-2);margin-bottom:14px;">${d.summary}</p>
          <ul class="scrolly-step-list">
            ${d.bottlenecks.map(b => `<li>${b}</li>`).join("")}
          </ul>
        </div>
        <div style="display:flex;flex-direction:column;justify-content:space-between;gap:16px;">
          <div style="border-left:2px solid var(--terracotta-hi);padding-left:16px;">
            <div class="mono" style="color:var(--stone);margin-bottom:6px;">ARCHITECTURE SNAPSHOT</div>
            <h4 class="serif-zh" style="font-size:17px;color:var(--paper);margin-bottom:8px;">${d.snapshotTitle}</h4>
            <p style="font-size:13.5px;line-height:1.78;color:var(--ink-dark-2);">${d.snapshotBody}</p>
          </div>
          <div class="evo-metrics">
            ${d.metrics.map(m => `
              <div class="evo-metric-box">
                <div class="mv">${m.v}</div>
                <div class="mk">${m.k}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }
    evoBtns.forEach(b => b.addEventListener("click", () => renderEvo(b.dataset.evoVer)));
    renderEvo("v3");
  }

  window.CecilAgentViz = { mount };
})();
