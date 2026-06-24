const notes = [
  {
    group: "Day01 面向对象基础",
    items: [
      { id: "day01-note", title: "Day01 随堂笔记", type: "note", path: "../day01-面向对象基础/02_随堂笔记/Day01_随堂笔记.md" },
      { id: "day01-homework", title: "面向对象基础作业", type: "homework", path: "../day01-面向对象基础/04_作业/面向对象基础作业.md" }
    ]
  },
  {
    group: "Day02 面向对象高级",
    items: [
      { id: "day02-note", title: "Day02 随堂笔记", type: "note", path: "../day02-面向对象高级/02_随堂笔记/Day02_随堂笔记.md" },
      { id: "day02-homework", title: "面向对象高级作业", type: "homework", path: "../day02-面向对象高级/04_作业/面向对象高级作业.md" }
    ]
  },
  {
    group: "Day03 闭包和装饰器",
    items: [
      { id: "day03-note", title: "Day03 随堂笔记", type: "note", path: "../day03_闭包和装饰器/05_随堂笔记/day03_随堂笔记.md" },
      { id: "day03-homework", title: "闭包与装饰器作业", type: "homework", path: "../day03_闭包和装饰器/04_作业/闭包与装饰器作业.md" }
    ]
  },
  {
    group: "Day04 网编和多线程",
    items: [
      { id: "day04-note", title: "Day04 随堂笔记", type: "note", path: "../day04_网编和多线程/03_随堂笔记/Day04_随堂笔记.md" },
      { id: "day04-network", title: "网络编程作业", type: "homework", path: "../day04_网编和多线程/05_作业/网络编程作业.md" },
      { id: "day04-task", title: "多任务作业", type: "homework", path: "../day04_网编和多线程/05_作业/多任务作业.md" }
    ]
  },
  {
    group: "Day05 生成器和正则",
    items: [
      { id: "day05-note", title: "Day05 随堂笔记", type: "note", path: "../day05_生成器_正则/05_随堂笔记/Day05_随堂笔记.md" },
      { id: "day05-homework", title: "Day05 作业", type: "text", path: "../day05_生成器_正则/04_作业/作业.txt" }
    ]
  },
  {
    group: "Day06 算法详解: 链表",
    items: [
      { id: "day06-note", title: "Day06 随堂笔记", type: "note", path: "../day06_算法详解_链表/02_笔记/Day06_随堂笔记.md" },
      { id: "day06-homework", title: "Day06 作业", type: "text", path: "../day06_算法详解_链表/05_作业/作业.txt" }
    ]
  },
  {
    group: "Day07 算法详解: 二叉树",
    items: [
      { id: "day07-note", title: "Day07 随堂笔记", type: "note", path: "../day07_算法详解_二叉树/03_笔记/Day07_随堂笔记.md" },
      { id: "day07-homework", title: "Day07 作业", type: "text", path: "../day07_算法详解_二叉树/05_作业/作业.txt" }
    ]
  },
  {
    group: "复习与总资料",
    items: [
      { id: "review", title: "Python 进阶复习笔记", type: "note", path: "../复习/02_笔记/Python进阶_复习笔记.md" }
    ]
  }
];

const typeLabels = {
  note: "笔记",
  homework: "作业",
  text: "作业"
};

const nav = document.querySelector("#courseNav");
const searchInput = document.querySelector("#searchInput");
const overview = document.querySelector("#overview");
const reader = document.querySelector("#reader");
const markdownContent = document.querySelector("#markdownContent");
const pageTitle = document.querySelector("#pageTitle");
const readerMeta = document.querySelector("#readerMeta");
const tocList = document.querySelector("#tocList");
const resourceGrid = document.querySelector("#resourceGrid");

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function normalizePath(path) {
  return path.split("/").map((part) => encodeURIComponent(part)).join("/");
}

function resolveAssetPath(notePath, assetPath) {
  if (/^(https?:|data:|\/)/i.test(assetPath)) return assetPath;
  const base = notePath.split("/").slice(0, -1).join("/");
  return normalizePath(`${base}/${assetPath}`);
}

