# cecil. — 赵松杰 AI 影视导演 & 制片工作流架构师作品集

> **线上主页（GitHub Pages）**：`https://zhaoxiaoxi0917-spec.github.io/cecil-portfolio/`  
> **GitHub 开源生态**：`https://github.com/zhaoxiaoxi0917-spec`  
> **联系邮箱**：`1533427918@qq.com`（北京 · 在职 · 欢迎导演与 AI 工作流合作交流）

---

## 视觉体系与架构亮点

本站点采用 **A24 / Criterion 电影导演画册编辑风（Monograph Editorial）** 纯原生静态架构（HTML + CSS + Vanilla JS，零第三方框架与外部运行时依赖）：

- **双材质交替节奏**：深影棚炭绿黑（`#141918` / `#1b211e`）与温润档案剧本纸（`#f4f1e9` / `#fcfaf4`）交替排版，搭配取景器荧光青柠标线（`#d9ee99` / `#3d5a34`）、1px 建筑发丝线网格与取景器角标。
- **Hero 双模式交互视口**：默认展示极简建筑光影导演肖像（`portrait-hero.jpg`），并支持一键切换至「场面调度 FIG. 01」180° 轴线平面示意图。
- **8 项混合安全实战案例库**：整合 5 张原创非涉密环境光影原画与 3 张脱敏导演调度平面示意，支持 6 维分类筛选与可访问的 `<dialog>` 详情拆解弹窗（严格遵守商业 NDA 边界）。
- **交互式「七栏导演 × 分镜实验室」**：
  - **Mode A**：8-Shot 完整 30 秒分镜逐镜播放器（联动实时俯视 180° 轴线平面图 SVG + 9:16 构图视口 + 自动预演 + 方向键切换 + V5.0 微表演与三层声景参数）。
  - **Mode B**：V5.0 七栏结构解剖切换器（逐栏剖析单责防污染规范、6 大视觉成像宪法与 R01–R24 质检门禁）。
- **GitHub 开源生态与 9-Agent 流水线**：直达 3 个自研开源仓库，并内置可交互的 `A00–A07 + Expert` × `L0–L3` 算力分层架构图、6–12 秒/段双引擎投产与 `ZXX Drama Studio` 展示，以及六步制作方法网格。
- **导演三面肖像画廊与职业演进时间轴**：展示三组统一建筑光影人像（商业剧组基因 / AI 导演视听语法 / Multi-Agent 制片工程）、六大专业能力矩阵、完整职业上升曲线与双轨简历说明。

---

## 关联开源仓库

| 仓库 | 定位与核心内容 |
| :--- | :--- |
| [`ai-drama-director-skills`](https://github.com/zhaoxiaoxi0917-spec/ai-drama-director-skills) | `01`–`08` & `13` 全套导演 / 静态资产 / 独立质检 Skill + 9-Agent 角色协议与 Python 硬校验脚本 |
| [`ai-drama-production-workflow`](https://github.com/zhaoxiaoxi0917-spec/ai-drama-production-workflow) | 0-Token 投前防错 + 双引擎 6–12s/段视频自动投产 + `ZXX Drama Studio` 全栈本地工作台原型 |
| [`zhao-xiaoxi-director-25`](https://github.com/zhaoxiaoxi0917-spec/zhao-xiaoxi-director-25) | 赵小惜导演台 2.5：20 份导演参考模块、164 项视听技法库、19 类典型场景调度案例 |

---

## 本地预览

```bash
python3 -m http.server 8000
```

在浏览器访问 `http://localhost:8000` 即可预览。

## 目录结构

```text
cecil-portfolio/
├── index.html          # 主站结构
├── styles.css          # A24 / Criterion 电影导演画册设计系统
├── app.js              # 视口切换、案例筛选弹窗、分镜实验室与 9-Agent 交互引擎
├── README.md           # 仓库说明
└── assets/
    ├── portraits/      # 3 张统一极简建筑光影编辑风导演人像
    └── scenes/         # 5 张原创非涉密环境光影原画资产
```
