import { slangs } from "./data/slangs.js";
import { slangsZh } from "./data/slangs-zh.js";

const highRiskWords = [
  "delve",
  "tapestry",
  "testament",
  "furthermore",
  "moreover",
  "game-changer",
  "agentic",
  "vertical",
  "paradigm shift",
  "spearhead",
  "unlock",
  "seamless",
  "leverage"
];

const isZh = document.documentElement.lang.toLowerCase().startsWith("zh");
const copy = isZh ? {
  termCount: (count) => `${count} 个词条`,
  gradeLabel: (item) => `${trendLabel(item.trend)} / AI 味 ${item.aiGrade}`,
  tasteTitle: "AI 味评分",
  entryEyebrow: "词条",
  byline: "来自",
  checked: "核对",
  source: "来源",
  permalink: "固定链接",
  copyLink: "复制",
  copied: "已复制",
  copyLinkAria: "复制链接",
  shareX: "分享到 X",
  shareReddit: "分享到 Reddit",
  flag: "标记",
  flagAria: "标记词条",
  origin: "来源说明",
  examples: "用例",
  provenance: "出处",
  sourceType: "来源类型",
  lastChecked: "最近核对",
  unknown: "未知",
  pending: "待补",
  notePending: "编辑说明待补。",
  openSource: "打开来源",
  related: "相关词条",
  upvote: "赞",
  downvote: "不行",
  upvoteAria: "点赞",
  downvoteAria: "点踩",
  englishNote: "",
  showAll: (count) => `展开全部 ${count} 个词条`,
  showTop: "收起至 Top 15",
  chars: (count) => `${count} 字`,
  running: "处理中",
  execute: "开始去味",
  score: (value) => `分数：${value}`,
  detected: (value) => `检出：${value}`,
  none: "无",
  noOutput: "没有输出。",
  copy: "复制",
  emptyInput: "没有可读的输入。请先贴一段真正的文字。",
  notEnglish: "这段文字看起来不像可读的英文，所以我不会乱猜。"
} : {
  termCount: (count) => `${count}_TERMS`,
  gradeLabel: (item) => `${item.trend} / AI_GRADE ${item.aiGrade}`,
  tasteTitle: "AI taste score",
  entryEyebrow: "AI_SLANG_ENTRY",
  byline: "by",
  checked: "checked",
  source: "source",
  permalink: "permalink",
  copyLink: "Copy",
  copied: "COPIED",
  copyLinkAria: "Copy link",
  shareX: "Share on X",
  shareReddit: "Share on Reddit",
  flag: "Flag",
  flagAria: "Flag entry",
  origin: "ORIGIN",
  examples: "EXAMPLES",
  provenance: "PROVENANCE",
  sourceType: "SOURCE_TYPE",
  lastChecked: "LAST_CHECKED",
  unknown: "unknown",
  pending: "pending",
  notePending: "Editorial note pending.",
  openSource: "OPEN_SOURCE",
  related: "RELATED TERMS",
  upvote: "Based",
  downvote: "Slop",
  upvoteAria: "Upvote",
  downvoteAria: "Downvote",
  englishNote: "",
  showAll: (count) => `Show all ${count} terms`,
  showTop: "Show Top 15",
  chars: (count) => `${count}_CHARS`,
  running: "RUNNING",
  execute: "EXECUTE_HUMANIZE",
  score: (value) => `SCORE: ${value}`,
  detected: (value) => `DETECTED: ${value}`,
  none: "none",
  noOutput: "No output.",
  copy: "COPY",
  emptyInput: "No readable input. Paste a real paragraph first.",
  notEnglish: "This does not look like readable English prose, so I will not guess."
};

const TOP_LIMIT = 15;
const trendNames = { HIGH: "高热", MID: "中热", LOW: "低热", NEW: "新词" };

const state = {
  selected: slangs[0],
  query: "",
  letter: "",
  expanded: false
};

const tabs = document.querySelectorAll(".tab[data-view]");
const panels = document.querySelectorAll(".view");
const termList = document.querySelector("#term-list");
const wordOfDay = document.querySelector("#word-of-day");
const termDetail = document.querySelector("#term-detail");
const termCount = document.querySelector("#term-count");
const searchInput = document.querySelector("#slang-search");
const rawText = document.querySelector("#raw-text");
const rawCount = document.querySelector("#raw-count");
const humanizeBtn = document.querySelector("#humanize-btn");
const output = document.querySelector("#humanized-output");
const scoreBox = document.querySelector("#score-box");
const detectedBar = document.querySelector("#detected-words");
const copyBtn = document.querySelector("#copy-btn");
const themeToggle = document.querySelector("#theme-toggle");
const listToggle = document.querySelector("#term-list-toggle");
const alphabetButtons = document.querySelectorAll(".alphabet-strip [data-letter]");

