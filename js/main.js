// ============ 二次元风格个人作品集 · 交互与双语 ============

// ---------- 界面文案（中英双语） ----------
const I18N = {
  zh: {
    brand: "我的小站",
    "nav.about": "关于我",
    "nav.works": "作品集",
    "nav.contact": "联系",
    "hero.hello": "你好呀，这里是",
    "hero.name": "愉你想芙了",
    "hero.role": "开发者 / 创作者 · 用代码和影像记录世界",
    "hero.desc": "欢迎来到我的个人小站，这里存放着我的作品与热爱 ✨",
    "hero.viewWorks": "看看作品",
    "hero.contactMe": "联系我",
    "about.title": "关于我",
    "about.p1": "一个喜欢折腾代码、偶尔剪剪视频的人。相信好的作品既要有用，也要有趣。",
    "about.p2": "这里会持续更新我的项目、影像和一些奇奇怪怪的尝试。希望你喜欢 💫",
    "about.tagC": "C语言",
    "about.tagEdit": "视频剪辑",
    "about.tagGame": "娱乐游戏",
    "about.tagLab": "实验室",
    "about.tagDaily": "日常",
    "sec.code": "代码",
    "sec.honor": "荣誉",
    "sec.works": "作品",
    "sec.experiment": "实验过程记录",
    "works.view": "查看详情 →",
    "contact.title": "联系我",
    "comments.title": "留言板",
    "contact.text": "有合作、交流或只是想打个招呼？欢迎通过下面的方式找到我 👇",
    "contact.bili": "我的频道",
    "footer.copyright": "© 2025 我的小站 · 用心记录每一个作品",
    "footer.made": "Made with 💖 & ☕"
  },
  en: {
    brand: "My Site",
    "nav.about": "About",
    "nav.works": "Works",
    "nav.contact": "Contact",
    "hero.hello": "Hi there, this is",
    "hero.name": "愉你想芙了",
    "hero.role": "Developer / Creator · Capturing the world with code & video",
    "hero.desc": "Welcome to my little corner of the internet — my works and passions live here ✨",
    "hero.viewWorks": "See my works",
    "hero.contactMe": "Contact me",
    "about.title": "About Me",
    "about.p1": "Someone who loves tinkering with code and occasionally editing videos. I believe good work should be both useful and fun.",
    "about.p2": "This site keeps updating with my projects, films, and little experiments. Hope you enjoy 💫",
    "about.tagC": "C Language",
    "about.tagEdit": "Video Editing",
    "about.tagGame": "Games",
    "about.tagLab": "Lab",
    "about.tagDaily": "Daily",
    "sec.code": "Code",
    "sec.honor": "Honors",
    "sec.works": "Works",
    "sec.experiment": "Experiment Logs",
    "works.view": "View details →",
    "contact.title": "Contact",
    "comments.title": "Comments",
    "contact.text": "Want to collaborate, chat, or just say hi? Find me below 👇",
    "contact.bili": "My channel",
    "footer.copyright": "© 2025 My Site · Crafted with care",
    "footer.made": "Made with 💖 & ☕"
  }
};

