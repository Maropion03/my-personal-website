export type Language = "zh" | "en";
export type LocalText = { zh: string; en: string };
export const t = (value: LocalText, lang: Language): string => value[lang];
const image = (name: string) =>
  `${import.meta.env.BASE_URL}images/${name}.webp`;

export type ProjectGroup = "creative" | "tools" | "growth";

export interface ProjectLink {
  label: LocalText;
  url: string;
}

export interface Project {
  id: string;
  group: ProjectGroup;
  featured?: boolean;
  badge?: { top: string; bottom: string };
  title: LocalText;
  subtitle: LocalText;
  category: LocalText;
  summary: LocalText;
  detail: LocalText;
  role: LocalText;
  image?: string;
  diagram?: "rag-arch";
  imageAlt: LocalText;
  metrics: LocalText[];
  stack: string[];
  live?: string;
  github?: string;
  links?: ProjectLink[];
}

export const projects: Project[] = [
  {
    id: "meloscape",
    group: "creative",
    featured: true,
    title: { zh: "让音乐，有了形状。", en: "Give sound\na little scenery." },
    subtitle: {
      zh: "Meloscape / 实时音乐可视化",
      en: "Meloscape / Music visualization",
    },
    category: { zh: "声音 × 实时视觉", en: "Sound meets real-time visuals" },
    summary: {
      zh: "把节奏、能量与歌词情绪，变成随音乐生长的像素场景。",
      en: "Turning rhythm, energy and lyrical emotion into living pixel landscapes.",
    },
    detail: {
      zh: "围绕“让用户看见音乐”设计浏览器端实时音乐可视化产品，整合音频输入、解析、播放与场景反馈。通过 Web Audio API 分析 BPM、能量、频谱重心和歌曲结构，并结合歌词情绪映射为 5 组随音乐实时变化的像素艺术场景。",
      en: "A browser-based music visualization product connecting audio input, analysis, playback and visual feedback. Web Audio API analysis of BPM, energy, spectral centroid and song structure combines with lyrical emotion to shape 5 dynamic pixel-art scenes.",
    },
    role: {
      zh: "独立产品设计与开发",
      en: "Independent product design & development",
    },
    image: image("meloscape"),
    imageAlt: {
      zh: "Meloscape 音乐可视化产品的实际界面",
      en: "Actual interface of the Meloscape music visualizer",
    },
    metrics: [
      { zh: "5+ 动态像素场景", en: "5+ Dynamic Scenes" },
      { zh: "Web Audio 实时分析", en: "Real-Time Web Audio" },
      { zh: "多平台音乐链接解析", en: "Multi-Platform Parsing" },
    ],
    stack: ["Web Audio", "Canvas", "Node.js", "Vercel"],
    live: "https://meloscape.vercel.app",
    github: "https://github.com/Maropion03/Meloscape",
  },
  {
    id: "oddling",
    group: "creative",
    featured: true,
    title: {
      zh: "把另一个你，\n放出来。",
      en: "Let your weird\nalter ego out.",
    },
    subtitle: {
      zh: "Oddling / 怪可爱 AI 数字分身",
      en: "Oddling / AI alter ego toy",
    },
    category: { zh: "C 端创意 × 轻社交裂变", en: "Consumer AI × Playful social" },
    summary: {
      zh: "回答 4 个怪问题盲盒生成分身，每天 15 秒一句话，看它继续长歪并掉落可晒图贴纸。",
      en: "Answer four odd questions to hatch an untamed alter ego, mutate it in 15 seconds a day, and collect shareable stickers.",
    },
    detail: {
      zh: "主打“意外感与反打卡焦虑”的 AI 数字分身养成玩具：免注册、不断签，故意“不能捏脸”以保留初次见面的惊喜。每天 15 秒完成「一句回答 → 4 槽位外观与脾气变异 → 掉落专属贴纸」闭环，好友免登录即可戳一下、贴标签并解锁双角色关系事件，已落地 PWA 与原生微信小程序双端。",
      en: "An anti-streak AI alter ego toy built around serendipity: no signup, no streak penalties, and intentionally no face editor so the first meeting feels surprising. A 15-second daily loop mutates four visual slots and drops collectible stickers, with zero-login friend interactions and dual-character events across PWA and WeChat Mini Program.",
    },
    role: {
      zh: "独立产品定义 · 贴纸刊物视觉与全栈开发",
      en: "Solo product design · Sticker-zine visuals & full-stack build",
    },
    image: image("oddling"),
    imageAlt: {
      zh: "Oddling 怪可爱分身产品视觉海报",
      en: "Visual poster of the Oddling AI alter ego toy",
    },
    metrics: [
      { zh: "15s 每日三步留存环", en: "15s Daily 3-Step Loop" },
      { zh: "4 槽位实时变异贴纸", en: "4-Slot Mutation & Stickers" },
      { zh: "PWA + 微信小程序双端", en: "PWA + Mini Program" },
    ],
    stack: ["Next.js 16", "React 19", "PWA", "WeChat MiniProgram"],
    live: "https://oddling-pwa.vercel.app",
    github: "https://github.com/Maropion03/oddling-pwa",
  },
  {
    id: "nacre-motel",
    group: "creative",
    featured: true,
    title: {
      zh: "把 AIGC 音乐，\n做成正式发行。",
      en: "AIGC music,\nmastered to release.",
    },
    subtitle: {
      zh: "Nacre Motel / AI 音乐人发行企划",
      en: "Nacre Motel / AI Music Artist Releases",
    },
    category: { zh: "AIGC 音乐 × 发行级管线", en: "AIGC audio × Mastering pipeline" },
    summary: {
      zh: "以 Nacre Motel 身份在网易云正式上架 5 首爵士 / 波萨诺瓦单曲，用自建抽卡台与频谱脚本把生成变成可控工业流。",
      en: "Five jazz & bossa nova singles officially released on NetEase Cloud Music as Nacre Motel, backed by custom prompt decks and spectral QA scripts.",
    },
    detail: {
      zh: "不止于“输入 Prompt 碰运气”，而是把 AIGC 音乐做成完整的发行级管线：自建 8 张 Style 卡组抽卡工作台，编写 10 个 Python 频谱与 LRA 动态诊断脚本定量修正低频臃肿与高频衰减，完成分轨重混、中英双语译配与 −14.0 LUFS / −1.0 dBTP 发行母带，最终以超清母带 / SQ 规格正式上架网易云音乐。",
      en: "Built a repeatable release pipeline beyond one-shot generation: an 8-card Suno style deck, 10 Python spectral/LRA diagnostic scripts to fix low-end buildup, stem remixing, bilingual lyric adaptation, and −14.0 LUFS / −1.0 dBTP mastering—shipping 5 official NetEase Cloud Music singles in Hi-Res Master & SQ quality.",
    },
    role: {
      zh: "企划制作 · 音频诊断脚本 · 母带发行",
      en: "Creative Producer · Audio QA Scripts · Mastering & Release",
    },
    image: image("nacre-motel"),
    imageAlt: {
      zh: "Nacre Motel 网易云音乐人主页及 5 首正式发行单曲列表",
      en: "Nacre Motel artist page on NetEase Cloud Music with 5 released singles",
    },
    metrics: [
      { zh: "网易云 5 首正式发行", en: "5 Official Cloud Releases" },
      { zh: "超清母带 / −14 LUFS", en: "Hi-Res Master · −14 LUFS" },
      { zh: "自建抽卡台 + 10 诊断脚本", en: "Style Deck + 10 QA Scripts" },
    ],
    stack: ["Suno", "Python Audio QA", "Stem Remix", "−14 LUFS Mastering"],
    live: "https://music.163.com/song?id=3458727415",
    links: [
      {
        label: { zh: "▶ 01 Midnight Masquerade", en: "▶ 01 Midnight Masquerade" },
        url: "https://music.163.com/song?id=3458727415",
      },
      {
        label: { zh: "▶ 02 While the Last Cups Cool", en: "▶ 02 While the Last Cups Cool" },
        url: "https://music.163.com/song?id=3451580092",
      },
      {
        label: { zh: "▶ 03 Borrowed Hour", en: "▶ 03 Borrowed Hour" },
        url: "https://music.163.com/song?id=3451088063",
      },
      {
        label: { zh: "▶ 04 Until the First Bell Rings", en: "▶ 04 Until the First Bell Rings" },
        url: "https://music.163.com/song?id=3452413344",
      },
      {
        label: { zh: "▶ 05 When the Market Shuts", en: "▶ 05 When the Market Shuts" },
        url: "https://music.163.com/song?id=3464517775",
      },
    ],
  },
  {
    id: "is5312",
    group: "tools",
    featured: true,
    title: {
      zh: "学代码这件事，\n合进一屏。",
      en: "Learn Python\nin one calm screen.",
    },
    subtitle: {
      zh: "IS5312 / 交互式 Python 学习工作台",
      en: "IS5312 / Interactive Python Learning Lab",
    },
    category: { zh: "开源工具 × 教育工作台", en: "Open-source × Learning workbench" },
    summary: {
      zh: "把课件、编辑器、自动判题与错题本合进同一工作台，小红书自然传播带动 GitHub 22★。",
      en: "Unifying guided lessons, live execution, multi-case auto-grading and review queues—earning 22 GitHub stars organically.",
    },
    detail: {
      zh: "针对零基础同学在课件、编辑器与题库之间反复切换的痛点，交付 72 节交互课程、468 道练习题与 972+ 组参考测试用例校验；支持「概念 → 读代码 → 动手实验 → 独立判题」四步同屏、中英切换及本地 / Vercel 浏览器端 Python 双模式运行。小红书单帖获 107 赞 · 128 收藏并直接转化为 GitHub 22★。",
      en: "Eliminates context-switching between slides, editors and problem sets with 72 interactive lessons, 468 exercises and 972+ verified test cases. Combines side-by-side concept cards, runnable code, auto-grading, bilingual toggle and both local and in-browser Vercel execution—driving 107 likes, 128 collects on Xiaohongshu and 22 GitHub stars.",
    },
    role: {
      zh: "独立设计与全栈开发 · 22★ 开源代表作",
      en: "Solo design & engineering · 22★ flagship open-source tool",
    },
    image: image("is5312"),
    imageAlt: {
      zh: "IS5312 Python 交互式学习工作台实际界面",
      en: "Actual interface of the IS5312 interactive Python learning lab",
    },
    metrics: [
      { zh: "★ 22 GitHub Stars", en: "★ 22 GitHub Stars" },
      { zh: "72 节课 / 468 道题", en: "72 Lessons / 468 Tasks" },
      { zh: "小红书 107 赞 · 128 藏", en: "XHS 107 Likes · 128 Saves" },
    ],
    stack: ["Python", "In-Browser Pyodide", "Auto-Grader", "Vercel"],
    live: "https://is5312-learning-lab.vercel.app/",
    github: "https://github.com/Maropion03/is5312-learning-lab",
  },
  {
    id: "dayuyan",
    group: "tools",
    featured: true,
    title: {
      zh: "文档之外，\n读懂问题。",
      en: "Read the document.\nUnderstand the question.",
    },
    subtitle: {
      zh: "答于言 / 端侧文档判断引擎",
      en: "DaYuYan / On-device document intelligence",
    },
    category: { zh: "图像 × 文档理解", en: "Vision meets document understanding" },
    summary: {
      zh: "让高敏文档在本地完成解析，从结构化信息走向有依据的判断。",
      en: "From document parsing to grounded judgments, keeping sensitive files on-device.",
    },
    detail: {
      zh: "中途接手基础图片问答 Demo，重新定义面向高敏文档工作者的端侧判断产品，覆盖论文与简历评估、合同对比和票据核验。重构“文件解析 → 结构化提取 → 场景结论”链路，使用 PDF 逐页解析与 OCR 辅助处理长文档，完成前后端 Demo 与答辩交付，获 2025 骁龙人工智能创新应用大赛 AI PC 赛道创意赛亚军。",
      en: "Reframed an image-Q&A demo around sensitive-document tasks: paper and résumé evaluation, contract comparison and receipt verification. Rebuilt the parsing → structured extraction → contextual judgment flow with page-by-page PDF parsing and OCR support, winning 2nd Place in the Snapdragon AI PC Creative Track.",
    },
    role: {
      zh: "AI 产品定义 · 前后端 Demo 交付 · 创意赛亚军 🥈",
      en: "AI product definition · End-to-end demo · 2nd Place 🥈",
    },
    image: image("dayuyan"),
    imageAlt: {
      zh: "答于言文档解析引擎的实际界面",
      en: "Actual interface of the DaYuYan document engine",
    },
    metrics: [
      { zh: "🥈 AI PC 创意赛亚军", en: "🥈 2nd Place · AI PC Track" },
      { zh: "ZERO 零上云端侧推理", en: "ZERO Cloud · On-Device" },
      { zh: "4 类高敏文档场景", en: "4 Sensitive-Doc Scenarios" },
    ],
    stack: ["Snapdragon NPU", "Qwen2.5-VL-3B", "PyMuPDF / OCR", "On-Device AI"],
    github: "https://github.com/Maropion03/DaYuYan-engine",
  },
  {
    id: "requirement-review",
    group: "tools",
    featured: true,
    title: {
      zh: "让不同视角，\n一起思考。",
      en: "Different perspectives.\nA better product.",
    },
    subtitle: {
      zh: "PRD 评审助手 / 多 Agent 工作台",
      en: "Requirement Review / Multi-agent workspace",
    },
    category: { zh: "产品判断 × Agent 协作", en: "Product thinking meets agent collaboration" },
    summary: {
      zh: "把研发、设计与测试的视角，放进一个过程可见的评审工作台。",
      en: "A visible review process bringing engineering, design and QA perspectives together.",
    },
    detail: {
      zh: "基于多 Agent 架构设计 6 维度并行评审机制与报告感知追问助手，结合浏览器端 PDF 文本提取与多模态流程图理解，让 AI 评审长任务过程透明可控；采用 BYOK 无状态设计零隐私顾虑，将初稿评审耗时由约 2 小时降至约 3 分钟，小红书置顶分享获 98 赞。",
      en: "Orchestrates six concurrent review dimensions with a report-aware follow-up assistant, browser-side PDF extraction and multimodal diagram parsing. Live logs and stateless BYOK design make long-running reviews transparent and private—cutting initial review time from ~2 hours to ~3 minutes and earning 98 likes on Xiaohongshu.",
    },
    role: {
      zh: "独立 0 → 1 产品设计与全栈开发",
      en: "Independent 0 → 1 product design & full-stack build",
    },
    image: image("requirement-review"),
    imageAlt: {
      zh: "PRD 智能评审工作台的实际界面",
      en: "Actual interface of the requirement review workspace",
    },
    metrics: [
      { zh: "2h → 3min 评审提效", en: "2h → 3min Review Speedup" },
      { zh: "6 维并行 + 多模态图表", en: "6-Dim + Diagram Vision" },
      { zh: "小红书置顶 98 赞", en: "XHS Pinned · 98 Likes" },
    ],
    stack: ["FastAPI", "Vue 3", "Multi-Agent", "BYOK Stateless"],
    live: "https://awesome-requirement-review-agent.vercel.app",
    github: "https://github.com/Maropion03/awesome-requirement-review-agent",
  },
  {
    id: "eval-studio",
    group: "tools",
    featured: true,
    title: {
      zh: "实验像实验室，\n汇报像决策书。",
      en: "Experiment like a lab.\nReport like a bureau.",
    },
    subtitle: {
      zh: "Eval Studio v2 / 双视觉模式回归评测台",
      en: "Eval Studio v2 / Dual-mode prompt testbench",
    },
    category: { zh: "模型评估 × 双态 UI", en: "Model eval × Dual-mode UI" },
    summary: {
      zh: "面向 AI PM 的 Prompt 回归评测台：调参用暗色 Terminal Lab，汇报切奶油纸 Bureau Report。",
      en: "A prompt regression testbench for AI PMs: Terminal Lab for live matrix trials, Bureau Report for executive decisions.",
    },
    detail: {
      zh: "针对传统评测工具过于工程师视角、高管看不懂 0.87 分数的问题，设计同一产品的两种视觉心智：实验页采用 NASA 控制室 × 彭博终端风（Terminal Lab）实时监控流式轨迹、幻觉告警与单次成本；交付结论时一键生成奶油纸 × 印章红《决策书》（Bureau Report），配合 Faithfulness / Relevance / Coherence 三维指标与 Diff 对比定位回归问题。",
      en: "Built around product shipping decisions rather than raw engineer scores. Pairs two visual modes in one product: Terminal Lab (mission-control dark UI for live matrix trials, hallucination alerts and cost tracking) and Bureau Report (printable cream-paper Decision Book readable by engineers, compliance and CEOs alike), backed by local-first SQLite and 3-dimension diffing.",
    },
    role: { zh: "独立产品设计与全栈开发", en: "Independent product design & full-stack build" },
    image: image("eval-studio-v2"),
    imageAlt: {
      zh: "Eval Studio v2 暗色 Terminal Lab 评测界面",
      en: "Eval Studio v2 Terminal Lab prompt regression workspace",
    },
    metrics: [
      { zh: "Terminal Lab × Bureau 双态", en: "Dual-Mode Lab × Report UI" },
      { zh: "3 维指标 + Diff 回归", en: "3-Dim Metrics & Diff" },
      { zh: "Local 本地优先架构", en: "Local-First Architecture" },
    ],
    stack: ["React 19", "TypeScript", "FastAPI", "SQLite"],
    live: "https://eval-studio-bice.vercel.app",
    github: "https://github.com/Maropion03/Eval-studio",
  },
  {
    id: "xiaohongshu",
    group: "growth",
    featured: true,
    title: {
      zh: "用产品思维，\n做公域冷启动。",
      en: "Build in public.\nGrow organically.",
    },
    subtitle: {
      zh: "小红书「水母在写PRD」/ 社媒运营实战",
      en: "Xiaohongshu @Medusa_PM / Build-in-Public Ops",
    },
    category: { zh: "社媒运营 × 增长闭环", en: "Social ops × Growth loop" },
    summary: {
      zh: "152 篇笔记拿到 6,879 赞藏与 32.3× 赞藏粉比，把小红书做成个人 AI 产品的冷启动试验场。",
      en: "6,879 likes & collects across 152 notes (32.3× engagement-to-follower ratio), turning content into a live acquisition channel for shipped tools.",
    },
    detail: {
      zh: "运营个人账号「水母在写PRD」（Medusa_PM），聚焦三条可复用打法：① Build in Public 产品种草→开源转化闭环（IS5312 107赞128藏→22★、ChiliChill 皮肤 123赞46藏→7★、Gradpilot 61赞→16★、PRD 评审台 98赞）；② 强网感跨界造梗（《詹姆斯加盟字节跳动》1,423赞·171藏·272评自然爆款）；③ 高收藏垂类干货（《百度 AIGC 面经》188赞·254藏，1.35× 藏赞比）与独立音乐 / AIGC 视频尝鲜内容。",
      en: "Runs personal channel @Medusa_PM around three repeatable plays: (1) Build-in-Public funnels converting utility posts into 45+ GitHub stars across IS5312, ChiliChill Skin, Gradpilot and PRD Review; (2) crossover viral storytelling peaking at 1,423 likes & 272 comments organically; (3) high-save industry guides (1.35× save-to-like ratio) paired with indie-music aesthetics and AIGC video tests.",
    },
    role: {
      zh: "账号主理人 · 内容策划与产品冷启动",
      en: "Creator & Strategist · Content & Product Launch",
    },
    image: image("xiaohongshu"),
    imageAlt: {
      zh: "小红书账号水母在写PRD主页与置顶产品笔记",
      en: "Xiaohongshu profile of Medusa_PM showcasing pinned AI product notes",
    },
    metrics: [
      { zh: "6,879 赞藏 · 32.3× 粉赞比", en: "6,879 Likes+Saves · 32.3×" },
      { zh: "4 帖转化 45+ GitHub ★", en: "4 Launch Posts → 45+ ★" },
      { zh: "单篇自然爆款 1,423 赞", en: "1,423-Like Organic Viral Hit" },
    ],
    stack: ["Build in Public", "小红书冷启动", "爆款网感", "AIGC 视频"],
    live: "https://www.xiaohongshu.com/user/profile/606dcdeb000000000101e8a3?tab=note",
  },
  {
    id: "chilichill-skin",
    group: "creative",
    title: {
      zh: "给硬核工具，\n穿上情绪皮肤。",
      en: "Give dev tools\nan emotional skin.",
    },
    subtitle: {
      zh: "ChiliChill Codex Skin / 桌面美学皮肤",
      en: "ChiliChill Codex Skin / Desktop aesthetic mod",
    },
    category: { zh: "视觉皮肤 × 圈层传播", en: "Visual skinning × Community" },
    summary: {
      zh: "通过本机 CDP 零侵入将 Codex Desktop 重塑为《方街》乐队皮肤，小红书 123 赞直接转化 7★。",
      en: "Non-invasive CDP visual skin turning Codex Desktop into a ChiliChill band theme—123 Xiaohongshu likes to 7 GitHub stars.",
    },
    detail: {
      zh: "不修改官方应用二进制，基于本机 CDP 端口注入整窗连续背景、AIGC 乐队成员立绘与自适应可读性蒙层，保留全部原生交互流。复用官方内置签名 Node 封装为 macOS Finder 双击一键安装 `.command` 与安全回滚机制，验证了“工具情绪皮肤化 + 圈层共创”的自发传播势能。",
      en: "Injects full-window artwork, AIGC character cutouts and adaptive readability layers into Codex Desktop via local CDP without touching signed binaries. Packaged as a zero-setup macOS double-click installer with backup and recovery—turning band fandom into 123 likes, 46 saves and 7 GitHub stars.",
    },
    role: { zh: "视觉二创 · 发行封装与圈层推广", en: "Visual Modding · Packaging & Launch" },
    image: image("chilichill-skin"),
    imageAlt: {
      zh: "ChiliChill 方街主题 Codex 皮肤合成视觉",
      en: "ChiliChill theme composite layer for Codex Desktop",
    },
    metrics: [
      { zh: "★ 7 GitHub Stars", en: "★ 7 GitHub Stars" },
      { zh: "小红书 123 赞 · 46 藏", en: "XHS 123 Likes · 46 Saves" },
      { zh: "零侵入 CDP 一键安装", en: "Zero-Invasion CDP Installer" },
    ],
    stack: ["CDP Injection", "CSS Overlay", "AIGC Cutouts", "macOS Script"],
    github: "https://github.com/Maropion03/chilichill-codex-skin",
  },
  {
    id: "shiguang",
    group: "creative",
    title: {
      zh: "为此刻的你，\n拾起一本书。",
      en: "Pick up a book\nfor right now.",
    },
    subtitle: {
      zh: "拾光 Shíguāng / AI 心境荐书",
      en: "Shiguang / AI mood-based book curator",
    },
    category: { zh: "禅意视觉 × 心境推荐", en: "Zen editorial × Mood curation" },
    summary: {
      zh: "两分钟五道情绪题，引用原话推荐真实可查的中文书，生成适配微信 / 小红书的专属分享卡。",
      en: "Five mood prompts in two minutes—quoting your own words to recommend Douban-verified books with custom share cards.",
    },
    detail: {
      zh: "把书籍推荐从排行与销量重构为“此刻心境匹配”：采用宣纸、墨色、竹青、朱砂四色禅意排版，一页一题营造呼吸感；后端接入豆瓣校验降低 LLM 幻觉书名（实测 9/9 真实可查），结果页生成四字「你的此刻」标签与可分享 OG 预览卡。",
      en: "Reimagines book discovery around emotional state rather than bestseller lists. Pairs minimalist paper-and-ink typography with Douban backend verification (9/9 verified titles), quoting the reader's own lines and generating custom shareable result cards.",
    },
    role: { zh: "独立产品设计与全栈开发", en: "Solo product design & full-stack build" },
    image: image("shiguang"),
    imageAlt: {
      zh: "拾光 AI 心境荐书应用首页",
      en: "Homepage of Shiguang AI mood book curator",
    },
    metrics: [
      { zh: "9/9 豆瓣核查零幻觉", en: "9/9 Douban Verified" },
      { zh: "2 分钟 5 题心境匹配", en: "2-Min 5-Prompt Flow" },
      { zh: "微信 / 小红书分享卡", en: "Social Share Cards" },
    ],
    stack: ["Next.js 15", "TypeScript", "DeepSeek", "Vercel"],
    live: "https://shiguang-maropion.vercel.app",
    github: "https://github.com/Maropion03/shiguang",
  },
  {
    id: "ef5560",
    group: "tools",
    title: {
      zh: "用 3D 响应面，\n重塑课程复习。",
      en: "FinTech review\nwith 3D WebGL.",
    },
    subtitle: {
      zh: "EF5560 / 金融 AI 双语复习台",
      en: "EF5560 / Bilingual FinTech & AI Review",
    },
    category: { zh: "WebGL 3D × 知识工具", en: "WebGL 3D × Study tool" },
    summary: {
      zh: "首页内置 Three.js WebGL 预测响应面，整合 11 讲双语笔记、诊断题与 A/B 交互原卷。",
      en: "Features an interactive Three.js WebGL prediction surface alongside 11 bilingual lectures, diagnostics and interactive practice exams.",
    },
    detail: {
      zh: "为香港城市大学 EF5560（FinTech and AI in Finance）打造的构成主义风格双语复习站：用 Three.js Shader 实时绘制线性/非线性预测曲面作为视觉锚点，打通诊断题、11 讲核心笔记、32 选择 + 10 简答题库与 A/B 交互练习卷，浏览器 localStorage 本地留存进度。",
      en: "A Bauhaus-inspired bilingual study workspace for CityUHK EF5560. Renders an interactive linear vs. nonlinear Three.js WebGL response surface on the hero and connects 11 structured lectures, 42 questions and interactive past papers with zero-login localStorage persistence.",
    },
    role: { zh: "独立设计与前端开发 · 2★", en: "Solo design & frontend · 2★" },
    image: image("ef5560"),
    imageAlt: {
      zh: "EF5560 金融 AI 双语复习台与 Three.js 3D 预测响应面",
      en: "EF5560 bilingual FinTech study site with Three.js 3D surface",
    },
    metrics: [
      { zh: "Three.js WebGL 3D 曲面", en: "Three.js WebGL 3D Surface" },
      { zh: "11 讲中英双语闭环", en: "11 Bilingual Lectures" },
      { zh: "★ 2 GitHub Stars", en: "★ 2 GitHub Stars" },
    ],
    stack: ["Three.js", "WebGL Shader", "JavaScript", "Vercel"],
    live: "https://ef5560-review.vercel.app/",
    github: "https://github.com/Maropion03/ef5560-review",
  },
  {
    id: "gradpilot",
    group: "tools",
    badge: { top: "16★ · AGENT SKILL", bottom: "Gradpilot" },
    title: {
      zh: "为真实决策写的\n留学策略 Skill。",
      en: "Graduate strategy\nas an Agent Skill.",
    },
    subtitle: {
      zh: "Gradpilot / 开源留学申请策略 Skill",
      en: "Gradpilot / Graduate Application Agent Skill",
    },
    category: { zh: "Agent Skill × 决策框架", en: "Agent Skill × Strategy framework" },
    summary: {
      zh: "面向 Claude Code 与 Codex 的结构化背景评估、选校分层与 SOP 定位 Skill，获 16★ 与小红书置顶 61 赞。",
      en: "A reusable Agent/CLI skill for profile evaluation, school tiering and SOP strategy—earning 16 GitHub stars and 61 pinned Xiaohongshu likes.",
    },
    detail: {
      zh: "“为真实申请决策而写，不提供空泛鼓励。”将零散的硕博申请方法论封装为模块化 `SKILL.md` + 按需加载的评分参考库，支持中英双语与 Claude Code / Codex / 自定义 Host 一键安装，小红书置顶种草后持续获得开源 Star 与 Fork。",
      en: "Distills graduate-admissions strategy into a modular SKILL.md and on-demand rubrics for Claude Code, Codex and custom CLI hosts. Covers profile audits, school tiering, SOP positioning and timelines in ZH/EN—earning 16 stars organically.",
    },
    role: { zh: "开源作者 · 16★ 高星 Skill", en: "Open-source author · 16★ Agent Skill" },
    imageAlt: {
      zh: "Gradpilot 开源留学策略 Skill",
      en: "Gradpilot open-source graduate application skill",
    },
    metrics: [
      { zh: "★ 16 GitHub Stars", en: "★ 16 GitHub Stars" },
      { zh: "小红书置顶 61 赞", en: "XHS Pinned · 61 Likes" },
      { zh: "Codex / Claude Code 双兼容", en: "Codex & Claude Code Ready" },
    ],
    stack: ["Agent Skill", "SKILL.md", "Claude Code", "Codex CLI"],
    github: "https://github.com/Maropion03/gradpilot",
  },
  {
    id: "uiux-master-os",
    group: "tools",
    badge: { top: "220+ SOURCES", bottom: "UI / UX OS" },
    title: {
      zh: "把设计审美，\n蒸馏成行业 OS。",
      en: "Design taste,\ndistilled into an OS.",
    },
    subtitle: {
      zh: "Web UI/UX Design Master OS / 设计知识 Skill",
      en: "Web UI/UX Design Master OS / Design Skill",
    },
    category: { zh: "设计系统 × 知识工程", en: "Design systems × Knowledge OS" },
    summary: {
      zh: "从 220+ 一手信源蒸馏 14 位大师、72 款工具决策树、92 条术语与 7 维 Agentic 设计协议。",
      en: "Distilled from 220+ primary sources covering 14 design pioneers, 72 tool decision trees, 92 glossary terms and a 7-dim agentic protocol.",
    },
    detail: {
      zh: "将资深 UI/UX 设计师的心智模型系统化为可装载到 AI 编程代理的行业 OS：包含何时用 Figma vs Framer vs 代码的决策树、WCAG / ADA 无障碍法规标准、5 个底层心智模型与可独立运行的 CLI 工具树。",
      en: "Encodes senior UI/UX mental models into an installable Claude Code industry OS, complete with Figma vs. Framer vs. Code decision trees, WCAG accessibility standards, 38 canonical books and a runnable bash CLI.",
    },
    role: { zh: "知识架构设计与蒸馏 · 2★", en: "Knowledge architecture & curation · 2★" },
    imageAlt: {
      zh: "Web UI/UX Design Master OS 知识架构",
      en: "Web UI/UX Design Master OS knowledge system",
    },
    metrics: [
      { zh: "220+ 一手设计信源", en: "220+ Primary Sources" },
      { zh: "72 款工具决策树", en: "72 Tool Decision Trees" },
      { zh: "92 条术语 · 7 维协议", en: "92 Terms · 7-Dim Protocol" },
    ],
    stack: ["Design Systems", "WCAG a11y", "Claude Code Skill", "Shell CLI"],
    github: "https://github.com/Maropion03/web-uiux-design-master",
  },
  {
    id: "ying-style-writing",
    group: "creative",
    title: {
      zh: "把网络热梗，\n做成可控文风。",
      en: "Internet satire,\nas a style Skill.",
    },
    subtitle: {
      zh: "颖学抽象写作 / 中文风格化 Agent Skill",
      en: "Ying-Style Writing / Satirical Chinese Skill",
    },
    category: { zh: "网感 × 风格 Prompt", en: "Meme culture × Style prompt" },
    summary: {
      zh: "将爆火网络文体拆解为“具象物件计数 + 财务术语反讽”的可复用写作、拆稿与教学 Skill。",
      en: "Turns viral internet satire into a reusable Agent skill for drafting, critiquing and teaching deadpan object-counting prose.",
    },
    detail: {
      zh: "“孙学写五千万美元，颖学写十二个充电宝。”将公共语境中的黑色幽默修辞结构化为 Codex / Claude Code 写作 Skill，支持短帖与长文创作、原稿诊断及写作教学，并配套创作高反差 AIGC 视觉封面。",
      en: "Deconstructs viral deadpan Chinese satire into structured prompt rules—replacing vague emotion with concrete inventory counts and corporate finance metaphors. Ships with drafting, critique and coaching modes plus custom AIGC cover art.",
    },
    role: { zh: "文风拆解 · Skill 编写与 AIGC 视觉", en: "Style engineering & AIGC cover art" },
    image: image("ying-style-writing"),
    imageAlt: {
      zh: "颖学抽象写作 Skill AIGC 封面",
      en: "AIGC cover art for Ying-Style Writing skill",
    },
    metrics: [
      { zh: "写帖 / 拆稿 / 教学三态", en: "Draft / Critique / Coach" },
      { zh: "强网感风格化控制", en: "Precision Style Control" },
      { zh: "Codex / Claude Code 开源", en: "MIT Open-Source Skill" },
    ],
    stack: ["Style Prompting", "Agent Skill", "AIGC Visuals"],
    github: "https://github.com/Maropion03/ying-style-writing",
  },
  {
    id: "spirit-construct",
    group: "tools",
    title: { zh: "Spirit Construct / 灵构", en: "Spirit Construct" },
    subtitle: {
      zh: "Spirit Construct · 灵构 AI PM 工具箱",
      en: "Spirit Construct · Toolkit for AI PMs",
    },
    category: { zh: "产品工具 SaaS", en: "Product SaaS toolkit" },
    summary: {
      zh: "将模型 ROI 计算、参数调试与 PRD 生成整合进一个工作台。",
      en: "Model ROI estimation, parameter tuning and PRD generation in one workspace.",
    },
    detail: {
      zh: "面向非技术 AI 产品经理，在 30 小时内完成模型 ROI 计算、参数调试与 PRD 生成等核心模块的需求定义、UI/UX 设计及 MVP 上线；接入多模型服务、OAuth 登录和 SSE 流式反馈，验证从产品设计到部署上线的独立交付能力。",
      en: "Defined and shipped an MVP in 30 hours for non-technical AI product managers, integrating model ROI calculation, parameter tuning and PRD generation with multi-model services, Supabase OAuth and SSE streaming.",
    },
    role: {
      zh: "AI 产品负责人 · 独立全栈交付",
      en: "AI Product Lead · Solo full-stack delivery",
    },
    image: image("spirit-construct"),
    imageAlt: {
      zh: "Spirit Construct 灵构实际界面",
      en: "Actual interface of Spirit Construct",
    },
    metrics: [
      { zh: "30h 0 → MVP 上线", en: "30h 0 → MVP Shipped" },
      { zh: "1 人独立全栈交付", en: "Solo Full-Stack Build" },
      { zh: "3 大核心产品模块", en: "3 Core PM Modules" },
    ],
    stack: ["Cloudflare Pages", "Supabase OAuth", "SiliconFlow", "SSE"],
    live: "https://spirit-construct-aipm-stack.pages.dev",
    github: "https://github.com/Maropion03/Spirit-Construct-AIPM-stack",
  },
  {
    id: "medusaos",
    group: "tools",
    badge: { top: "LOCAL KM · 2026.10", bottom: "MedusaOS" },
    title: {
      zh: "散落的想法，\n都有出处与时间。",
      en: "Every thought,\ntraceable in time.",
    },
    subtitle: {
      zh: "MedusaOS / 本地个人知识工作台",
      en: "MedusaOS / Local personal knowledge workbench",
    },
    category: { zh: "知识工作台 × 原文溯源", en: "Knowledge workbench × Provenance" },
    summary: {
      zh: "将散落在对话与文档中的观点、决策和推断关联到原文与时间，支持带引用的问答与跨时点对比。",
      en: "Links extracted views, decisions and inferences from scattered chats and docs back to source text and timestamps for cited Q&A and timeline diffs.",
    },
    detail: {
      zh: "面向散落在各类对话与文档中的个人知识，独立设计并交付本地优先的知识工作台。将自动提取的观点、决策与推断精确锚定至原文段落与发生时间，支持带原文引用的检索问答、时间线回溯以及不同时点的观点演变对比，帮助用户随时复查“结论从何而来、何时发生变化”。",
      en: "A local-first personal knowledge workbench designed for insights scattered across chats and documents. Anchors extracted claims, decisions and inferences to exact source excerpts and timestamps—enabling cited Q&A, chronological timelines and point-in-time comparisons to audit how conclusions evolved.",
    },
    role: { zh: "独立产品设计与交付 · 2026.10", en: "Solo product design & delivery · 2026.10" },
    imageAlt: {
      zh: "MedusaOS 本地个人知识工作台",
      en: "MedusaOS local personal knowledge workbench",
    },
    metrics: [
      { zh: "原文引用 + 时间线溯源", en: "Source Citation & Timeline" },
      { zh: "跨时点结论演变对比", en: "Cross-Time Decision Diff" },
      { zh: "Local-First 本地优先", en: "Local-First Architecture" },
    ],
    stack: ["Local-First", "Knowledge Graph", "Cited RAG", "Timeline Diff"],
  },
  {
    id: "financial-research",
    group: "growth",
    title: { zh: "财务舞弊深度识别研究", en: "Financial fraud detection research" },
    subtitle: {
      zh: "财务舞弊深度识别 / RAG 与多智能体协同",
      en: "Financial Fraud Detection / RAG & Multi-Agent",
    },
    category: { zh: "学术与架构研究", en: "Academic & system research" },
    summary: {
      zh: "结合财经新闻与年报 MD&A 设计双通道识别与带原文引用的多 Agent 复核，F1 由 0.2500 升至 0.3158。",
      en: "Dual-channel recognition over financial news & MD&A paired with cited multi-agent review, lifting F1 from 0.2500 to 0.3158.",
    },
    detail: {
      zh: "结合财经新闻与上市公司年报管理层讨论（MD&A），构建 TextCNN + FinBERT 双通道识别与 ChromaDB 靶向 RAG 检索，并设计带原文引用的多 Agent 复核机制。在论文测试集上，相较传统 BERT-CNN 拼接基线，F1 从 0.2500 提升至 0.3158，召回率从 16.67% 升至 50%（精确率从 50% 降至 23.08%），并结合消融实验系统分析高风险审计场景下漏报与误报的权衡取舍。",
      en: "Combined financial news and annual-report MD&A into a TextCNN + FinBERT dual-channel pipeline with ChromaDB RAG and cited multi-agent verification. Against the BERT-CNN baseline on the paper test set, F1 rose from 0.2500 to 0.3158 and recall jumped from 16.67% to 50% (precision 50% → 23.08%), supported by ablation analysis of false-negative vs. false-positive trade-offs.",
    },
    role: { zh: "核心研究员 · 2025.11 - 2026.03", en: "Core Researcher · 2025.11 - 2026.03" },
    diagram: "rag-arch",
    imageAlt: {
      zh: "双通道 RAG 与多智能体协同辩论架构图",
      en: "Dual-channel RAG and multi-agent debate architecture diagram",
    },
    metrics: [
      { zh: "F1: 0.2500 → 0.3158", en: "F1: 0.2500 → 0.3158" },
      { zh: "召回率 16.67% → 50%", en: "Recall 16.67% → 50%" },
      { zh: "多 Agent 原文引用复核", en: "Cited Multi-Agent Audit" },
    ],
    stack: ["TextCNN", "FinBERT", "ChromaDB", "Multi-Agent", "RAG"],
  },
];