function slugify(value) {
  // "That's AI" is published at /terms/thats-ai. Other apostrophes still become hyphens.
  const text = value.toLowerCase() === "that's ai" ? "thats ai" : value;
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getTermUrl(item) {
  return `${location.origin}/terms/${slugify(item.word)}`;
}

function setView(view) {
  tabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.view === view));
  panels.forEach((panel) => panel.classList.toggle("is-active", panel.dataset.panel === view));
  history.replaceState(null, "", `#${view}`);
}

function gradeStars(value) {
  return `<span class="grade-meter" aria-hidden="true">${Array.from({ length: 5 }, (_, index) => `<i class="${index < value ? "is-on" : ""}"></i>`).join("")}</span>`;
}

function icon(paths) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

const icons = {
  copy: icon('<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'),
  share: icon('<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/>'),
  flag: icon('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>'),
  spark: icon('<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>'),
  link: icon('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
  wand: icon('<path d="m15 4-1 1"/><path d="m19 8-1-1"/><path d="M9.5 6.5 8 5"/><path d="M14 12.5 4 22"/><path d="m9 11 4 4"/><path d="M15 9h.01"/><path d="M18.5 3.5 20 5"/><path d="m3 21 2.5-2.5"/>')
};

function trendLabel(trend) {
  return isZh ? (trendNames[trend] || trend) : trend;
}

function localized(item) {
  if (!isZh) return item;
  const zh = slangsZh[item.word] || {};
  return {
    ...item,
    definition: zh.definition || item.definition,
    origin: zh.origin || item.origin,
    examples: zh.examples || item.examples,
    sourceNote: zh.sourceNote || item.sourceNote
  };
}

function relatedTermsFor(item) {
  const related = item.relatedTerms?.length ? item.relatedTerms : slangs.filter((other) => other.word !== item.word).slice(0, 6).map((other) => other.word);
  return related
    .map((word) => slangs.find((other) => other.word === word))
    .filter(Boolean)
    .slice(0, 6);
}

function matchesLetter(item, letter) {
  if (!letter) return true;
  const first = item.word.trim().charAt(0).toUpperCase();
  if (letter === "#") return !/[A-Z]/.test(first);
  return first === letter;
}

function filteredSlangs() {
  const q = state.query.trim().toLowerCase();
  return slangs.filter((item) => {
    if (!matchesLetter(item, state.letter)) return false;
    if (!q) return true;
    const view = localized(item);
    return [item.word, view.definition, view.origin, item.trend, trendLabel(item.trend), ...(view.examples || [])]
      .some((value) => String(value).toLowerCase().includes(q));
  });
}

function visibleSlangs(items) {
  const browsingAll = Boolean(state.query.trim() || state.letter || state.expanded);
  return browsingAll ? items : items.slice(0, TOP_LIMIT);
}

function renderList() {
  const items = filteredSlangs();
  const visible = visibleSlangs(items);
  const featured = localized(slangs[0]);
  termCount.textContent = copy.termCount(items.length);
  wordOfDay.innerHTML = `
    <button class="term-card featured" type="button" data-word="${slangs[0].word}" data-slug="${slugify(slangs[0].word)}" data-analytics-placement="home_featured">
      <b>★</b>
      <span>${slangs[0].word}</span>
      <small>${featured.definition}</small>
    </button>
  `;
  termList.innerHTML = visible.map((item, index) => `
    <a class="term-card ${state.selected.word === item.word ? "is-selected" : ""}" href="/terms/${slugify(item.word)}" data-word="${item.word}" data-slug="${slugify(item.word)}" data-analytics-placement="home_index">
      <b>${String(index + 1).padStart(2, "0")}</b>
      <span>${item.word}</span>
      <small>${copy.gradeLabel(item)}</small>
    </a>
  `).join("");
  if (listToggle) {
    const canToggle = !state.query.trim() && !state.letter && items.length > TOP_LIMIT;
    listToggle.hidden = !canToggle;
    listToggle.textContent = state.expanded ? copy.showTop : copy.showAll(slangs.length);
  }
  alphabetButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.letter === state.letter);
    button.setAttribute("aria-pressed", String(button.dataset.letter === state.letter));
  });
}

