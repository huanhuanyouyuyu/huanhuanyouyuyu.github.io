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
    "about.tagEdit": "视频剪辑",
    "about.tagDesign": "创意设计",
    "works.title": "作品集",
    "works.all": "全部",
    "works.code": "编程 / 项目",
    "works.video": "视频 / 多媒体",
    "works.other": "其他",
    "works.view": "查看详情 →",
    "contact.title": "联系我",
    "comments.title": "留言板",
    "contact.text": "有合作、交流或只是想打个招呼？欢迎通过下面的方式找到我 👇",
    "contact.bili": "我的频道",
    "footer.copyright": "© 2025 我的小站 · 用心记录每一个作品",
    "footer.made": "Made with 💖 & ☕",
    "cat.code": "编程 / 项目",
    "cat.video": "视频 / 多媒体",
    "cat.other": "其他"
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
    "about.tagEdit": "Video Editing",
    "about.tagDesign": "Creative Design",
    "works.title": "Works",
    "works.all": "All",
    "works.code": "Code / Projects",
    "works.video": "Video / Media",
    "works.other": "Others",
    "works.view": "View details →",
    "contact.title": "Contact",
    "comments.title": "Comments",
    "contact.text": "Want to collaborate, chat, or just say hi? Find me below 👇",
    "contact.bili": "My channel",
    "footer.copyright": "© 2025 My Site · Crafted with care",
    "footer.made": "Made with 💖 & ☕",
    "cat.code": "Code / Projects",
    "cat.video": "Video / Media",
    "cat.other": "Others"
  }
};

// ---------- 作品数据（可自由替换，中英双语） ----------
const WORKS = [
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
  {
    id: "anime",
    category: "video",
    emoji: "🎬",
    link: "#",
    zh: { title: "动画短片", desc: "一部自制的二次元风动画短片，记录一段小小冒险。", tags: ["动画", "短片", "原创"] },
    en: { title: "Anime Short", desc: "A self-made anime-style short film about a tiny adventure.", tags: ["Animation", "Short", "Original"] }
  },
  {
    id: "vlog",
    category: "video",
    emoji: "🎥",
    link: "#",
    zh: { title: "Vlog 剪辑", desc: "日常生活的影像记录与剪辑，用镜头留住平凡里的光。", tags: ["Vlog", "剪辑", "生活"] },
    en: { title: "Vlog Edits", desc: "Daily life footage and edits — capturing light in the ordinary.", tags: ["Vlog", "Editing", "Life"] }
  },
  {
    id: "illustration",
    category: "other",
    emoji: "🎨",
    link: "#",
    zh: { title: "插画合集", desc: "一些数字插画练习与角色设计，风格还在探索中。", tags: ["插画", "角色", "数字绘画"] },
    en: { title: "Illustrations", desc: "Digital illustration practice and character design, still exploring styles.", tags: ["Illustration", "Character", "Digital"] }
  },
  {
    id: "photo",
    category: "other",
    emoji: "📷",
    link: "#",
    zh: { title: "日常摄影", desc: "随手拍下的风景与人，记录那些一闪而过的瞬间。", tags: ["摄影", "日常"] },
    en: { title: "Photography", desc: "Casual shots of scenery and people, capturing fleeting moments.", tags: ["Photography", "Daily"] }
  }
];

// ---------- 状态 ----------
let currentLang = "zh";
let currentFilter = "all";

// ---------- DOM ----------
const langButtons = document.querySelectorAll(".lang-btn");
const filterBar = document.getElementById("filterBar");
const worksGrid = document.getElementById("worksGrid");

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

// ---------- 作品渲染 ----------
function renderWorks() {
  const t = I18N[currentLang];
  const filtered = WORKS.filter((w) => currentFilter === "all" || w.category === currentFilter);

  worksGrid.innerHTML = filtered
    .map((w) => {
      const c = w[currentLang];
      return `
        <article class="work-card">
          <div class="work-thumb">${w.emoji}</div>
          <div class="work-body">
            <span class="work-cat">${t["cat." + w.category]}</span>
            <h3 class="work-title">${c.title}</h3>
            <p class="work-desc">${c.desc}</p>
            <div class="work-tags">${c.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
            <a class="work-link" href="${w.link}">${t["works.view"]}</a>
          </div>
        </article>`;
    })
    .join("");
}

// ---------- 分类筛选 ----------
filterBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  currentFilter = btn.dataset.filter;
  filterBar.querySelectorAll(".filter-btn").forEach((b) => {
    b.classList.toggle("active", b === btn);
  });
  renderWorks();
});

// ---------- 初始化 ----------
applyLanguage("zh");