function slugify(text, index) {
  const slug = text
    .trim()
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^\w\u4e00-\u9fa5]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || `section-${index}`;
}

function inlineMarkdown(text, notePath) {
  let output = escapeHtml(text);
  output = output.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => {
    return `<img src="${resolveAssetPath(notePath, src.trim())}" alt="${escapeHtml(alt)}">`;
  });
  output = output.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const url = /^(https?:|#|\/)/i.test(href) ? href : resolveAssetPath(notePath, href.trim());
    return `<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`;
  });
  output = output.replace(/`([^`]+)`/g, "<code>$1</code>");
  output = output.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  output = output.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return output;
}

function renderMarkdown(markdown, notePath) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  const headings = [];
  let inCode = false;
  let codeLang = "";
  let codeLines = [];
  let listStack = [];
  let blockquote = [];

  function renderCodeBlock() {
    const nonEmpty = codeLines.filter((line) => line.trim());
    const commonIndent = nonEmpty.length
      ? Math.min(...nonEmpty.map((line) => (line.match(/^\s*/) || [""])[0].length))
      : 0;
    const normalizedLines = commonIndent
      ? codeLines.map((line) => line.slice(Math.min(commonIndent, (line.match(/^\s*/) || [""])[0].length)))
      : codeLines;
    const label = codeLang ? codeLang.toUpperCase() : "CODE";
    html.push(
      `<figure class="code-frame"><figcaption>${escapeHtml(label)}</figcaption><pre><code class="language-${escapeHtml(codeLang)}">${escapeHtml(normalizedLines.join("\n"))}</code></pre></figure>`
    );
  }

  function closeList(targetLevel = 0) {
    while (listStack.length > targetLevel) {
      html.push(`</${listStack.pop()}>`);
    }
  }

  function closeBlockquote() {
    if (blockquote.length) {
      html.push(`<blockquote>${blockquote.join("<br>")}</blockquote>`);
      blockquote = [];
    }
  }

  lines.forEach((line) => {
    const fence = line.match(/^\s*```(\w+)?\s*$/);
    if (fence) {
      closeBlockquote();
      closeList();
      if (inCode) {
        renderCodeBlock();
        inCode = false;
        codeLines = [];
      } else {
        inCode = true;
        codeLang = fence[1] || "";
      }
      return;
    }

    if (inCode) {
      codeLines.push(line);
      return;
    }

    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      closeBlockquote();
      closeList();
      const level = heading[1].length;
      const text = heading[2].trim();
      const id = slugify(text, headings.length);
      headings.push({ level, text, id });
      html.push(`<h${level} id="${id}">${inlineMarkdown(text, notePath)}</h${level}>`);
      return;
    }

    const quote = line.match(/^\s*>\s?(.*)$/);
    if (quote) {
      closeList();
      blockquote.push(inlineMarkdown(quote[1], notePath));
      return;
    }
    closeBlockquote();

    const list = line.match(/^(\s*)([-*]|\d+\.)\s+(.+)$/);
    if (list) {
      const level = Math.floor(list[1].length / 2) + 1;
      const tag = /^\d+\./.test(list[2]) ? "ol" : "ul";
      while (listStack.length > level) html.push(`</${listStack.pop()}>`);
      while (listStack.length < level) {
        listStack.push(tag);
        html.push(`<${tag}>`);
      }
      if (listStack[listStack.length - 1] !== tag) {
        html.push(`</${listStack.pop()}>`);
        listStack.push(tag);
        html.push(`<${tag}>`);
      }
      html.push(`<li>${inlineMarkdown(list[3], notePath)}</li>`);
      return;
    }

    closeList();
    if (line.trim()) {
      html.push(`<p>${inlineMarkdown(line.trim(), notePath)}</p>`);
    }
  });

  if (inCode) {
    renderCodeBlock();
  }
  closeBlockquote();
  closeList();
  return { html: html.join("\n"), headings };
}