export interface ExperienceLink {
  label: LocalText;
  url: string;
}

export interface Experience {
  id: string;
  logo: string;
  company: LocalText;
  role: LocalText;
  department?: LocalText;
  period: string;
  summary: LocalText;
  metrics: LocalText[];
  links?: ExperienceLink[];
  bullets: LocalText[];
}

const logoFile = (filename: string) =>
  `${import.meta.env.BASE_URL}logos/${filename}`;

export const experiences: Experience[] = [
  {
    id: "tencent",
    logo: logoFile("tencent-logo-0.png"),
    company: {
      zh: "腾讯 · 微信事业群",
      en: "Tencent · WXG",
    },
    department: {
      zh: "微信支付 · 合规规则 AI 对齐",
      en: "WeChat Pay · Compliance AI Alignment",
    },
    role: {
      zh: "产品策划（微信支付）",
      en: "Product Planner / WeChat Pay",
    },
    period: "2026.11 - 至今",
    summary: {
      zh: "合规规则配置 AI 自动对齐工具全量落地：完成 73 条规则 / 95 张表自动化核对，耗时由 2–3 人日降至分钟级。",
      en: "End-to-end launch of an AI compliance rule alignment tool—auditing 100% of 73 rules / 95 tables in minutes instead of 2–3 person-days.",
    },
    metrics: [
      { zh: "100% 全量核对 (73规则/95表)", en: "100% Audited (73 Rules / 95 Tables)" },
      { zh: "耗时 2–3 人日 → 分钟级", en: "2–3 Person-Days → Minutes" },
      { zh: "暴露 68.5% 主口径配置偏差", en: "68.5% Config Drift Exposed" },
      { zh: "人工基准提取一致率 100%", en: "100% Benchmark Extraction" },
    ],
    bullets: [
      {
        zh: "痛点与口径重构：针对微信支付 73 条合规审计规则（月均迭代 24 次）存在“文档与系统登记脱节、人工核对低效”痛点，通过排查底层血缘 SQL 纠偏初版比对方案，确立以数仓真实元数据为基准的 4 层差异核对口径与 15+ 类问题分类体系。",
        en: "Pain-point & taxonomy redesign: Addressed doc-vs-system drift across 73 WeChat Pay compliance audit rules (~24 iterations/month) by auditing lineage SQL to correct v1 comparison logic, establishing a 4-layer warehouse-metadata reconciliation framework and 15+ issue taxonomy.",
      },
      {
        zh: "方案落地与评测闭环：设计「内嵌文档无损提取 + 反纠偏 Prompt + 确定性规则引擎」混合工作流，建立人工基准 Evaluation（提取一致率 100% 并超预期发现人工漏检笔误），通过两阶段锁定匹配与级联降噪等 Bad Case 迭代显著降低误报率。",
        en: "Hybrid workflow & eval loop: Designed a lossless embedded-doc extraction + anti-hallucination prompt + deterministic rule engine pipeline, built a gold-standard Evaluation set (100% extraction agreement, catching typos missed by manual review) and cut false positives via two-stage locked matching and cascading denoising.",
      },
      {
        zh: "业务结果：完成 100%（73 条规则 / 95 张表）存量规则自动化核对，耗时由 2–3 人日降至分钟级，暴露 68.5% 规则存在主口径配置偏差（含 15 处表级漏登、3 处表名错误、49 处字段笔误等），并沉淀《AI 对齐功能方案》推动工具嵌入变更单验收流程。",
        en: "Business impact: Automated 100% of 73 rules / 95 tables, cutting audit effort from 2–3 person-days to minutes, exposing 68.5% primary-spec config drift (15 missing tables, 3 table-name errors, 49 field typos), and embedding the tool into change-ticket acceptance.",
      },
    ],
  },
  {
    id: "cecloud",
    logo: logoFile("CECloud-650d59ed9627e5b22b670be5a148e046.png"),
    company: {
      zh: "中国电子云",
      en: "CEC Cloud",
    },
    role: {
      zh: "AI 产品经理（智能体与管控产品）",
      en: "AI Product Manager / Agents & Governance",
    },
    period: "2026.07 - 2026.11",
    summary: {
      zh: "负责第三方 Agent 纳管、资源审批治理、Claw 澄清机制与 Agent 评测体系设计。",
      en: "Third-party agent onboarding, resource approval governance, Claw clarification strategies and agent evaluation systems.",
    },
    metrics: [
      { zh: "A2A / API 第三方纳管", en: "A2A & API Agent Onboarding" },
      { zh: "4 类上下架审批治理", en: "4 Approval Governance Flows" },
      { zh: "4 类 Claw 澄清判定", en: "4-Tier Clarification Logic" },
      { zh: "Judge 评测 + ALHF 链路", en: "Multi-Judge Eval & ALHF" },
    ],
    bullets: [
      {
        zh: "第三方 Agent 纳管：针对客户自建及外部平台 Agent 难以在 AF 中统一使用的问题，撰写纳管 PRD，设计 A2A 与 API 接入、认证校验、资产权限和启停管理；定义引用关系、异步任务状态及结果回传规则，明确平台管理与外部运行的职责边界。",
        en: "Third-party agent onboarding: Authored the onboarding PRD to unify customer-built and external agents in AF, designing A2A and API integration, auth verification, asset permissions and lifecycle controls alongside async state and callback rules.",
      },
      {
        zh: "资源审批与版本治理：负责 AF 平台流程管理与消息待办，覆盖写作智能体、插件/MCP 上下架 4 类审批场景；设计申请发起、审批处理及结果回写流程，制定写作智能体审批后切换版本、插件/MCP 下架后恢复编辑等规则，统一上架范围、状态展示与操作交互。",
        en: "Resource approval & version governance: Led workflow management and todo notifications across four approval scenarios for writing agents and plugin/MCP publishing, defining version-switching and rollback rules.",
      },
      {
        zh: "Claw 澄清机制设计：针对内部 Claw 缺参时猜测参数并执行的问题，撰写澄清策略优化 PRD，定义必须澄清、高影响澄清、说明假设后推进及直接执行 4 类判定；设计逐题跳过、任务受阻与续接、子智能体反馈主智能体补齐后重新派发机制，制定任务完成与策略合规双维验收。",
        en: "Claw clarification mechanism: Authored the clarification strategy PRD to prevent blind parameter guessing, defining four decision tiers, question skipping, blocked-task resumption and sub-agent parameter handoff with dual-dimension acceptance.",
      },
      {
        zh: "Agent 评测体系设计：针对智能体与工作流的质量验收、失败定位和迭代验证需求，设计从评测集、LLM / Code / Agent Judge 评估器到批量实验、版本对比和过程诊断的评测体系；串联日常运行评分、异常样本回流与回归验证，进一步规划 AI 目标识别 → 问题归因 → 修复及策略候选生成 → 固定判据自评 → 人工审核的 ALHF 链路，定义改动应用后的运行反馈与版本恢复机制。",
        en: "Agent evaluation system: Designed end-to-end evaluation from datasets and LLM/Code/Agent Judges to batch experiments, version comparison and trace diagnosis, connecting production scoring, anomaly write-back and an ALHF optimization loop.",
      },
    ],
  },
  {
    id: "meituan",
    logo: logoFile("images.jpeg"),
    company: {
      zh: "美团 · 点评",
      en: "Meituan / Dianping",
    },
    department: {
      zh: "核心本地商业 · 点评事业部",
      en: "Core Local Commerce / Dianping",
    },
    role: {
      zh: "产品运营（AI / 风控方向）",
      en: "Product Operations / AI & Risk",
    },
    period: "2025.07 - 2025.09",
    summary: {
      zh: "评论线索 Agent、1800+ 小红书用户与舆情洞察、2500+ 黑灰产风险情报防控。",
      en: "Comment-lead agent, 1,800+ Xiaohongshu sentiment insights and 2,500+ risk intelligence operations.",
    },
    metrics: [
      { zh: "单帖耗时 60s → 30s", en: "Per-Post Time 60s → 30s" },
      { zh: "1800+ 小红书 · 周均 300+ 线索", en: "1,800+ XHS · 300+ Weekly Leads" },
      { zh: "2500+ 情报 · 处置 50+ 商户", en: "2,500+ Signals · 50+ Handled" },
    ],
    links: [
      {
        label: { zh: "📄 评论线索 Agent 说明文档（飞书）", en: "📄 Comment-Lead Agent Doc (Feishu)" },
        url: "https://ecnucwapzdad.feishu.cn/wiki/UL8ZwG8lOi8G5rk2uBrcHTHpnxe",
      },
    ],
    bullets: [
      {
        zh: "评论线索 Agent：基于 Claude Sonnet 4.5，针对风控运营人工筛查达人招募帖线索的任务，设计规则抽取固定字段、模型识别暗语和人工预览纠错，将结果导出为可合并的 Excel；将单帖处理时间由 60s 节约至约 30s（同批帖子对照计时），发布为内部应用并沉淀至案例广场。",
        en: "Comment-lead agent: Built on Claude Sonnet 4.5 to automate creator-recruitment lead screening—combining rule-based field extraction, slang/code-word LLM detection and human-in-the-loop preview before Excel export. Cut per-post time from 60s to ~30s and published as an internal showcase app.",
      },
      {
        zh: "用户与舆情洞察：分析 1800+ 条小红书帖子，周均匹配潜在用户 300+；通过聚类算法分级负面舆情，月均识别 150+ 并制定应对策略。",
        en: "User & sentiment insights: Analyzed 1,800+ Xiaohongshu posts, matching 300+ potential users weekly; clustered negative sentiment to flag 150+ monthly cases with tailored response plans.",
      },
      {
        zh: "黑灰产防控：搭建多城市社群情报网络，分析 2500+ 条风险情报，协助识别并处置 50+ 违规商户。",
        en: "Anti-fraud intelligence: Built a multi-city community risk network, analyzing 2,500+ signals to identify and resolve 50+ non-compliant merchants.",
      },
    ],
  },
  {
    id: "somark",
    logo: logoFile("34b1d657-d8b2-4fbe-bd92-8ad56400ed8d.png"),
    company: {
      zh: "上海守扣科技",
      en: "SoMark",
    },
    role: {
      zh: "AI 产品经理",
      en: "AI Product Manager",
    },
    period: "2026.02 - 2026.04",
    summary: {
      zh: "端侧文档引擎「答于言」亚军交付、20+ 竞品拆解、SoScan 鸿蒙应用与海外 Paddle 订阅原型。",
      en: "DaYuYan on-device engine (2nd Place), 20+ competitor teardown, SoScan HarmonyOS app and overseas Paddle billing prototype.",
    },
    metrics: [
      { zh: "AI PC 赛道创意赛亚军", en: "2nd Place · AI PC Track" },
      { zh: "拆解 20+ 文档智能产品", en: "20+ Products Analyzed" },
      { zh: "SoScan 鸿蒙 6 模块工程", en: "SoScan HarmonyOS 6 Modules" },
      { zh: "海外 Paddle 订阅原型", en: "Overseas Paddle Billing UI" },
    ],
    links: [
      {
        label: { zh: "📊 20+ 文档智能竞品调研（飞书）", en: "📊 20+ Competitor Research (Feishu)" },
        url: "https://ecnucwapzdad.feishu.cn/wiki/BBngw99Tois5c3kiacOcBasmnWe",
      },
      {
        label: { zh: "🔬 文档解析技术拆解（飞书）", en: "🔬 Document Tech Breakdown (Feishu)" },
        url: "https://ecnucwapzdad.feishu.cn/wiki/FVNwwap8Fi6weMkOz7Qc2rvknsi",
      },
      {
        label: { zh: "💻 答于言端侧引擎 GitHub", en: "💻 DaYuYan Engine GitHub" },
        url: "https://github.com/Maropion03/DaYuYan-engine",
      },
      {
        label: { zh: "📱 SoScan 鸿蒙 HDC 演示", en: "📱 SoScan HarmonyOS HDC Demo" },
        url: "https://github.com/Maropion03/somark-demo-hdc",
      },
      {
        label: { zh: "💳 海外 SaaS 支付原型", en: "💳 Overseas Billing Prototype" },
        url: "https://github.com/Maropion03/somark-overseas-payment-ui",
      },
    ],
    bullets: [
      {
        zh: "端侧文档判断引擎「答于言」V1：接手图片问答 Demo，重定义简历评估、合同对比、票据核验等高敏场景，重构「文件解析 — 结构化提取 — 场景结论」链路；引入 PDF 逐页解析与 OCR，完成前后端 Demo 及答辩交付，获 2025 骁龙 AI 大赛 AI PC 赛道创意赛亚军。",
        en: "DaYuYan on-device document engine V1: Reframed an image-Q&A demo for high-sensitivity resume, contract and receipt verification, rebuilding parsing → structured extraction → grounded verdict with PDF/OCR support; won 2nd Place in the Snapdragon AI PC Creative Track.",
      },
      {
        zh: "竞品与路线：拆解 20+ 文档智能产品，围绕用户任务、解析质量、复杂表格、私有化部署和 Agentic OCR 形成定位及路线建议。",
        en: "Competitive landscape & roadmap: Analyzed 20+ document-intelligence products across user jobs, parsing quality, complex tables, private deployment and Agentic OCR to shape positioning.",
      },
      {
        zh: "SoScan 鸿蒙文档应用：为 SoMark 的 HDC 演示设计并实现鸿蒙应用，串联多页扫描、逐页解析、原文对照与选区追问；设计跨页框选与拖入对话的交互，交付包含扫描、结果、文档详情、聊天等 6 个模块的可构建工程。",
        en: "SoScan HarmonyOS app: Designed and implemented a 6-module buildable HarmonyOS NEXT app for HDC—connecting multi-page scanning, page-level parsing, side-by-side source view and drag-to-chat region Q&A.",
      },
      {
        zh: "海外 SaaS 订阅原型：为海外付费流程设计定价页与页脚的支付方式展示组件，并制作覆盖套餐选择、Paddle 托管结账和成功反馈的可交互 Billing 原型，明确站内选套餐与第三方结账的分工。",
        en: "Overseas SaaS billing prototype: Designed payment-method trust strips and an interactive Billing prototype covering plan selection, Paddle hosted checkout and success feedback.",
      },
    ],
  },
  {
    id: "annpoint",
    logo: logoFile("ScreenShot_2026-11-02_132041_902@2x.png"),
    company: {
      zh: "广州安点科技",
      en: "Annpoint",
    },
    role: {
      zh: "AI 产品经理",
      en: "AI Product Manager",
    },
    period: "2025.11 - 2026.02",
    summary: {
      zh: "多 Agent PRD 评审工作台（0→1 独立交付）与期货指标 AI 助手产品规划。",
      en: "0→1 multi-agent PRD review workbench and PineScript AI indicator assistant planning.",
    },
    metrics: [
      { zh: "0 → 1 独立全栈交付", en: "0 → 1 Solo Delivery" },
      { zh: "初稿耗时 2h → 3min", en: "Draft Time 2h → 3min" },
      { zh: "6 大模块 · 25 项验收标准", en: "6 Modules · 25 Criteria" },
    ],
    links: [
      {
        label: { zh: "🚀 PRD 评审工作台在线体验", en: "🚀 PRD Review Live Demo" },
        url: "https://awesome-requirement-review-agent.vercel.app",
      },
      {
        label: { zh: "💻 GitHub 开源仓库", en: "💻 GitHub Repository" },
        url: "https://github.com/Maropion03/awesome-requirement-review-agent",
      },
    ],
    bullets: [
      {
        zh: "PRD 智能评审工作台（独立 0→1）：基于 CrewAI 搭建研发、设计、测试三类 Agent 并行评审，按 6 个维度输出结论；独立完成前后端、Docker 部署及导出，以进度、日志和报告切换降低长任务不确定感，将初稿耗时由约 2 小时降至约 3 分钟。",
        en: "PRD review workbench (solo 0→1): Built parallel engineering, design and QA agents in CrewAI scoring across six dimensions. Delivered full-stack app, Docker deployment and export, cutting initial draft review from ~2 hours to ~3 minutes.",
      },
      {
        zh: "期货指标 AI 助手（产品规划）：围绕 PineScript 生成与验证难点，规划 6 个模块、25 项验收标准及 MVP，设计需求输入、流式生成、代码编辑、错误定位与解释链路。",
        en: "Futures indicator AI assistant: Planned 6 modules, 25 acceptance criteria and MVP around PineScript generation & validation—covering intent input, streaming code, inline editing and error diagnosis.",
      },
    ],
  },
  {
    id: "gtht",
    logo: logoFile("ScreenShot_2026-11-02_131452_627@2x.png"),
    company: {
      zh: "国泰海通证券",
      en: "Guotai Haitong Securities",
    },
    department: {
      zh: "债务融资部",
      en: "Debt Financing",
    },
    role: {
      zh: "行业研究",
      en: "Industry Research",
    },
    period: "2025.09 - 2025.11",
    summary: {
      zh: "三峡新能源发债前财务核查：构建机器学习偿债模型与时序风险分析，助力绿色债券申报。",
      en: "Pre-issuance financial review for China Three Gorges Renewables—ML solvency modeling and time-series risk analysis for green bonds.",
    },
    metrics: [
      { zh: "4703.58 亿应收 / 188.97 亿现金流", en: "¥470.4B AR / ¥18.9B Cash Flow" },
      { zh: "回归 + 决策树偿债模型", en: "Regression & Tree Solvency Model" },
      { zh: "助力绿色债券成功申报", en: "Green Bond Filing Supported" },
    ],
    bullets: [
      {
        zh: "模型构建与应用：独立完成三峡新能源债券发行前财务核查，运用回归分析与决策树等机器学习算法构建偿债能力分析模型，整合 4703.58 亿元应收账款、188.97 亿元经营现金流等多维数据，精准评估有息债务结构及债券利率等核心指标，为发行定价提供数据支撑。",
        en: "Solvency modeling: Independently executed pre-issuance review for China Three Gorges Renewables using regression and decision-tree models over ¥470.36B receivables and ¥18.90B operating cash flow to benchmark debt structure and coupon pricing.",
      },
      {
        zh: "风险识别：运用时序分析技术处理企业财务数据，识别客户集中度、氢能成本等潜在风险，提出优化建议并纳入发行材料，助力绿色债券成功申报。",
        en: "Risk identification: Applied time-series analysis to flag customer concentration and hydrogen-cost risks, incorporating mitigation recommendations into the official green-bond filing.",
      },
    ],
  },
  {
    id: "shinewing",
    logo: logoFile("Corp+ShingWing+logo.webp"),
    company: {
      zh: "信永中和会计师事务所",
      en: "ShineWing",
    },
    role: {
      zh: "审计实习生",
      en: "Audit Intern",
    },
    period: "2024.06 - 2024.09",
    summary: {
      zh: "30+ 仓库聚类异常检测、15 家子公司 BI 看板，以及 18 部门 2000+ 存货差异单据底稿编制。",
      en: "Clustering anomaly detection across 30+ warehouses, 15-subsidiary BI dashboards and 2,000+ inventory variance workpapers.",
    },
    metrics: [
      { zh: "30+ 仓库 · 42 处监盘风险", en: "30+ Warehouses · 42 Risks" },
      { zh: "15 家子公司 BI 可视化", en: "15-Subsidiary BI Dashboards" },
      { zh: "18 部门 2000+ 差异单据", en: "18 Depts · 2,000+ Vouchers" },
    ],
    bullets: [
      {
        zh: "机器学习辅助风险评估：参与 30+ 间仓库存货盘点，基于聚类算法对存货数据进行异常检测，识别潜在监盘风险 42 处，制定针对性应对措施；梳理 15 家子公司监盘问题，运用 BI 工具实现数据可视化，辅助审计决策。",
        en: "ML-assisted risk audit: Participated in 30+ warehouse counts, running clustering anomaly detection to surface 42 inventory risks and building BI dashboards across 15 subsidiaries.",
      },
      {
        zh: "报表编制与底稿制作：结合条码扫描和 RFID 技术，核对母公司 18 个部门累计超 2000 张抽盘与实盘差异单据并分析差异原因；编制审定表、存货成本明细表、营业成本月波动分析表及抽凭检查表，正向推动后续财务报表调整与优化。",
        en: "Workpapers & reporting: Reconciled 2,000+ barcode/RFID count variance slips across 18 parent-company departments and prepared lead sheets, inventory cost schedules and monthly COGS variance analyses.",
      },
    ],
  },
];

