/* CECIL ZHAO V4.0 — Interactive Multi-Agent, Skill Architecture, Plugin Products & Quantified Context Command Deck
 * 5 Switchable Tabs:
 *   01. 实时协同拓扑 (8-Agent × 三轨平级 × L0–L3 Compute Tiering & JSON Contract Inspector)
 *   02. Agent × Skill 设计思路与三轨平级引擎 (Philosophy, Skill vs Agent Matrix, 3-Track Switcher, 24 Skills)
 *   03. 自研插件与工程产品台 (Live 3D Previs, 2D Floorplan Math, 4-Bucket QA Triage, 17 MCP Tools & Resolve Bridge)
 *   04. 上下文防膨胀与三层记忆量化面板 (4 Anti-Bloat Bars + L1/L2/L3 Memory Visualizer)
 *   05. 系统演进史 (V1 → V2 → V4.0 最新黄金产线)
 */
(function () {
  const NODES = [
    {
      id: "script-doc",
      short: "S02 · ScriptDoctor",
      zh: "剧本审计与物理拓扑",
      sub: "0-zxx-script-doctor V2.5",
      tier: "STAGE 1 · L3 + L0",
      engine: "0-TOKEN 排雷 + 01B/03B 薄卡",
      kind: "flagship",
      x: 20, y: 22, w: 170, h: 68,
      summary: "Lite 快排雷 / Full 电影精写双档分流：先跑 0-Token audit_script.py 核算语速与 R1–R9 雷区，在 100% 冻结原声台词前提下输出 01B 实图大白话物理拓扑与 03B 场间连续性薄卡。",
      input: "原始双语剧本 + 既有资产表",
      output: "01B_物理拓扑卡.json + 03B_场间薄卡.md + 冻结原声账本",
      gate: "原声逐字零改动 · 超长台词自动顺延 · 门态/禁入区结构化锁定",
      contract: { stage: "Stage 1", artifact: "01B_topology.json + frozen_ledger.json", gate: "audit_script.py (0-Token)" },
      cmd: "python3 -B skills/0-zxx-script-doctor/scripts/audit_script.py --script EP09.docx --out-dir ./audit",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills/blob/main/skills/0-zxx-script-doctor/SKILL.md"
    },
    {
      id: "a00",
      short: "A00 · LineProducer",
      zh: "排程总控与波次调度",
      sub: "zxx_a00 · 01-全流程总控 V2.2",
      tier: "STAGE 0 · ORCHESTRATOR",
      engine: "波次并发 <=3-4集 · 三账防重",
      kind: "normal",
      x: 218, y: 22, w: 164, h: 68,
      summary: "超 4 集强制走「每波 <=3–4 集、1 Agent = 1 整集」波次并发，配合 context_compiler.py 分配防撞款修辞与 <=4.5KB 单集胶囊，杜绝单窗口上下文塌方。",
      input: "剧目进度台账 + 锁定导演轨 + 实图清单",
      output: "波次派工单 · used_recipes.json（读写分离锁）· 复合 SHA-256 防重台账",
      gate: "全剧锁一轨 · 异常响应挂 pending_reconcile 对账 · 绝不盲目重提",
      contract: { protocol: "ZXX-Artifact-Handoff/v2.5", wave_size: "3-4 EPs parallel", dedup: "composite_dedup_sha256" },
      cmd: "python3 -B zxx_drama_bench/context_compiler.py --allocate-recipes --ep EP07-EP10",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills"
    },
    {
      id: "a03",
      short: "A03 · Asset Gate",
      zh: "前置美术与实图守门",
      sub: "zxx_a03 · --stage director",
      tier: "STAGE 2.5 · L2 VISION GATE",
      engine: "手搓优先 · 服装/门态真值锁",
      kind: "normal",
      x: 410, y: 22, w: 168, h: 68,
      summary: "卡死在导演动笔前的硬门禁：逐张直读高清实图锁定人物穿搭真值（如防跨集串服与随身件真值）、门洞通断与道具细节，缺陷先走 xiaoice-aigc-copilot 静态补修。",
      input: "人设/场景/道具实图 + 剧本场次表",
      output: "asset_audit_gate.json (FULL_PASS) + 01B 实图纠偏单 + --forbid-terms 禁用词",
      gate: "手搓图绝对优先于机跑图 · 缺图或一致性冲突直接阻断下游写稿",
      contract: { gate: "--stage director", status: "FULL_PASS", wardrobe_lock: "verified_against_handcrafted_refs" },
      cmd: "python3 -B skills/xiaoice-aigc-copilot/scripts/asset_image_auditor.py --stage director",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills"
    },
    {
      id: "dp",
      short: "DP · Visual & 3D",
      zh: "风格定调与机位蓝图",
      sub: "zxx_dp · 02C + 3D/2D 预演",
      tier: "STAGE 2.5 · L3 CINEMATOGRAPHY",
      engine: "光学配方卡 + 180° 轴线锁定",
      kind: "flagship",
      x: 606, y: 22, w: 174, h: 68,
      summary: "独立摄影指导角色：先出整剧 02C 视觉母调（实景光源、焦段语法、机身胶片成像基准），再出单集 DP 蓝图与 2D 俯视站位图 / 3D 光学预演 JSON，提前消灭越轴与物理穿帮。",
      input: "01B 实图拓扑 + 剧目题材母调 + 08 电影学切片",
      output: "02C_视觉风格卡.md + EPxx_dp_blueprint.md + 2D/3D 预演 JSON",
      gate: "拒绝套模板打光 · 单集修辞防撞款 · 180° 轴线机算 100% 合规",
      contract: { lens_kit: ["35mm", "50mm", "85mm"], axis_check: "100% PASS", previs: "3D_JSON + 2D_Floorplan" },
      cmd: "python3 -B zxx-3d-previs-lite/scripts/make_3d_previs.py --scene ep07_table.json --artifact-dir ./previs",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills"
    },
    {
      id: "a04",
      short: "A04 · 3-Track Dir",
      zh: "三轨主力短剧导演",
      sub: "OC V3.9 / Next V4.0 / Cut V1.2",
      tier: "STAGE 3 · L3 FLAGSHIP CORE",
      engine: "单轮直写 + 1s 0-Token 抽卡",
      kind: "flagship",
      x: 808, y: 22, w: 174, h: 68,
      summary: "三轨平级自由锁定（七栏 / 纯净双文档 / 五段式+IR）：开写前 1 秒 0-Token 抽取 Top-5 ACTIVE 实片避坑卡，只吃 <=4.5KB 集段胶囊直写整集，写后立刻跑 qa_check / qa_next 毫秒硬检。",
      input: "EPxx_director_pack.md (<=4,608B) + Top-5 经验卡 + DP 蓝图",
      output: "逐段七栏 TXT / 物理双文档纯净正文 + segment_ip_map.json",
      gate: "原声逐字冻结 · 零红眼/发光眼 · 大幅位移 >=1.80s · 单段参考 <=8",
      contract: { tracks: ["1-zxx-director-oc", "zxx-director-next", "2-zxx-director-cut-v1"], capsule_bytes: "<=4608B" },
      cmd: "python3 -B zxx_drama_bench/draw_experience.py EP09.txt --engine oc --top 5 && qa_check.py --strict-ledger",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills/blob/main/skills/1-zxx-director-oc/SKILL.md"
    },
    {
      id: "a05",
      short: "A05 · Surgical QA",
      zh: "独立盲审与外科微修",
      sub: "zxx_a05 · 03 独立质检 V4.9",
      tier: "STAGE 4 · L3 ISOLATED QA",
      engine: "写审物理隔离 · One-Pass 外科补丁",
      kind: "normal",
      x: 360, y: 144, w: 196, h: 68,
      summary: "写审严格隔离上下文：仅吃 <=2.5KB 质检核查包 + 实图联系表 + 3D/2D 几何结论，执行五大盲区审计与 4 条 <85 硬封顶拦截；85–89.9 分直接落地 Diff-Only 外科微修放行。",
      input: "待审提示词 + EPxx_qc_pack.md (<=2,560B) + 原声账本 + 实图联系表",
      output: "One-Pass 评分表 (A/B/C 三支柱) + Diff-Only 外科补丁 + 跨代理交接卡",
      gate: "4 条 <85 硬封顶 · prev_adopted_frame 接戏核验 · 真 P0=0 方放行",
      contract: { verdict: "PASS / PASS_WITH_PATCH / FIX", qc_pack_cap: "<=2560B", scorecard: "v3_scorecard.py V4.9" },
      cmd: "python3 -B skills/03-短剧独立导演质检/scripts/v3_scorecard.py evaluate --one-pass",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills"
    },
    {
      id: "expert",
      short: "EXPERT · L3",
      zh: "疑难调度专项会诊",
      sub: "zxx_expert · 5% 极限镜头",
      tier: "STAGE L3 · ON-DEMAND",
      engine: "08 电影学 + 42部案例库 + 3D",
      kind: "normal",
      x: 606, y: 144, w: 174, h: 68,
      summary: "平时零激活开销，仅在常规返修 2 轮未攻克的极限调度（海底人鱼打戏、多人群像越轴、雨夜镜面光学）时按需触发，输出最小 Diff 处方与防模型物理极限替代拍法。",
      input: "2 轮未愈疑难段 + 抽帧联系表 + 案例库 <=300B 胶囊",
      output: "最小 Diff 光学处方 / 2D-3D 重构方案 / 新经验卡候选",
      gate: "定点返修绝不扩散他场 · 沉淀为 EXPERIENCE.md 实片条目",
      contract: { trigger: "L3_ESCALATION_ONLY", casebook_capsule: "<=300B UTF-8" },
      cmd: "python3 -B skills/zxx-drama-casebook/scripts/search_cases.py --query \"跨轴\" --capsule",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills"
    },
    {
      id: "a07",
      short: "A07 · Fast Video",
      zh: "幂等批投与 1080p 归档",
      sub: "zxx_a07 · Fast Video V2.5",
      tier: "STAGE 5 · L1 AUTOMATION",
      engine: "CDP 并发锁 + Draft-First 防重",
      kind: "normal",
      x: 20, y: 262, w: 220, h: 68,
      summary: "0-Token 批量编译任务 JSON，通过本机 Chrome CDP 并发锁（fcntl.flock）与三账复合 SHA-256 防重实现 Draft-First 零误扣费投产，12 路 HTTP Range 断点续传并 ffprobe 严格验收 1080p。",
      input: "A05 放行提示词 + segment_ip_map.json + 资产库",
      output: "WFId 投产台账 + 1080p 超分视频归档 + ffprobe 完整性报告",
      gate: "默认 dry_run=true · 禁止降级 480p · 带脸图强制 IP 槽防拦截",
      contract: { lock: "cdp_browser.lock (fcntl.flock)", dedup: "composite_dedup_sha256", resolution: "strict_1080p" },
      cmd: "node skills/3-zxx-xiaoice-fast-video/scripts/cdp_batch_submit.mjs --dry-run",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-production-workflow"
    },
    {
      id: "fastcut",
      short: "FASTCUT · Post",
      zh: "抽帧分诊、快剪与达芬奇",
      sub: "zxx_fastcut · Resolve Lua 桥",
      tier: "STAGE 6 · POST & TRIAGE",
      engine: "4 级成本分诊 + 多轨 FCPXML/Lua",
      kind: "normal",
      x: 742, y: 262, w: 240, h: 68,
      summary: "1 集 = 1 代理并行：FFmpeg 0-Token 自动抽取首尾/峰值联系表做 4 桶成本分诊，能 0 元剪辑/微缩放挽救绝不重抽；同步完成词级闪避 BGM 与达芬奇多轨 FCPXML/EDL/Lua 导出。",
      input: "1080p 超分单集散片 + 冻结台词 + 审片红框时码",
      output: "triage_manifest.json + 粗剪预览成片 + DaVinci Resolve 多轨工程",
      gate: "4 桶成本阶梯（0元救→30s核实→底图修→5s局部补拍）· -16 LUFS 响度",
      contract: { triage_buckets: ["FAST_CLIP", "VERIFY", "ASSET_FIX", "VIDEO_REVISION"], export: "FCPXML + EDL + Lua" },
      cmd: "python3 -B plugins/zxx-ffmpeg-fastcut/scripts/fastcut_runner.py --export-resolve",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-production-workflow"
    },
    {
      id: "l0-gate",
      short: "L0 · Deterministic Engine",
      zh: "0-Token 确定性底座 × Harness² 三层记忆 × 17 MCP 工具",
      sub: "130 确定性脚本 (121 Py + 9 Node) · 41 测试集 · context_compiler (<=4.5KB) · draw_experience (1s)",
      tier: "L0 · 0-TOKEN DETERMINISTIC LAYER",
      engine: "CODEX × ANTIGRAVITY 全栈工程底座",
      kind: "l0",
      x: 20, y: 374, w: 962, h: 66,
      summary: "把一切可确定性计算的规则、字节切片、几何轴线校验、经验抽卡、SHA-256 查重与 17 个 JSON-RPC MCP 工具全部下沉到 L0 零 Token 层，让大模型推理预算 100% 聚焦视听叙事与电影审美。",
      input: "任意剧本 / 分镜表 / 提示词 / 实图拓扑 / 3D JSON / 成片视频",
      output: "200ms 精确行号门禁报告 + <=4.5KB 编译胶囊 + Top-5 实片经验卡",
      gate: "41 份自动化测试集 · 50 条实片经验（28 条实片验证）· 离线四步 Dreaming 维护",
      contract: { scripts: "121 Python + 9 Node", test_suites: 41, mcp_tools: 17, services: 19 },
      cmd: "python3 -B -m unittest discover -s skills/zxx-harness2-optimizer/tests -p \"test_*.py\"",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills"
    }
  ];

  const EDGES = [
    { id: "e1", from: "script-doc", to: "a00", d: "M 190 56 L 218 56", groups: ["all", "previs"] },
    { id: "e2", from: "a00", to: "a03", d: "M 382 56 L 410 56", groups: ["all", "previs"] },
    { id: "e3", from: "a03", to: "dp", d: "M 578 56 L 606 56", groups: ["all", "previs"] },
    { id: "e4", from: "dp", to: "a04", d: "M 780 56 L 808 56", groups: ["all", "previs", "director"] },
    { id: "e5", from: "a04", to: "a05", d: "M 895 90 L 895 122 L 458 122 L 458 144", groups: ["all", "director"] },
    { id: "e6", from: "a05", to: "a04", d: "M 556 164 L 586 164 L 586 108 L 855 108 L 855 90", groups: ["all", "director"], feedback: true },
    { id: "e7", from: "a05", to: "expert", d: "M 556 184 L 606 184", groups: ["all", "director"], feedback: true },
    { id: "e8", from: "expert", to: "a04", d: "M 780 178 L 930 178 L 930 90", groups: ["all", "director"], feedback: true },
    { id: "e9", from: "a05", to: "a07", d: "M 360 178 L 130 178 L 130 262", groups: ["all", "post"] },
    { id: "e10", from: "a07", to: "fastcut", d: "M 240 296 L 742 296", groups: ["all", "post"] },
    { id: "e11", from: "script-doc", to: "l0-gate", d: "M 105 90 L 105 240 L 310 240 L 310 374", groups: ["all", "previs"] },
    { id: "e12", from: "dp", to: "l0-gate", d: "M 693 90 L 693 128 L 810 128 L 810 374", groups: ["all", "previs"] },
    { id: "e13", from: "a05", to: "l0-gate", d: "M 458 212 L 458 374", groups: ["all", "director"] },
    { id: "e14", from: "fastcut", to: "l0-gate", d: "M 862 330 L 862 374", groups: ["all", "post"], feedback: true }
  ];

  const PRESETS = {
    all: { label: "全链路总览 (10 节点)", activeNodes: NODES.map(n => n.id), defaultSelect: "dp" },
    previs: { label: "前置门禁与 3D/2D 定调", activeNodes: ["script-doc", "a00", "a03", "dp", "a04", "l0-gate"], defaultSelect: "dp" },
    director: { label: "三轨创作与独立盲审", activeNodes: ["dp", "a04", "a05", "expert", "l0-gate"], defaultSelect: "a05" },
    post: { label: "幂等批投与四桶快剪", activeNodes: ["a05", "a07", "fastcut", "l0-gate"], defaultSelect: "fastcut" }
  };

  const TRACKS = {
    oc: {
      code: "TRACK A · 主力默认轨",
      name: "1-zxx-director-oc（V3.9 七栏主力轨）",
      bestFor: "高密对白连集量产 · 电影质感剧集 · 如《一生相隔》《我的乞丐丈夫》实战全集",
      architecture: "全局视觉基调（机身/镜头/胶片/实景光源）+ 逐段七栏表（镜号 / 时码 / 景别焦段 / 画面与动作 / 冻结原声 / 声画接点 / 资产锚点）",
      metrics: ["qa_check.py V3.9 毫秒级硬检", "全剧锁一轨防串风", "22–30s 严格整秒弹性段长", "3D/2D 预演坐标直驱"],
      guardrails: ["原声逐字逐标点 SHA 核验", "坐站大幅位移 >= 1.80s 安全窗", "9:16 竖屏定向单人反打防叠脸", "单段参考严格 <= 8 项防串角"]
    },
    next: {
      code: "TRACK B · 纯净双文档轨",
      name: "zxx-director-next（V4.0 物理双文档轨）",
      bestFor: "高审美情绪短片 / 精品预告片 / 需零杂音纯净喂给 Seedance 2.5",
      architecture: "物理双文档彻底分离：交付文档 1 仅保留 2,400–3,600 字零杂音纯净视频正文；思考推演、场记与资产映射全部外置至文档 2。",
      metrics: ["A 级 8 红线 × B 级审美自由区", "qa_next.py 双文档长度与红线校验", "零元叙事泄漏与零器材黑话", "原生直通 3-fast-video 投产"],
      guardrails: ["彻底隔离思考废话避免污染模型注意力", "禁止任何时钟/摄影器材黑话进入画面", "跨镜视线与实图锚点自动核对", "单轮直写免多轮发散"]
    },
    cutv1: {
      code: "TRACK C · 五段式 + IR 审计轨",
      name: "2-zxx-director-cut-v1（V1.2 五段式 + IR）",
      bestFor: "需要确定性 Director IR 结构化回溯与强资产门禁审计的复杂场次",
      architecture: "默认「导演直写五段式 + 程序硬门禁」，可选启用 Director IR JSON 确定性编译模式输出完整参数审计树。",
      metrics: ["--asset-gate 实图拓扑硬校验", "P0_RED_EYE / P0_EYE_GLOW 硬阻断", "全局成像基线防逐镜复读", "结构化 JSON 失败码精确回传"],
      guardrails: ["三轨防雷完全齐平共享一套真值词表", "红眼与发光眼高危词自动拦截", "跨段坐站与门态联通硬锁", "无缝接入 03 V4.9 独立质检"]
    }
  };

  const SKILLS_CATALOG = [
    { cat: "core", code: "S01", name: "01-短剧全流程制作总控 V2.2", scripts: "9 脚本 · 8 单测", desc: "波次并发协议、跨轨 parity 校验与三账合一调度状态机" },
    { cat: "core", code: "S02", name: "0-zxx-script-doctor V2.5", scripts: "6 脚本 · 2 单测", desc: "0-Token 剧本排雷、原声冻结、01B 实图物理拓扑与 03B 薄卡" },
    { cat: "previs", code: "S03", name: "xiaoice-aigc-copilot", scripts: "11 脚本 · 5 单测", desc: "--stage director 实图门禁、手搓优先校验与静态补修闭环" },
    { cat: "previs", code: "S04", name: "zxx-3d-previs-lite V2.0", scripts: "3 脚本 · 2 单测", desc: "~30 Token 注册 685KB 离线 Three.js 3D 光学预演器 + JSON 反写" },
    { cat: "previs", code: "S05", name: "zxx-blender-previs V1.0", scripts: "4 脚本 · 1 单测", desc: "高精度白模空间、真实传感器景深与 180° 轴线几何实测" },
    { cat: "director", code: "S06", name: "1-zxx-director-oc V3.9", scripts: "8 脚本 · 5 单测", desc: "主力七栏导演轨：五定锚、整集拆镜、2D 站位图与 qa_check 硬检" },
    { cat: "director", code: "S07", name: "zxx-director-next V4.0", scripts: "5 脚本 · 3 单测", desc: "电影级纯净正文物理双文档导演轨（A 级 8 红线 × B 级自由区）" },
    { cat: "director", code: "S08", name: "2-zxx-director-cut-v1 V1.2", scripts: "6 脚本 · 3 单测", desc: "五段式直写 + 可选 Director IR 确定性编译与实图门禁审计" },
    { cat: "director", code: "S09", name: "14-专业影视自由导演", scripts: "2 脚本 · 1 单测", desc: "摆脱竖屏模板，面向 16:9 电影短片、TVC、MV 与预告片自由调度" },
    { cat: "qa", code: "S10", name: "03-短剧独立导演质检 V4.9", scripts: "7 脚本 · 3 单测", desc: "三轨自适应 One-Pass 外科盲审、4 条 <85 硬封顶与 Bonus 机制" },
    { cat: "qa", code: "S11", name: "zxx-harness2-optimizer V2.1", scripts: "9 脚本 · 2 单测", desc: "1 秒 0-Token 经验抽卡 + 离线四步 Dreaming + 沙盒同题双盲考场" },
    { cat: "qa", code: "S12", name: "zxx-drama-casebook V1.1", scripts: "3 脚本 · 42+ 剧", desc: "42+ 部实战病例与 23 份拉片诊断，<=300B 胶囊摘要极速检索" },
    { cat: "post", code: "S13", name: "3-zxx-xiaoice-fast-video V2.5", scripts: "14 脚本 · 2 单测", desc: "复合 SHA-256 三账防重、CDP 有界锁连发与 12 路 1080p 断点归档" },
    { cat: "post", code: "S14", name: "zxx-clip-frame-triage & t2v-review", scripts: "9 脚本 · 2 单测", desc: "FFmpeg 自动联系表抽帧 + 精确时码定位 + 4 桶成本分诊胶囊派发" },
    { cat: "post", code: "S15", name: "zxx-ffmpeg-fastcut & Resolve 桥", scripts: "18 脚本 · 达芬奇", desc: "词级闪避 BGM、静音压缩、Zoom 避穿帮与 FCPXML/EDL/Lua 多轨导出" },
    { cat: "core", code: "S16", name: "08-电影学智库 & UI 艺术指导", scripts: "10 脚本 · 24 总技能", desc: "UTF-8 专题字节切片检索 + DESIGN.md 契约 + 4 代理软件研发工坊" }
  ];

  const TRIAGE_BUCKETS = {
    fast: {
      code: "BUCKET 01 · FAST_CLIP",
      title: "0 元剪辑救（Clip Recoverable）",
      cost: "￥0 算力 · ~10 秒 FFmpeg 自动解决",
      share: "优先拦截 ~45% 轻微瑕疵",
      when: "尾帧 0.3–0.5s 眼神微漂、动作气口偏松、9:16 底部 18% UI 安全区轻微遮挡、段末多余呼吸帧。",
      action: "直接走 FFmpeg 精确帧点硬切、静音气口压缩或 1.06× 轻度缩放抬升构图重心，0 元挽救绝不触发 GPU 重抽。",
      diff: "- trim_end: 00:00:28:00 (672f)\n+ trim_end: 00:00:27:10 (658f)  # 0元裁净尾帧漂移\n+ ffmpeg_vf: scale=iw*1.06:-1,crop=1080:1920:32:18"
    },
    verify: {
      code: "BUCKET 02 · VERIFY_OR_PUSHBACK",
      title: "30 秒核实沟通（附实图/首尾帧证据）",
      cost: "￥0 算力 · 30 秒证据对照",
      share: "拦截 ~20% 误判返工",
      when: "审片怀疑背景反光、门窗光位、服饰细节或接戏方向异常，经对照 01B 实图拓扑与 prev_adopted_frame 实为物理真实连贯。",
      action: "自动打包首尾帧联系表 + 01B 物理拓扑锚点作为客观证据说明，建议保留避免破坏前后段连续性。",
      diff: "# VERIFY_OR_PUSHBACK\nstatus: NO_CHANGE_RECOMMENDED\nevidence: contact_sheet_f054 matches 01B_topology & prev_adopted_frame"
    },
    asset: {
      code: "BUCKET 03 · ASSET_FIX",
      title: "静态底图修正（先修图再出片）",
      cost: "低成本静态生图 · 根治漂移源头",
      share: "根治 ~15% 底图硬伤",
      when: "原场景图含映影气泡/光影穿帮、人物服装缺无外披状态图、道具边缘过曝或视角缺反打（如《我的乞丐丈夫》无气泡广场新制、战戟三态同源重绘）。",
      action: "先路由至 xiaoice-aigc-copilot 静态局部重绘并过 A03 --stage director 门禁，再送视频模型，彻底拒绝拿脏底图赌抽卡。",
      diff: "- scene_ref: 王族试炼场广场_含气泡旧图.png\n+ scene_ref: 王族试炼场广场_无映影气泡(A+新制).png  # A03 PASS"
    },
    video: {
      code: "BUCKET 04 · VIDEO_REVISION",
      title: "5 秒局部补拍 / 外科最小 Diff 返修",
      cost: "精准局部 GPU · 绝不推倒整段",
      share: "仅 ~20% 真正进入定向补拍",
      when: "核心表演力度不足、动作接触穿模或需单镜情绪加紧（如《我的乞丐丈夫》EP17-S02/S03/S04 修改后镜头）。",
      action: "锁定 prev_adopted_frame 与原声逐字账本，只向所锁导演轨下发 3–5 行最小 Diff（preserve / scope / rejected 三清单），零扩散修改其他镜头。",
      diff: "  [preserve]: 冻结原声 / 珍珠白珊瑚甲 / 左碎门强海光\n- [shot_03]: 50mm 平视中景\n+ [shot_03]: 85mm 贴近景缓推 (1.9s 安全窗)，聚焦沾血指尖反应"
    }
  };

  const MEMORY_LAYERS = {
    l1: {
      code: "LAYER 01 · WORKING MEMORY",
      name: "短期态：集段编译胶囊与场间薄卡",
      ttl: "单集 / 单波次（波次结束即归档，零污染下一波）",
      budget: "Director Pack <= 4,608 B · QC Pack <= 2,560 B",
      ratio: "53 KB 脏上下文 → <= 4.5 KB（压缩 91%）",
      script: "context_compiler.py（优先级配额拼装，严禁暴力截尾）",
      desc: "彻底告别把整本 28KB 原剧本、14 轮历史返修废话和全量资产表灌进对话的做法。<code>context_compiler.py</code> 以 0-Token 优先配额机制，将单集喂料硬控在 <strong>4.5KB</strong> 以内，并为 A05 独立编译 <code>&lt;=2.5KB</code> 质检核查包。",
      before: [
        { k: "全量原始剧本 + 备注", v: "28.4 KB" },
        { k: "多轮修改对话历史", v: "18.8 KB" },
        { k: "未裁剪全剧资产大表", v: "6.2 KB" }
      ],
      after: [
        { k: "01B 实图物理方位与门态", v: "1.1 KB" },
        { k: "03B 场间服装/情绪薄卡", v: "0.9 KB" },
        { k: "本集原声冻结清单 + 修辞卡", v: "1.8 KB" }
      ]
    },
    l2: {
      code: "LAYER 02 · ACTIVE MEMORY",
      name: "活跃态：1 秒 0-Token 实战经验抽卡",
      ttl: "跨剧常驻 · 仅抽取 ACTIVE Top-5",
      budget: "<= 1.8 KB / 次 · 耗时 < 1 秒 · 0 LLM Token",
      ratio: "36 KB 全库（50 条实片经验）→ 1.8 KB Top-5（压缩 95%）",
      script: "draw_experience.py（lifecycle_status + engine 防火墙 + REAL-CLIP-VERIFIED 加权）",
      desc: "目前 <code>EXPERIENCE.md</code> 沉淀了 <strong>50 条结构化实片经验</strong>（<code>45 ACTIVE</code> + <code>5 COMPILED_TO_QA</code>，其中 <strong>28 条经真实成片抽帧验证</strong>）。一线写稿前只需 1 秒 0-Token 抽卡，按题材/镜头精准抽出 Top-5；已下沉为机检脚本的规则标 <code>COMPILED_TO_QA</code> 自动退让，绝不占上下文名额。",
      before: [
        { k: "42+ 部历史短剧长文案例", v: "180+ KB" },
        { k: "EXPERIENCE.md 全量 50 条", v: "36.1 KB" },
        { k: "已下沉机检的重复硬规则", v: "5 条冗余" }
      ],
      after: [
        { k: "Top-5 ACTIVE 高相关避坑卡", v: "1.6 KB" },
        { k: "REAL-CLIP-VERIFIED 实片优先", v: "28 条真源" },
        { k: "COMPILED_TO_QA 自动过滤", v: "0 重复占位" }
      ]
    },
    l3: {
      code: "LAYER 03 · LONG-TERM EVOLUTION",
      name: "演进态：Harness² 离线四步 Dreaming 维护",
      ttl: "离线定时 / 手动批处理（绝不拖慢一线热路径）",
      budget: "哈希无变化 0-Token 秒退 · 沙盒 Diff 同题盲测审批",
      ratio: "高频坑升格为 0-Token 机检，废旧补丁自动退场",
      script: "dream_memory.py（Orient → Gather → Consolidate → Prune）+ skill_optimizer.py",
      desc: "防止经验库越积越胖变“规则垃圾场”：离线运行四步 Dreaming——<code>Orient</code>（<code>.dream_snapshot.json</code> 哈希门控零变更秒退）→ <code>Gather</code>（零重复 ID、100% 规范标签、源病例删除传播检查）→ <code>Consolidate</code>（重复 &gt;=3 次坑点升格下沉为 <code>qa_*.py</code>）→ <code>Prune</code>（备份原子写盘 + 沙盒同题盲测验收）。",
      before: [
        { k: "零散重复的旧模型踩坑记录", v: "跨剧发散" },
        { k: "凭体感直接修改线上 SKILL.md", v: "易引发退化" },
        { k: "无来源追踪的过期经验", v: "污染检索" }
      ],
      after: [
        { k: "规范化 (id, slug) + provenance", v: "100% 可溯源" },
        { k: "高频规则下沉至 130 个 L0 脚本", v: "永久 0-Token" },
        { k: "沙盒 SKILL_DIFF.patch 盲测准入", v: "零线上退化" }
      ]
    }
  };

  const EVOLUTION = {
    v1: {
      ver: "GENERATION 01 · 探索期（单对话长 Prompt）",
      title: "单窗口堆规则：上下文遗忘、器材穿帮与纯手工投产",
      summary: "早期把读本、分镜、灯光、格式全塞进一个对话窗口。虽验证了 AI 竖屏短剧的叙事潜力，但连写 3–4 集即出现站位遗忘、英文原声漏改、滑轨/三脚架等器材词直接生进画面、自写自审走过场等系统瓶颈。",
      bottlenecks: [
        "单对话上下文膨胀：第 3 段就忘第 1 段人物站位与道具朝向，跨镜瞬移频发。",
        "文字想象脱离实图：没先查门窗位置就动笔，导致穿墙/撞桌/衣服串色。",
        "运动员兼裁判：同窗口自检存在严重确认偏误，漏查原声错词与知情穿帮。"
      ],
      metrics: [
        { v: "0", k: "本地确定性校验脚本" },
        { v: "53KB+", k: "单窗口脏上下文堆积" },
        { v: "2–3h", k: "单集手工查库填表耗时" }
      ],
      snapshotTitle: "第一代沉淀：46 镜亲手拆镜基因与 R01–R24 雷区雏形",
      snapshotBody: "早期抽帧复盘暴露出“未给道具图致手机亮屏穿帮”“只写抽象情绪致人脸僵笑”等高频真坑，确立了第二代“确定性规则下沉代码”的工程方向。"
    },
    v2: {
      ver: "GENERATION 02 · Codex 工程化期（七栏 V5.0 + 独立 QA）",
      title: "确定性破局：Python 硬校验、独立盲审与 Blender 3D 预演",
      summary: "在 OpenAI Codex 搭建七栏单责架构、86 项单元测试、SHA-256 审批凭据与独立上下文 A05 质检，同时引入 Blender 白模验证复杂多人 180° 轴线。",
      bottlenecks: [
        "突破 ①：86 项确定性单测消灭器材穿帮与原声改动，独立 QA 将实战剧目从 82 分精修至 99 分。",
        "突破 ②：EP01 科学双盲实验以 87.00 vs 66.60（+20.40 分、5 胜 1 平 0 负）验证新框架压倒性优势。",
        "残余痛点：单轨偏僵化、2 万字冗长质检报告、全量经验灌入膨胀与批量投产 68% 提交空档。"
      ],
      metrics: [
        { v: "86", k: "Codex 时期确定性单测" },
        { v: "+20.4", k: "EP01 双盲盲测领先分" },
        { v: "82→99", k: "独立质检提分实证" }
      ],
      snapshotTitle: "第二代反思：警惕“形式合规通胀”扼杀电影表达",
      snapshotBody: "过度僵化的固定胶片壳与长篇论文式质检报告反而束缚了不同题材的光学美学，直接催生了第三/四代「三轨平级 + 轻胶囊 + 离线 Dreaming」重构。"
    },
    v4: {
      ver: "GENERATION 03 / 04 · 2026.12 最新黄金产线（V4.0）",
      title: "24 Skills × 8 Agents × 三轨平级 × 3D/2D 预演 × Harness² 三层记忆",
      summary: "将 Codex 确定性底座与 Antigravity 多代理编排彻底融合：新增 zxx_dp 独立摄影指导、~30 Token 离线 3D 光学预演器、2D 俯视站位反推、<=4.5KB 集段胶囊编译器、1 秒 0-Token 经验抽卡、4 桶成本分诊与 17 工具 MCP 全栈工作台。",
      bottlenecks: [
        "上下文防膨胀量化闭环：context_compiler 硬控 <=4.5KB 胶囊 + 130 零 Token 脚本（省 ~42% 规则 Token）+ UTF-8 专题切片（-78%）+ 1 秒 0-Token Top-5 抽卡。",
        "真实最新代表作验证：《一生相隔》EP07–10 全 19 段 3D 预演 + 欧洲古典电影质感 V2 均分 96.22（P0=0）；《我的乞丐丈夫》EP12–17 海底人鱼打戏 28/28 真 P0=0、EP15-S04 达 99.5 分！",
        "端到端产品化闭环：3D/2D 预演 + 03 V4.9 One-Pass 外科微修 + CDP 并发锁幂等批投 + FFmpeg 四桶分诊快剪 + DaVinci Resolve Lua 多轨导出。"
      ],
      metrics: [
        { v: "24×8", k: "模块化 Skills × 隔离 Agents" },
        { v: "130 / 41", k: "0-Token 脚本 / 自动化测试集" },
        { v: "<=4.5KB", k: "单集胶囊硬控 · 1s 0-Token 抽卡" }
      ],
      snapshotTitle: "最新一代标志：从“写提示词”进化为“可验证的影视工业操作系统”",
      snapshotBody: "导演专注戏剧张力、实景光学与表演呼吸；空间几何交给 3D/2D 预演，硬规交给 130 个 0-Token 脚本，跨集防漂移交给 <=4.5KB 胶囊与三层记忆，成本控制交给 Draft-First 与 4 桶分诊。"
    }
  };

  function mount(containerId, opts) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const initialPreset = (opts && opts.preset) || "all";
    const initialTab = (opts && opts.tab) || "graph";

    el.innerHTML = `
      <div class="agent-viz-wrap">
        <!-- 5-Tab Engineering Command Deck Header -->
        <div class="deck-tabs" role="tablist" aria-label="Agent 与 Skill 工程控制台切换">
          <button type="button" class="deck-tab ${initialTab === "graph" ? "active" : ""}" data-deck-tab="graph">01 · 实时协同拓扑 (8-AGENT)</button>
          <button type="button" class="deck-tab ${initialTab === "philosophy" ? "active" : ""}" data-deck-tab="philosophy">02 · AGENT × SKILL 思路与三轨引擎</button>
          <button type="button" class="deck-tab ${initialTab === "products" ? "active" : ""}" data-deck-tab="products">03 · 3D/2D 预演 × 辅助质检 × MCP 产品</button>
          <button type="button" class="deck-tab ${initialTab === "context" ? "active" : ""}" data-deck-tab="context">04 · 上下文防膨胀 × 三层记忆（量化）</button>
          <button type="button" class="deck-tab ${initialTab === "evolution" ? "active" : ""}" data-deck-tab="evolution">05 · V1 → V4.0 演进史</button>
        </div>

        <!-- TAB 01: Interactive 10-Node SVG Pipeline -->
        <div class="deck-pane ${initialTab === "graph" ? "active" : ""}" data-deck-pane="graph">
          <div class="agent-viz-toolbar">
            <div>
              <div class="mono" style="color:var(--terracotta-hi);margin-bottom:4px;">LIVE TOPOLOGY · 8 SUBAGENTS × 24 SKILLS × L0–L3 COMPUTE TIERING</div>
              <div style="font-size:13px;color:var(--ink-dark-2);">点击任意节点查看隔离上下文边界、结构化 JSON 交接契约（ZXX-Artifact-Handoff/v2.5）与校验脚本</div>
            </div>
            <div class="agent-viz-filters" role="tablist" aria-label="工作流视图筛选">
              ${Object.entries(PRESETS).map(([k, p]) => `
                <button type="button" class="viz-filter-btn ${k === initialPreset ? "active" : ""}" data-preset="${k}">${p.label}</button>
              `).join("")}
            </div>
          </div>
          <div class="agent-viz-body">
            <div class="agent-viz-canvas-pane">
              <svg class="agent-viz-svg" viewBox="0 0 1002 456" role="img" aria-label="赵小惜 8-Agent 与 24-Skill 协同架构图">
                <defs>
                  <marker id="arrow-${containerId}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 7 4 L 0 7 z" fill="rgba(243,240,233,0.42)"/>
                  </marker>
                  <marker id="arrow-hi-${containerId}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 7 4 L 0 7 z" fill="#C87F67"/>
                  </marker>
                </defs>
                <rect class="viz-lane-bg" x="10" y="10" width="982" height="104"/>
                <text class="viz-lane-label" x="20" y="106">STAGE 0–3 · 前置审计 / 排程 / 实图守门 / DP 视觉与 3D 预演 / 三轨平级直写</text>

                <rect class="viz-lane-bg" x="10" y="126" width="982" height="104"/>
                <text class="viz-lane-label" x="20" y="222">STAGE 4 &amp; L3 · 写审物理隔离独立盲审 (A05) × 5% 疑难调度专项会诊 (EXPERT)</text>

                <rect class="viz-lane-bg" x="10" y="242" width="982" height="104"/>
                <text class="viz-lane-label" x="20" y="338">STAGE 5–6 · CDP 并发锁幂等批投 (A07) → 4 桶成本分诊快剪与达芬奇多轨桥 (FASTCUT)</text>

                <rect class="viz-lane-bg" x="10" y="358" width="982" height="90"/>
                <text class="viz-lane-label" x="20" y="440">L0 DETERMINISTIC LAYER · 130 零 TOKEN 脚本 / 41 测试集 / <=4.5KB 胶囊编译器 / 17 MCP 工具</text>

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
                      <text class="viz-node-badge" x="${n.x + 11}" y="${n.y + 18}">${n.short}</text>
                      <text class="viz-node-title" x="${n.x + 11}" y="${n.y + 39}">${n.zh}</text>
                      <text class="viz-node-sub" x="${n.x + 11}" y="${n.y + 56}">${n.sub}</text>
                    </g>
                  `).join("")}
                </g>
              </svg>
            </div>
            <aside class="agent-viz-inspector" data-inspector aria-live="polite"></aside>
          </div>
        </div>

        <!-- TAB 02: Agent x Skill Philosophy, Separation Matrix, 3-Track Engine & 24 Skills -->
        <div class="deck-pane ${initialTab === "philosophy" ? "active" : ""}" data-deck-pane="philosophy">
          <div class="deck-section-pad">
            <div class="mono" style="color:var(--terracotta-hi);margin-bottom:6px;">DESIGN PHILOSOPHY · 为什么拆成 SKILL × AGENT 两层，而不是堆砌巨型 PROMPT？</div>
            <h3 class="serif-zh" style="font-size:24px;color:var(--paper);margin-bottom:18px;">把影视导演的隐性判断，工程化为可编排、低漂移、可验证的确定性系统</h3>

            <div class="phil-grid">
              <article class="phil-card">
                <div class="phil-top"><span class="mono" style="color:var(--terracotta-hi);">01 / DETERMINISTIC GUARDRAILS</span><span class="phil-chip">0-Token 硬门禁</span></div>
                <h4>能用确定性代码校验的，绝不交给 LLM 祈祷</h4>
                <p>把格式、原声冻结、时码连续、红眼/发光眼禁用词、180° 轴线几何与 SHA-256 查重全部下沉至 130 个本地脚本，让大模型推理预算 100% 聚焦视听美学与表演呼吸。</p>
              </article>
              <article class="phil-card">
                <div class="phil-top"><span class="mono" style="color:var(--terracotta-hi);">02 / DECOUPLED LAYERS</span><span class="phil-chip">24 Skills × 8 Agents</span></div>
                <h4>Skill 定义能力资产，Agent 承载隔离上下文</h4>
                <p>Skill 是无状态、可单测、跨轨复用的领域能力包（规范 + 脚本 + 切片参考）；Agent 是带独立窗口与工具白名单的运行时执行体，双方经结构化 JSON/Artifact 契约握手。</p>
              </article>
              <article class="phil-card">
                <div class="phil-top"><span class="mono" style="color:var(--terracotta-hi);">03 / ANTI-DRIFT SURVIVAL</span><span class="phil-chip"><=4.5KB 胶囊硬控</span></div>
                <h4>反上下文膨胀不是省钱技巧，而是抗漂移生命线</h4>
                <p>通过物理双文档分离、UTF-8 专题切片、写审物理隔离与离线 Dreaming 记忆维护，杜绝长剧连写时历史废话稀释注意力，让第 12 集保持第 1 集的锐度。</p>
              </article>
              <article class="phil-card">
                <div class="phil-top"><span class="mono" style="color:var(--terracotta-hi);">04 / FINOPS COST LADDER</span><span class="phil-chip">4 级成本阶梯</span></div>
                <h4>面向真实商业 ROI 的成本阶梯产品观</h4>
                <p>收费平台强制 Draft-First（默认 dry_run）与三账复合哈希防重；审片先走「0 元剪辑救 / 30s 核实」再走「底图修 / 5s 局部补拍」，把每一分算力花在刀刃上。</p>
              </article>
            </div>

            <!-- Skill vs Agent Matrix -->
            <div class="matrix-box">
              <div class="matrix-row matrix-row--head mono">
                <div>架构维度</div>
                <div>SKILL（静态领域能力包）</div>
                <div>AGENT（隔离上下文执行体）</div>
              </div>
              <div class="matrix-row">
                <div class="mono" style="color:var(--terracotta-hi);">核心定位</div>
                <div>声明式 SOP + 确定性 scripts/ + UTF-8 切片 references/ + tests/</div>
                <div>独立上下文窗口 + 最小权限工具集 + 动态挂载所需 Skill</div>
              </div>
              <div class="matrix-row">
                <div class="mono" style="color:var(--terracotta-hi);">生命周期</div>
                <div>无状态、版本化、跨轨道共享（3 条导演轨共用同一实图门禁与词表）</div>
                <div>按任务波次拉起与销毁（单段主对话直做；>4 集每波 3–4 集并发）</div>
              </div>
              <div class="matrix-row">
                <div class="mono" style="color:var(--terracotta-hi);">质量保障</div>
                <div>41 份自动化回归单测 + 0-Token CLI 校验器 + Harness² 沙盒盲测</div>
                <div>写审物理隔离（A04 写稿绝不自审，A05 冷启动盲审 + 外科微修）</div>
              </div>
              <div class="matrix-row">
                <div class="mono" style="color:var(--terracotta-hi);">上下文控制</div>
                <div>按需读取专题切片（--max-bytes 4096），严禁启动全量灌入</div>
                <div>只接收编译好的 <=4.5KB 集段胶囊 + 1 秒 0-Token 经验 Top-5</div>
              </div>
            </div>

            <!-- Interactive 3-Track Switcher -->
            <div class="subdeck-head">
              <div>
                <div class="mono" style="color:var(--terracotta-hi);">THREE-TRACK DIRECTOR ENGINE · 全剧锁一轨 · 三轨平级自由调用</div>
                <h4 class="serif-zh" style="font-size:19px;color:var(--paper);margin-top:4px;">同一套资产门禁、预演与独立质检底座，按题材灵活选择导演协议</h4>
              </div>
              <div class="agent-viz-filters" role="tablist" aria-label="切换三轨导演引擎">
                <button type="button" class="viz-filter-btn active" data-track-btn="oc">轨 A · 七栏主力 OC</button>
                <button type="button" class="viz-filter-btn" data-track-btn="next">轨 B · 纯净双文档 NEXT</button>
                <button type="button" class="viz-filter-btn" data-track-btn="cutv1">轨 C · 五段式+IR CUT</button>
              </div>
            </div>
            <div class="track-detail-box" data-track-detail></div>

            <!-- Filterable 24-Skill Modules -->
            <div class="subdeck-head" style="margin-top:26px;">
              <div>
                <div class="mono" style="color:var(--terracotta-hi);">MODULAR SKILL ECOSYSTEM · 24 项垂直领域 SKILL 核心矩阵</div>
                <div style="font-size:13px;color:var(--stone);margin-top:3px;">按生产阶段筛选查看核心模块化 Skill 与底层确定性脚本数</div>
              </div>
              <div class="agent-viz-filters" role="tablist" aria-label="筛选 Skill 模块">
                <button type="button" class="viz-filter-btn active" data-skill-cat="all">全部模块 (24)</button>
                <button type="button" class="viz-filter-btn" data-skill-cat="previs">资产与 3D/2D 预演</button>
                <button type="button" class="viz-filter-btn" data-skill-cat="director">三轨导演引擎</button>
                <button type="button" class="viz-filter-btn" data-skill-cat="qa">质检与 Harness² 记忆</button>
                <button type="button" class="viz-filter-btn" data-skill-cat="post">批投快剪与达芬奇</button>
              </div>
            </div>
            <div class="skill-chip-grid" data-skill-grid></div>
          </div>
        </div>

        <!-- TAB 03: Plugin Products (3D Previs, 2D Floorplan, QA 4-Bucket Triage, MCP Studio) -->
        <div class="deck-pane ${initialTab === "products" ? "active" : ""}" data-deck-pane="products">
          <div class="deck-section-pad">
            <div class="prod-tabs" role="tablist" aria-label="切换自研插件产品">
              <button type="button" class="prod-tab active" data-prod-tab="previs3d">
                <span class="mono">PRODUCT 01</span>
                <strong>离线 3D 光学预演器</strong>
                <span>~30 Token 注册 · 可在线交互</span>
              </button>
              <button type="button" class="prod-tab" data-prod-tab="previs2d">
                <span class="mono">PRODUCT 02</span>
                <strong>2D 俯视站位与轴线反推</strong>
                <span>0-Token 视锥几何 · 180° 硬检</span>
              </button>
              <button type="button" class="prod-tab" data-prod-tab="qa">
                <span class="mono">PRODUCT 03</span>
                <strong>辅助质检与 4 桶分诊台</strong>
                <span>200ms 机检 · 0 元剪辑优先救</span>
              </button>
              <button type="button" class="prod-tab" data-prod-tab="mcp">
                <span class="mono">PRODUCT 04</span>
                <strong>Drama Studio × 17 MCP 工具</strong>
                <span>19 服务 · Draft-First · 达芬奇桥</span>
              </button>
            </div>

            <!-- Product 01: 3D Previs -->
            <div class="prod-pane active" data-prod-pane="previs3d">
              <div class="prod-split">
                <div class="prod-media-box">
                  <img src="assets/visual-studies/previs-3d-studio-ui.jpg" alt="ZXX 离线 3D 光学预演工作台界面" class="prod-img" data-lightbox-img="assets/visual-studies/previs-3d-studio-ui.jpg" data-lightbox-title="ZXX 3D PREVIS STUDIO · 685KB 零依赖离线单文件工作台">
                  <div class="prod-media-bar">
                    <span class="mono" style="color:var(--stone);">THREE.JS SINGLE-FILE · 685KB · ZERO EXTERNAL NETWORK</span>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                      <button type="button" class="btn-paper" style="padding:8px 14px;font-size:11px;" data-open-previs="assets/lab/lifetime_apart_3d_previs.html" data-previs-title="《一生相隔》EP07–EP10 全 19 段真实 3D 导演站位与光学预演">⚡ 启动《一生相隔》EP07–10 真实 3D 预演</button>
                      <button type="button" class="btn-ghost-dark" style="padding:8px 14px;font-size:11px;" data-open-previs="assets/lab/previs_3d_public.html" data-previs-title="ZXX 3D PREVIS LITE · 通用导演 3D 光学预演工作台">⚡ 启动通用 3D 工作台</button>
                    </div>
                  </div>
                </div>
                <div class="prod-copy">
                  <div class="mono" style="color:var(--terracotta-hi);margin-bottom:6px;">ZXX-3D-PREVIS-LITE V2.0 · ~30 TOKEN 注册</div>
                  <h3 class="serif-zh">用 30 个 Token 的成本，在 IDE 右侧直开真光学 3D 导演舞台</h3>
                  <p>纯文本描述多人围桌、双面反打与过肩遮挡极易跨轴穿帮。本插件通过 <code>make_3d_previs.py</code> 0-Token 将轻量场景 JSON 与 Three.js 内联打包为单文件离线 HTML，仅靠 1 行注册（~30 Token）即可在右侧面板实时调机位、24–85mm 焦段与 9:16/16:9 监视器，并一键复制手调 JSON 逆向定点修订分镜词。</p>
                  <div class="prod-kpi-row">
                    <div><strong>~30</strong><span>注册 Token 成本</span></div>
                    <div><strong>24–85mm</strong><span>真传感器焦距视锥</span></div>
                    <div><strong>19 段</strong><span>《一生相隔》全量实测</span></div>
                  </div>
                  <ul class="scrolly-step-list">
                    <li><strong>实战拦截穿帮案例</strong>：《一生相隔》EP07 桌戏经 3D 预演机算测出桌宽 1.25m、双人相距 1.50m，精准提前要求 50mm 双人抚头镜显式上身前倾，消灭 AI 畸形拉臂。</li>
                    <li><strong>双向闭环零污染</strong>：仅做导演内部空间决策，严禁将白模词写入正式提示词；手调完点「复制 JSON」即可定点同步回七栏文本。</li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- Product 02: 2D Floorplan -->
            <div class="prod-pane" data-prod-pane="previs2d">
              <div class="prod-split">
                <div class="prod-media-box">
                  <div class="floorplan-switcher">
                    <button type="button" class="viz-filter-btn active" data-fp-img="assets/visual-studies/previs-2d-beggar-ep12.jpg" data-fp-cap="《我的乞丐丈夫》EP12-S01 海底正殿石阶 2D 站位与 180° 轴线反推图（点击放大）">实案 01 · 《我的乞丐丈夫》EP12 海底打戏</button>
                    <button type="button" class="viz-filter-btn" data-fp-img="assets/visual-studies/previs-2d-ep15-blocking.jpg" data-fp-cap="《真假千金》EP15 会议室对峙 2D 俯视站位与 9:16 光学视锥图（点击放大）">实案 02 · EP15 会议室多机位对峙</button>
                  </div>
                  <img src="assets/visual-studies/previs-2d-beggar-ep12.jpg" alt="2D 俯视站位与 180° 轴线反推图" class="prod-img prod-img--light" data-fp-target data-lightbox-img="assets/visual-studies/previs-2d-beggar-ep12.jpg" data-lightbox-title="《我的乞丐丈夫》EP12-S01 海底正殿石阶 2D 站位与 180° 轴线反推图">
                  <div class="prod-media-bar">
                    <span class="mono" style="color:var(--stone);" data-fp-label>《我的乞丐丈夫》EP12-S01 海底正殿石阶 2D 站位与 180° 轴线反推图（点击放大）</span>
                  </div>
                </div>
                <div class="prod-copy">
                  <div class="mono" style="color:var(--terracotta-hi);margin-bottom:6px;">MAKE_FLOORPLAN.PY · 0-TOKEN 2D 几何反推引擎</div>
                  <h3 class="serif-zh">用数学视锥自动算出每个机位的“画左、画右与身后地标”</h3>
                  <p>AI 导演写正反打最常犯的错不是文采差，而是“切反打时左右写反、人物身后背景地标倒置、位移距离塞不进 1.5 秒”。<code>make_floorplan.py</code> 读取空间坐标与机位朝向，0-Token 自动绘制 2D 俯视视锥图并输出文字锚点卡（<code>*_anchor.md</code>）直喂 A04 导演与 A05 质检。</p>
                  <div class="prod-kpi-row">
                    <div><strong>0 Token</strong><span>本地几何与视锥生成</span></div>
                    <div><strong>100%</strong><span>180° 轴线机算拦截</span></div>
                    <div><strong>23 张</strong><span>《我的乞丐丈夫》全绿</span></div>
                  </div>
                  <ul class="scrolly-step-list">
                    <li><strong>直接输出分镜真值</strong>：自动计算 <code>Cam1..Cam5</code> 的 <code>左→右</code> 站位顺序、人物朝向与身后实景地标，避免靠人脑空间想象出错。</li>
                    <li><strong>位移秒数物理预算</strong>：自动核算每步走位/游弋距离所需最低秒数（如《我的乞丐丈夫》EP15-S05 6.2m 破门疾掠精准预算 <code>3.80s ≥ 2.2s</code>）。</li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- Product 03: QA & 4-Bucket Triage -->
            <div class="prod-pane" data-prod-pane="qa">
              <div class="triage-layout">
                <div>
                  <div class="mono" style="color:var(--terracotta-hi);margin-bottom:6px;">03 独立质检 V4.9 × ZXX-CLIP-FRAME-TRIAGE × ZXX-T2V-REVIEW</div>
                  <h3 class="serif-zh" style="font-size:22px;color:var(--paper);margin-bottom:10px;">写前机检 + 独立盲审 + 审片四桶成本分诊闭环</h3>
                  <p style="font-size:13.5px;line-height:1.78;color:var(--ink-dark-2);margin-bottom:18px;">
                    <strong>产前</strong>由 <code>qa_check.py V3.9</code> 200ms 拦截硬伤 + A05 独立盲审执行 4 条 <code>&lt;85</code> 硬封顶与 85–89.9 单次外科微修直放；<strong>产后</strong>由 FFmpeg 0-Token 自动拼合 <code>&lt;=2–3</code> 张联系表，结合 T2V 审片精确时码把每条反馈归入 4 级成本桶（点击右侧按钮体验真实分诊处方）：
                  </p>
                  <div class="qa-gate-pills">
                    <div class="qa-pill"><strong>200ms</strong><span>qa_check 0-Token 校验</span></div>
                    <div class="qa-pill"><strong>4 条 &lt;85</strong><span>V4.9 不可妥协硬封顶</span></div>
                    <div class="qa-pill"><strong>96.22 / 96.31</strong><span>最新双剧实测均分</span></div>
                    <div class="qa-pill"><strong>0 元优先</strong><span>四桶成本分诊阶梯</span></div>
                  </div>
                </div>
                <div class="triage-interactive">
                  <div class="triage-btns" role="tablist" aria-label="切换四桶成本分诊">
                    <button type="button" class="triage-btn active" data-triage-key="fast"><strong>桶 01</strong><span>0 元剪辑救</span></button>
                    <button type="button" class="triage-btn" data-triage-key="verify"><strong>桶 02</strong><span>30s 核实沟通</span></button>
                    <button type="button" class="triage-btn" data-triage-key="asset"><strong>桶 03</strong><span>静态底图修</span></button>
                    <button type="button" class="triage-btn" data-triage-key="video"><strong>桶 04</strong><span>5s 局部补拍</span></button>
                  </div>
                  <div class="triage-card" data-triage-detail></div>
                </div>
              </div>
            </div>

            <!-- Product 04: MCP & Resolve Bridge -->
            <div class="prod-pane" data-prod-pane="mcp">
              <div class="mcp-grid">
                <div class="mcp-summary">
                  <div class="mono" style="color:var(--terracotta-hi);margin-bottom:6px;">ZXX DRAMA STUDIO × JSON-RPC 2.0 MCP × DAVINCI RESOLVE BRIDGE</div>
                  <h3 class="serif-zh" style="font-size:22px;color:var(--paper);margin-bottom:10px;">19 项 FastAPI 服务 + 17 个标准 MCP 工具 + 达芬奇自动建轨</h3>
                  <p style="font-size:13.5px;line-height:1.8;color:var(--ink-dark-2);margin-bottom:16px;">自研本地全栈制片工作台通过标准 stdio MCP 协议与 IDE Agent 双向打通：所有外部收费平台操作在协议层默认强制 <code>dry_run=true</code>（Draft-First），并通过 <code>fcntl.flock</code> 并发锁与 <code>composite_dedup_sha256</code> 三账查重根除重复扣费；后期一键生成达芬奇多轨工程（V1 画面 / A1 原声 / A2 词级闪避 BGM / A3 SFX）。</p>
                  <div class="prod-kpi-row">
                    <div><strong>19</strong><span>FastAPI 领域服务</span></div>
                    <div><strong>17</strong><span>JSON-RPC MCP 工具</span></div>
                    <div><strong>12 路</strong><span>1080p Range 并发归档</span></div>
                  </div>
                </div>
                <div class="mcp-list">
                  <div class="mcp-item"><span class="mono mcp-tag">READ_ONLY</span><code>zxx_get_studio_status / zxx_list_projects / zxx_review_segment</code><p>实时探测工作台、19 项服务状态、0-Token 规则评分与 A05 盲审结论。</p></div>
                  <div class="mcp-item"><span class="mono mcp-tag">LOCAL_WRITE</span><code>zxx_ingest_script_and_assets / zxx_generate_segment_prompt / zxx_apply_review_suggestions</code><p>结构化摄取实图与剧本、编译 <=4.5KB 集段提示词并应用最小 Diff 润色。</p></div>
                  <div class="mcp-item"><span class="mono mcp-tag mcp-tag--warn">DRAFT_FIRST</span><code>zxx_run_skill_automation (dry_run=true) + cdp_batch_submit.mjs</code><p>收费平台强制默认干跑预览 + 三账复合 SHA-256 防重，未获明确授权零扣费。</p></div>
                  <div class="mcp-item"><span class="mono mcp-tag">RESOLVE LUA</span><code>resolve_timeline_bridge.lua + FCPXML 1.8 / EDL / OTIO</code><p>自动建 9:16 24fps 时间线、挂接 1080p 成片、-16 LUFS 对白与 -24dB 词级闪避 BGM。</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 04: Quantified Context Bloat Engineering & 3-Layer Memory -->
        <div class="deck-pane ${initialTab === "context" ? "active" : ""}" data-deck-pane="context">
          <div class="deck-section-pad">
            <div class="mono" style="color:var(--terracotta-hi);margin-bottom:6px;">QUANTIFIED CONTEXT ENGINEERING · 反上下文膨胀四道量化防线</div>
            <h3 class="serif-zh" style="font-size:24px;color:var(--paper);margin-bottom:18px;">用可测量的字节硬控与 0-Token 下沉，解决长剧多集制作中的注意力稀释</h3>

            <div class="ce-metrics-grid">
              <article class="ce-card">
                <div class="ce-head"><span class="mono">CE-01 · 规则下沉</span><strong class="ce-big">-42%</strong></div>
                <h4>规则复述 Token 剥离</h4>
                <div class="ce-bar"><div class="ce-bar-fill" style="width:42%"></div></div>
                <p>60+ 条易遗忘红线（原声冻结、禁用词、位移窗、轴线）全部下沉为 <strong>130 个 0-Token 脚本</strong>，提交后 <strong>200ms</strong> 返回精确行号，模型不再背诵长规则。</p>
              </article>
              <article class="ce-card">
                <div class="ce-head"><span class="mono">CE-02 · UTF-8 切片</span><strong class="ce-big">-78%</strong></div>
                <h4>知识与案例检索体积压缩</h4>
                <div class="ce-bar"><div class="ce-bar-fill" style="width:78%"></div></div>
                <p>严禁整篇灌入 08 电影学与 42+ 部案例库：统一走 <code>--max-bytes 4096</code> UTF-8 安全边界切片与 <code>&lt;=300 B</code> 案例胶囊摘要。</p>
              </article>
              <article class="ce-card">
                <div class="ce-head"><span class="mono">CE-03 · 胶囊硬控</span><strong class="ce-big">53KB→4.5KB</strong></div>
                <h4>单集胶囊硬控 + 双文档分离</h4>
                <div class="ce-bar"><div class="ce-bar-fill" style="width:91%"></div></div>
                <p><code>context_compiler.py</code> 强制 <strong>Director Pack &lt;= 4,608 B</strong>、<strong>QC Pack &lt;= 2,560 B</strong>（常规常驻降 <strong>72%</strong>、峰值降 <strong>91%</strong>），纯净正文与工作稿物理分离。</p>
              </article>
              <article class="ce-card">
                <div class="ce-head"><span class="mono">CE-04 · 写审隔离</span><strong class="ce-big">-67%</strong></div>
                <h4>跨集漂移率显著下降</h4>
                <div class="ce-bar"><div class="ce-bar-fill" style="width:67%"></div></div>
                <p>&gt;4 集强制每波 <code>&lt;=3–4</code> 集、<code>1 Agent = 1 整集</code> 并行派发；A04 写稿与 A05 盲审上下文完全物理隔离，消除自我合理化盲区。</p>
              </article>
            </div>

            <!-- Interactive 3-Layer Context Memory Visualizer -->
            <div class="subdeck-head" style="margin-top:28px;">
              <div>
                <div class="mono" style="color:var(--terracotta-hi);">THREE-LAYER CONTEXT MEMORY · 短期胶囊 × 活跃秒抽 × 离线 DREAMING</div>
                <h4 class="serif-zh" style="font-size:19px;color:var(--paper);margin-top:4px;">点击切换 L1 / L2 / L3 记忆层，对照“压缩前脏历史”与“编译后高密度记忆”</h4>
              </div>
              <div class="agent-viz-filters" role="tablist" aria-label="切换三层上下文记忆">
                <button type="button" class="viz-filter-btn active" data-mem-btn="l1">L1 · 短期胶囊 (&lt;=4.5KB)</button>
                <button type="button" class="viz-filter-btn" data-mem-btn="l2">L2 · 1s 0-Token 抽卡 (50条)</button>
                <button type="button" class="viz-filter-btn" data-mem-btn="l3">L3 · 离线四步 Dreaming</button>
              </div>
            </div>
            <div class="mem-detail-box" data-mem-detail></div>
          </div>
        </div>

        <!-- TAB 05: System Evolution V1 -> V2 -> V4.0 -->
        <div class="deck-pane ${initialTab === "evolution" ? "active" : ""}" data-deck-pane="evolution">
          <div class="evo-board">
            <div class="evo-stepper" role="tablist" aria-label="选择系统演进代际">
              <button type="button" class="evo-step-btn" data-evo-ver="v1">
                <span class="ver">第一版 · V1（探索期）</span>
                <span class="nm">单窗口长 Prompt 与手工流水线</span>
                <span class="tag">0 脚本校验 · 53KB+ 脏历史 · 暴露 4 大瓶颈</span>
              </button>
              <button type="button" class="evo-step-btn" data-evo-ver="v2">
                <span class="ver">第二版 · V2（Codex 工程期）</span>
                <span class="nm">七栏 V5.0 × 独立质检 × Blender</span>
                <span class="tag">86 单测 · EP01 双盲 +20.4 分 · 仍存单轨通胀</span>
              </button>
              <button type="button" class="evo-step-btn active" data-evo-ver="v4">
                <span class="ver">最新版 · V4.0（2026.12 黄金产线）</span>
                <span class="nm">24 Skills × 8 Agents × 3D/2D × Harness²</span>
                <span class="tag">130 脚本 · 41 测试集 · &lt;=4.5KB 胶囊 · 96.3 分实证</span>
              </button>
            </div>
            <div class="evo-detail-grid" data-evo-detail></div>
          </div>
        </div>

        <div class="agent-viz-legend">
          <span>■ 陶土红框 = 核心引擎节点（ScriptDoctor / DP+3D / 三轨主力导演）</span>
          <span>24 SKILLS × 8 ISOLATED SUBAGENTS × 130 ZERO-TOKEN SCRIPTS</span>
          <span>VERIFIED ON REAL PRODUCTIONS:《一生相隔》96.22 ·《我的乞丐丈夫》96.31</span>
        </div>
      </div>
    `;

    // 1. Main 5-Tab Switcher
    const deckTabs = Array.from(el.querySelectorAll("[data-deck-tab]"));
    const deckPanes = Array.from(el.querySelectorAll("[data-deck-pane]"));
    deckTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.deckTab;
        deckTabs.forEach(t => t.classList.toggle("active", t.dataset.deckTab === key));
        deckPanes.forEach(p => p.classList.toggle("active", p.dataset.deckPane === key));
      });
    });

    // 2. Graph Inspector & Presets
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
            <div class="inspector-row"><strong>INPUT · 上游输入</strong>${n.input}</div>
            <div class="inspector-row"><strong>OUTPUT · 核心交付物</strong>${n.output}</div>
            <div class="inspector-row"><strong>HARD GATE · 红线门禁</strong>${n.gate}</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div>
            <div class="mono" style="color:var(--stone);margin-bottom:5px;">JSON HANDOFF CONTRACT</div>
            <pre class="inspector-cmd">${JSON.stringify(n.contract, null, 2)}</pre>
          </div>
          <div>
            <div class="mono" style="color:var(--stone);margin-bottom:5px;">CLI / SCRIPT INTERFACE</div>
            <div class="inspector-cmd">$ ${n.cmd}</div>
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

    // 3. Three-Track Director Switcher
    const trackBtns = Array.from(el.querySelectorAll("[data-track-btn]"));
    const trackBox = el.querySelector("[data-track-detail]");
    function renderTrack(key) {
      const t = TRACKS[key] || TRACKS.oc;
      trackBtns.forEach(b => b.classList.toggle("active", b.dataset.trackBtn === key));
      trackBox.innerHTML = `
        <div class="track-grid">
          <div>
            <div class="mono" style="color:var(--terracotta-hi);margin-bottom:6px;">${t.code}</div>
            <h4 class="serif-zh" style="font-size:20px;color:var(--paper);margin-bottom:8px;">${t.name}</h4>
            <p style="font-size:13.5px;color:var(--ink-dark-2);line-height:1.76;margin-bottom:10px;"><strong>适用题材：</strong>${t.bestFor}</p>
            <p style="font-size:13.5px;color:var(--ink-dark-2);line-height:1.76;"><strong>编排协议：</strong>${t.architecture}</p>
          </div>
          <div>
            <div class="mono" style="color:var(--stone);margin-bottom:8px;">核心工程能力与硬门禁</div>
            <div class="track-tags">${t.metrics.map(m => `<span>${m}</span>`).join("")}</div>
            <ul class="scrolly-step-list" style="margin-top:12px;">
              ${t.guardrails.map(g => `<li>${g}</li>`).join("")}
            </ul>
          </div>
        </div>
      `;
    }
    trackBtns.forEach(b => b.addEventListener("click", () => renderTrack(b.dataset.trackBtn)));
    renderTrack("oc");

    // 4. Filterable 24-Skill Catalog
    const skillCatBtns = Array.from(el.querySelectorAll("[data-skill-cat]"));
    const skillGrid = el.querySelector("[data-skill-grid]");
    function renderSkills(cat) {
      skillCatBtns.forEach(b => b.classList.toggle("active", b.dataset.skillCat === cat));
      const list = cat === "all" ? SKILLS_CATALOG : SKILLS_CATALOG.filter(s => s.cat === cat);
      skillGrid.innerHTML = list.map(s => `
        <article class="skill-mini-card">
          <div class="skill-mini-head"><span class="mono" style="color:var(--terracotta-hi);">${s.code}</span><span class="mono" style="color:var(--stone);">${s.scripts}</span></div>
          <h5>${s.name}</h5>
          <p>${s.desc}</p>
        </article>
      `).join("");
    }
    skillCatBtns.forEach(b => b.addEventListener("click", () => renderSkills(b.dataset.skillCat)));
    renderSkills("all");

    // 5. Product Sub-Tabs (3D / 2D / QA / MCP)
    const prodTabs = Array.from(el.querySelectorAll("[data-prod-tab]"));
    const prodPanes = Array.from(el.querySelectorAll("[data-prod-pane]"));
    prodTabs.forEach(btn => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.prodTab;
        prodTabs.forEach(t => t.classList.toggle("active", t.dataset.prodTab === k));
        prodPanes.forEach(p => p.classList.toggle("active", p.dataset.prodPane === k));
      });
    });

    // 2D Floorplan image switcher
    const fpBtns = Array.from(el.querySelectorAll("[data-fp-img]"));
    const fpTarget = el.querySelector("[data-fp-target]");
    const fpLabel = el.querySelector("[data-fp-label]");
    fpBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        fpBtns.forEach(b => b.classList.toggle("active", b === btn));
        if (fpTarget) {
          fpTarget.src = btn.dataset.fpImg;
          fpTarget.setAttribute("data-lightbox-img", btn.dataset.fpImg);
          fpTarget.setAttribute("data-lightbox-title", btn.dataset.fpCap);
        }
        if (fpLabel) fpLabel.textContent = btn.dataset.fpCap;
      });
    });

    // 4-Bucket Triage Explorer
    const triageBtns = Array.from(el.querySelectorAll("[data-triage-key]"));
    const triageDetail = el.querySelector("[data-triage-detail]");
    function renderTriage(key) {
      const b = TRIAGE_BUCKETS[key] || TRIAGE_BUCKETS.fast;
      triageBtns.forEach(btn => btn.classList.toggle("active", btn.dataset.triageKey === key));
      triageDetail.innerHTML = `
        <div class="triage-card-head">
          <span class="mono" style="color:var(--terracotta-hi);">${b.code}</span>
          <span class="phil-chip">${b.cost}</span>
        </div>
        <h4 class="serif-zh" style="font-size:19px;color:var(--paper);margin:8px 0 4px;">${b.title}</h4>
        <div class="mono" style="color:var(--stone);margin-bottom:10px;">${b.share}</div>
        <p style="font-size:13px;line-height:1.75;color:var(--ink-dark-2);margin-bottom:8px;"><strong>典型触发场景：</strong>${b.when}</p>
        <p style="font-size:13px;line-height:1.75;color:var(--ink-dark-2);margin-bottom:12px;"><strong>工程处置动作：</strong>${b.action}</p>
        <pre class="inspector-cmd">${b.diff}</pre>
      `;
    }
    triageBtns.forEach(b => b.addEventListener("click", () => renderTriage(b.dataset.triageKey)));
    renderTriage("fast");

    // 6. 3-Layer Context Memory Switcher
    const memBtns = Array.from(el.querySelectorAll("[data-mem-btn]"));
    const memBox = el.querySelector("[data-mem-detail]");
    function renderMem(key) {
      const m = MEMORY_LAYERS[key] || MEMORY_LAYERS.l1;
      memBtns.forEach(b => b.classList.toggle("active", b.dataset.memBtn === key));
      memBox.innerHTML = `
        <div class="mem-head">
          <div>
            <div class="mono" style="color:var(--terracotta-hi);">${m.code} · ${m.ttl}</div>
            <h4 class="serif-zh" style="font-size:21px;color:var(--paper);margin-top:4px;">${m.name}</h4>
          </div>
          <div class="mem-badge mono">${m.ratio}</div>
        </div>
        <p style="font-size:13.5px;line-height:1.8;color:var(--ink-dark-2);margin:12px 0 18px;">${m.desc}</p>
        <div class="mem-compare-grid">
          <div class="mem-col mem-col--before">
            <div class="mono" style="color:var(--stone);margin-bottom:10px;">BEFORE · 未治理膨胀上下文</div>
            ${m.before.map(x => `<div class="mem-row"><span>${x.k}</span><strong class="mono">${x.v}</strong></div>`).join("")}
          </div>
          <div class="mem-col mem-col--after">
            <div class="mono" style="color:var(--terracotta-hi);margin-bottom:10px;">AFTER · ${m.budget}</div>
            ${m.after.map(x => `<div class="mem-row"><span>${x.k}</span><strong class="mono" style="color:var(--terracotta-hi);">${x.v}</strong></div>`).join("")}
          </div>
        </div>
        <div class="mono" style="color:var(--stone);border-top:1px solid var(--rule-dark);padding-top:10px;margin-top:16px;">ENGINE: ${m.script}</div>
      `;
    }
    memBtns.forEach(b => b.addEventListener("click", () => renderMem(b.dataset.memBtn)));
    renderMem("l1");

    // 7. Evolution Stepper
    const evoBtns = Array.from(el.querySelectorAll("[data-evo-ver]"));
    const evoDetail = el.querySelector("[data-evo-detail]");
    function renderEvo(ver) {
      const d = EVOLUTION[ver] || EVOLUTION.v4;
      evoBtns.forEach(b => b.classList.toggle("active", b.dataset.evoVer === ver));
      evoDetail.innerHTML = `
        <div>
          <div class="mono" style="color:var(--terracotta-hi);margin-bottom:8px;">${d.ver}</div>
          <h3 class="serif-zh" style="font-size:22px;color:var(--paper);margin-bottom:10px;">${d.title}</h3>
          <p style="font-size:14px;line-height:1.8;color:var(--ink-dark-2);margin-bottom:14px;">${d.summary}</p>
          <ul class="scrolly-step-list">${d.bottlenecks.map(b => `<li>${b}</li>`).join("")}</ul>
        </div>
        <div style="display:flex;flex-direction:column;justify-content:space-between;gap:16px;">
          <div style="border-left:2px solid var(--terracotta-hi);padding-left:16px;">
            <div class="mono" style="color:var(--stone);margin-bottom:6px;">ARCHITECTURE SNAPSHOT</div>
            <h4 class="serif-zh" style="font-size:17px;color:var(--paper);margin-bottom:8px;">${d.snapshotTitle}</h4>
            <p style="font-size:13.5px;line-height:1.78;color:var(--ink-dark-2);">${d.snapshotBody}</p>
          </div>
          <div class="evo-metrics">
            ${d.metrics.map(m => `<div class="evo-metric-box"><div class="mv">${m.v}</div><div class="mk">${m.k}</div></div>`).join("")}
          </div>
        </div>
      `;
    }
    evoBtns.forEach(b => b.addEventListener("click", () => renderEvo(b.dataset.evoVer)));
    renderEvo("v4");
  }

  window.CecilAgentViz = { mount };
})();