function renderNav(filter = "") {
  nav.innerHTML = "";
  const keyword = filter.trim().toLowerCase();

  notes.forEach((group) => {
    const visibleItems = group.items.filter((item) => {
      return !keyword || `${group.group} ${item.title} ${typeLabels[item.type]}`.toLowerCase().includes(keyword);
    });
    if (!visibleItems.length) return;

    const wrap = document.createElement("section");
    wrap.className = "nav-group";
    wrap.innerHTML = `<button type="button"><span>${group.group}</span><span>${visibleItems.length}</span></button>`;

    const list = document.createElement("div");
    list.className = "nav-items";
    visibleItems.forEach((item) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = `${item.title} · ${typeLabels[item.type]}`;
      button.dataset.id = item.id;
      button.addEventListener("click", () => openItem(item.id));
      list.append(button);
    });
    wrap.append(list);
    nav.append(wrap);
  });
}

function renderResources() {
  resourceGrid.innerHTML = "";
  notes.flatMap((group) => group.items.map((item) => ({ ...item, group: group.group }))).forEach((item) => {
    const link = document.createElement("a");
    link.className = "resource-card";
    link.href = normalizePath(item.path);
    link.target = "_blank";
    link.rel = "noreferrer";
    link.innerHTML = `<strong>${item.title}</strong><span>${item.group} · ${typeLabels[item.type]}</span>`;
    if (item.type === "note" || item.type === "homework" || item.type === "text") {
      link.removeAttribute("target");
      link.addEventListener("click", (event) => {
        event.preventDefault();
        openItem(item.id);
      });
    }
    resourceGrid.append(link);
  });
}

function findItem(id) {
  for (const group of notes) {
    const item = group.items.find((entry) => entry.id === id);
    if (item) return { ...item, group: group.group };
  }
  return null;
}

async function openItem(id) {
  const item = findItem(id);
  if (!item) return;

  document.querySelectorAll(".nav-items button").forEach((button) => {
    button.classList.toggle("active", button.dataset.id === id);
  });

  if (!["note", "homework", "text"].includes(item.type)) {
    window.open(normalizePath(item.path), "_blank", "noopener,noreferrer");
    return;
  }

  overview.hidden = true;
  reader.hidden = false;
  pageTitle.textContent = item.title;
  readerMeta.innerHTML = `<span>${item.group}</span><span>${typeLabels[item.type]}</span><a href="${normalizePath(item.path)}" target="_blank" rel="noreferrer">打开原文件</a>`;
  markdownContent.innerHTML = `<p class="empty-state">正在加载 ${item.title}...</p>`;
  tocList.innerHTML = "";

  try {
    const response = await fetch(normalizePath(item.path));
    const text = await response.text();
    const { html, headings } = renderMarkdown(text, item.path);
    markdownContent.innerHTML = html;
    renderToc(headings);
    history.replaceState(null, "", `#${id}`);
  } catch (error) {
    markdownContent.innerHTML = `<p class="empty-state">没有加载成功。请用本地服务访问 site 目录，或直接打开原文件。</p>`;
  }
}

function renderToc(headings) {
  const visible = headings.filter((heading) => heading.level <= 3);
  if (!visible.length) {
    tocList.innerHTML = `<p class="empty-state">这篇笔记没有检测到标题。</p>`;
    return;
  }
  tocList.innerHTML = visible
    .map((heading) => `<a class="level-${heading.level}" href="#${heading.id}">${escapeHtml(heading.text)}</a>`)
    .join("");
}

function openOverview() {
  overview.hidden = false;
  reader.hidden = true;
  pageTitle.textContent = "学习总览";
  tocList.innerHTML = `<p class="empty-state">打开一篇笔记后，这里会显示标题目录。</p>`;
  document.querySelectorAll(".nav-items button").forEach((button) => button.classList.remove("active"));
}

searchInput.addEventListener("input", (event) => renderNav(event.target.value));
document.querySelectorAll("[data-open-note]").forEach((button) => {
  button.addEventListener("click", () => openItem(button.dataset.openNote));
});
window.addEventListener("hashchange", () => {
  if (location.hash) {
    openItem(location.hash.slice(1));
  } else {
    openOverview();
  }
});

renderNav();
renderResources();
openOverview();

if (location.hash) {
  openItem(location.hash.slice(1));
}
