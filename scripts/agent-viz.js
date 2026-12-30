/* CECIL ZHAO V4.1 — Deep 8-Agent Architecture, Interactive Relay Simulator, ZXX Review Station V6, 2D/3D Previs & Quantified Context Deck
 * 5 Switchable Tabs:
 *   01. 实时协同拓扑 & 单集接力/异常闭环模拟器 (8-Agent SVG + Director Monitor Inspector + Golden/Exception Stepper)
 *   02. 8 大隔离 Agent 完整技术档案 × 6 大工程铁律 × 三轨引擎 × 24 Skills
 *   03. 自研工程产品台 (Live ZXX Review Station V6, Live 2D Blueprint Blocking Board, Live 3D Previs, 4-Bucket QA, 23 MCP Tools)
 *   04. 上下文防膨胀与三层记忆量化面板 (4 Anti-Bloat Bars + L1/L2/L3 Memory Visualizer)
 *   05. 系统演进史 (V1 → V2 → V4.1 黄金产线)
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
      summary: "Lite 快排雷 / Full 电影精写双档分流：先跑 0-Token audit_script.py 核算语速与 R1–R9 雷区，在 100% 冻结原声台词（SHA-256 账本）前提下输出 01B 实图大白话物理拓扑与 03B 场间连续性薄卡。",
      boundary: "严禁擅自篡改英文原声台词或核心剧情冲突；无实图支撑的细节必须标记待核验，绝不脑补。",
      failuresSolved: "消灭长对白超速爆 30s、跨集角色服装记忆断裂、时钟黑话空间错位与台词漏词。",
      input: "原始双语剧本 + 既有资产表",
      output: "EPxx_ledger.json（逐字原声账本）+ 01B_物理拓扑卡 + 03B_场间薄卡",
      gate: "原声逐字 SHA-256 冻结 · 超长台词自动拆 A/B 段 · 门态/禁入区结构化锁定",
      fourState: "STATUS: DONE | BLOCKED(01C_CONFLICT)",
      contract: { stage: "Stage 1", artifact: "EP14_ledger.json + 01B/03B", gate: "audit_script.py (0-Token)" },
      cmd: "python3 -B skills/0-zxx-script-doctor/scripts/audit_script.py --script EP14_raw.txt --out-dir ./audit",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills/blob/main/skills/0-zxx-script-doctor/SKILL.md"
    },
    {
      id: "a00",
      short: "A00 · LineProducer",
      zh: "制片排程与波次调度",
      sub: "zxx_a00 · 01-全流程总控 V2.2",
      tier: "STAGE 0 · ORCHESTRATOR",
      engine: "波次并发 <=3–4集 · 三账防重",
      kind: "normal",
      x: 218, y: 22, w: 164, h: 68,
      summary: "纯制片排程官：基于 7 目录标准维护全局排程台账（文件锁原子写盘），执行副作用三问审计后按「每波 <=3–4 集、1 Agent = 1 整集」派发，开波前串行预分配 used_recipes.json 与 <=4,608 B 导演包。",
      boundary: "严禁亲自撰写剧本、分镜提示词或参与艺术审美修改；仅在内容拍板与扣费/异常对账两类关口唤醒人类监制。",
      failuresSolved: "消灭多剧并发覆写台账、同波次风格撞款、重复提交扣费以及把正常排队误判为报错的假警报。",
      input: "剧目批次台账 + 锁定导演轨 + 实图门禁结果",
      output: "波次派工单 · used_recipes.json（读写分离锁）· 复合 SHA-256 防重核验",
      gate: "文件锁原子替换 · 副作用三问审计 · exitCode=3 正常排队自动异步轮询不打扰人类",
      fourState: "DONE | BLOCKED | BUDGET_STOP(resume_cursor) | PENDING_RECONCILE",
      contract: { protocol: "ZXX-Artifact-Handoff/v2.5", wave_size: "3-4 EPs parallel", dedup: "composite_dedup_sha256" },
      cmd: "python3 -B zxx_drama_bench/context_compiler.py --allocate-recipes --ep EP12-EP14",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills"
    },
    {
      id: "a03",
      short: "A03 · Asset Gate",
      zh: "前置美术与实图守门",
      sub: "zxx_a03 · --stage director",
      tier: "STAGE 2.5 · HARD GATE",
      engine: "手搓绝对优先 · 5 类冲突强拍板",
      kind: "normal",
      x: 410, y: 22, w: 168, h: 68,
      summary: "严格卡在 DP 与三轨导演动笔前的硬门禁：0-Token 增量扫盘跳过未变 PASS 图，执行 8 项视觉实核（has_face 实核、昼夜脏底、大白话物理方位+5 项反打镜像、服装/性别年龄真值锁与核心道具缺口）。",
      boundary: "遇 5 类一致性冲突（穿搭/性别年龄冲突、多套服选择、缺反打视角、修图改材质、道具缺失）严禁 AI 擅自拍板或降级 P1，必须置 PENDING_SIGNOFF 交用户拍板。",
      failuresSolved: "消灭机跑覆盖手搓图、带脸图混入普通图槽被拦截、无门实墙写推门穿帮与跨集串服。",
      input: "高清手搓人设/场景/道具实图 + 剧本场次表",
      output: "asset_audit_gate.json + 01B 纠偏单 + actual_costume_truth + rejected 禁用清单",
      gate: "P1 仅限纯亮度微调/边缘去杂物白名单 · 缺真值报 INCOMPLETE_TRUTH 严禁放行",
      fourState: "DONE(PASS/READY_WITH_P1) | BLOCKED(PENDING_SIGNOFF / INCOMPLETE_TRUTH / P0_ASSET_FAIL)",
      contract: { gate: "--stage director", priority: "handcrafted > auto", conflict_policy: "user_consistency_signoff" },
      cmd: "python3 -B skills/xiaoice-aigc-copilot/scripts/asset_image_auditor.py check-gate --stage director --episode EP14",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills"
    },
    {
      id: "dp",
      short: "DP · Visual & 2D/3D",
      zh: "风格定调与机位蓝图",
      sub: "zxx_dp · 02C + 2D/3D 预演",
      tier: "STAGE 2.5 · CINEMATOGRAPHY",
      engine: "母调 DNA + --dp-doc 禁词清零",
      kind: "flagship",
      x: 606, y: 22, w: 174, h: 68,
      summary: "独立前置摄影指导：整剧只定一次 <=1.5KB《02C 视觉风格卡》（首行锁死唯一导演轨 + 区分剧级母调与单集修辞），单集只出 <=2.5KB 机位蓝图 + 2D/3D 站位预演，交稿前强制过 qa_check --dp-doc 禁词清零。",
      boundary: "绝不写正文分镜、绝不数字符、绝不当第二个质检员；严禁违背 actual_costume_truth，未勘景外景必须写入末尾 unverified 声明位。",
      failuresSolved: "消灭跨集视觉跑偏、套模板打光黑脸、蓝图夹带毒词污染下游以及空间脑补越轴。",
      input: "EPxx_director_pack (<=4,608 B) + 01B 真值 + 2 张联系表 + 08 电影学切片",
      output: "02C_视觉风格卡.md (<=1.5KB) + EPxx_dp_blueprint.md (<=2.5KB) + 2D/3D 预演 JSON",
      gate: "qa_check.py --dp-doc 禁词 0 违规 · 180° 轴线 100% PASS · 强制 unverified 声明",
      fourState: "DONE | BLOCKED(missing_01B / dp_doc_violation)",
      contract: { lens_kit: ["28mm", "35mm", "50mm", "85mm"], dp_doc_gate: "PASS (0 toxic terms)", previs: "2D_Floorplan + 3D_JSON" },
      cmd: "python3 -B skills/1-zxx-director-oc/scripts/qa_check.py --dp-doc 05_分集提示词/EP14/EP14_dp_blueprint.md",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills"
    },
    {
      id: "a04",
      short: "A04 · 3-Track Dir",
      zh: "三轨主力短剧导演",
      sub: "OC V3.9 / Next V4.0 / Cut V1.2",
      tier: "STAGE 3 · FLAGSHIP CORE",
      engine: "单轮直写 + 1s 抽卡 + 读写分离",
      kind: "flagship",
      x: 808, y: 22, w: 174, h: 68,
      summary: "全剧锁一轨单轮直写整集：只吃 <=4,608 B 单入口导演包与 *_anchor.md 文字锚点卡（禁读百 KB 原始 JSON），严格只读 used_recipes.json 防并发竞态，交稿前跑对应轨 0-Token 真源脚本清零真 P0。",
      boundary: "绝不并发写入 used_recipes.json；Targeted Return 返修严守 scope/preserve 仅 edit_file 微修；发现共享上游根因立刻停手报 UPSTREAM_ROOT_CAUSE。",
      failuresSolved: "消灭 >26KB 堆叠喂料导致的注意力坍塌、并发写冲突、返修误伤已过审高光镜与小段时码尾差。",
      input: "EPxx_director_pack.md (<=4,608 B) + Top-5 经验卡 + EPxx_dp_blueprint + *_anchor.md",
      output: "逐段七栏 TXT / 物理双文档纯净正文 + segment_ip_map.json + 0-Token 机检报告",
      gate: "原声逐字冻结 · 零红眼/发光眼 · 弹性整秒 18–30s · 单段参考 <=8 · 返修必回流 03 --revision",
      fourState: "DONE | BLOCKED(UPSTREAM_ROOT_CAUSE / ENV_FAILURE) | BUDGET_STOP",
      contract: { tracks: ["1-zxx-director-oc", "zxx-director-next", "2-zxx-director-cut-v1"], capsule_bytes: "<=4608B", recipes_mode: "READ_ONLY" },
      cmd: "python3 -B skills/1-zxx-director-oc/scripts/qa_check.py --dir EP14/txt --duration auto --asset-gate asset_audit_gate.json",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills/blob/main/skills/1-zxx-director-oc/SKILL.md"
    },
    {
      id: "a05",
      short: "A05 · Surgical QA",
      zh: "独立盲审与外科微修",
      sub: "zxx_a05 · 03 独立质检 V4.9",
      tier: "STAGE 4 · ISOLATED QA",
      engine: "写审隔离 + 9类<85封顶 + One-Pass",
      kind: "normal",
      x: 360, y: 144, w: 196, h: 68,
      summary: "独立于创作的影视导演级三轨自适应终检官：只吃 <=2,560 B 质检包，执行三支柱评分（45+20+35+Bonus 0–3）、9 类实片 <85 硬封顶与五大脚本盲区肉眼必查；85–89.9 分直接签发 PASS_WITH_PATCH 精准补丁放行。",
      boundary: "绝不拿形式琐事和报告字数卡流程；绝不 read_file 百 KB 源码；工具缺输入报 environment_failure 时直接 BLOCKED 绝不捏造评分。",
      failuresSolved: "消灭运动员兼裁判的确认偏误、反复二轮全审拖慢排程、以及绕过复检直接重投导致的二次翻车。",
      input: "待审提示词 + EPxx_qc_pack.md (<=2,560 B) + 2 张联系表 + prev_adopted_frame",
      output: "One-Pass 评分卡 + PASS/PASS_WITH_PATCH/FIX 结论 + scope/preserve/rejected 精准 Diff",
      gate: "五大盲区必查 · 9 类 <85 硬封顶 · 成片返修强制 --revision + prev_adopted_frame 闭环",
      fourState: "DONE(PASS / PASS_WITH_PATCH / FIX) | BLOCKED(ENV_FAILURE)",
      contract: { verdict: "PASS | PASS_WITH_PATCH | FIX", qc_pack_cap: "<=2560B", targeted_return: ["scope", "preserve", "rejected"] },
      cmd: "python3 -B skills/03-短剧独立导演质检/scripts/v3_scorecard.py evaluate --one-pass --revision",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills"
    },
    {
      id: "expert",
      short: "EXPERT · L3",
      zh: "疑难调度专项会诊",
      sub: "zxx_expert · 5% 极限镜头",
      tier: "STAGE L3 · ON-DEMAND",
      engine: "08 电影学 + 42部病例 + Blender",
      kind: "normal",
      x: 606, y: 144, w: 174, h: 68,
      summary: "平时零激活开销，仅在多人高密群戏、窄空间穿模死结、返修停滞（Stall）或抽帧分诊为疑难 PROMPT_PATCH_ONLY 时激活；调用电影学智库、42 部病例库与 Blender 灰模实测输出最小 Diff 处方。",
      boundary: "日常 R1/R2 集绝不常规调用；严禁推翻未受损镜号，严禁向模型正文带入片名/导演名/器材词；遇共享根因必须输出 root_cause_invalidation。",
      failuresSolved: "攻克水下人鱼动作、窄空间多人穿模、连续返修死循环，并防止局部补丁掩盖全局上游错误。",
      input: "疑难段 TXT + context_slice + dp_blueprint + triage_report 帧图",
      output: "最小 edit_file Diff + scope/preserve + 邻镜接点影响面 + root_cause_invalidation",
      gate: "按需触发零常驻消耗 · 必须核查前后邻镜接点 · 支持上游根因作废回溯",
      fourState: "DONE(minimal_diff) | BLOCKED(root_cause_invalidation)",
      contract: { trigger: "L3_STALL_OR_COMPLEX_ONLY", output_fields: ["scope", "preserve", "neighbor_impact", "root_cause_invalidation"] },
      cmd: "python3 -B skills/zxx-drama-casebook/scripts/search_cases.py --query \"跨轴\" --capsule",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills"
    },
    {
      id: "a07",
      short: "A07 · Fast Video",
      zh: "幂等批投与 1080p 归档",
      sub: "zxx_a07 · Fast Video V2.5",
      tier: "STAGE 5 · L1 AUTOMATION",
      engine: "CDP 心跳锁 + 三账防重 + 人工红线",
      kind: "normal",
      x: 20, y: 262, w: 220, h: 68,
      summary: "承担三轨兼容批量编译、投前审查、授权连发与 12 路 1080p Range 断点归档；本机 Chrome CDP 绝对优先（共享 OS 心跳锁 cdp_browser.lock），自动完成 ftyp + ffprobe 验收并联动抽帧分诊。",
      boundary: "未获明确提交指令一律止步 Dry-Run；涉及【视频1】参考视频必须每次人工单独确认并显式传 --confirm-video-ref；状态不明记 PENDING_RECONCILE 绝不盲目二次点击。",
      failuresSolved: "消灭误扣费、陈旧图错投（P0-8B）、参考超载 >10、480p 静默降级与双层目录套娃。",
      input: "A05 放行提示词 + segment_ip_map.json + asset_audit_gate.json",
      output: "batch_receipts.json（WFId 台账）+ 07_成片归档/1080p超分/ + ffprobe 验收",
      gate: "Draft-First · --confirm-video-ref 人工红线 · >8 预警/>10 阻断 · P0-8B 陈旧图拦停",
      fourState: "DONE | DONE(async_queued:exit3) | PENDING_RECONCILE(exit2) | BUDGET_STOP | BLOCKED",
      contract: { lock: "cdp_browser.lock (heartbeat)", dedup: "composite_dedup_sha256", video_ref_gate: "--confirm-video-ref" },
      cmd: "python3 -B skills/3-zxx-xiaoice-fast-video/scripts/xiaoice_oneclick.py --dir EP14 --duration auto --dry-run",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-production-workflow"
    },
    {
      id: "fastcut",
      short: "FASTCUT · Post & Studio",
      zh: "审片快剪与达芬奇多轨",
      sub: "zxx_fastcut · 审片台 V6 + 6 MCP",
      tier: "STAGE 6 · STANDALONE POST",
      engine: "1集=1代理 · 原片只读 · 审片台直连",
      kind: "normal",
      x: 742, y: 262, w: 240, h: 68,
      summary: "独立于 A00–A07 编制的离线快剪执行代理（1 集=1 代理并行）：0-Token 扫盘解码 + 4 步成片理解 + 6–8dB 词级闪避 BGM + V1/V2/A1–A3 达芬奇多轨导出，并与 ZXX 审片台 V6 的 6 大 MCP 工具双向联动。",
      boundary: "原片目录绝对只读（所有中间产物隔离在 _fastcut/）；不越权调用收费生视频平台；最多返修 2 轮即按标准终止态止损上抛。",
      failuresSolved: "消灭误砍原声字头字尾、接点黑帧跳变、盲目重抽烧算力与手动建达芬奇多轨低效。",
      input: "1080p 超分单集散片 + 冻结台词账本 + ZXX 审片台实时批注",
      output: "终版/纯净版预览成片 + joins_qc.jpg（0 黑帧）+ .fcpxml / .otio / .edl / .srt",
      gate: "1080x1920 24fps CFR 0 黑帧 · joins_qc.jpg 目视终检 · Draft-First 转交工单",
      fourState: "DONE | BUDGET_STOP(2轮上限) | BLOCKED(REGEN_REQUIRED)",
      contract: { mcp_tools: ["studio_get_state", "studio_get_clip_context", "studio_apply_ops", "studio_undo", "studio_fast_preview", "studio_escalate_handoff"] },
      cmd: "python3 -B plugins/zxx-ffmpeg-fastcut/scripts/render_preview.py EP14/_fastcut/cut_plan.json",
      repoUrl: "https://github.com/zhaoxiaoxi0917-spec/ai-drama-production-workflow"
    },
    {
      id: "l0-gate",
      short: "L0 · Deterministic Engine",
      zh: "0-Token 确定性底座 × Harness² 三层记忆 × 23 MCP 工具",
      sub: "130 确定性脚本 · 41 测试集 · context_compiler (<=4.5KB) · draw_experience (1s) · 17 Studio + 6 Review MCP",
      tier: "L0 · 0-TOKEN DETERMINISTIC LAYER",
      engine: "CODEX × ANTIGRAVITY 全栈工程底座",
      kind: "l0",
      x: 20, y: 374, w: 962, h: 66,
      summary: "把一切可确定性计算的规则、字节切片、2D/3D 几何轴线校验、经验抽卡、三账 SHA-256 查重与 23 个 JSON-RPC MCP 工具（17 制片工作台 + 6 审片台）全部下沉到 L0 零 Token 层。",
      boundary: "绝不靠大模型口头拼哈希、数字符或记忆 60 条细则；脚本环境异常返回 checks_executed=0 时强阻断上游。",
      failuresSolved: "彻底根除模型幻觉漏检、长上下文注意力坍塌与重复返工成本失控。",
      input: "任意剧本 / 实图拓扑 / 2D-3D 坐标 / 提示词 / 成片视频 / 审片批注",
      output: "200ms 精确行号门禁 + <=4.5KB 胶囊 + Top-5 实片避坑卡 + MCP 原子事务",
      gate: "41 份自动化回归测试集 · 50 条实片经验（28 条抽帧验证）· 离线四步 Dreaming",
      fourState: "EXIT 0 (PASS) | EXIT 1 (P0_FAIL) | EXIT 2 (RECONCILE) | EXIT 3 (ASYNC_QUEUE)",
      contract: { scripts: "121 Python + 9 Node", test_suites: 41, mcp_tools: "17 Studio + 6 Review", services: 19 },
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
    all: { label: "全链路总览 (10 节点)", activeNodes: NODES.map(n => n.id), defaultSelect: "a05" },
    previs: { label: "前置门禁与 2D/3D 定调", activeNodes: ["script-doc", "a00", "a03", "dp", "a04", "l0-gate"], defaultSelect: "dp" },
    director: { label: "三轨创作与独立盲审", activeNodes: ["dp", "a04", "a05", "expert", "l0-gate"], defaultSelect: "a05" },
    post: { label: "幂等批投与审片快剪", activeNodes: ["a05", "a07", "fastcut", "l0-gate"], defaultSelect: "fastcut" }
  };

  /* Interactive Single-Episode Relay & Exception Recovery Simulator */
  const RELAY_SCENARIOS = {
    golden: {
      title: "模式 A · 标准黄金流（《我的乞丐丈夫》EP14 实测全绿通关）",
      steps: [
        { node: "script-doc", status: "DONE", badge: "STAGE 1", title: "原声冻结与雷区排雷", detail: "EP14_raw.txt 0-Token 冻结 16 条英文原声（含 L08 {Watch her feet.} 与 L16 OS），生成 EP14_ledger.json（SHA-256 锁定）。", artifact: "EP14_ledger.json (72 words) · 01B/03B 薄卡" },
        { node: "a00", status: "DONE", badge: "STAGE 0", title: "波次排程与单入口编译", detail: "zxx_a00 持文件锁排入 Wave 1（EP12–14 并发），串行运行 Context Compiler 预分配 used_recipes.json，生成 3,762 B 导演喂料包。", artifact: "EP14_director_pack.md (3,762 B <= 4,608 B)" },
        { node: "a03", status: "DONE", badge: "GATE PASS", title: "实图守门与服装真值锁", detail: "核验手搓人设（Serena 掌伤染血战甲、Darian 护腕破裂、海兽）与无气泡广场新制底图，签发 --stage director 放行。", artifact: "asset_audit_gate.json (FULL_PASS · has_face→IP)" },
        { node: "dp", status: "DONE", badge: "2D+02C", title: "蓝图定调与 2D 站位反推", detail: "zxx_dp 锁死 180° 轴线与 3.4m 尾鳍蹬壁安全窗（>=2.4s），产出 EP14_dp_blueprint.md 并过 qa_check --dp-doc 禁词 0 告警。", artifact: "EP14-S04_anchor.md · --dp-doc PASS" },
        { node: "a04", status: "DONE", badge: "ONE-SHOT", title: "1s 抽卡单轮直写 6 段", detail: "zxx_a04 只读配方与 3,762 B 胶囊，1 秒 0-Token 抽取 Top-5 人鱼物理经验卡，单轮直写 EP14-S01..S06 七栏 TXT，qa_check P0=0。", artifact: "EP14-S01..S06.txt · qa_check 6/6 P0=0" },
        { node: "a05", status: "DONE", badge: "98.5 S+", title: "写审隔离 One-Pass 终检", detail: "zxx_a05 仅吃 1,849 B 质检包盲审五大盲区与 9 类 <85 封顶：EP14-S04 尾鳍蹬壁获 98.5 S+ (+2 Bonus)，EP14-S06 获 97.0 S+。", artifact: "Wave1 均分 95.53 · EP14-S04 98.5 S+" },
        { node: "a07", status: "DONE", badge: "1080P", title: "复合哈希防重与 1080p 归档", detail: "经复合 SHA-256 三账核对无重复扣费，本机 Chrome CDP 并发锁投产，12 路 HTTP Range 下载 6 段 1080p 成片并通过 ffprobe。", artifact: "EP14-S01..S06.mp4 (1080×1922 · ffprobe OK)" },
        { node: "fastcut", status: "DONE", badge: "V1+A1-A3", title: "审片台复核与达芬奇导出", detail: "zxx_fastcut 在只读隔离区 _fastcut/ 完成 4 步理解、词级闪避 BGM 与多轨 FCPXML/SRT 导出，joins_qc.jpg 0 黑帧验收。", artifact: "EP14_timeline.fcpxml · joins_qc 0 黑帧" }
      ]
    },
    exception: {
      title: "模式 B · 真实异常拦截与 Targeted Return 外科返修闭环",
      steps: [
        { node: "a03", status: "BLOCKED", badge: "PENDING_SIGNOFF", title: "A03 拦截穿搭/底图冲突交人类拍板", detail: "检测到 EP14-1 合门前原广场图提前露出映影气泡 + 某角色多套服装歧义，zxx_a03 严禁擅改或降级 P1，立刻挂 BLOCKED 呈对比表等用户拍板。", artifact: "consistency_audit_status: PENDING_SIGNOFF → 用户确认新制无气泡底图" },
        { node: "a05", status: "PATCH", badge: "PASS_WITH_PATCH", title: "A05 命中盲区签发精准外科补丁", detail: "某段初稿 88.5 分（非致命 P1 微瑕），zxx_a05 绝不打回重审，直接签发 PASS_WITH_PATCH 并输出结构化 scope / preserve / rejected 三清单。", artifact: "scope:[镜06] · preserve:[镜01-05,镜07] · 2行 edit_file Diff" },
        { node: "fastcut", status: "HANDOFF", badge: "审片台 MCP", title: "ZXX 审片台 V6 实时批注回流", detail: "导演在审片台边看 1080p 成片边拖出 ROI 红框打点批注，一键调用 studio_escalate_handoff 打包 Targeted Return 工单（Draft-First 零扣费）。", artifact: "zxx_ai_inbox.json · roi_box + prev_adopted_frame" },
        { node: "a04", status: "DONE", badge: "SURGICAL FIX", title: "A04 严守 preserve 微修不扩散", detail: "zxx_a04 锁定上段真实采用尾帧 prev_adopted_frame，仅用 edit_file 修改 scope 指定镜号并重验相邻切点接戏，零触碰已过审高光镜。", artifact: "edit_file minimal diff · qa_check P0=0" },
        { node: "a05", status: "DONE", badge: "--REVISION", title: "强制回流 03 --revision 复检闭环", detail: "产线铁律禁止绕过质检直接重投：改稿强制回流 zxx_a05 执行 v3_scorecard.py --revision 复核实片尾帧与补丁清零后方予放行。", artifact: "v3_scorecard --revision: FULL_PASS (97.5 S+)" },
        { node: "expert", status: "ESCALATE", badge: "L3 根因作废", title: "2 轮停滞升级 Expert 根因逃生口", detail: "若局部返修 2 轮仍 Stall 或暴露共享上游根因（如全集服装真值/门连通错），激活 zxx_expert 输出最小 Diff + root_cause_invalidation 回溯上游。", artifact: "root_cause_invalidation: 回溯 A03 修正后全链防污染" }
      ]
    }
  };

  const AGENT_DOSSIERS = [
    {
      id: "a00", code: "zxx_a00", group: "orch", name: "制片排程与队列调度官", en: "Line Producer & Wave Orchestrator",
      tier: "STAGE 0 · ORCHESTRATOR",
      boundary: "纯排程与资源调度官，严禁亲自写剧本、改分镜或参与审美干预；仅在内容一致性拍板或异常对账/扣费授权两类关口唤醒人类监制。",
      failures: "根治多剧并发无锁覆写台账、同波次镜头风格撞款、盲目重复提交扣费、以及把云端正常排队（exitCode=3）误报为事故。",
      ioBudget: "维护 global_production_queue.json（文件锁原子写盘）· 开波前串行分配 used_recipes.json 与 <=4,608 B 导演包 · 每波 <=3–4 集并发。",
      gate: "副作用三问审计 · 三账合一复合 SHA-256 防重 · 【视频1】强制人工 --confirm-video-ref · 统一四态回传。",
      tools: ["01-全流程总控 V2.2", "zxx_queue_dedup.py", "context_compiler.py", "cdp_browser.lock"]
    },
    {
      id: "a03", code: "zxx_a03", group: "orch", name: "前置美术与实图守门员", en: "Pre-Director Asset & Continuity Gate",
      tier: "STAGE 2.5 · HARD GATE",
      boundary: "卡死在 DP 与三轨导演动笔前；遇 5 类一致性冲突严禁 AI 擅自决定或降级标 P1，必须置 PENDING_SIGNOFF 交人类拍板固化。",
      failures: "根治机跑图覆盖手搓图、含人脸图混入普通图槽触发拦截、无门实墙穿模、配角性别/年龄与实图不符、跨集串服。",
      ioBudget: "0-Token 增量扫描哈希未变 PASS 图 100% 跳过 · 只读联系表与高危原图 · 落盘 asset_audit_gate.json + 紧凑 01B。",
      gate: "P1 严格白名单（仅纯亮度微调/边缘去杂物）· 缺拓扑或服装真值强报 INCOMPLETE_TRUTH 禁签 FULL_PASS。",
      tools: ["xiaoice-aigc-copilot", "asset_image_auditor.py", "asset_fix_pipeline.py", "user_consistency_signoff"]
    },
    {
      id: "dp", code: "zxx_dp", group: "creative", name: "视觉风格与镜头创意总监", en: "Visual Creative Director & DP",
      tier: "STAGE 2.5 · CINEMATOGRAPHY",
      boundary: "唯一使命是拉高成片审美天花板与物理空间确定性；绝不写正文分镜、绝不数字符、绝不当第二个质检员。",
      failures: "根治跨集影调漂移、机械套固定打光模板导致暗调黑脸、蓝图夹带毒词污染下游、以及脑补未勘景外景。",
      ioBudget: "整剧只定 1 次 <=1.5KB《02C 风格卡》· 单集只出 <=2.5KB 蓝图 · 消费 <=4,608 B 导演包 · 08 智库切片 <=2,400 B。",
      gate: "交稿前必过 qa_check.py --dp-doc 禁词清零 · 强制末尾 unverified 声明位 · 2D 站位图 180° 轴线校验。",
      tools: ["02C_视觉风格卡", "make_floorplan.py", "zxx-3d-previs-lite", "qa_check.py --dp-doc"]
    },
    {
      id: "a04", code: "zxx_a04", group: "creative", name: "三轨主力短剧执行导演", en: "3-Track Flagship Drama Director",
      tier: "STAGE 3 · FLAGSHIP CORE",
      boundary: "全剧锁一轨禁混切；并发写稿时对 used_recipes.json 严格只读；返修严守 scope/preserve 仅微修，遇上游根因立刻停手报 UPSTREAM_ROOT_CAUSE。",
      failures: "根治 >26KB 零散堆叠喂料致注意力塌方、并发写竞态、非整秒时码尾差致尾帧乱补、返修扩散破坏已过审镜头。",
      ioBudget: "直吃 <=4,608 B 导演喂料包 + *_anchor.md 文字锚点卡（禁读百 KB 原始 JSON）· 1s 0-Token 抽卡 Top-5。",
      gate: "弹性整秒 18–30s · 原声逐字冻结 · 零红眼/发光眼/直拍微距 UI · 单段参考 <=8 · 返修必回流 03 --revision。",
      tools: ["1-zxx-director-oc V3.9", "zxx-director-next V4.0", "2-zxx-director-cut-v1", "draw_experience.py"]
    },
    {
      id: "a05", code: "zxx_a05", group: "qa", name: "三轨自适应独立盲审官", en: "Isolated One-Pass Surgical QA",
      tier: "STAGE 4 · ISOLATED QA",
      boundary: "写审物理隔离上下文；绝不拿形式琐事和字数反复卡流程；绝不读百 KB 源码；脚本环境失败报 BLOCKED 绝不捏造分数。",
      failures: "根治自写自审确认偏误、2 万字论文式慢审、以及高密水池群戏/站桩 >10s/漏绑 IP 等 9 类现代实片硬伤漏网。",
      ioBudget: "只吃 <=2,560 B 质检核查包 + 2 张联系表（争议单抽 <=2 张原图）· 默认 3 集合审 + One-Pass 外科微修。",
      gate: "三支柱 45+20+35+Bonus(0–3) · 9 类 <85 硬封顶 · 85–89.9 直放 PASS_WITH_PATCH · 返修强核 prev_adopted_frame。",
      tools: ["03-短剧独立导演质检 V4.9", "v3_scorecard.py --one-pass", "--revision 闭环", "Targeted Return Diff"]
    },
    {
      id: "expert", code: "zxx_expert", group: "qa", name: "复杂调度与疑难会诊导演", en: "L3 On-Demand Specialist Director",
      tier: "STAGE L3 · ON-DEMAND (5%)",
      boundary: "仅在多人高密群戏、窄空间穿模死结或返修 2 轮 Stall 时按需激活，日常 R1/R2 绝不调用；严禁推翻未受损镜号或泄入片名/器材词。",
      failures: "攻克极端物理/光学死结、打破返修死循环，并以 root_cause_invalidation 防止局部补丁掩盖全局上游真值错误。",
      ioBudget: "输入最小化：仅读疑难段 TXT + context_slice + dp_blueprint + 关联 triage 帧图，按需切片调用智库与病例胶囊（<=300 B）。",
      gate: "强制输出 scope/preserve + 邻镜接点影响面 + root_cause_invalidation 上游作废标记。",
      tools: ["08-电影学研究 read_research.py", "zxx-drama-casebook", "zxx-blender-previs", "draw_experience.py"]
    },
    {
      id: "a07", code: "zxx_a07", group: "delivery", name: "幂等批投与 1080p 归档官", en: "Idempotent Producer & 1080p Archiver",
      tier: "STAGE 5 · L1 AUTOMATION",
      boundary: "未获明确提交指令一律止步 Dry-Run；涉及【视频1】必须每次人工同意并显式传 --confirm-video-ref；本机 Chrome CDP 绝对优先严禁私切未登录浏览器。",
      failures: "根治误扣费、重复提交、拿修图前陈旧云端图提交（P0-8B）、参考超载 >10、480p 静默降级与套娃归档路径。",
      ioBudget: "全剧只查一次库缓存 · 原生自动识别七栏/Next/五段式 · 12 路并发 HTTP Range 断点续传至 07_成片归档/1080p超分/。",
      gate: "复合 SHA-256 三账防重 · cdp_browser.lock 心跳锁 · ftyp+ffprobe 严格 1080p · 退出码 0/2/3 精确映射四态。",
      tools: ["3-zxx-xiaoice-fast-video V2.5", "fast_batch_compiler.py", "preflight_audit.py", "cdp_xiaoice_download.mjs"]
    },
    {
      id: "fastcut", code: "zxx_fastcut", group: "delivery", name: "独立快剪与审片台协同代理", en: "Standalone Fastcut & Review Studio Agent",
      tier: "STAGE 6 · POST & MCP STUDIO",
      boundary: "独立于 A00–A07 编制，1 集=1 代理并行；原片目录绝对只读（产物隔离在 _fastcut/）；绝不越权收费生视频，最多返修 2 轮止损。",
      failures: "根治误砍台词字头字尾、接点黑帧/错位、花哨转场毁戏感、以及能 0 元剪辑救却盲目重抽烧算力。",
      ioBudget: "0-Token 扫盘复用 whisper_cache.json · 联系表 <=3 张 · 词级闪避 BGM 6–8 dB · 一键出终版 + 无字纯净版。",
      gate: "1080x1920 24fps CFR 0 黑帧 · joins_qc.jpg 目视终检 · 与 ZXX 审片台 V6 6 大 MCP 工具实时 SSE 联动。",
      tools: ["zxx-ffmpeg-fastcut", "studio_server.py V6", "zxx_studio_mcp.py (6 Tools)", "export_otio.py → DaVinci"]
    }
  ];

  const AGENT_LAWS = [
    { no: "LAW 01", title: "写审物理隔离", desc: "A04 写稿与 A05 盲审彻底拆分为独立上下文窗口，杜绝“运动员兼裁判”的自我合理化盲区。" },
    { no: "LAW 02", title: "读写分离防竞态", desc: "开波前由 A00/DP 串行预分配 used_recipes.json，并发 A04 严格只读，彻底消灭多集并行写冲突。" },
    { no: "LAW 03", title: "字节硬控抗塌方", desc: "单入口 Context Compiler 硬控导演包 <=4,608 B、质检包 <=2,560 B、病例胶囊 <=300 B，不靠暴力截尾。" },
    { no: "LAW 04", title: "四态终止防死循环", desc: "全线统一 DONE / BLOCKED / BUDGET_STOP / PENDING_RECONCILE；环境故障与正常排队精确分流，绝不盲重试。" },
    { no: "LAW 05", title: "Draft-First 零误扣", desc: "收费平台默认 dry_run + 三账复合 SHA-256 防重 + 【视频1】每次人工显式 --confirm-video-ref 授权。" },
    { no: "LAW 06", title: "Targeted Return 外科返修", desc: "审片台与 A05 强制携带 scope / preserve / rejected 与 prev_adopted_frame，绝不因修 1 镜毁掉整集高光。" }
  ];

  const TRACKS = {
    oc: {
      code: "TRACK A · 主力默认轨",
      name: "1-zxx-director-oc（V3.9 七栏主力轨）",
      bestFor: "高密对白连集量产 · 电影质感剧集 · 如《一生相隔》《我的乞丐丈夫》实战全集",
      architecture: "全局视觉基调（机身/镜头/胶片/实景光源）+ 逐段七栏表（场景 / 人设 / 道具 / 站位 / 摄影与灯光 / 精准时间码与表演 / 硬性生成约束）",
      metrics: ["qa_check.py V3.9 毫秒级硬检", "全剧锁一轨防串风", "22–30s 严格整秒弹性段长", "2D/3D 预演坐标直驱"],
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
    { cat: "core", code: "S01", name: "01-短剧全流程制作总控 V2.2", scripts: "9 脚本 · 8 单测", desc: "波次并发协议、副作用三问、跨轨 parity 校验与三账合一调度状态机" },
    { cat: "core", code: "S02", name: "0-zxx-script-doctor V2.5", scripts: "6 脚本 · 2 单测", desc: "0-Token 剧本排雷、原声冻结、01B 实图物理拓扑与 03B 薄卡" },
    { cat: "previs", code: "S03", name: "xiaoice-aigc-copilot", scripts: "11 脚本 · 5 单测", desc: "--stage director 实图门禁、手搓优先校验与静态补修闭环" },
    { cat: "previs", code: "S04", name: "zxx-3d-previs-lite V2.0", scripts: "3 脚本 · 2 单测", desc: "~30 Token 注册 685KB 离线 Three.js 3D 光学预演器 + JSON 反写" },
    { cat: "previs", code: "S05", name: "zxx-blender-previs V1.0", scripts: "4 脚本 · 1 单测", desc: "高精度白模空间、真实传感器景深与 180° 轴线几何实测" },
    { cat: "director", code: "S06", name: "1-zxx-director-oc V3.9", scripts: "8 脚本 · 5 单测", desc: "主力七栏导演轨：五定锚、整集拆镜、2D 站位板与 qa_check 硬检" },
    { cat: "director", code: "S07", name: "zxx-director-next V4.0", scripts: "5 脚本 · 3 单测", desc: "电影级纯净正文物理双文档导演轨（A 级 8 红线 × B 级自由区）" },
    { cat: "director", code: "S08", name: "2-zxx-director-cut-v1 V1.2", scripts: "6 脚本 · 3 单测", desc: "五段式直写 + 可选 Director IR 确定性编译与实图门禁审计" },
    { cat: "director", code: "S09", name: "14-专业影视自由导演", scripts: "2 脚本 · 1 单测", desc: "摆脱竖屏模板，面向 16:9 电影短片、TVC、MV 与预告片自由调度" },
    { cat: "qa", code: "S10", name: "03-短剧独立导演质检 V4.9", scripts: "7 脚本 · 3 单测", desc: "三轨自适应 One-Pass 外科盲审、9 类 <85 硬封顶与 Bonus 机制" },
    { cat: "qa", code: "S11", name: "zxx-harness2-optimizer V2.1", scripts: "9 脚本 · 2 单测", desc: "1 秒 0-Token 经验抽卡 + 离线四步 Dreaming + 沙盒同题双盲考场" },
    { cat: "qa", code: "S12", name: "zxx-drama-casebook V1.1", scripts: "3 脚本 · 42+ 剧", desc: "42+ 部实战病例与 23 份拉片诊断，<=300B 胶囊摘要极速检索" },
    { cat: "post", code: "S13", name: "3-zxx-xiaoice-fast-video V2.5", scripts: "14 脚本 · 2 单测", desc: "复合 SHA-256 三账防重、CDP 心跳锁连发与 12 路 1080p 断点归档" },
    { cat: "post", code: "S14", name: "zxx-clip-frame-triage & t2v-review", scripts: "9 脚本 · 2 单测", desc: "FFmpeg 自动联系表抽帧 + 精确时码定位 + 4 桶成本分诊胶囊派发" },
    { cat: "post", code: "S15", name: "zxx-ffmpeg-fastcut & ZXX 审片台 V6", scripts: "18 脚本 · 6 MCP", desc: "审片台 V6 实时批注、词级闪避 BGM、0 黑帧快剪与达芬奇多轨导出" },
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
      diff: "- trim_end: 00:00:26:00 (624f)\n+ trim_end: 00:00:25:14 (614f)  # 0元裁净尾帧微漂\n+ ffmpeg_vf: scale=iw*1.06:-1,crop=1080:1920:32:18"
    },
    verify: {
      code: "BUCKET 02 · VERIFY_OR_PUSHBACK",
      title: "30 秒核实沟通（附实图/首尾帧证据）",
      cost: "￥0 算力 · 30 秒证据对照",
      share: "拦截 ~20% 误判返工",
      when: "审片怀疑背景反光、门窗光位、服饰细节或接戏方向异常，经对照 01B 实图拓扑与 prev_adopted_frame 实为物理真实连贯。",
      action: "自动打包首尾帧联系表 + 01B 物理拓扑锚点作为客观证据说明，建议保留避免破坏前后段连续性。",
      diff: "# VERIFY_OR_PUSHBACK\nstatus: NO_CHANGE_RECOMMENDED\nevidence: EP14-S06_f364 matches 01B_topology & hand_scar_truth"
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
      title: "5 秒局部补拍 / Targeted Return 最小 Diff",
      cost: "精准局部 GPU · 绝不推倒整段",
      share: "仅 ~20% 真正进入定向补拍",
      when: "核心表演力度不足、动作接触穿模或需单镜光比加紧（如 ZXX 审片台打点批注并打包 studio_escalate_handoff 工单）。",
      action: "锁定 prev_adopted_frame 与原声逐字账本，只向所锁导演轨下发 scope / preserve / rejected 三清单最小 Diff，改后强制回流 03 --revision 复检。",
      diff: "  [preserve]: 镜01-05 & 镜07 胜利剪影 / 冻结原声 {Watch her feet.}\n- [scope: 镜06]: 中景直刺\n+ [scope: 镜06]: 中近景斜俯抓拍，冷光柱精准打亮新战戟珊瑚粉纹路"
    }
  };

  const MEMORY_LAYERS = {
    l1: {
      code: "LAYER 01 · WORKING MEMORY",
      name: "短期态：单入口集段编译胶囊与场间薄卡",
      ttl: "单集 / 单波次（波次结束即归档，零污染下一波）",
      budget: "Director Pack <= 4,608 B · QC Pack <= 2,560 B",
      ratio: "53 KB 脏上下文 → 3.7 KB（EP14 实测压缩 93%）",
      script: "context_compiler.py（优先级配额拼装 + used_recipes 读写分离锁）",
      desc: "彻底告别把整本 28KB 原剧本、14 轮历史返修废话和全量资产表灌进对话的做法。以《我的乞丐丈夫》EP14 为例，<code>context_compiler.py</code> 编译出的 <code>EP14_director_pack.md</code> 仅 <strong>3,762 B</strong>，<code>EP14_qc_pack.md</code> 仅 <strong>1,849 B</strong>。",
      before: [
        { k: "全量原始剧本 + 备注", v: "28.4 KB" },
        { k: "多轮修改对话历史", v: "18.8 KB" },
        { k: "未裁剪全剧资产大表", v: "6.2 KB" }
      ],
      after: [
        { k: "EP14_director_pack.md（实测）", v: "3.7 KB" },
        { k: "EP14_qc_pack.md（独立盲审包）", v: "1.8 KB" },
        { k: "EP14-S04_anchor.md（2D 坐标卡）", v: "1.7 KB" }
      ]
    },
    l2: {
      code: "LAYER 02 · ACTIVE MEMORY",
      name: "活跃态：1 秒 0-Token 实战经验抽卡",
      ttl: "跨剧常驻 · 仅抽取 ACTIVE Top-5",
      budget: "<= 1.8 KB / 次 · 耗时 < 1 秒 · 0 LLM Token",
      ratio: "36 KB 全库（50 条实片经验）→ 1.6 KB Top-5（压缩 95%）",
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
      desc: "防止经验库越积越胖变“规则垃圾场”：离线运行四步 Dreaming——<code>Orient</code>（哈希门控零变更秒退）→ <code>Gather</code>（零重复 ID、规范标签、删除传播检查）→ <code>Consolidate</code>（重复 &gt;=3 次坑点升格下沉为 <code>qa_*.py</code>）→ <code>Prune</code>（原子写盘 + 沙盒同题双盲验收）。",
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
      snapshotBody: "过度僵化的固定胶片壳与长篇论文式质检报告反而束缚了不同题材的光学美学，直接催生了第三/四代「三轨平级 + 轻胶囊 + 审片台闭环」重构。"
    },
    v4: {
      ver: "GENERATION 04 · 2026.12 最新黄金产线（V4.1 闭环版）",
      title: "8 隔离 Agent × ZXX 审片台 V6 × 2D/3D 预演 × Harness² 三层记忆",
      summary: "将 Codex 确定性底座与 Antigravity 多代理编排彻底融合并完成前端工具产品化：打造 ZXX 审片台 V6（33 API + 6 MCP 实时批注回流 Targeted Return）、暗房蓝图 2D 站位板、~30 Token 3D 光学预演器、<=4.5KB 单入口胶囊与 8 大严格边界子代理。",
      bottlenecks: [
        "8 大 Agent 职责与禁区彻底硬化：四态终止契约、used_recipes 读写分离锁、A03 五类冲突强拍板、A05 9 类 <85 硬封顶与 --revision 强制闭环。",
        "真实最新代表作验证：《我的乞丐丈夫》EP14-S04 尾鳍蹬壁获 98.5 S+、EP15-S04 获 99.5 S+（28/28 真 P0=0）；《一生相隔》EP07–10 全 19 段 3D 预演均分 96.22。",
        "端到端可视化闭环：ZXX 审片台 V6（视频×剧本×提示词×手搓资产同步高亮 + ROI 红框）直连 AI 外科微修与达芬奇多轨工程。"
      ],
      metrics: [
        { v: "24×8", k: "模块化 Skills × 隔离 Agents" },
        { v: "23 MCP", k: "17 制片工具 + 6 审片台工具" },
        { v: "3.7KB", k: "EP14 实测单集导演包体积" }
      ],
      snapshotTitle: "最新一代标志：从“写提示词”进化为“全链路可视化的 AI 电影工业系统”",
      snapshotBody: "导演专注戏剧张力、实景光学与表演呼吸；空间几何交给 2D/3D 预演，硬规交给 130 个 0-Token 脚本，审片返修交给 ZXX 审片台 V6 与 Targeted Return 闭环。"
    }
  };

  const instances = [];

  function mount(containerId, opts) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const initialPreset = (opts && opts.preset) || "all";
    const initialTab = (opts && opts.tab) || "graph";

    el.innerHTML = `
      <div class="agent-viz-wrap">
        <div class="deck-tabs" role="tablist" aria-label="Agent 与 Skill 工程控制台切换">
          <button type="button" class="deck-tab ${initialTab === "graph" ? "active" : ""}" data-deck-tab="graph">01 · 8-AGENT 拓扑与模拟器</button>
          <button type="button" class="deck-tab ${initialTab === "philosophy" ? "active" : ""}" data-deck-tab="philosophy">02 · 8-AGENT 档案 × 三轨引擎</button>
          <button type="button" class="deck-tab ${initialTab === "products" ? "active" : ""}" data-deck-tab="products">03 · 审片台 V6 × 2D/3D × MCP</button>
          <button type="button" class="deck-tab ${initialTab === "context" ? "active" : ""}" data-deck-tab="context">04 · 反膨胀 × 三层记忆(量化)</button>
          <button type="button" class="deck-tab ${initialTab === "evolution" ? "active" : ""}" data-deck-tab="evolution">05 · V1 → V4.1 演进史</button>
        </div>

        <!-- TAB 01: Interactive 10-Node SVG Pipeline + Relay Simulator -->
        <div class="deck-pane ${initialTab === "graph" ? "active" : ""}" data-deck-pane="graph">
          <div class="agent-viz-toolbar">
            <div>
              <div class="mono" style="color:var(--terracotta-hi);margin-bottom:4px;">LIVE TOPOLOGY · 8 ISOLATED SUBAGENTS × 24 SKILLS × L0–L3 TIERING</div>
              <div style="font-size:13px;color:var(--ink-dark-2);">点击拓扑节点检视「角色禁区 / 消灭的失控痛点 / 字节硬限 / 四态终止码」，或在下方单步推演正常流与异常返修闭环</div>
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
                <text class="viz-lane-label" x="20" y="106">STAGE 0–3 · 剧本冻结 / A00 波次调度 / A03 实图硬门禁 / DP 风格与 2D·3D 预演 / A04 三轨单轮直写</text>

                <rect class="viz-lane-bg" x="10" y="126" width="982" height="104"/>
                <text class="viz-lane-label" x="20" y="222">STAGE 4 &amp; L3 · 写审物理隔离独立盲审 (A05 · One-Pass 外科补丁) × 5% 疑难调度专项会诊 (EXPERT)</text>

                <rect class="viz-lane-bg" x="10" y="242" width="982" height="104"/>
                <text class="viz-lane-label" x="20" y="338">STAGE 5–6 · CDP 心跳锁幂等批投 (A07 · 1080p 归档) → ZXX 审片台 V6 × 独立快剪与达芬奇多轨 (FASTCUT)</text>

                <rect class="viz-lane-bg" x="10" y="358" width="982" height="90"/>
                <text class="viz-lane-label" x="20" y="440">L0 DETERMINISTIC LAYER · 130 零 TOKEN 脚本 / 41 测试集 / <=4.5KB 胶囊编译器 / 23 MCP 工具</text>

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

              <!-- Interactive Episode Relay & Targeted Return Simulator -->
              <div class="relay-sim-box">
                <div class="relay-sim-head">
                  <div>
                    <div class="mono" style="color:var(--terracotta-hi);margin-bottom:3px;">EPISODE RELAY &amp; TARGETED RETURN SIMULATOR · 单集接力与异常闭环推演</div>
                    <div style="font-size:12.5px;color:var(--ink-dark-2);" data-relay-subtitle></div>
                  </div>
                  <div class="agent-viz-filters">
                    <button type="button" class="viz-filter-btn active" data-relay-mode="golden">模式 A · EP14 黄金流 (8 步)</button>
                    <button type="button" class="viz-filter-btn" data-relay-mode="exception">模式 B · 异常拦截与外科返修 (6 步)</button>
                    <button type="button" class="viz-filter-btn" data-relay-play style="border-color:var(--terracotta-hi);color:var(--paper);">▶ 自动推演</button>
                  </div>
                </div>
                <div class="relay-steps-row" data-relay-steps></div>
                <div class="relay-detail-bar" data-relay-detail></div>
              </div>
            </div>
            <aside class="agent-viz-inspector" data-inspector aria-live="polite"></aside>
          </div>
        </div>

        <!-- TAB 02: Deep 8-Agent Engineering Dossiers + 6 Laws + 3-Track Engine + 24 Skills -->
        <div class="deck-pane ${initialTab === "philosophy" ? "active" : ""}" data-deck-pane="philosophy">
          <div class="deck-section-pad">
            <div class="subdeck-head" style="margin-top:0;">
              <div>
                <div class="mono" style="color:var(--terracotta-hi);margin-bottom:4px;">8 ISOLATED SUBAGENTS · 现役 8 大子代理完整工程档案（源自真实生产规范）</div>
                <h3 class="serif-zh" style="font-size:24px;color:var(--paper);">每个 Agent 都有不可逾越的职责禁区、字节上限、专属门禁与四态终止契约</h3>
              </div>
              <div class="agent-viz-filters" role="tablist" aria-label="按职能筛选 8 大 Agent">
                <button type="button" class="viz-filter-btn active" data-ag-filter="all">全部 8 代理</button>
                <button type="button" class="viz-filter-btn" data-ag-filter="orch">排程与守门 (A00/A03)</button>
                <button type="button" class="viz-filter-btn" data-ag-filter="creative">审美与创作 (DP/A04)</button>
                <button type="button" class="viz-filter-btn" data-ag-filter="qa">盲审与会诊 (A05/Expert)</button>
                <button type="button" class="viz-filter-btn" data-ag-filter="delivery">批投与审片快剪 (A07/Fastcut)</button>
              </div>
            </div>

            <div class="agent-dossier-grid" data-dossier-grid></div>

            <!-- 6 Multi-Agent Engineering Laws -->
            <div class="subdeck-head" style="margin-top:28px;">
              <div>
                <div class="mono" style="color:var(--terracotta-hi);">WHY 8 ISOLATED AGENTS INSTEAD OF 1 GIANT PROMPT · 六大防失控工程铁律</div>
                <h4 class="serif-zh" style="font-size:19px;color:var(--paper);margin-top:4px;">把电影工业的“分岗制衡与场记交接”，编译为防幻觉、防竞态、防误扣费的多代理协议</h4>
              </div>
            </div>
            <div class="laws-grid">
              ${AGENT_LAWS.map(l => `
                <article class="law-card">
                  <div class="mono" style="color:var(--terracotta-hi);margin-bottom:4px;">${l.no}</div>
                  <h5>${l.title}</h5>
                  <p>${l.desc}</p>
                </article>
              `).join("")}
            </div>

            <!-- Interactive 3-Track Switcher -->
            <div class="subdeck-head" style="margin-top:28px;">
              <div>
                <div class="mono" style="color:var(--terracotta-hi);">THREE-TRACK DIRECTOR ENGINE · 全剧锁一轨 · 三轨平级自由调用</div>
                <h4 class="serif-zh" style="font-size:19px;color:var(--paper);margin-top:4px;">同一套资产门禁、2D/3D 预演与独立质检底座，按题材灵活选择导演协议</h4>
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
                <button type="button" class="viz-filter-btn" data-skill-cat="previs">资产与 2D/3D 预演</button>
                <button type="button" class="viz-filter-btn" data-skill-cat="director">三轨导演引擎</button>
                <button type="button" class="viz-filter-btn" data-skill-cat="qa">质检与 Harness² 记忆</button>
                <button type="button" class="viz-filter-btn" data-skill-cat="post">批投审片与达芬奇</button>
              </div>
            </div>
            <div class="skill-chip-grid" data-skill-grid></div>
          </div>
        </div>

        <!-- TAB 03: Flagship Self-Built Products (Review Station V6 + 2D Blocking + 3D Previs + 4-Bucket QA + MCP) -->
        <div class="deck-pane ${initialTab === "products" ? "active" : ""}" data-deck-pane="products">
          <div class="deck-section-pad">
            <div class="prod-tabs prod-tabs--5" role="tablist" aria-label="切换自研工程产品">
              <button type="button" class="prod-tab active" data-prod-tab="review">
                <span class="mono">PRODUCT 01 · NEW</span>
                <strong>ZXX 审片台 V6（实时批注）</strong>
                <span>视频×剧本×提示词×资产→AI返修</span>
              </button>
              <button type="button" class="prod-tab" data-prod-tab="previs2d">
                <span class="mono">PRODUCT 02 · LIVE</span>
                <strong>交互式 2D 导演站位板 V2.0</strong>
                <span>可拖拽物理视锥 · 180° 轴线校验</span>
              </button>
              <button type="button" class="prod-tab" data-prod-tab="previs3d">
                <span class="mono">PRODUCT 03 · 3D</span>
                <strong>离线 3D 光学预演器 V2.0</strong>
                <span>~30 Token · 《一生相隔》19 段</span>
              </button>
              <button type="button" class="prod-tab" data-prod-tab="qa">
                <span class="mono">PRODUCT 04 · QA</span>
                <strong>辅助质检与 4 桶分诊台</strong>
                <span>200ms 机检 · 0 元剪辑优先救</span>
              </button>
              <button type="button" class="prod-tab" data-prod-tab="mcp">
                <span class="mono">PRODUCT 05 · MCP</span>
                <strong>Drama Studio × 23 MCP 工具</strong>
                <span>19 服务 · 6 审片 MCP · 达芬奇桥</span>
              </button>
            </div>

            <!-- Product 01: Live Interactive ZXX Review Station V6 -->
            <div class="prod-pane active" data-prod-pane="review">
              <div class="live-embed-head">
                <div>
                  <div class="mono" style="color:var(--terracotta-hi);margin-bottom:4px;">ZXX 审片台 V6 · STUDIO_SERVER.PY (33 APIS) × ZXX_STUDIO_MCP (6 TOOLS)</div>
                  <h3 class="serif-zh" style="font-size:22px;color:var(--paper);">边看 1080p 成片，边同步对照剧本、七栏提示词与手搓资产图，实时画框批注直发 AI 外科返修</h3>
                </div>
                <button type="button" class="btn-paper" style="padding:9px 16px;font-size:11.5px;white-space:nowrap;" data-open-previs="assets/lab/zxx_review_studio_demo.html" data-previs-title="ZXX 审片台 V6 · 《我的乞丐丈夫》EP14 实时批注与 AI 定点返修工作台">⛶ 全屏剧场模式打开审片台</button>
              </div>
              <div class="live-embed-shell">
                <iframe src="assets/lab/zxx_review_studio_demo.html" title="ZXX 审片台 V6 交互演示" loading="lazy" class="live-embed-iframe live-embed-iframe--review"></iframe>
              </div>
              <div class="prod-kpi-row" style="margin-top:14px;">
                <div><strong>四联实时同步</strong><span>播放自动高亮当前镜号、冻结台词与出镜手搓资产图</span></div>
                <div><strong>ROI 红框 + Cue Pin</strong><span>暂停画框记录归一化坐标，回车钉入时间轴并自动路由 4 桶</span></div>
                <div><strong>Targeted Return 工单</strong><span>一键封装 scope/preserve/prev_adopted_frame，Draft-First 零扣费</span></div>
              </div>
            </div>

            <!-- Product 02: Live Interactive 2D Blocking Board V2.0 -->
            <div class="prod-pane" data-prod-pane="previs2d">
              <div class="live-embed-head">
                <div>
                  <div class="mono" style="color:var(--terracotta-hi);margin-bottom:4px;">ZXX 导演交互式 2D 站位板 V2.0 · 建筑暗房制图台（预载 EP14 / EP12 / EP15 真实 6 场）</div>
                  <h3 class="serif-zh" style="font-size:22px;color:var(--paper);">拖拽角色与机位，实时重算 ARRI 物理视锥、180° 轴线校验与机位反推锚点卡</h3>
                </div>
                <button type="button" class="btn-paper" style="padding:9px 16px;font-size:11.5px;white-space:nowrap;" data-open-previs="assets/lab/beggar_2d_blocking_board.html" data-previs-title="ZXX 导演交互式 2D 站位板 V2.0 · 《我的乞丐丈夫》EP14/EP12/EP15 实战站位">⛶ 全屏打开 2D 站位板</button>
              </div>
              <div class="live-embed-shell">
                <iframe src="assets/lab/beggar_2d_blocking_board.html" title="ZXX 导演交互式 2D 站位板 V2.0" loading="lazy" class="live-embed-iframe live-embed-iframe--2d"></iframe>
              </div>
              <div class="prod-kpi-row" style="margin-top:14px;">
                <div><strong>5 款电影机传感器</strong><span>ALEXA 35 / Mini LF / VENICE 2 / V-RAPTOR 物理重算 HFOV</span></div>
                <div><strong>180° 轴线即时红警</strong><span>将任意机位拖过双人主轴即刻标红预警，拉回安全半区 PASS</span></div>
                <div><strong>直出 *_anchor.md</strong><span>自动反推画左→画右站位顺序、米数与位移秒数安全窗直喂 A04</span></div>
              </div>
            </div>

            <!-- Product 03: 3D Previs -->
            <div class="prod-pane" data-prod-pane="previs3d">
              <div class="prod-split">
                <div class="prod-media-box">
                  <img src="assets/visual-studies/previs-3d-studio-ui.jpg" alt="ZXX 离线 3D 光学预演工作台界面" class="prod-img" data-lightbox-img="assets/visual-studies/previs-3d-studio-ui.jpg" data-lightbox-title="ZXX 3D PREVIS STUDIO · 685KB 零依赖离线单文件工作台">
                  <div class="prod-media-bar">
                    <span class="mono" style="color:var(--stone);">THREE.JS SINGLE-FILE · 685KB · ZERO EXTERNAL NETWORK</span>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                      <button type="button" class="btn-paper" style="padding:8px 14px;font-size:11px;" data-open-previs="assets/lab/lifetime_apart_3d_previs.html" data-previs-title="《一生相隔》EP07–EP10 全 19 段真实 3D 导演站位与光学预演">⚡ 启动《一生相隔》19 段真实 3D 预演</button>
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
                    <li><strong>实战拦截穿帮案例</strong>：《一生相隔》EP07 桌戏经 3D 预演测出桌宽 1.25m、双人相距 1.50m，精准提前要求 50mm 双人抚头镜显式上身前倾，消灭 AI 畸形拉臂。</li>
                    <li><strong>双向闭环零污染</strong>：仅做导演内部空间决策，严禁将白模词写入正式提示词；手调完点「复制 JSON」即可定点同步回七栏文本。</li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- Product 04: QA & 4-Bucket Triage -->
            <div class="prod-pane" data-prod-pane="qa">
              <div class="triage-layout">
                <div>
                  <div class="mono" style="color:var(--terracotta-hi);margin-bottom:6px;">03 独立质检 V4.9 × ZXX-CLIP-FRAME-TRIAGE × ZXX-T2V-REVIEW</div>
                  <h3 class="serif-zh" style="font-size:22px;color:var(--paper);margin-bottom:10px;">写前机检 + 独立盲审 + 审片四桶成本分诊闭环</h3>
                  <p style="font-size:13.5px;line-height:1.78;color:var(--ink-dark-2);margin-bottom:18px;">
                    <strong>产前</strong>由 <code>qa_check.py V3.9</code> 200ms 拦截硬伤 + A05 独立盲审执行 9 类 <code>&lt;85</code> 硬封顶与 85–89.9 单次外科微修直放；<strong>产后</strong>由 FFmpeg 0-Token 自动拼合联系表，结合审片台精准时码把每条反馈归入 4 级成本桶：
                  </p>
                  <div class="qa-gate-pills">
                    <div class="qa-pill"><strong>200ms</strong><span>qa_check 0-Token 校验</span></div>
                    <div class="qa-pill"><strong>9 类 &lt;85</strong><span>V4.9 实片不可妥协封顶</span></div>
                    <div class="qa-pill"><strong>98.5 / 99.5</strong><span>EP14 &amp; EP15 实测峰值</span></div>
                    <div class="qa-pill"><strong>0 元优先</strong><span>四桶成本分诊阶梯</span></div>
                  </div>
                </div>
                <div class="triage-interactive">
                  <div class="triage-btns" role="tablist" aria-label="切换四桶成本分诊">
                    <button type="button" class="triage-btn active" data-triage-key="fast"><strong>桶 01</strong><span>0 元剪辑救</span></button>
                    <button type="button" class="triage-btn" data-triage-key="verify"><strong>桶 02</strong><span>30s 核实沟通</span></button>
                    <button type="button" class="triage-btn" data-triage-key="asset"><strong>桶 03</strong><span>静态底图修</span></button>
                    <button type="button" class="triage-btn" data-triage-key="video"><strong>桶 04</strong><span>局部外科返修</span></button>
                  </div>
                  <div class="triage-card" data-triage-detail></div>
                </div>
              </div>
            </div>

            <!-- Product 05: MCP & Resolve Bridge -->
            <div class="prod-pane" data-prod-pane="mcp">
              <div class="mcp-grid">
                <div class="mcp-summary">
                  <div class="mono" style="color:var(--terracotta-hi);margin-bottom:6px;">ZXX DRAMA STUDIO × ZXX 审片台 MCP × DAVINCI RESOLVE BRIDGE</div>
                  <h3 class="serif-zh" style="font-size:22px;color:var(--paper);margin-bottom:10px;">19 项 FastAPI 服务 + 23 个标准 MCP 工具（17 制片 + 6 审片）+ 达芬奇多轨桥</h3>
                  <p style="font-size:13.5px;line-height:1.8;color:var(--ink-dark-2);margin-bottom:16px;">纯标准库 JSON-RPC 2.0 stdio MCP 协议双向打通 Antigravity / Codex 与本地审片台、制片台：写操作自带 30 步 Undo/Redo 与实时 SSE 同步，所有外部收费操作强制 <code>dry_run=true</code>（Draft-First），后期直出达芬奇多轨工程。</p>
                  <div class="prod-kpi-row">
                    <div><strong>19</strong><span>FastAPI 领域服务</span></div>
                    <div><strong>17 + 6</strong><span>制片 + 审片台 MCP</span></div>
                    <div><strong>30 步</strong><span>时间线原子 Undo/Redo</span></div>
                  </div>
                </div>
                <div class="mcp-list">
                  <div class="mcp-item"><span class="mono mcp-tag">REVIEW MCP · 6</span><code>studio_get_state / studio_get_clip_context / studio_apply_ops / studio_undo / studio_fast_preview / studio_escalate_handoff</code><p>审片台直连 Agent：读取 ±10s Whisper 词级台词、原子批事务改剪辑单、±2.5s 切点秒渲与 Draft-First 返修工单派发。</p></div>
                  <div class="mcp-item"><span class="mono mcp-tag">STUDIO MCP · 17</span><code>zxx_ingest_script_and_assets / zxx_generate_segment_prompt / zxx_review_segment</code><p>结构化摄取实图与剧本、编译 <=4.5KB 集段提示词并执行 0-Token 规则评分与 A05 盲审。</p></div>
                  <div class="mcp-item"><span class="mono mcp-tag mcp-tag--warn">DRAFT_FIRST</span><code>zxx_run_skill_automation (dry_run=true) + cdp_batch_submit.mjs</code><p>收费平台强制默认干跑预览 + 三账复合 SHA-256 防重 + 【视频1】人工确认门禁。</p></div>
                  <div class="mcp-item"><span class="mono mcp-tag">RESOLVE LUA</span><code>resolve_timeline_bridge.lua + FCPXML 1.8 / EDL / OTIO / SRT</code><p>自动建 9:16 24fps 时间线、挂接 1080p 成片、-16 LUFS 对白与 6–8dB 词级闪避 BGM。</p></div>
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
                <p>严禁整篇灌入 08 电影学与 42+ 部案例库：统一走 <code>--max-bytes 2400/4096</code> UTF-8 安全边界切片与 <code>&lt;=300 B</code> 案例胶囊摘要。</p>
              </article>
              <article class="ce-card">
                <div class="ce-head"><span class="mono">CE-03 · 胶囊硬控</span><strong class="ce-big">53KB→3.7KB</strong></div>
                <h4>单集胶囊硬控 + 双文档分离</h4>
                <div class="ce-bar"><div class="ce-bar-fill" style="width:93%"></div></div>
                <p><code>context_compiler.py</code> 强制 <strong>Director Pack &lt;= 4,608 B</strong>（EP14 实测仅 3,762 B）、<strong>QC Pack &lt;= 2,560 B</strong>（EP14 实测 1,849 B），峰值压缩 <strong>93%</strong>。</p>
              </article>
              <article class="ce-card">
                <div class="ce-head"><span class="mono">CE-04 · 写审隔离</span><strong class="ce-big">-67%</strong></div>
                <h4>跨集漂移率显著下降</h4>
                <div class="ce-bar"><div class="ce-bar-fill" style="width:67%"></div></div>
                <p>&gt;4 集强制每波 <code>&lt;=3–4</code> 集、<code>1 Agent = 1 整集</code> 并行派发；A04 写稿与 A05 盲审上下文完全物理隔离，消除自我合理化盲区。</p>
              </article>
            </div>

            <div class="subdeck-head" style="margin-top:28px;">
              <div>
                <div class="mono" style="color:var(--terracotta-hi);">THREE-LAYER CONTEXT MEMORY · 短期胶囊 × 活跃秒抽 × 离线 DREAMING</div>
                <h4 class="serif-zh" style="font-size:19px;color:var(--paper);margin-top:4px;">点击切换 L1 / L2 / L3 记忆层，对照“压缩前脏历史”与“编译后高密度记忆”</h4>
              </div>
              <div class="agent-viz-filters" role="tablist" aria-label="切换三层上下文记忆">
                <button type="button" class="viz-filter-btn active" data-mem-btn="l1">L1 · 短期胶囊 (EP14 实测 3.7KB)</button>
                <button type="button" class="viz-filter-btn" data-mem-btn="l2">L2 · 1s 0-Token 抽卡 (50条)</button>
                <button type="button" class="viz-filter-btn" data-mem-btn="l3">L3 · 离线四步 Dreaming</button>
              </div>
            </div>
            <div class="mem-detail-box" data-mem-detail></div>
          </div>
        </div>

        <!-- TAB 05: System Evolution V1 -> V2 -> V4.1 -->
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
                <span class="ver">最新版 · V4.1（2026.12 完整闭环）</span>
                <span class="nm">8 隔离 Agent × ZXX 审片台 V6 × 2D/3D 预演</span>
                <span class="tag">130 脚本 · 23 MCP 工具 · EP14 3.7KB 实证</span>
              </button>
            </div>
            <div class="evo-detail-grid" data-evo-detail></div>
          </div>
        </div>

        <div class="agent-viz-legend">
          <span>■ 陶土红框 = 核心引擎节点（ScriptDoctor / DP+2D·3D / 三轨主力导演）</span>
          <span>8 ISOLATED SUBAGENTS × 24 SKILLS × 23 MCP TOOLS × 130 ZERO-TOKEN SCRIPTS</span>
          <span>LIVE VERIFIED:《我的乞丐丈夫》EP14 98.5 S+ · EP15 99.5 S+ ·《一生相隔》96.22</span>
        </div>
      </div>
    `;

    // 1. Main 5-Tab Switcher
    const deckTabs = Array.from(el.querySelectorAll("[data-deck-tab]"));
    const deckPanes = Array.from(el.querySelectorAll("[data-deck-pane]"));
    function switchDeckTab(key) {
      deckTabs.forEach(t => t.classList.toggle("active", t.dataset.deckTab === key));
      deckPanes.forEach(p => p.classList.toggle("active", p.dataset.deckPane === key));
    }
    deckTabs.forEach(tab => tab.addEventListener("click", () => switchDeckTab(tab.dataset.deckTab)));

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
            <div class="inspector-row"><strong style="color:var(--terracotta-hi);">ROLE BOUNDARY · 严格角色禁区</strong>${n.boundary}</div>
            <div class="inspector-row"><strong>FAILURES SOLVED · 消灭的失控痛点</strong>${n.failuresSolved}</div>
            <div class="inspector-row"><strong>INPUT → OUTPUT · 契约与产物</strong>${n.input} → ${n.output}</div>
            <div class="inspector-row"><strong>HARD GATE · 红线门禁</strong>${n.gate}</div>
            <div class="inspector-row"><strong>4-STATE CONTRACT · 标准终止态</strong><code>${n.fourState}</code></div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">
          <div>
            <div class="mono" style="color:var(--stone);margin-bottom:4px;">CLI / SCRIPT INTERFACE</div>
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

    // 2B. Episode Relay & Exception Simulator
    const relayModeBtns = Array.from(el.querySelectorAll("[data-relay-mode]"));
    const relayStepsBox = el.querySelector("[data-relay-steps]");
    const relayDetailBox = el.querySelector("[data-relay-detail]");
    const relaySub = el.querySelector("[data-relay-subtitle]");
    const relayPlayBtn = el.querySelector("[data-relay-play]");
    let relayMode = "golden";
    let relayIdx = 0;
    let relayTimer = null;

    function stopRelayAuto() {
      if (relayTimer) { clearInterval(relayTimer); relayTimer = null; }
      if (relayPlayBtn) relayPlayBtn.textContent = "▶ 自动推演";
    }

    function renderRelayStep(idx) {
      const sc = RELAY_SCENARIOS[relayMode];
      relayIdx = Math.max(0, Math.min(sc.steps.length - 1, idx));
      const st = sc.steps[relayIdx];
      relayStepsBox.querySelectorAll(".relay-step-pill").forEach((b, i) => {
        b.classList.toggle("active", i === relayIdx);
        b.classList.toggle("done", i < relayIdx);
      });
      const stCls = st.status === "BLOCKED" ? "st-warn" : (st.status === "PATCH" || st.status === "HANDOFF" || st.status === "ESCALATE" ? "st-terra" : "st-ok");
      relayDetailBox.innerHTML = `
        <div class="relay-detail-top">
          <span class="relay-status-tag ${stCls}">STATUS: ${st.status} · ${st.badge}</span>
          <strong style="color:var(--paper);font-size:13.5px;">0${relayIdx + 1} · ${st.title}</strong>
          <span class="mono" style="color:var(--terracotta-hi);margin-left:auto;">${st.artifact}</span>
        </div>
        <p style="font-size:12.5px;line-height:1.7;color:var(--ink-dark-2);margin-top:6px;">${st.detail}</p>
      `;
      renderInspector(st.node);
    }

    function renderRelayMode(mode) {
      stopRelayAuto();
      relayMode = mode;
      const sc = RELAY_SCENARIOS[mode];
      relayModeBtns.forEach(b => b.classList.toggle("active", b.dataset.relayMode === mode));
      if (relaySub) relaySub.textContent = sc.title;
      relayStepsBox.innerHTML = sc.steps.map((s, i) => `
        <button type="button" class="relay-step-pill" data-relay-step="${i}">
          <span class="mono">0${i + 1} · ${s.badge}</span>
          <strong>${s.title}</strong>
        </button>
      `).join("");
      relayStepsBox.querySelectorAll("[data-relay-step]").forEach(btn => {
        btn.addEventListener("click", () => {
          stopRelayAuto();
          renderRelayStep(Number(btn.dataset.relayStep));
        });
      });
      renderRelayStep(0);
    }

    relayModeBtns.forEach(b => b.addEventListener("click", () => renderRelayMode(b.dataset.relayMode)));
    if (relayPlayBtn) {
      relayPlayBtn.addEventListener("click", () => {
        if (relayTimer) { stopRelayAuto(); return; }
        relayPlayBtn.textContent = "❚❚ 停止推演";
        relayTimer = setInterval(() => {
          const sc = RELAY_SCENARIOS[relayMode];
          renderRelayStep((relayIdx + 1) % sc.steps.length);
        }, 2100);
      });
    }
    renderRelayMode("golden");

    // 3. Deep 8-Agent Dossiers (Tab 02)
    const agFilterBtns = Array.from(el.querySelectorAll("[data-ag-filter]"));
    const dossierGrid = el.querySelector("[data-dossier-grid]");
    function renderDossiers(group) {
      agFilterBtns.forEach(b => b.classList.toggle("active", b.dataset.agFilter === group));
      const list = group === "all" ? AGENT_DOSSIERS : AGENT_DOSSIERS.filter(a => a.group === group);
      dossierGrid.innerHTML = list.map(a => `
        <article class="agent-dossier-card">
          <div class="ad-head">
            <div>
              <span class="mono ad-code">${a.code}</span>
              <span class="mono ad-tier">${a.tier}</span>
            </div>
            <button type="button" class="ad-jump-btn" data-jump-node="${a.id}">在拓扑高亮 ↗</button>
          </div>
          <h4>${a.name} <span>${a.en}</span></h4>
          <div class="ad-rows">
            <div><strong class="ad-lbl ad-lbl--warn">角色禁区</strong><p>${a.boundary}</p></div>
            <div><strong class="ad-lbl">消灭痛点</strong><p>${a.failures}</p></div>
            <div><strong class="ad-lbl">输入与字节硬控</strong><p>${a.ioBudget}</p></div>
            <div><strong class="ad-lbl">硬门禁与四态</strong><p>${a.gate}</p></div>
          </div>
          <div class="ad-tools">${a.tools.map(t => `<span>${t}</span>`).join("")}</div>
        </article>
      `).join("");
      dossierGrid.querySelectorAll("[data-jump-node]").forEach(btn => {
        btn.addEventListener("click", () => {
          switchDeckTab("graph");
          applyPreset("all");
          renderInspector(btn.dataset.jumpNode);
        });
      });
    }
    agFilterBtns.forEach(b => b.addEventListener("click", () => renderDossiers(b.dataset.agFilter)));
    renderDossiers("all");

    // 4. Three-Track Director Switcher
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

    // 5. Filterable 24-Skill Catalog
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

    // 6. Product Sub-Tabs (Review V6 / 2D / 3D / QA / MCP)
    const prodTabs = Array.from(el.querySelectorAll("[data-prod-tab]"));
    const prodPanes = Array.from(el.querySelectorAll("[data-prod-pane]"));
    function switchProdTab(k) {
      prodTabs.forEach(t => t.classList.toggle("active", t.dataset.prodTab === k));
      prodPanes.forEach(p => p.classList.toggle("active", p.dataset.prodPane === k));
    }
    prodTabs.forEach(btn => btn.addEventListener("click", () => switchProdTab(btn.dataset.prodTab)));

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

    // 7. 3-Layer Context Memory Switcher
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

    // 8. Evolution Stepper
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

    instances.push({ containerId, switchDeckTab, switchProdTab, renderInspector, applyPreset });
  }

  function focusDeck(tabKey, subKey) {
    instances.forEach(inst => {
      if (tabKey) inst.switchDeckTab(tabKey);
      if (tabKey === "products" && subKey) inst.switchProdTab(subKey);
      if (tabKey === "graph" && subKey) { inst.applyPreset("all"); inst.renderInspector(subKey); }
    });
  }

  window.CecilAgentViz = { mount, focusDeck };
})();