function renderDetail() {
  const item = localized(state.selected);
  const termUrl = getTermUrl(item);
  const encodedUrl = encodeURIComponent(termUrl);
  const encodedText = encodeURIComponent(`${item.word}: ${item.definition}`);
  termDetail.innerHTML = `
    <div class="detail-top">
      <p class="eyebrow">${copy.entryEyebrow}</p>
      <span class="grade" title="${copy.tasteTitle}">${icons.spark}${gradeStars(item.aiGrade)}</span>
    </div>
    <h1>${item.word}</h1>
    <div class="entry-meta">
      <span>${copy.byline} <strong>AI Slang Hub</strong></span>
      <span>${copy.checked} ${item.lastChecked}</span>
      <span>${copy.source} ${item.sourceType}</span>
      <a href="/terms/${slugify(item.word)}">${icons.link}${copy.permalink}</a>
    </div>
    <p class="definition">${item.definition}</p>
    ${copy.englishNote ? `<p class="dict-lang-note">${copy.englishNote}</p>` : ""}
    <div class="entry-actions">
      <button class="mini-action icon-action" type="button" data-share-link="${termUrl}" aria-label="${copy.copyLinkAria}">${icons.copy}<em>${copy.copyLink}</em></button>
      <a class="mini-action icon-action" href="https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}" target="_blank" rel="noreferrer" aria-label="${copy.shareX}" data-share-method="x">${icons.share}<em>X</em></a>
      <a class="mini-action icon-action" href="https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedText}" target="_blank" rel="noreferrer" aria-label="${copy.shareReddit}" data-share-method="reddit">${icons.share}<em>Reddit</em></a>
      <button class="mini-action icon-action" type="button" aria-label="${copy.flagAria}">${icons.flag}<em>${copy.flag}</em></button>
    </div>
    <section>
      <h2>${copy.origin}</h2>
      <p>${item.origin}</p>
    </section>
    <section>
      <h2>${copy.examples}</h2>
      <ul>
        ${item.examples.map((example) => `<li>${example}</li>`).join("")}
      </ul>
    </section>
    <section>
      <h2>${copy.provenance}</h2>
      <p><strong>${copy.sourceType}:</strong> ${item.sourceType || copy.unknown} / <strong>${copy.lastChecked}:</strong> ${item.lastChecked || copy.pending}</p>
      <p>${item.sourceNote || copy.notePending}</p>
      ${item.sourceUrl ? `<a class="source-link" href="${item.sourceUrl}" target="_blank" rel="noreferrer">${icons.link}${copy.openSource}</a>` : ""}
    </section>
    <section>
      <h2>${copy.related}</h2>
      <div class="related-grid">
        ${relatedTermsFor(item).map((other) => `<a href="/terms/${slugify(other.word)}" data-slug="${slugify(other.word)}" data-analytics-placement="related_terms">${other.word}</a>`).join("")}
      </div>
    </section>
    <div class="vote-row">
      <button class="vote-button vote-up" type="button" aria-label="${copy.upvoteAria}"><span>▲</span><strong>${copy.upvote}</strong></button>
      <button class="vote-button vote-down" type="button" aria-label="${copy.downvoteAria}"><span>▼</span><strong>${copy.downvote}</strong></button>
      <span class="vote-meta">${isZh ? `热度=${trendLabel(item.trend)} / AI 味=${item.aiGrade}/5` : `TREND=${item.trend} / AI_TASTE=${item.aiGrade}/5`}</span>
    </div>
  `;
}

function selectTerm(word) {
  const found = slangs.find((item) => item.word === word);
  if (!found) return;
  state.selected = found;
  renderList();
  renderDetail();
}