export interface Education {
  id: string;
  logo: string;
  school: LocalText;
  degree: LocalText;
  period: string;
  note?: LocalText;
}

export const education: Education[] = [
  {
    id: "cityu",
    logo: logoFile("CityU_logo.svg.webp"),
    school: {
      zh: "香港城市大学",
      en: "City University of Hong Kong",
    },
    degree: {
      zh: "计算机科学与技术（商业人工智能）· 硕士",
      en: "Master’s · Artificial Intelligence in Business",
    },
    period: "2026.09 - 2027.06",
    note: {
      zh: "QS 51 · 商业 GenAI / 金融科技与 AI / 预测建模 / 机器学习与社交媒体分析",
      en: "QS 51 · GenAI in Business, FinTech & AI, Predictive Modeling & Social Media ML",
    },
  },
  {
    id: "gdufe",
    logo: logoFile("gdufe.svg"),
    school: {
      zh: "广东财经大学",
      en: "Guangdong University of Finance and Economics",
    },
    degree: {
      zh: "会计学 · 本科",
      en: "Bachelor’s degree · Accounting",
    },
    period: "2022.09 - 2026.06",
    note: {
      zh: "GPA 3.86 / 5（专业前 10%）· IELTS 6.5 · 日语 JLPT-N2",
      en: "GPA 3.86 / 5 (Top 10%) · IELTS 6.5 · JLPT-N2",
    },
  },
];