// ---------- 作品数据（四个分类，可自由替换，中英双语） ----------
const WORKS = [
  // ===== 代码 code =====
  {
    id: "portfolio",
    category: "code",
    emoji: "🌐",
    link: "https://huanhuanyouyuyu.github.io",
    zh: { title: "个人作品集网站", desc: "二次元风格的个人作品集，支持中英双语与分类展示，已部署上线。", tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"] },
    en: { title: "Portfolio Website", desc: "An anime-style personal portfolio with bilingual support, deployed live.", tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"] }
  },
  {
    id: "blog",
    category: "code",
    emoji: "📝",
    link: "#",
    zh: { title: "个人博客系统", desc: "一个响应式的轻量博客，支持 Markdown 写作与标签分类。", tags: ["JavaScript", "Node.js", "Markdown"] },
    en: { title: "Personal Blog", desc: "A responsive lightweight blog with Markdown writing and tag filtering.", tags: ["JavaScript", "Node.js", "Markdown"] }
  },
  {
    id: "weather",
    category: "code",
    emoji: "🌤️",
    link: "#",
    zh: { title: "天气查询 App", desc: "简洁的实时天气应用，支持城市搜索与一周预报。", tags: ["React", "API", "CSS"] },
    en: { title: "Weather App", desc: "A clean real-time weather app with city search and weekly forecast.", tags: ["React", "API", "CSS"] }
  },
  {
    id: "todo",
    category: "code",
    emoji: "✅",
    link: "#",
    zh: { title: "待办清单工具", desc: "轻量任务管理小工具，支持拖拽排序与本地保存。", tags: ["Vue", "LocalStorage"] },
    en: { title: "Todo List Tool", desc: "A lightweight task manager with drag-and-drop and local persistence.", tags: ["Vue", "LocalStorage"] }
  },

  // ===== 荣誉 honor =====
  {
    id: "lanqiao",
    category: "honor",
    emoji: "🏅",
    link: "#",
    zh: { title: "蓝桥杯大赛参赛", desc: "第十八届蓝桥杯全国软件和信息技术专业人才大赛参赛。", tags: ["竞赛", "编程", "软件"] },
    en: { title: "Lanqiao Cup Contestant", desc: "Participant of the 18th Lanqiao Cup National Software and IT Talent Competition.", tags: ["Competition", "Coding", "Software"] }
  },
  {
    id: "scholarship",
    category: "honor",
    emoji: "🎓",
    link: "#",
    zh: { title: "学业奖学金", desc: "在校期间获得的学业奖学金（可替换为你的实际荣誉）。", tags: ["奖学金", "学业"] },
    en: { title: "Academic Scholarship", desc: "Academic scholarship received during school (replace with your actual honor).", tags: ["Scholarship", "Academic"] }
  },
  {
    id: "honor-other",
    category: "honor",
    emoji: "🌟",
    link: "#",
    zh: { title: "其他荣誉", desc: "这里可以补充更多获奖或荣誉信息。", tags: ["荣誉", "证书"] },
    en: { title: "More Honors", desc: "Add more awards and honors here.", tags: ["Honor", "Certificate"] }
  },

  // ===== 作品 works =====
  {
    id: "warm-winter",
    category: "works",
    emoji: "🎬",
    link: "#",
    zh: { title: "暖冬家园短视频", desc: "AI 辅助创作的二次元萌妹短视频，从分镜脚本到成片全流程。", tags: ["短视频", "二次元", "AI 创作"] },
    en: { title: "Warm Winter Home", desc: "An AI-assisted anime short video, from storyboard to final cut.", tags: ["Short Video", "Anime", "AI Creation"] }
  },
  {
    id: "anime",
    category: "works",
    emoji: "🎞️",
    link: "#",
    zh: { title: "动画短片", desc: "一部自制的二次元风动画短片，记录一段小小冒险。", tags: ["动画", "短片", "原创"] },
    en: { title: "Anime Short", desc: "A self-made anime-style short film about a tiny adventure.", tags: ["Animation", "Short", "Original"] }
  },
  {
    id: "vlog",
    category: "works",
    emoji: "🎥",
    link: "#",
    zh: { title: "Vlog 剪辑", desc: "日常生活的影像记录与剪辑，用镜头留住平凡里的光。", tags: ["Vlog", "剪辑", "生活"] },
    en: { title: "Vlog Edits", desc: "Daily life footage and edits — capturing light in the ordinary.", tags: ["Vlog", "Editing", "Life"] }
  },
  {
    id: "illustration",
    category: "works",
    emoji: "🎨",
    link: "#",
    zh: { title: "插画合集", desc: "一些数字插画练习与角色设计，风格还在探索中。", tags: ["插画", "角色", "数字绘画"] },
    en: { title: "Illustrations", desc: "Digital illustration practice and character design, still exploring styles.", tags: ["Illustration", "Character", "Digital"] }
  },
  {
    id: "photo",
    category: "works",
    emoji: "📷",
    link: "#",
    zh: { title: "日常摄影", desc: "随手拍下的风景与人，记录那些一闪而过的瞬间。", tags: ["摄影", "日常"] },
    en: { title: "Photography", desc: "Casual shots of scenery and people, capturing fleeting moments.", tags: ["Photography", "Daily"] }
  },

  // ===== 实验过程记录 experiment =====
  {
    id: "exp-ai-assistant",
    category: "experiment",
    emoji: "🤖",
    link: "#",
    zh: { title: "AI 智能体知识助手实训", desc: "基于 ima 知识库与 WorkBuddy Skill 的知识助手构建实验全过程。", tags: ["AI", "知识库", "Skill"] },
    en: { title: "AI Knowledge Assistant Lab", desc: "Building a knowledge assistant with ima knowledge base and WorkBuddy Skills.", tags: ["AI", "Knowledge Base", "Skill"] }
  },
  {
    id: "exp-warm-winter",
    category: "experiment",
    emoji: "🎬",
    link: "#",
    zh: { title: "AI 辅助创作《暖冬家园》", desc: "文本→图片→视频的 AI 工具链协同创作实验记录。", tags: ["AI 创作", "文生图", "图生视频"] },
    en: { title: "AI Creation: Warm Winter Home", desc: "Text-to-image-to-video AI toolchain collaboration experiment.", tags: ["AI Creation", "T2I", "I2V"] }
  },
  {
    id: "exp-fox-wizard",
    category: "experiment",
    emoji: "🦊",
    link: "#",
    zh: { title: "3D 模型创作《卡通狐狸巫师》", desc: "游戏角色 3D 建模从创意到成品的全过程记录。", tags: ["3D 建模", "角色设计", "AI 创作"] },
    en: { title: "3D Model: Cartoon Fox Wizard", desc: "Full process of game character 3D modeling from concept to finish.", tags: ["3D Modeling", "Character", "AI Creation"] }
  },
  {
    id: "exp-agri-team",
    category: "experiment",
    emoji: "🌾",
    link: "#",
    zh: { title: "农业种植助手专家团", desc: "多 Agent 协作的农业辅助系统构建与调度编排实验。", tags: ["多 Agent", "知识库", "调度"] },
    en: { title: "Agri Planting Assistant Team", desc: "Multi-agent agricultural assistant system with scheduling orchestration.", tags: ["Multi-Agent", "Knowledge Base", "Orchestration"] }
  }
];

// ---------- 状态 ----------
let currentLang = "zh";

// ---------- DOM ----------
const langButtons = document.querySelectorAll(".lang-btn");

// ---------- 语言切换 ----------
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key] !== undefined) {
      el.textContent = I18N[lang][key];
    }
  });
  langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  renderWorks();
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

// ---------- 作品渲染（按四个分类板块分别渲染） ----------
function renderWorks() {
  const t = I18N[currentLang];
  document.querySelectorAll("[data-section]").forEach((grid) => {
    const section = grid.dataset.section;
    const items = WORKS.filter((w) => w.category === section);
    grid.innerHTML = items
      .map((w) => {
        const c = w[currentLang];
        return `
          <article class="work-card">
            <div class="work-thumb">${w.emoji}</div>
            <div class="work-body">
              <h3 class="work-title">${c.title}</h3>
              <p class="work-desc">${c.desc}</p>
              <div class="work-tags">${c.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
              <a class="work-link" href="${w.link}">${t["works.view"]}</a>
            </div>
          </article>`;
      })
      .join("");
  });
}

// ---------- 初始化 ----------
applyLanguage("zh");