function localHumanize(text) {
  const clean = text.trim();
  if (!clean) {
    return { score: 0, detected_words: [], humanized_text: copy.emptyInput };
  }
  if (!/[a-zA-Z]{3,}/.test(clean)) {
    return { score: 0, detected_words: [], humanized_text: copy.notEnglish };
  }

  const detected = highRiskWords.filter((word) => new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(clean));
  let rewritten = clean
    .replace(/\bFurthermore,\s*/gi, "")
    .replace(/\bMoreover,\s*/gi, "")
    .replace(/\bdelve into\b/gi, "look at")
    .replace(/\btapestry of\b/gi, "mix of")
    .replace(/\btestament to\b/gi, "proof of")
    .replace(/\bgame-changer\b/gi, "useful shift")
    .replace(/\bparadigm shift\b/gi, "real change")
    .replace(/\bspearhead\b/gi, "lead")
    .replace(/\bleverage\b/gi, "use")
    .replace(/\bseamless\b/gi, "simple")
    .replace(/\bunlock\b/gi, "get");

  rewritten = rewritten.replace(/\s+/g, " ").trim();
  const stiffness = Math.min(95, 25 + detected.length * 12 + Math.max(0, clean.length - 500) / 18);
  return {
    score: Math.round(stiffness),
    detected_words: detected,
    humanized_text: rewritten || clean
  };
}

async function humanize() {
  const text = rawText.value;
  rawCount.textContent = copy.chars(text.length);
  humanizeBtn.disabled = true;
  humanizeBtn.innerHTML = `${icons.wand}${copy.running}`;

  try {
    const response = await fetch("/api/humanize", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text })
    });
    if (!response.ok) throw new Error("api_unavailable");
    const result = await response.json();
    applyHumanizerResult(result);
  } catch {
    applyHumanizerResult(localHumanize(text));
  } finally {
    humanizeBtn.disabled = false;
    humanizeBtn.innerHTML = `${icons.wand}${copy.execute}`;
  }
}

function applyHumanizerResult(result) {
  output.textContent = result.humanized_text || copy.noOutput;
  scoreBox.textContent = copy.score(result.score ?? "--");
  const detected = result.detected_words?.length ? result.detected_words.join(", ") : copy.none;
  detectedBar.textContent = copy.detected(detected);
}

tabs.forEach((tab) => tab.addEventListener("click", () => setView(tab.dataset.view)));
searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  const first = filteredSlangs()[0];
  if (first) state.selected = first;
  renderList();
  renderDetail();
});
alphabetButtons.forEach((button) => button.addEventListener("click", () => {
  state.letter = state.letter === button.dataset.letter ? "" : button.dataset.letter;
  const first = filteredSlangs()[0];
  if (first) state.selected = first;
  renderList();
  renderDetail();
}));
listToggle?.addEventListener("click", () => {
  state.expanded = !state.expanded;
  renderList();
});
searchInput.addEventListener("search", () => {
  if (state.query.trim()) {
    window.aiSlangAnalytics?.trackSearch(Boolean(filteredSlangs().length));
  }
});
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && state.query.trim()) {
    window.aiSlangAnalytics?.trackSearch(Boolean(filteredSlangs().length));
  }
});
document.addEventListener("click", (event) => {
  const shareButton = event.target.closest("[data-share-link]");
  if (shareButton) {
    navigator.clipboard.writeText(shareButton.dataset.shareLink);
    window.aiSlangAnalytics?.trackShare("copy_link");
    const original = shareButton.innerHTML;
    shareButton.innerHTML = `${icons.copy}<em>${copy.copied}</em>`;
    setTimeout(() => { shareButton.innerHTML = original; }, 900);
    return;
  }

  const shareLink = event.target.closest("[data-share-method]");
  if (shareLink) {
    window.aiSlangAnalytics?.trackShare(shareLink.dataset.shareMethod);
    return;
  }

  const card = event.target.closest("[data-word]");
  if (card) {
    event.preventDefault();
    selectTerm(card.dataset.word);
  }
});
rawText.addEventListener("input", () => {
  rawCount.textContent = copy.chars(rawText.value.length);
});
humanizeBtn.addEventListener("click", humanize);
copyBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(output.textContent);
  copyBtn.innerHTML = `${icons.copy}${copy.copied}`;
  setTimeout(() => { copyBtn.innerHTML = `${icons.copy}${copy.copy}`; }, 900);
});
themeToggle.addEventListener("click", () => {
  const currentTheme = document.body.dataset.theme || document.documentElement.dataset.theme || "light";
  const nextTheme = currentTheme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = nextTheme;
  document.body.dataset.theme = nextTheme;
  themeToggle.setAttribute("aria-pressed", String(nextTheme === "light"));
  localStorage.setItem("theme", nextTheme);
});

renderList();
renderDetail();
const initialTheme = localStorage.getItem("theme") || "light";
document.documentElement.dataset.theme = initialTheme;
document.body.dataset.theme = initialTheme;
themeToggle.setAttribute("aria-pressed", String(initialTheme === "light"));
setView(location.hash.replace("#", "") || "dictionary");