export interface SkillGroup {
  code: string;
  title: LocalText;
  summary: LocalText;
  items: { name: LocalText; tag: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    code: "01",
    title: { zh: "AI 与大模型落地", en: "AI & LLM Product Delivery" },
    summary: {
      zh: "熟悉 Prompt Engineering、RAG、多模型路由与 Agent 协同，围绕用户任务设计结构化输出、状态反馈、异常处理、评测体系及 ALHF 闭环。",
      en: "Experienced in Prompt Engineering, RAG, multi-model routing and multi-agent orchestration—designing structured outputs, state feedback, fallback handling, evaluation judges and ALHF loops.",
    },
    items: [
      { name: { zh: "Prompt 工程与调优", en: "Prompt Engineering" }, tag: "CoT / Few-Shot" },
      { name: { zh: "RAG 检索增强架构", en: "RAG Architecture" }, tag: "CHUNKING · RETRIEVAL" },
      { name: { zh: "Agent 协同与纳管治理", en: "Agent Orchestration & A2A" }, tag: "MULTI-AGENT · MCP" },
      { name: { zh: "评测体系与 ALHF 链路", en: "Eval Judges & ALHF" }, tag: "LLM / AGENT JUDGE" },
      { name: { zh: "多模型路由与成本控制", en: "Model Routing & ROI" }, tag: "ROUTING · LATENCY" },
    ],
  },
  {
    code: "02",
    title: { zh: "工程与技术工具", en: "Engineering & Tooling" },
    summary: {
      zh: "可使用 Python、SQL、FastAPI、React、TypeScript 等独立完成 AI 工作流验证、全栈原型开发与容器化部署。",
      en: "Hands-on with Python, SQL, FastAPI, React and TypeScript to independently ship working AI workflows, full-stack prototypes and Docker deployments.",
    },
    items: [
      { name: { zh: "Python 数据与模型处理", en: "Python Data & ML" }, tag: "PANDAS · SKLEARN" },
      { name: { zh: "SQL 建模与分析", en: "SQL Modeling" }, tag: "CLEAN · QUERY" },
      { name: { zh: "FastAPI 后端与流式服务", en: "FastAPI & Streaming" }, tag: "SSE · REST API" },
      { name: { zh: "React · TypeScript 前端", en: "React & TypeScript" }, tag: "VITE · TAILWIND" },
      { name: { zh: "CrewAI · ChromaDB · Docker", en: "CrewAI · ChromaDB" }, tag: "AGENT · VECTOR DB" },
    ],
  },
  {
    code: "03",
    title: { zh: "产品规划与商业化", en: "Product Strategy & Execution" },
    summary: {
      zh: "具备需求挖掘、竞品深潜、PRD 撰写、MVP 裁剪与 UI/UX 设计能力，能够独立完成从 0 到 1 产品定义到可交互 Demo 的验证闭环。",
      en: "Strong in user discovery, competitive teardown, PRD specification, MVP scoping and UI/UX design—closing the loop from 0-to-1 definition to interactive demo validation.",
    },
    items: [
      { name: { zh: "场景挖掘与痛点定义", en: "Problem Discovery" }, tag: "USER INSIGHT" },
      { name: { zh: "PRD 规划与验收标准", en: "PRD & Acceptance Spec" }, tag: "SPEC · GOVERNANCE" },
      { name: { zh: "行业与竞品技术拆解", en: "Competitive Teardown" }, tag: "20+ PRODUCTS" },
      { name: { zh: "MVP 敏捷裁剪与迭代", en: "MVP Scoping & Shipping" }, tag: "0 → 1 BUILD" },
      { name: { zh: "AI 原生交互与 UX 设计", en: "AI-Native UX Design" }, tag: "HITL · WORKSPACE" },
    ],
  },
];
