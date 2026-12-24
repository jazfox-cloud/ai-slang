import { slangs } from "./data/slangs.js";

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
  gradeLabel: (item) => `${item.trend} / AI 味 ${item.aiGrade}`,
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
  englishNote: "完整释义页目前仍为英文。",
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

const state = {
  selected: slangs[0],
  query: ""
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

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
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
  return "█".repeat(value) + "░".repeat(5 - value);
}

function relatedTermsFor(item) {
  const related = item.relatedTerms?.length ? item.relatedTerms : slangs.filter((other) => other.word !== item.word).slice(0, 6).map((other) => other.word);
  return related
    .map((word) => slangs.find((other) => other.word === word))
    .filter(Boolean)
    .slice(0, 6);
}

function filteredSlangs() {
  const q = state.query.trim().toLowerCase();
  if (!q) return slangs;
  return slangs.filter((item) => {
    return [item.word, item.definition, item.origin, item.trend].some((value) => value.toLowerCase().includes(q));
  });
}

function renderList() {
  const items = filteredSlangs();
  termCount.textContent = copy.termCount(items.length);
  wordOfDay.innerHTML = `
    <button class="term-card featured" type="button" data-word="${slangs[0].word}" data-slug="${slugify(slangs[0].word)}" data-analytics-placement="home_featured">
      <b>★</b>
      <span>${slangs[0].word}</span>
      <small>${slangs[0].definition}</small>
    </button>
  `;
  termList.innerHTML = items.map((item, index) => `
    <a class="term-card ${state.selected.word === item.word ? "is-selected" : ""}" href="/terms/${slugify(item.word)}" data-word="${item.word}" data-slug="${slugify(item.word)}" data-analytics-placement="home_index">
      <b>${String(index + 1).padStart(2, "0")}</b>
      <span>${item.word}</span>
      <small>${copy.gradeLabel(item)}</small>
    </a>
  `).join("");
}

function renderDetail() {
  const item = state.selected;
  const termUrl = getTermUrl(item);
  const encodedUrl = encodeURIComponent(termUrl);
  const encodedText = encodeURIComponent(`${item.word}: ${item.definition}`);
  termDetail.innerHTML = `
    <div class="detail-top">
      <p class="eyebrow">${copy.entryEyebrow}</p>
      <span class="grade" title="${copy.tasteTitle}">${gradeStars(item.aiGrade)}</span>
    </div>
    <h1>${item.word}</h1>
    <div class="entry-meta">
      <span>${copy.byline} <strong>AI Slang Hub</strong></span>
      <span>${copy.checked} ${item.lastChecked}</span>
      <span>${copy.source} ${item.sourceType}</span>
      <a href="/terms/${slugify(item.word)}">${copy.permalink}</a>
    </div>
    <p class="definition">${item.definition}</p>
    ${copy.englishNote ? `<p class="dict-lang-note">${copy.englishNote}</p>` : ""}
    <div class="entry-actions">
      <button class="mini-action icon-action" type="button" data-share-link="${termUrl}" aria-label="${copy.copyLinkAria}"><span aria-hidden="true">↗</span><em>${copy.copyLink}</em></button>
      <a class="mini-action icon-action" href="https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}" target="_blank" rel="noreferrer" aria-label="${copy.shareX}" data-share-method="x"><span aria-hidden="true">𝕏</span><em>X</em></a>
      <a class="mini-action icon-action" href="https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedText}" target="_blank" rel="noreferrer" aria-label="${copy.shareReddit}" data-share-method="reddit"><span aria-hidden="true">r/</span><em>Reddit</em></a>
      <button class="mini-action icon-action" type="button" aria-label="${copy.flagAria}"><span aria-hidden="true">!</span><em>${copy.flag}</em></button>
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
      ${item.sourceUrl ? `<a class="source-link" href="${item.sourceUrl}" target="_blank" rel="noreferrer">${copy.openSource}</a>` : ""}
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
      <span class="vote-meta">TREND=${item.trend} / AI_TASTE=${item.aiGrade}/5</span>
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
  humanizeBtn.textContent = copy.running;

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
    humanizeBtn.textContent = copy.execute;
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
    shareButton.textContent = copy.copied;
    setTimeout(() => { shareButton.textContent = copy.copyLink; }, 900);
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
  copyBtn.textContent = copy.copied;
  setTimeout(() => { copyBtn.textContent = copy.copy; }, 900);
});
themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.dataset.theme === "light" ? "dark" : "light";
  document.body.dataset.theme = nextTheme;
  themeToggle.setAttribute("aria-pressed", String(nextTheme === "light"));
  localStorage.setItem("theme", nextTheme);
});

renderList();
renderDetail();
document.body.dataset.theme = localStorage.getItem("theme") || "light";
themeToggle.setAttribute("aria-pressed", String(document.body.dataset.theme === "light"));
setView(location.hash.replace("#", "") || "dictionary");
