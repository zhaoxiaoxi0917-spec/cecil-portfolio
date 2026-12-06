/* ==========================================================================
   cecil. — A24 / Criterion Director Monograph Interactive Engine
   Hero Viewfinder Toggle · 8 Mixed-Safety Cases · Storyboard & V5.0 Lab
   9-Agent Pipeline · Gallery Triptych · Nav Spy · Modal · Clipboard
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Architectural Cinema-Olive & Viewfinder-Lime SVG Blocking Diagrams
        (Evolved directly from GPT's editorial SVG visual language)
     ------------------------------------------------------------------------ */
  function blockingDiagram(kind) {
    const defs = `
      <defs>
        <pattern id="g-${kind}" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="#a4b19a" stroke-opacity="0.16" stroke-width="1"/>
        </pattern>
        <linearGradient id="bg-${kind}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2c382f"/>
          <stop offset="100%" stop-color="#19221c"/>
        </linearGradient>
        <linearGradient id="cone-${kind}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#d9ee99" stroke-opacity="0.35" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#d9ee99" stop-opacity="0.03"/>
        </linearGradient>
      </defs>
      <rect width="640" height="300" fill="url(#bg-${kind})"/>
      <rect width="640" height="300" fill="url(#g-${kind})"/>
      <rect x="18" y="18" width="604" height="264" fill="none" stroke="#899780" stroke-opacity="0.52"/>
      <path d="M18 32V18H32M622 32V18H608M18 268V282H32M622 268V282H608" fill="none" stroke="#d9ee99" stroke-width="1.4"/>
    `;

    if (kind === 'convoy') {
      return `<svg viewBox="0 0 640 300" role="img" aria-label="海外豪门强反转大场面车队与庄园门前调度平面示意">
        ${defs}
        <!-- Mansion steps & portico -->
        <rect x="44" y="56" width="136" height="190" fill="#212b23" stroke="#9caa90" stroke-width="1.5"/>
        <path d="M180 96H202V204H180" fill="#3a473a" stroke="#c3cfa9" stroke-opacity="0.7"/>
        <text x="112" y="148" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#eeeae1" font-weight="700">MANSION PORTICO</text>
        <text x="112" y="166" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9.5" fill="#a8b59f">ANCHOR WORLD-0</text>
        <!-- Driveway arc & 3 convoy cars -->
        <path d="M230 248 C340 248, 420 205, 590 198" fill="none" stroke="#455544" stroke-width="34" stroke-linecap="round"/>
        <path d="M230 248 C340 248, 420 205, 590 198" fill="none" stroke="#d9ee99" stroke-dasharray="6 6" stroke-opacity="0.5"/>
        <g fill="#161f19" stroke="#d9ee99" stroke-width="1.4">
          <rect x="275" y="216" width="66" height="28" rx="4" transform="rotate(-8 308 230)"/>
          <rect x="372" y="198" width="68" height="28" rx="4" transform="rotate(-11 406 212)"/>
          <rect x="476" y="182" width="66" height="28" rx="4" transform="rotate(-5 509 196)"/>
        </g>
        <text x="308" y="233" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9" fill="#d9ee99">CAR 01</text>
        <text x="406" y="215" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9" fill="#d9ee99">LEAD</text>
        <text x="509" y="199" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9" fill="#d9ee99">CAR 03</text>
        <!-- 180 Axis & characters -->
        <line x1="215" y1="150" x2="420" y2="150" stroke="#d9ee99" stroke-width="1.5" stroke-dasharray="5 5"/>
        <circle cx="222" cy="150" r="11" fill="#d9ee99" stroke="#161f19" stroke-width="3"/>
        <circle cx="348" cy="150" r="11" fill="#8fa385" stroke="#161f19" stroke-width="3"/>
        <circle cx="378" cy="130" r="6" fill="#6b7e65"/>
        <circle cx="378" cy="170" r="6" fill="#6b7e65"/>
        <text x="222" y="129" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" fill="#d9ee99" font-weight="700">PROTAGONIST</text>
        <text x="348" y="129" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" fill="#dce4d4" font-weight="700">ANTAGONIST</text>
        <!-- Camera cones -->
        <path d="M292 66 L216 146 L354 146 Z" fill="url(#cone-${kind})"/>
        <circle cx="292" cy="66" r="7" fill="#d9ee99"/>
        <text x="306" y="70" font-family="ui-monospace,monospace" font-size="10" fill="#d9ee99" font-weight="700">CAM A · AERIAL→GROUND</text>
        <path d="M510 86 L345 148 L430 198 Z" fill="url(#cone-${kind})"/>
        <circle cx="510" cy="86" r="6" fill="#c1d885"/>
        <text x="522" y="90" font-family="ui-monospace,monospace" font-size="10" fill="#dce4d4">CAM B · 18° FOV</text>
        <text x="34" y="40" font-family="ui-monospace,monospace" font-size="10" fill="#b4c0ab">BLOCKING PLAN / SANITIZED COMMERCIAL CASE · CARD-1 EP01–10</text>
      </svg>`;
    }

    if (kind === 'dialogue') {
      return `<svg viewBox="0 0 640 300" role="img" aria-label="高密英文对白情感对手戏与三层声景时间码示意">
        ${defs}
        <!-- Left OTS axis -->
        <rect x="44" y="48" width="256" height="196" fill="#18211b" stroke="#6f7e69"/>
        <text x="60" y="70" font-family="ui-monospace,monospace" font-size="10" fill="#d9ee99" font-weight="700">OTS 180° COVERAGE</text>
        <line x1="92" y1="150" x2="252" y2="150" stroke="#d9ee99" stroke-dasharray="4 5" stroke-width="1.5"/>
        <path d="M126 98 L248 148 L190 198 Z" fill="url(#cone-${kind})"/>
        <path d="M218 98 L96 148 L154 198 Z" fill="url(#cone-${kind})"/>
        <circle cx="102" cy="150" r="13" fill="#d9ee99" stroke="#18211b" stroke-width="3"/>
        <circle cx="242" cy="150" r="13" fill="#92a588" stroke="#18211b" stroke-width="3"/>
        <circle cx="126" cy="98" r="5" fill="#d9ee99"/>
        <circle cx="218" cy="98" r="5" fill="#c7d8a1"/>
        <text x="102" y="182" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9.5" fill="#d9ee99">SPEAKER A</text>
        <text x="242" y="182" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9.5" fill="#dce4d4">LISTENER B</text>
        <text x="172" y="226" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9.5" fill="#a2af9c">REACTION CUT BEFORE LINE END</text>
        <!-- Right Dialogue Budget & J/L-cut Tracks -->
        <rect x="320" y="48" width="276" height="196" fill="#18211b" stroke="#6f7e69"/>
        <text x="338" y="70" font-family="ui-monospace,monospace" font-size="10" fill="#d9ee99" font-weight="700">≤ 70–75 WORDS / 30s BUDGET</text>
        <text x="338" y="102" font-family="ui-monospace,monospace" font-size="9.5" fill="#a2af9c">VIDEO CUTS</text>
        <rect x="338" y="110" width="54" height="22" fill="#2f3d31" stroke="#8fa385"/>
        <rect x="396" y="110" width="66" height="22" fill="#d9ee99"/>
        <rect x="466" y="110" width="46" height="22" fill="#2f3d31" stroke="#8fa385"/>
        <rect x="516" y="110" width="62" height="22" fill="#90a67c"/>
        <text x="429" y="124" text-anchor="middle" font-family="ui-monospace,monospace" font-size="8.5" fill="#162015" font-weight="700">REACTION</text>
        <text x="547" y="124" text-anchor="middle" font-family="ui-monospace,monospace" font-size="8.5" fill="#162015" font-weight="700">TURN</text>
        <text x="338" y="156" font-family="ui-monospace,monospace" font-size="9.5" fill="#a2af9c">FROZEN EN AUDIO (J/L-CUT)</text>
        <rect x="338" y="164" width="112" height="16" fill="#d9ee99" fill-opacity="0.24" stroke="#d9ee99"/>
        <rect x="458" y="164" width="96" height="16" fill="#d9ee99" fill-opacity="0.24" stroke="#d9ee99"/>
        <text x="338" y="204" font-family="ui-monospace,monospace" font-size="9.5" fill="#a2af9c">3-LAYER SOUNDSCAPE</text>
        <rect x="338" y="212" width="240" height="12" fill="#2b372c" stroke="#788971"/>
        <text x="34" y="36" font-family="ui-monospace,monospace" font-size="10" fill="#b4c0ab">DIALOGUE &amp; EMOTION TIMING ARCHITECTURE · 100% VERBATIM LOCK</text>
      </svg>`;
    }

    // Default: 'desk' — Original 30s 8-shot study
    return `<svg viewBox="0 0 640 300" role="img" aria-label="一张没有签过的文件 30秒8镜原创电影感平面调度图">
      ${defs}
      <rect x="86" y="42" width="468" height="216" fill="#1c251f" stroke="#85917b" stroke-width="1.5"/>
      <line x1="320" y1="54" x2="320" y2="246" stroke="#d9ee99" stroke-dasharray="5 6" stroke-width="1.5"/>
      <!-- Table & Folder -->
      <rect x="242" y="96" width="156" height="108" rx="3" fill="#7d6c50" stroke="#cbb893" stroke-width="1.4"/>
      <rect x="296" y="106" width="48" height="24" rx="2" fill="#2a3629" stroke="#a4b191"/>
      <text x="320" y="121" text-anchor="middle" font-family="ui-monospace,monospace" font-size="8.5" fill="#eeeae1">FOLDER</text>
      <!-- Ellis & Nora -->
      <circle cx="320" cy="70" r="13" fill="#a2b19a" stroke="#162015" stroke-width="3"/>
      <circle cx="320" cy="230" r="13" fill="#d9ee99" stroke="#162015" stroke-width="3"/>
      <text x="285" y="74" text-anchor="end" font-family="ui-monospace,monospace" font-size="10.5" fill="#dce4d4" font-weight="700">ELLIS</text>
      <text x="285" y="234" text-anchor="end" font-family="ui-monospace,monospace" font-size="10.5" fill="#d9ee99" font-weight="700">NORA</text>
      <!-- Same-side Cameras A & B -->
      <path d="M466 108 L334 72 L344 138 Z" fill="url(#cone-${kind})"/>
      <path d="M466 196 L334 228 L344 166 Z" fill="url(#cone-${kind})"/>
      <line x1="466" y1="108" x2="466" y2="196" stroke="#d9ee99" stroke-dasharray="4 4"/>
      <circle cx="466" cy="108" r="7" fill="#d9ee99"/>
      <circle cx="466" cy="196" r="7" fill="#d9ee99"/>
      <text x="480" y="112" font-family="ui-monospace,monospace" font-size="10" fill="#d9ee99" font-weight="700">CAM A · 65mm</text>
      <text x="480" y="200" font-family="ui-monospace,monospace" font-size="10" fill="#d9ee99" font-weight="700">CAM B · 40→65mm</text>
      <text x="104" y="68" font-family="ui-monospace,monospace" font-size="10" fill="#d5c281">3200K DESK LAMP</text>
      <circle cx="152" cy="150" r="10" fill="#e5d092" fill-opacity="0.28" stroke="#e5d092"/>
      <text x="34" y="34" font-family="ui-monospace,monospace" font-size="10" fill="#b4c0ab">ORIGINAL OPEN-SOURCE STUDY · 30s / 8 SHOTS / SAME-SIDE 180°</text>
    </svg>`;
  }

  /* ------------------------------------------------------------------------
     2. 8 Hybrid-Safe Curated Cases Data (5 Original Scenes + 3 Sanitized Diagrams)
     ------------------------------------------------------------------------ */
  const CASES = [
    {
      id: '01',
      category: 'card1',
      categoryLabel: '前10集一卡',
      tag: 'CARD-1 BLOCKBUSTER · BIG SCENE BLOCKING',
      title: '海外豪门强反转「一卡」车队大场面调度',
      summary: '面向海外商业短剧付费转化核心段（前 10 集），在 30 秒内完成庄园外景车队入场、多人物对峙与强情绪反转的跨镜头空间统一。',
      mediaType: 'svg',
      mediaSrc: 'convoy',
      badge: '脱敏调度示意图',
      featured: true,
      chips: ['世界坐标锚定', '动能硬切', '前10集定调'],
      challenge: '大场面外景包含多辆礼宾车、随行阵营与庄园门廊高差，AI 生成极易出现车辆朝向跳变、背景建筑随人物转身“贴片旋转”以及情绪反转前铺垫失焦。',
      craft: '开写前绘制 A/I/L 平面图，废除东西南北罗盘描述，改用“门廊石阶—主车道—车门开合方向”物理世界坐标锁死空间；通过「航拍建立 → 车门踏步动能硬切 → 18° 窄视场长焦压迫对峙」逐级抬升 L2→L5 张力。',
      continuity: '执行参考图单责隔离（场景空场图仅控建筑与地貌，人物板仅控五官），配 6 项段末交接状态卡（脚位/朝向/车门开合/视线/持物/光比），确保与下一 30 秒段落首尾无缝接戏。',
      outcome: '稳定支撑海外豪门题材前 10 集「一卡」核心钩子交付，大幅降低复杂外景返工率，沉淀为团队可复用的《外景车队与阵营对峙调度范式》。'
    },
    {
      id: '02',
      category: 'blocking',
      categoryLabel: '场面与群像调度',
      tag: 'ENSEMBLE BLOCKING · FANTASY ARCHITECTURE',
      title: '宏大奇幻空间多人群像与视线轴线控制',
      summary: '结合原创中世纪城堡空间建置，解决多人同框身份混淆、三层人群层次（主角/阵营/背景群演）与长空间反打轴线稳定难题。',
      mediaType: 'img',
      mediaSrc: 'assets/scenes/scene-castle.jpg',
      badge: '原创空间资产图',
      chips: ['三层人群边界', '180°同侧轴线', '倾听者反应'],
      challenge: '奇幻/家族群像戏常在宏大建筑中同时出现 4–8 名角色，容易发生跨镜人脸串位、站位无逻辑瞬移，或全段只拍说话者导致戏剧张力扁平。',
      craft: '在【人设】栏严格建立三层人数与阵营边界，主角在前一人一行；在【站位】栏统一收口全员相对左右与视线落点；按事件因果主动插入“倾听者反应镜”与前景肩部遮挡揭示（Withholding），让空间纵深服务于权力关系。',
      continuity: '统一选定「史诗宽银幕 / 物理自然光」成像宪法，跨镜严守统一主光方向与承影面；多人闭口场景在【硬性生成约束】中显式锁死闭口清单，杜绝画外副角无故张嘴。',
      outcome: '实现多角色宏大空间内的清晰空间叙事与高辨识度身份保持，相关规范已完整沉淀至开源仓库 ai-drama-director-skills。'
    },
    {
      id: '03',
      category: 'assets',
      categoryLabel: '视觉资产与光影',
      tag: 'ENVIRONMENT LIGHTING · MOTIVATED COLOR',
      title: '冬日雪岭庄园 · 冷暖双光源物理动机建立',
      summary: '基于原创冬日雪岭庄园视觉资产，示范如何在室外冷雪散射与室内暖火光之间建立真实的物理照明边界，杜绝 AI 无动机全局偏色。',
      mediaType: 'img',
      mediaSrc: 'assets/scenes/scene-snow-manor.jpg',
      badge: '原创空间资产图',
      chips: ['物理动机光', '冷暖光比', '反塑料质感'],
      challenge: '雪景与暖室内交替的场景在视频模型中极易发生白平衡失控、人物面部自动美颜提亮，或因情绪转折触发无物理依据的整体色调漂移。',
      craft: '在【场景】与【视觉风格】中锚定双物理光源：室外阴天雪地 5600K 冷散射天光 + 庄园窗内 3000K 暖色实体灯源；人物跨越门廊与窗边遮挡线时，面部受光随真实空间路径切换，严格保留暗部层次与自然肤质。',
      continuity: '全集锁定唯一视觉成像体系宪法，禁用“8K/cinematic/glossy”等失效空词；对室外积雪肌理、石墙风化痕迹与建筑轮廓执行世界坐标锚定。',
      outcome: '形成高统一度的冷暖电影质感，为后续多集跨时段（日景/黄昏/雪夜）改光补图提供了稳定可复用的资产基准。'
    },
    {
      id: '04',
      category: 'card1',
      categoryLabel: '前10集一卡',
      tag: 'HIGH-DENSITY DIALOGUE · EMOTIONAL RHYTHM',
      title: '高密英文对白对手戏与情绪反转节奏控本',
      summary: '针对海外短剧高频冲突对手戏，以「≤70–75 词/段控本 + 100% 英文原声冻结 + J/L-cut 三层声景」攻克口型错乱与台词赶拍。',
      mediaType: 'svg',
      mediaSrc: 'dialogue',
      badge: '脱敏节奏架构图',
      chips: ['≤70–75词控本', '100%原声冻结', '三层声景'],
      challenge: '海外短剧前 10 集对白密度极高，若盲目塞入过多台词会导致 30 秒内语速失真、口型崩坏、演员来不及完成微表情过渡与情绪余波。',
      craft: '执行零改词读本四步与对白字数预算（严格控制在 70–75 词/30s，超出即拆段交闸门 0 规划表）；将每句台词拆解为“发声前微动作 → 说话中眼神锚点 → 听者接收与情绪滞后”，并用 J/L-cut 让声音领先或延后画面半拍。',
      continuity: '每一处英语起音标注精确镜号与单句独行冻结原稿，配合 Python 硬校验脚本自动核对原稿逐字零漏词、零编词与闭口约束。',
      outcome: '显著提升高密英文情感戏的口型贴合度与情绪爆发力，让“听懂戏、看懂情绪”成为前 10 集留存的核心抓手。'
    },
    {
      id: '05',
      category: 'assets',
      categoryLabel: '视觉资产与光影',
      tag: 'LOW-KEY LIGHTING · MATERIAL FIDELITY',
      title: '靛蓝星幕复古舞台 · 低照度暗部层次与材质控制',
      summary: '结合原创复古音乐舞台资产，探索高反差暗夜环境下的光束衰减、金属/丝绒材质响应与人物面部防过曝控制。',
      mediaType: 'img',
      mediaSrc: 'assets/scenes/scene-indigo-stage.jpg',
      badge: '原创空间资产图',
      chips: ['低照度光比', '实景光源衰减', '单责资产隔离'],
      challenge: '暗调舞台场景极易触发 AI 的“自动提亮人脸”坏习惯，导致脸部发灰发白像贴图，同时星幕背景在镜头横移时容易出现闪烁与材质糊化。',
      craft: '在视觉风格中明确启用高反差暗夜控制与反 AI 纠偏：保留顶光与逆光轮廓、禁止无动机补光提亮暗部脸颊；以实景舞台灯具为唯一受光来源，强调木质台面、话筒金属与丝绒幕布的真实漫反射差异。',
      continuity: '应用静态图像资产单责隔离规范——舞台空场图严禁包含人物剪影，避免参考图污染导致生成视频时凭空多出“幽灵人影”。',
      outcome: '输出兼具氛围感与工业可用性的暗调舞台基准资产，验证了低照度场景下的人景融合稳定性。'
    },
    {
      id: '06',
      category: 'qa',
      categoryLabel: '成片返修与质检',
      tag: 'SURGICAL REPAIR · 180° REVERSE CONTINUITY',
      title: '180° 同空间反打补图与单镜定向返修闭环',
      summary: '基于原创熄灯待演演播厅空间，演示如何利用 180° 同空间反打补图与 TARGET / CHANGE / PROTECTED 范式，终结“整段盲抽”算力浪费。',
      mediaType: 'img',
      mediaSrc: 'assets/scenes/scene-tv-stage.jpg',
      badge: '原创空间资产图',
      chips: ['180°反打补图', 'TARGET/CHANGE/PROTECTED', '最早错镜回溯'],
      challenge: '商业生产中最耗费算力与时间的痛点是“8 个镜头里只有第 5 镜穿帮或反打背景不连续，却被迫整段反复盲抽”。',
      craft: '在静态资产阶段先产出严格对称的 180° 同空间反打空场图（锁定灯架、通道与观众席投影锚点）；成片审片阶段执行独立导演质检，逐锚点定位最早错镜，用 TARGET / CHANGE / PROTECTED 局部精准编辑指令锁死未授权变动项，仅重做错镜并复算相邻剪点声尾。',
      continuity: '配合 R01–R24 质检门禁（14 条 P0 一票否决 + 12 项视听门禁），在投产前先消灭 80% 可预见的结构性错误，成片后用真实视频证据闭环验收。',
      outcome: '大幅压降单集盲抽成本与返工周期，建立起“投前防错 + 投后精准外科手术式返修”的工业化品控标准。'
    },
    {
      id: '07',
      category: 'blocking',
      categoryLabel: '场面与群像调度',
      tag: 'DEEP SPACE REVEAL · CAMERA CHOREOGRAPHY',
      title: '星幕静候舞台 · 纵深环境显露与多人物走位调度',
      summary: '基于原创星幕静候舞台空场资产，将大空间纵深通道转化为叙事推力，通过前景遮挡视差与实拍微细节完成人物情绪揭示。',
      mediaType: 'img',
      mediaSrc: 'assets/scenes/scene-star-stage.jpg',
      badge: '原创空间资产图',
      chips: ['前景遮挡揭示', 'R20器材零入画', '四档运镜控制'],
      challenge: '宏大空旷的舞台/大厅若直接用平庸的中景固定机位，会显得单调且割裂环境情绪；若直接写“推轨/摇臂”又容易引发 R20 穿帮（幕后器材入画）。',
      craft: '将摄影机运动全部转译为视点路径与视差变化（严格遵守 R20 器材零入画）：从空阔舞台纵深与台口遮挡起幅，随人物落脚触发平滑横移，借前景立柱滑开自然显露主角，再切入近距离接收表情。',
      continuity: '采用 V5.0 四档摄影运动控制（本场选定克制稳定档，全段最多 1 次情绪切档），加入“微滞后跟拍、短暂焦点游移”等实拍微细节破除 AI 滑腻感。',
      outcome: '让镜头运动具备明确的叙事观看任务，在无须新增道具或群演的前提下显著抬升单场戏的电影空间质感。'
    },
    {
      id: '08',
      category: 'research',
      categoryLabel: '视听研究',
      tag: 'OPEN-SOURCE PREVIS · 30S / 8 SHOTS',
      title: '《一张没有签过的文件》30 秒 8 镜原创电影感实测',
      summary: '完整公开于 GitHub 导演台 2.5 仓库的原创 30 秒 8 镜文字预演研究：仅靠 3 句英文对白、长桌空间距离与唯一一次推近，构建强悬念心理对峙。',
      mediaType: 'svg',
      mediaSrc: 'desk',
      badge: '开源原创预演案例',
      chips: ['30s / 8镜', '同机位对照', '下方可交互体验'],
      challenge: '如何让一场仅有 3 句对白、零激烈肢体冲突的夜办公室对手戏拥有层层递进的心理压迫，而不是流于机械的人脸正反切？',
      craft: '锁定南北长桌物理距离与东侧 180° 同侧双机位；开场从闭合文件夹升起建立空间隔阂，Ellis 两次发言刻意复用完全相同的 65mm 机位形成心理对照，将全段唯一一次缓推近留给 Nora 接收真相的 5 秒静默反应。',
      continuity: '全程保持 3200K 单一台灯物理动机光，文件始终闭合在 Ellis 右掌下无交接，结尾回到初始关系镜，以“物理未变而关系已裂”完成收束。',
      outcome: '作为开源示范收录于 zhao-xiaoxi-director-25，并在本页下方「分镜实验室」中提供完整逐镜交互平面图与 V5.0 参数剖析。',
      jumpToLab: true
    }
  ];

  /* ------------------------------------------------------------------------
     3. Interactive 8-Shot Storyboard Lab Data (V5.0 Upgraded)
     ------------------------------------------------------------------------ */
  const SHOTS = [
    {
      index: '01',
      tc: '0.00—4.00s',
      duration: '4.0s',
      title: '建立关系 / 从文件夹封面缓升',
      func: '空间建立 · 关系距离定调',
      lens: '35mm · T5.6',
      fov: '对角线 FOV 47°',
      tension: 'L2 克制对峙',
      motion: '一档克制稳定（视点缓升定幅）',
      cam: 'CAM A · 35mm',
      camCoords: { x: 248, y: 126, tx1: 112, ty1: 58, tx2: 112, ty2: 196 },
      focusTarget: 'both',
      micro: '【起态】Ellis 右掌稳按北端闭合文件夹；【触发】视点从封面边缘平缓抬升；【余波】Nora 立于南端画左、Ellis 坐于画右，中间大段空桌面构成天然心理鸿沟。',
      dialogue: '（无对白 · 全员闭口）',
      sound: '前景：微弱纸面静压感 ｜ 中景：木桌沉静空间感 ｜ 底噪：3200K 深夜办公室低频空调通风声。',
      frameType: 'wide'
    },
    {
      index: '02',
      tc: '4.00—8.00s',
      duration: '4.0s',
      title: '第一次回答 / 礼貌逐客',
      func: '权力试探 · 躲避眼神基准',
      lens: '65mm · T2.8',
      fov: '对角线 FOV 29°',
      tension: 'L2 表面平静',
      motion: '一档克制稳定（锁定机位基准）',
      cam: 'CAM A1 · 65mm',
      camCoords: { x: 236, y: 92, tx1: 132, ty1: 42, tx2: 146, ty2: 96 },
      focusTarget: 'ellis',
      micro: '【起态】Ellis 胸上近景面向画左；【触发】平静说出逐客台词，右手仍稳按原处文件夹；【余波】句尾眼神先向桌面垂落半拍，泄露轻微回避。',
      dialogue: '“Leave the folder. You can go.”',
      sound: '前景：低沉克制英文男声（100% 冻结）｜ 中景：衣领轻擦 ｜ 底噪：夜间室内通风底声延续。',
      frameType: 'ellis'
    },
    {
      index: '03',
      tc: '8.00—12.50s',
      duration: '4.5s',
      title: 'Nora 追问 / 右手落定桌沿',
      func: '情绪施压 · 身体锚点锁死',
      lens: '40mm · T4.0',
      fov: '对角线 FOV 42°',
      tension: 'L3 步步紧逼',
      motion: '一档克制稳定（无多余晃动）',
      cam: 'CAM B1 · 40mm',
      camCoords: { x: 236, y: 164, tx1: 132, ty1: 158, tx2: 146, ty2: 212 },
      focusTarget: 'nora',
      micro: '【起态】Nora 同侧中近景面向画右，呼吸沉稳；【触发】右手先搭上南端桌沿放稳支点，重心微前倾；【余波】眼神直锁对方，不退让地逼问真相。',
      dialogue: '“I want to hear you say it.”',
      sound: '前景：清晰笃定英文女声（J-cut 轻呼吸先行）｜ 中景：指腹轻触实木桌沿 ｜ 底噪：深夜低频底噪。',
      frameType: 'nora'
    },
    {
      index: '04',
      tc: '12.50—15.00s',
      duration: '2.5s',
      title: '细节特写 / 迟疑先从手指泄露',
      func: '潜台词揭示 · 物理微动',
      lens: '75mm · T4.0',
      fov: '对角线 FOV 18°',
      tension: 'L4 临界静音',
      motion: '一档克制稳定（浅景深锁指节）',
      cam: 'CAM C · 75mm',
      camCoords: { x: 218, y: 112, tx1: 126, ty1: 84, tx2: 148, ty2: 116 },
      focusTarget: 'folder',
      micro: '【起态】掌根保持紧贴闭合文件夹；【触发】五指指节在 1.2 秒内微微屈起收紧，布面封面边角产生真实细微弯曲；【余波】文件依旧未移位、未翻开。',
      dialogue: '（无对白 · 全员闭口）',
      sound: '前景：一次短促克制的布面文件夹摩擦声 ｜ 中景：静默空气感 ｜ 底噪：极低室噪衬托紧绷。',
      frameType: 'hand'
    },
    {
      index: '05',
      tc: '15.00—18.50s',
      duration: '3.5s',
      title: '亲口承认 / 同机位镜像对照',
      func: '核心反转 · 视线决裂',
      lens: '65mm · T2.8',
      fov: '对角线 FOV 29°',
      tension: 'L4 冰冷摊牌',
      motion: '一档克制稳定（100% 复用镜02机位）',
      cam: 'CAM A1 · 复用镜02',
      camCoords: { x: 236, y: 92, tx1: 132, ty1: 42, tx2: 146, ty2: 96 },
      focusTarget: 'ellis',
      micro: '【起态】精确回到镜 02 机位与构图形成心理对照；【触发】Ellis 彻底抬眼直视 Nora 吐出核心台词；【余波】句尾不再低头回避，冷峻承受后果。',
      dialogue: '“I didn’t sign it.”',
      sound: '前景：干脆冷冽英文男声（L-cut 尾韵延入下镜）｜ 中景：空气骤静 ｜ 底噪：低频室噪持续。',
      frameType: 'ellis-direct'
    },
    {
      index: '06',
      tc: '18.50—23.50s',
      duration: '5.0s',
      title: '听者接收 / 全段唯一一次靠近',
      func: '高潮余波 · 唯一推镜特权',
      lens: '65mm · T2.8',
      fov: '对角线 FOV 29°→20°',
      tension: 'L5 情绪顶点',
      motion: '段内唯一切档：缓慢贴近（动作完成前停稳）',
      cam: 'CAM B2 · PUSH-IN',
      camCoords: { x: 204, y: 184, tx1: 132, ty1: 162, tx2: 146, ty2: 204 },
      focusTarget: 'nora',
      micro: '【起态】承接上镜声尾，焦平面锁死 Nora 近侧眼；【触发】嘴唇极轻张开似欲反驳又重新闭合，咽下失落；【余波】视点在微动作结束前彻底停稳，不煽情摆拍。',
      dialogue: '（无对白 · 严禁编词/张嘴发声）',
      sound: '前景：一次极轻克制的鼻息声 ｜ 中景：完全静默留白 ｜ 底噪：同一深夜室内底声贯穿。',
      frameType: 'close'
    },
    {
      index: '07',
      tc: '23.50—26.00s',
      duration: '2.5s',
      title: '撤手离桌 / 无交接定局',
      func: '行动结果 · 放弃争夺',
      lens: '75mm · T4.0',
      fov: '对角线 FOV 18°',
      tension: 'L3 情绪回落',
      motion: '一档克制稳定（定幅观察）',
      cam: 'CAM D · 75mm',
      camCoords: { x: 218, y: 172, tx1: 126, ty1: 152, tx2: 152, ty2: 184 },
      focusTarget: 'nora',
      micro: '【起态】Nora 右手仍压在南端木桌边缘；【触发】手腕先卸力、指尖逐一松开，右手干脆垂回身侧；【余波】露出原本被手掌遮挡的一小片 3200K 暖木反光。',
      dialogue: '（无对白 · 全员闭口）',
      sound: '前景：干脆利落的袖料轻擦声 ｜ 中景：木桌寂静 ｜ 底噪：夜间通风底声。',
      frameType: 'release'
    },
    {
      index: '08',
      tc: '26.00—30.00s',
      duration: '4.0s',
      title: '回到关系 / 物理未变而关系已裂',
      func: '段尾收束 · 6项交接态锁定',
      lens: '40mm · T5.6',
      fov: '对角线 FOV 42°',
      tension: 'L2 冷冽留白',
      motion: '一档克制稳定（静观收尾）',
      cam: 'CAM A · 40mm',
      camCoords: { x: 248, y: 126, tx1: 112, ty1: 58, tx2: 112, ty2: 196 },
      focusTarget: 'both',
      micro: '【起态】两人仍维持初始站坐脚位，Nora 并未转身离开；【触发】文件依旧闭合在 Ellis 右掌之下，Nora 双手自然垂落身侧；【余波】空桌面再度横亘两人之间，形成段末 6 项硬交接状态。',
      dialogue: '（无对白 · 严禁段尾平静微笑摆拍）',
      sound: '前景：无 ｜ 中景：空旷房间残响 ｜ 底噪：3200K 深夜办公室底噪平稳淡出。',
      frameType: 'wide'
    }
  ];

  /* ------------------------------------------------------------------------
     4. V5.0 7-Column Anatomy Data
     ------------------------------------------------------------------------ */
  const COLUMNS = [
    {
      code: 'COL 01',
      name: '【场景】',
      rule: '世界坐标锚定 · 禁罗盘 & 防背景贴片',
      must: '顶部单列本段实际出镜场景 `名称 = ` 自由 `@` 绑定行，显式声明单责防污染项（仅继承空间结构与材质，禁宽广角畸变与拼图白底）；写清固定实体锚点、活动区/禁入区、高度差、用旧材质肌理与唯一物理光源，声明“背景不随人物转身贴片旋转”。',
      ban: '严禁使用东西南北罗盘混算；严禁堆砌“电影感/8K/大片质感”空词；严禁凭空编造参考图里不存在的门窗；严禁伪造不存在的 `【图N】` 悬空编号。',
      sample: `【场景】\n深夜高层办公室 = @场景_夜办公室（单责：仅继承房间布局、长木桌与3200K台灯位置；严禁广角畸变与拼图白底）\n固定空间：纵深木质长桌居中，北端临落地窗，南端通向紧闭实木门；唯一主光为北端左侧3200K实体台灯，背景墙面与窗景严格按世界坐标锁定，不随角色转身贴片旋转。`
    },
    {
      code: 'COL 02',
      name: '【人设】',
      rule: '零服装复述 · 零站位描写 · 状态累积',
      must: '顶部单列本段出镜角色 `英文原名 = ` 绑定行（声明仅继承五官发型，反向废除人设板静态坐站姿、平静微笑与三视图白底）；明确三层人数与阵营边界；主角在前一人一行，只写身份关系、跨镜累积不重置的状态阶段、目标驱动情绪弧线与自然肤质（脸不涂亮）。',
      ban: '【人设】严禁复述服装款式与细节（防止与人设板冲突）；严禁写入站位关系（全部站位统一收口【站位】）；严禁写心理小传、否定式预告、机械挑眉/闭眼抿嘴与中英混名。',
      sample: `【人设】\nNora = @IP_Nora（单责：仅锁定五官与发型；废除参考图静态微笑、站姿与白底拼图）\nEllis = @IP_Ellis（单责：仅锁定五官与发型；废除参考图静态坐姿与白底拼图）\n本段共2人：Nora（追问者，克制紧绷→无声受挫，状态跨镜累积不重置，自然哑光肤质不提亮）；Ellis（守密者，防御回避→冷峻直视，自然受光保留暗部）。`
    },
    {
      code: 'COL 03',
      name: '【道具】',
      rule: '证据测试 · 跨场唯一英文锁定词',
      must: '仅列本段真实出镜或被身体接触、通过“证据测试”的叙事道具；单责隔离（禁商品包装/白底/多余手部）；写清跨场唯一英文锁定短语、数量、受光质感、识别面、初态、唯一变化镜号与段末归宿；手机/文件额外写明五步 UI/开合状态。',
      ban: '严禁列出留在口袋、包内或画外全程不出镜的道具；严禁塞入无叙事功能的纯装饰杂物，防止模型误触发无关物品入画。',
      sample: `【道具】\nnavy-linen-legal-folder（1份，深蓝粗布纹硬壳文件夹，单责：无包装无白底无手部）\n初态：闭合平放于长桌北端 Ellis 右掌之下；变化镜号：镜04 封面边角随指节收紧微弯，全程未翻开、未交接；段末归宿：仍闭合停留在原坐标。`
    },
    {
      code: 'COL 04',
      name: '【站位】',
      rule: '唯一站位收口 · 七步因果 · 6项段末交接卡',
      must: '分三块写透：① 起初站位（唯一集中写全员三维脚位、朝向、视线、相对左右与活动区）；② 关键移动与接触（七步物理因果、手部归属“接稳再松手”、世界坐标背景转换）；③ 段末交接状态卡（脚位/朝向/持物/视线/情绪余波/环境状态 6 项硬指标直承下段）。',
      ban: '严禁混用罗盘方位；严禁写“画面裁掉某人但其实还在原位”的无效说明；严禁把意外事件直接当成动作物理终点。',
      sample: `【站位】\n起初站位：长桌南北纵向放置；Ellis 坐于北端椅内面朝南，右掌按文件夹；Nora 站于南端桌外一臂处面朝北，双脚朝桌沿，两人沿同侧180°轴线对视。\n关键移动：镜03 Nora 右手落南端桌沿稳住重心；镜07 卸力松指垂回身侧；全程无越桌与文件交接。\n段末交接卡：1.脚位不变 2.Nora未转身 3.文件仍闭合在Ellis掌下 4.视线冷对 5.Nora双手垂侧 6.3200K台灯光比不变。`
    },
    {
      code: 'COL 05',
      name: '【视觉风格】（严禁偏离）',
      rule: '6大成像宪法六选一 · L1–L5 · 四档运动 · R20',
      must: '① 从 6 大视觉成像体系（数字电影/化学胶片 250D&500T/温润柔光/高反差暗夜/宽银幕/风格图定制）中选定全集唯一地基，跨段严禁漂移；24fps/180°快门与反塑料底线；② 标定 L1–L5 视觉张力与四档摄影运动（段内最多切档 1 次）；③ 锁定物理动机光与反 AI 四条纠偏。',
      ban: '严禁正面写入摇臂/滑轨/推轨/三脚架等幕后器材实体（R20 一票否决）；严禁千剧一律强套胶片；严禁列片名或真实导演名；严禁无动机假炫光与广告均匀亮光。',
      sample: `【视觉风格】（严禁偏离）\n成像宪法：化学胶片暗夜实拍（500T · 3200K 基准），24fps/180°自然运动模糊，细腻胶片颗粒与真实暗部层次，严禁数字磨皮与人脸无动机提亮。\n张力与运动：L2→L5 递进；采用一档克制稳定，仅在镜06触发唯一一次缓慢贴近并在微动作结束前停稳；严格遵循物理动机光，杜绝背景贴片与假炫光。`
    },
    {
      code: 'COL 06',
      name: '【精准时间码、表演与对白】',
      rule: 'FOV + 微细节 + 三段微表演 + 冻结原声 + 三层声景',
      must: '逐镜写明 起止秒｜镜XX【功能：本镜变化】 → 观察侧、对角线 FOV（18°/29°/47°）与自然边界裁切、前中后景、实拍微细节 → 三段时序微表演（起态/触发/余波）→ 独行 100% 冻结英语原声 → 声音｜（前景/中景/底噪三层声景与 J/L-cut）。',
      ban: '严禁出现 0.07s 伪精度时间码；严禁在 2 秒短镜塞入多步复合动作；严禁写入具体乐器名；严禁漏写非说话人闭口标注与放任段尾平静微笑摆拍。',
      sample: `15.00—18.50 秒｜镜05【核心承认：同机位对照】\n严格复用镜02 东侧观察位，对角线 FOV 29°（65mm），前景桌沿虚化；Ellis 从垂眼状态干脆抬眼直视画左 Nora，下颌微收，发声后不再回避，Nora 在画外保持静默。\n“I didn’t sign it.”\n声音｜前景：冷峻克制英文男声（L-cut 尾韵延入镜06）｜中景：空气骤静 ｜底噪：3200K 室内低频通风声。`
    },
    {
      code: 'COL 07',
      name: '【硬性生成约束】',
      rule: '6–8 条正面短句 · 反 AI 四条 · P0 防线',
      must: '凝练为 6–8 条高执行力正面短句：锁定总时长/镜数/9:16画幅、精确英文起音次数与对应镜号（含防编词声明）、多人与无对白镜闭口清单、参考图单责防污染、反 AI 四条（脸不提亮/背景不贴片/状态不重置/段尾不摆拍）、零幕后设备入画、段尾终态一致。',
      ban: '严禁堆砌几十条同义负面词（防止模型“粉红大象效应”反向触发错误）；严禁在约束栏重复抄写整段台词全文。',
      sample: `【硬性生成约束】\n1. 竖屏 9:16、总长 30 秒、共 8 镜，真人实拍质感，全程无任何字幕与幕后摄影器材入画。\n2. 全段恰好 3 次英语起音（镜02、镜03、镜05），严格逐字对应，其余镜头及非说话人全程闭口不编词。\n3. 参考图单责隔离：场景不带多余人物，人设不继承白底三视图与静态微笑。\n4. 反 AI 四条：面部保留物理暗部不提亮、背景不随人贴片旋转、情绪跨镜累积不重置、段尾严禁微笑摆拍。`
    }
  ];

  /* ------------------------------------------------------------------------
     5. 9-Agent Pipeline & L0–L3 Compute Tiering Data
     ------------------------------------------------------------------------ */
  const AGENTS = [
    {
      code: 'A00',
      name: '制片总控',
      tier: 'L2',
      tierLabel: 'L2 · 协同中模',
      role: '接件建项、运行模式分流与全链路状态台账统筹',
      input: '剧目剧本原稿、资产链接清单、集段目标与交付终点（TXT / 质检包 / 视频投产）。',
      output: '标准化生产目录、全剧单次资产索引缓存、并发分片调度计划与阶段验收单。',
      guard: '严格区分开工全流程 / 导演续作 / 纯视频批次，杜绝重复查库与手工建表。'
    },
    {
      code: 'A01',
      name: '资产锁定',
      tier: 'L0',
      tierLabel: 'L0 · 0-Token 脚本',
      role: '双源资产 8 线程并发下载与图文配对审核看板生成',
      input: '场表资产清单 + 生成平台资产库单次缓存快照。',
      output: '本地离线实图包、场景道具对照审核看板 HTML/MD、资产 ID 与 URL 唯一映射表。',
      guard: '全剧只查 1 次平台库，0-Token 脚本自动识别含人脸本地图并标记强制走 IP 槽。'
    },
    {
      code: 'A02',
      name: '读本拆段',
      tier: 'L3',
      tierLabel: 'L3 · 主力推理',
      role: '零改词剧作诊断、四步读本分析与 30 秒集段切分',
      input: '分集英文/中英原稿、上集段末 6 项交接状态卡。',
      output: '戏剧弧、事件因果表、三层知情表、镜头覆盖矩阵与 ≤70–75 词/段分段规划表（闸门 0）。',
      guard: '发现逻辑漏洞只用最小可逆舞台调度修通，严禁擅自改动原对白或剧情走向。'
    },
    {
      code: 'A03',
      name: '美术审图',
      tier: 'L2',
      tierLabel: 'L2 · 协同中模',
      role: '多视角空场图、180°反打补图与人设板一致性核验',
      input: '看板实图、本集分场清单与视觉成像体系宪法。',
      output: '新增/修订静态资产提示词、本地补图落盘清单及参考图单责隔离声明。',
      guard: '绝不篡改已有合法库内链接，以并行追加方式补齐 180° 反打与缺失道具图。'
    },
    {
      code: 'A04',
      name: '七栏导演',
      tier: 'L3',
      tierLabel: 'L3 · 主力推理',
      role: 'A/I/L 平面图先行，编译 Seedance 2.5 V5.0 七栏可执行正文',
      input: '闸门 0 规划表、锁定资产映射、全集视觉宪法与上段交接卡。',
      output: '单栏单责、逐镜时间码、对角线 FOV、三段微表演与三层声景的正式七栏 TXT。',
      guard: '落盘即跑 validate_prompt.py 程序硬核验，确保 0 硬错误后方可进入独立复审。'
    },
    {
      code: 'A05',
      name: '独立质检',
      tier: 'L3',
      tierLabel: 'L3 · 主力推理',
      role: '脱离编剧视角执行 R01–R24 质检门禁与 12 项视听独立盲审',
      input: 'A04 七栏定稿 TXT、原始台词清单、资产实图与相邻段交接卡。',
      output: '独立审读评分报告（95分+ & P0=0 放行）、P0/P1 阻断清单与逐栏修订建议。',
      guard: '作者与质检严格分权；14 条 P0 一票否决自动拦截漏词、穿帮、器材入画与站位跳轴。'
    },
    {
      code: 'A06',
      name: '分集打包',
      tier: 'L0',
      tierLabel: 'L0 · 0-Token 脚本',
      role: '自动化结构整理、投前 P0/P1 秒级防错与 SHA-256 指纹锁',
      input: '过检分集 TXT 批次、资产映射表与历史提交回执台账。',
      output: '官方标准 JSON 投产包、0-Token 投前审查报告、去重校验指纹与分集交付包。',
      guard: '阻断悬空 @/标签、宽高比超限与同版本重复提交，零额外 Token 消耗。'
    },
    {
      code: 'A07',
      name: '视频执行',
      tier: 'L1',
      tierLabel: 'L1 · 轻量执行',
      role: '松耦合双引擎极速投产，拿到回执即落盘交付',
      input: 'A06 过检投产包与单次缓存资产映射。',
      output: '每段 HTTP 200 任务回执（WFId）与可断点续传的总回执台账。',
      guard: '主方案 A 剪贴板 JSON 连发 6–12s/段；遇本地带人脸图自动切备用方案 B 便携桥接。'
    },
    {
      code: 'EXPERT',
      name: '疑难返修',
      tier: 'L3',
      tierLabel: 'L3 · 主力推理',
      role: '看真实成片逐锚点诊断，回溯最早错镜执行单镜定向返修',
      input: '真实生成视频与音轨、原七栏提示词与问题时码反馈。',
      output: '最早错镜诊断书、TARGET / CHANGE / PROTECTED 局部改图词与定向替换七栏段。',
      guard: '冻结全部未授权变动项，连带复算相邻双剪点与声尾，绝不全段盲目重抽。'
    }
  ];

  /* ------------------------------------------------------------------------
     6. Storyboard SVG Generators (Cinema Dark Olive + #d9ee99 Viewfinder)
     ------------------------------------------------------------------------ */
  function renderFloorPlan(shot) {
    const c = shot.camCoords;
    const ellisActive = shot.focusTarget === 'ellis' || shot.focusTarget === 'both';
    const noraActive = shot.focusTarget === 'nora' || shot.focusTarget === 'both';
    const folderActive = shot.focusTarget === 'folder' || shot.focusTarget === 'both';

    return `<svg viewBox="0 0 320 260" role="img" aria-label="镜头 ${shot.index} 机位平面图">
      <defs>
        <pattern id="fp-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#9caa90" stroke-opacity="0.14"/>
        </pattern>
        <linearGradient id="fp-cone" x1="1" y1="0.5" x2="0" y2="0.5">
          <stop offset="0%" stop-color="#d9ee99" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#d9ee99" stop-opacity="0.03"/>
        </linearGradient>
      </defs>
      <rect width="320" height="260" fill="#151d18"/>
      <rect width="320" height="260" fill="url(#fp-grid)"/>
      <rect x="26" y="20" width="268" height="220" fill="#1d2720" stroke="#788670" stroke-width="1.4"/>
      <line x1="138" y1="32" x2="138" y2="228" stroke="#d9ee99" stroke-opacity="0.55" stroke-dasharray="4 5" stroke-width="1.4"/>
      <text x="36" y="38" font-family="ui-monospace,monospace" font-size="8.5" fill="#9ea998">180° AXIS</text>
      <text x="284" y="38" text-anchor="end" font-family="ui-monospace,monospace" font-size="8.5" fill="#9ea998">SAME-SIDE</text>
      <!-- Lamp 3200K -->
      <circle cx="64" cy="96" r="15" fill="#d5c281" fill-opacity="0.16"/>
      <circle cx="64" cy="96" r="5" fill="#e5d092"/>
      <text x="64" y="124" text-anchor="middle" font-family="ui-monospace,monospace" font-size="8.5" fill="#d5c281">3200K</text>
      <!-- Long Table -->
      <rect x="98" y="84" width="80" height="92" rx="2" fill="#7c6b4f" stroke="#cbb893" stroke-width="1.3"/>
      <!-- Folder -->
      <rect x="122" y="92" width="32" height="16" rx="1.5" fill="${folderActive ? '#d9ee99' : '#2a372a'}" stroke="#a4b191"/>
      <text x="138" y="103" text-anchor="middle" font-family="ui-monospace,monospace" font-size="7" fill="${folderActive ? '#162015' : '#eeeae1'}" font-weight="700">DOC</text>
      <!-- Active Camera Cone -->
      <path d="M${c.x} ${c.y} L${c.tx1} ${c.ty1} L${c.tx2} ${c.ty2} Z" fill="url(#fp-cone)"/>
      <line x1="${c.x}" y1="${c.y}" x2="${c.tx1}" y2="${c.ty1}" stroke="#d9ee99" stroke-opacity="0.55"/>
      <line x1="${c.x}" y1="${c.y}" x2="${c.tx2}" y2="${c.ty2}" stroke="#d9ee99" stroke-opacity="0.55"/>
      <!-- Ellis (North) -->
      <circle cx="138" cy="56" r="12" fill="${ellisActive ? '#d9ee99' : '#6f7e6c'}" stroke="#162015" stroke-width="3"/>
      <text x="138" y="38" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9.5" fill="${ellisActive ? '#d9ee99' : '#9aa694'}" font-weight="700">ELLIS</text>
      <!-- Nora (South) -->
      <circle cx="138" cy="202" r="12" fill="${noraActive ? '#d9ee99' : '#6f7e6c'}" stroke="#162015" stroke-width="3"/>
      <text x="138" y="228" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9.5" fill="${noraActive ? '#d9ee99' : '#9aa694'}" font-weight="700">NORA</text>
      <!-- Active Camera Marker -->
      <circle cx="${c.x}" cy="${c.y}" r="11" fill="#d9ee99" fill-opacity="0.2"/>
      <circle cx="${c.x}" cy="${c.y}" r="5.5" fill="#d9ee99" stroke="#162015" stroke-width="2"/>
      <text x="${c.x}" y="${c.y - 14}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="9" fill="#d9ee99" font-weight="700">CAM</text>
    </svg>`;
  }

  function renderFraming(shot) {
    let inner = '';
    let tag = '';
    if (shot.frameType === 'wide') {
      tag = 'RELATIONSHIP · 9:16';
      inner = `
        <rect x="20" y="138" width="120" height="18" fill="#8b7756"/>
        <path d="M32 156V196M128 156V196" stroke="#8b7756" stroke-width="4.5"/>
        <rect x="104" y="130" width="24" height="8" fill="#3b4837" stroke="#b5c2a8"/>
        <circle cx="38" cy="84" r="13" fill="#d9ee99"/>
        <path d="M38 97V148M38 112L56 128M38 148L29 194M38 148L47 194" stroke="#d9ee99" stroke-width="6" stroke-linecap="round" fill="none"/>
        <circle cx="122" cy="106" r="11" fill="#a2b19a"/>
        <path d="M122 117V150L104 158L106 190M122 126L106 130" stroke="#a2b19a" stroke-width="6" stroke-linecap="round" fill="none"/>
        <line x1="54" y1="88" x2="108" y2="104" stroke="#d9ee99" stroke-dasharray="3 4" stroke-opacity="0.6"/>
      `;
    } else if (shot.frameType === 'hand' || shot.frameType === 'release') {
      tag = shot.frameType === 'hand' ? 'INSERT · HAND TENSION' : 'INSERT · HAND RELEASE';
      inner = shot.frameType === 'hand'
        ? `<rect x="10" y="148" width="140" height="30" fill="#8f7a58"/>
           <rect x="36" y="124" width="88" height="26" fill="#323f2e" stroke="#b2bf9f"/>
           <path d="M124 62 L106 114 L78 126 L56 128" fill="none" stroke="#d9ee99" stroke-width="15" stroke-linecap="round"/>
           <path d="M56 128 L66 136" stroke="#162015" stroke-width="2"/>`
        : `<rect x="10" y="148" width="140" height="30" fill="#8f7a58"/>
           <ellipse cx="78" cy="158" rx="26" ry="5" fill="#e5d092" fill-opacity="0.5"/>
           <path d="M108 58 L88 106 L70 124" fill="none" stroke="#d9ee99" stroke-width="14" stroke-linecap="round"/>
           <path d="M70 124 L56 144" stroke="#d9ee99" stroke-dasharray="4 4" stroke-width="2"/>`;
    } else {
      const isEllis = shot.frameType === 'ellis' || shot.frameType === 'ellis-direct';
      const isClose = shot.frameType === 'close';
      const cx = isEllis ? 96 : 64;
      const r = isClose ? 34 : 25;
      const cy = isClose ? 104 : 96;
      const col = isEllis ? '#a2b19a' : '#d9ee99';
      tag = isClose ? 'CU · PUSH-IN' : isEllis ? 'ELLIS · CU' : 'NORA · MCU';
      inner = `
        <line x1="22" y1="36" x2="22" y2="210" stroke="#7d8f75" stroke-opacity="0.35" stroke-width="3"/>
        <line x1="138" y1="36" x2="138" y2="210" stroke="#7d8f75" stroke-opacity="0.35" stroke-width="3"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}" fill-opacity="0.24" stroke="${col}" stroke-width="2.2"/>
        <path d="M${cx - r - 12} 214 V166 Q${cx} 134 ${cx + r + 12} 166 V214" fill="${col}" fill-opacity="0.16" stroke="${col}" stroke-width="1.8"/>
        <line x1="${cx}" y1="${cy}" x2="${isEllis ? 20 : 140}" y2="${shot.frameType === 'ellis' ? cy + 20 : cy}" stroke="#d9ee99" stroke-width="1.5" stroke-dasharray="4 4"/>
        <circle cx="${isEllis ? cx - 9 : cx + 9}" cy="${cy - 3}" r="3" fill="${col}"/>
        ${isClose ? `<rect x="26" y="54" width="108" height="106" fill="none" stroke="#d9ee99" stroke-dasharray="4 4" stroke-opacity="0.6"/>` : ''}
      `;
    }

    return `<svg viewBox="0 0 280 260" role="img" aria-label="镜头 ${shot.index} 9比16 构图示意">
      <rect width="280" height="260" fill="#141c17"/>
      <rect x="60" y="10" width="160" height="240" fill="#243128" stroke="#9dac92" stroke-width="1.3"/>
      <svg x="60" y="10" width="160" height="240" viewBox="0 0 160 240">
        <line x1="53" y1="0" x2="53" y2="240" stroke="#a9bc99" stroke-opacity="0.14"/>
        <line x1="107" y1="0" x2="107" y2="240" stroke="#a9bc99" stroke-opacity="0.14"/>
        <line x1="0" y1="80" x2="160" y2="80" stroke="#a9bc99" stroke-opacity="0.14"/>
        <line x1="0" y1="160" x2="160" y2="160" stroke="#a9bc99" stroke-opacity="0.14"/>
        ${inner}
        <path d="M10 10H24M10 10V24M150 10H136M150 10V24M10 230H24M10 230V216M150 230H136M150 230V216" fill="none" stroke="#d9ee99" stroke-width="1.3"/>
        <text x="80" y="226" text-anchor="middle" font-family="ui-monospace,monospace" font-size="8.5" fill="#d9ee99" font-weight="700">${tag}</text>
      </svg>
      <text x="16" y="240" font-family="ui-monospace,monospace" font-size="9" fill="#a2b09c">9:16</text>
      <text x="266" y="240" text-anchor="end" font-family="ui-monospace,monospace" font-size="9" fill="#a2b09c">${shot.lens.split('·')[0].trim()}</text>
    </svg>`;
  }

  /* ------------------------------------------------------------------------
     7. Hero Portrait / Blocking Live Switcher
     ------------------------------------------------------------------------ */
  const heroPortraitPane = document.getElementById('hero-pane-portrait');
  const heroBlockingPane = document.getElementById('hero-pane-blocking');
  const heroFigLabel = document.getElementById('heroart-label');
  const heroFootLabel = document.getElementById('heroart-foot');
  const heroSwitchBtns = [...document.querySelectorAll('[data-hero-view]')];

  function setHeroView(view) {
    const isPortrait = view === 'portrait';
    heroPortraitPane.hidden = !isPortrait;
    heroBlockingPane.hidden = isPortrait;
    heroFigLabel.textContent = isPortrait
      ? 'FIG. 01 / DIRECTOR PORTRAIT · BEIJING'
      : 'FIG. 01 / SCENE BLOCKING · 180° AXIS PLAN';
    if (heroFootLabel) {
      heroFootLabel.textContent = isPortrait
        ? 'CECIL ZHAO · MONOGRAPH EDITION 2026'
        : 'DIRECTOR FLOORPLAN · ELLIS & NORA 30S STUDY';
    }
    heroSwitchBtns.forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.heroView === view));
    });
  }
  heroSwitchBtns.forEach((btn) => btn.addEventListener('click', () => setHeroView(btn.dataset.heroView)));

  /* ------------------------------------------------------------------------
     8. Cases Grid + Filters + Warm Paper Modal
     ------------------------------------------------------------------------ */
  const projectsEl = document.getElementById('projects');
  const caseCountEl = document.getElementById('case-count');
  const filterBtns = [...document.querySelectorAll('.filter')];

  function renderCases() {
    projectsEl.innerHTML = CASES.map((c) => {
      const thumb = c.mediaType === 'img'
        ? `<img src="${c.mediaSrc}" alt="${c.title}" loading="eager">`
        : blockingDiagram(c.mediaSrc);

      return `
        <article class="project ${c.featured ? 'maincase' : ''}" data-category="${c.category}">
          <div class="thumb">
            ${thumb}
            <span class="mark mono">${c.badge}</span>
            <span class="num mono">CASE / ${c.id}</span>
          </div>
          <div class="projectbody">
            <div class="tag">${c.categoryLabel} · ${c.tag}</div>
            <h3>${c.title}</h3>
            <p>${c.summary}</p>
            <div class="case-chips">${c.chips.map((t) => `<span>${t}</span>`).join('')}</div>
            <button class="textbtn" type="button" data-case="${c.id}" aria-label="查看 ${c.title} 完整拆解">
              <span>查看完整导演与工程拆解</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  function applyFilter(cat) {
    filterBtns.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.filter === cat)));
    let visible = 0;
    projectsEl.querySelectorAll('.project').forEach((card) => {
      const show = cat === 'all' || card.dataset.category === cat;
      card.hidden = !show;
      if (show) visible += 1;
    });
    caseCountEl.textContent = `显示 ${visible} / ${CASES.length} 项实战与研究案例`;
  }
  filterBtns.forEach((btn) => btn.addEventListener('click', () => applyFilter(btn.dataset.filter)));

  // Accessible <dialog> Modal
  const dialog = document.getElementById('case-dialog');
  const dialogMeta = document.getElementById('dialog-meta');
  const dialogBody = document.getElementById('dialogbody');
  const dialogClose = document.getElementById('dialog-close');
  let lastTrigger = null;

  function openCaseModal(id) {
    const c = CASES.find((x) => x.id === id);
    if (!c) return;
    dialogMeta.textContent = `CASE ${c.id} / ${c.categoryLabel} · ${c.badge}`;
    const visual = c.mediaType === 'img'
      ? `<img src="${c.mediaSrc}" alt="${c.title}">`
      : blockingDiagram(c.mediaSrc);

    dialogBody.innerHTML = `
      <h2 id="dialog-title">${c.title}</h2>
      <p class="dialog-lead">${c.summary}</p>
      <div class="dialog-visual">${visual}</div>
      <div class="dialog-grid">
        <div class="dialog-card">
          <span class="mono">01 / 背景与挑战</span>
          <p>${c.challenge}</p>
        </div>
        <div class="dialog-card">
          <span class="mono">02 / 导演与技术拆解</span>
          <p>${c.craft}</p>
        </div>
        <div class="dialog-card">
          <span class="mono">03 / 资产与连续性控制</span>
          <p>${c.continuity}</p>
        </div>
        <div class="dialog-card">
          <span class="mono">04 / 证据边界与交付成果</span>
          <p>${c.outcome}</p>
        </div>
      </div>
      <div class="dialog-foot">
        <span class="mono" style="color: var(--ink-muted)">HYBRID-SAFE DISCLOSURE · NDA COMPLIANT</span>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          ${c.jumpToLab ? '<button class="btn primary" type="button" id="modal-jump-lab">进入 8 镜分镜实验室 ↓</button>' : ''}
          <a class="btn" style="color: var(--ink); border-color: var(--lightline-strong)" href="https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills" target="_blank" rel="noopener">查看开源规范仓库 ↗</a>
        </div>
      </div>
    `;

    dialog.showModal();
    document.body.style.overflow = 'hidden';

    const jumpBtn = document.getElementById('modal-jump-lab');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        dialog.close();
        document.getElementById('lab').scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  projectsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-case]');
    if (!btn) return;
    lastTrigger = btn;
    openCaseModal(btn.dataset.case);
  });
  dialogClose.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  });

  /* ------------------------------------------------------------------------
     9. Storyboard Lab Controller (Mode A Player + Mode B V5.0 Anatomy)
     ------------------------------------------------------------------------ */
  const tabPlayer = document.getElementById('tab-player');
  const tabAnatomy = document.getElementById('tab-anatomy');
  const panelPlayer = document.getElementById('panel-player');
  const panelAnatomy = document.getElementById('panel-anatomy');

  function switchLabMode(mode) {
    const isPlayer = mode === 'player';
    tabPlayer.setAttribute('aria-selected', String(isPlayer));
    tabAnatomy.setAttribute('aria-selected', String(!isPlayer));
    panelPlayer.hidden = !isPlayer;
    panelAnatomy.hidden = isPlayer;
    if (!isPlayer) stopPlayback();
  }
  tabPlayer.addEventListener('click', () => switchLabMode('player'));
  tabAnatomy.addEventListener('click', () => switchLabMode('anatomy'));

  // Mode A: 8-Shot Player
  const timelineEl = document.getElementById('timeline');
  const floorplanEl = document.getElementById('floorplan-svg');
  const framingEl = document.getElementById('framing-svg');
  const shotdescEl = document.getElementById('shotdesc');
  const fpCamTag = document.getElementById('fp-cam-tag');
  const frameTcTag = document.getElementById('frame-tc-tag');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnPlay = document.getElementById('btn-play');

  let currentShot = 0;
  let playTimer = null;

  function renderTimeline() {
    timelineEl.innerHTML = SHOTS.map((s, idx) => `
      <button class="shot" type="button" data-shot="${idx}" aria-pressed="false" aria-label="镜头 ${s.index} ${s.tc} ${s.title}">
        ${s.index}<span>${s.duration}</span>
      </button>
    `).join('');
  }

  function selectShot(idx) {
    currentShot = (idx + SHOTS.length) % SHOTS.length;
    const s = SHOTS[currentShot];
    timelineEl.querySelectorAll('.shot').forEach((b, i) => {
      b.setAttribute('aria-pressed', String(i === currentShot));
    });
    fpCamTag.textContent = s.cam;
    frameTcTag.textContent = s.tc;
    floorplanEl.innerHTML = renderFloorPlan(s);
    framingEl.innerHTML = renderFraming(s);
    shotdescEl.innerHTML = `
      <div class="shotdesc-top">
        <span class="kicker">SHOT ${s.index} / ${s.tc} · ${s.lens}</span>
        <span class="mono tension-chip">${s.tension}</span>
      </div>
      <h4>${s.title}</h4>
      <div class="shot-pills">
        <span>${s.fov}</span>
        <span>${s.func}</span>
        <span>${s.motion}</span>
      </div>
      <p><strong style="color:var(--text)">微表演三段时序：</strong>${s.micro}</p>
      <div class="shot-dialogue">${s.dialogue}</div>
      <p style="margin-bottom:0"><strong style="color:var(--text)">三层声景设计：</strong>${s.sound}</p>
    `;
  }

  function stopPlayback() {
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
    }
    btnPlay.setAttribute('aria-pressed', 'false');
    btnPlay.textContent = '▶ 自动预演 30s';
  }

  function togglePlayback() {
    if (playTimer) {
      stopPlayback();
      return;
    }
    btnPlay.setAttribute('aria-pressed', 'true');
    btnPlay.textContent = '❚❚ 暂停预演';
    playTimer = setInterval(() => selectShot(currentShot + 1), 2800);
  }

  timelineEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-shot]');
    if (!b) return;
    stopPlayback();
    selectShot(Number(b.dataset.shot));
  });
  timelineEl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); stopPlayback(); selectShot(currentShot + 1); timelineEl.children[currentShot].focus(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); stopPlayback(); selectShot(currentShot - 1); timelineEl.children[currentShot].focus(); }
  });
  btnPrev.addEventListener('click', () => { stopPlayback(); selectShot(currentShot - 1); });
  btnNext.addEventListener('click', () => { stopPlayback(); selectShot(currentShot + 1); });
  btnPlay.addEventListener('click', togglePlayback);

  // Mode B: V5.0 7-Column Anatomy
  const anatomyNav = document.getElementById('anatomy-nav');
  const anatomyDetail = document.getElementById('anatomy-detail');

  function renderAnatomyNav() {
    anatomyNav.innerHTML = COLUMNS.map((col, idx) => `
      <button class="col-tab" type="button" role="tab" data-col="${idx}" aria-selected="${idx === 0}">
        <strong>${col.name}</strong>
        <span class="mono">${col.code}</span>
      </button>
    `).join('');
  }

  function selectColumn(idx) {
    const col = COLUMNS[idx];
    anatomyNav.querySelectorAll('.col-tab').forEach((b, i) => {
      b.setAttribute('aria-selected', String(i === idx));
    });
    anatomyDetail.innerHTML = `
      <div class="anatomy-head">
        <h3>${col.name}</h3>
        <span class="mono rule-tag">${col.rule}</span>
      </div>
      <div class="anatomy-cols">
        <div class="anatomy-box">
          <span class="mono">✓ V5.0 必写核心与隔离边界</span>
          <p>${col.must}</p>
        </div>
        <div class="anatomy-box ban">
          <span class="mono">✕ 反向防污染与明确剔除噪声</span>
          <p>${col.ban}</p>
        </div>
      </div>
      <pre class="code-sample">${col.sample}</pre>
    `;
  }

  anatomyNav.addEventListener('click', (e) => {
    const b = e.target.closest('[data-col]');
    if (b) selectColumn(Number(b.dataset.col));
  });

  /* ------------------------------------------------------------------------
     10. 9-Agent Pipeline & L0–L3 Compute Tiering Controller
     ------------------------------------------------------------------------ */
  const agentFlowEl = document.getElementById('agent-flow');
  const agentInspectorEl = document.getElementById('agent-inspector');
  const tierButtons = [...document.querySelectorAll('.tier-btn')];
  let activeAgentIdx = 4; // Highlight A04 七栏导演 by default
  let activeTier = 'all';

  function renderAgents() {
    agentFlowEl.innerHTML = AGENTS.map((ag, idx) => `
      <button class="agent-node" type="button" role="listitem" data-agent="${idx}" data-tier="${ag.tier}" aria-pressed="${idx === activeAgentIdx}">
        <span class="agent-code">${ag.code}</span>
        <span class="agent-name">${ag.name}</span>
        <span class="agent-tier">${ag.tier}</span>
      </button>
    `).join('');
  }

  function selectAgent(idx) {
    activeAgentIdx = idx;
    const ag = AGENTS[idx];
    agentFlowEl.querySelectorAll('.agent-node').forEach((node, i) => {
      node.setAttribute('aria-pressed', String(i === idx));
      const matchTier = activeTier === 'all' || node.dataset.tier === activeTier;
      node.classList.toggle('dimmed', !matchTier);
    });
    agentInspectorEl.innerHTML = `
      <div class="ai-col">
        <span class="mono">${ag.code} · ${ag.tierLabel}</span>
        <h4>${ag.name} — 核心职责</h4>
        <p>${ag.role}</p>
      </div>
      <div class="ai-col">
        <span class="mono">INPUT → OUTPUT 交付物</span>
        <p><strong>输入：</strong>${ag.input}<br><strong>输出：</strong>${ag.output}</p>
      </div>
      <div class="ai-col">
        <span class="mono">COST &amp; QUALITY GUARDRAIL</span>
        <p>${ag.guard}</p>
      </div>
    `;
  }

  function applyTier(tier) {
    activeTier = tier;
    tierButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.tier === tier)));
    if (tier !== 'all') {
      const firstMatch = AGENTS.findIndex((a) => a.tier === tier);
      if (firstMatch >= 0) activeAgentIdx = firstMatch;
    }
    selectAgent(activeAgentIdx);
  }

  agentFlowEl.addEventListener('click', (e) => {
    const node = e.target.closest('[data-agent]');
    if (node) selectAgent(Number(node.dataset.agent));
  });
  tierButtons.forEach((btn) => btn.addEventListener('click', () => applyTier(btn.dataset.tier)));

  /* ------------------------------------------------------------------------
     11. Gallery Triptych Focus, Navigation, Email Copy & Print
     ------------------------------------------------------------------------ */
  const monoCards = [...document.querySelectorAll('.monograph-card')];
  monoCards.forEach((card) => {
    const activate = () => monoCards.forEach((c) => c.classList.toggle('is-active', c === card));
    card.addEventListener('mouseenter', activate);
    card.addEventListener('focus', activate);
    card.addEventListener('click', activate);
  });

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Nav Spy
  const spyTargets = [...document.querySelectorAll('main section[id]')];
  const navMap = new Map([...document.querySelectorAll('[data-nav]')].map((a) => [a.dataset.nav, a]));
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navMap.forEach((a) => a.classList.remove('active'));
        const link = navMap.get(entry.target.id);
        if (link) link.classList.add('active');
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    spyTargets.forEach((el) => spy.observe(el));
  }

  // Email Copy Buttons + Toast
  const copyButtons = [...document.querySelectorAll('[data-email]')];
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2400);
  }

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email;
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = '已复制 ✓';
        showToast(`已复制邮箱：${email}`);
        setTimeout(() => { btn.textContent = orig; }, 1800);
      } catch {
        showToast(`邮箱地址：${email}`);
      }
    });
  });

  document.getElementById('print-btn').addEventListener('click', () => window.print());

  /* ------------------------------------------------------------------------
     12. Initialize All Interactive Modules
     ------------------------------------------------------------------------ */
  setHeroView('portrait');
  renderCases();
  applyFilter('all');
  renderTimeline();
  selectShot(0);
  renderAnatomyNav();
  selectColumn(0);
  renderAgents();
  selectAgent(4);
})();
