// =============================================================
// app.js — the code that builds the pages from the data
// (CHAPTERS from chapters.js and UI_TEXT from ui-text.js).
//
// Each HTML page has <body data-page="home|chapter|glossary">,
// so this one file knows which page it is on.
// =============================================================


// ---------- 1. Language ----------

// localStorage is a tiny storage box inside the browser.
// It remembers the reader's choice even after they close the tab.
// (try/catch: some browsers block storage, and then we just use English)
let lang = "en";   // English first
try {
  lang = localStorage.getItem("lang") || "en";
} catch (error) {}

// t("navHome") → "Home" or "ပင်မစာမျက်နှာ", depending on the language
function t(key) {
  return UI_TEXT[key][lang];
}

// Safety: turn characters like < and > into plain text,
// so text from the data file can never break the page.
function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

// Pick the right language from a { en: "...", my: "..." } pair.
// If that language is empty, show a friendly note instead.
function pick(pair) {
  const text = pair[lang];
  if (text && text.trim() !== "") {
    return escapeHtml(text);
  }
  return `<span class="empty">${t("notWrittenYet")}</span>`;
}

// Like pick(), but every new line (\n) becomes its own paragraph
function paragraphs(pair) {
  const text = pair[lang];
  if (!text || text.trim() === "") return `<p>${pick(pair)}</p>`;
  return text.split("\n").map(line => `<p>${escapeHtml(line)}</p>`).join("");
}

// For spotlight boxes: "## " = small heading, "* " = bullet point, other lines = paragraphs
function richText(pair) {
  const text = pair[lang];
  if (!text || text.trim() === "") return `<p>${pick(pair)}</p>`;
  let html = "";
  let inList = false;
  for (const line of text.split("\n")) {
    const isBullet = line.startsWith("* ");
    if (isBullet && !inList) { html += "<ul>"; inList = true; }
    if (!isBullet && inList) { html += "</ul>"; inList = false; }

    if (isBullet) html += `<li>${escapeHtml(line.slice(2))}</li>`;
    else if (line.startsWith("## ")) html += `<h4>${escapeHtml(line.slice(3))}</h4>`;
    else html += `<p>${escapeHtml(line)}</p>`;
  }
  if (inList) html += "</ul>";
  return html;
}

// 7 → "07"
function twoDigits(n) {
  return String(n).padStart(2, "0");
}

// "Introduction" for the intro, "Chapter 07" for the others
function chLabel(ch) {
  return ch.id === 0 ? t("introLabel") : `${t("chapterLabel")} ${twoDigits(ch.id)}`;
}

// Fill every element that has data-text="someKey"
function fillUiText() {
  document.querySelectorAll("[data-text]").forEach(function (element) {
    element.textContent = t(element.dataset.text);
  });
  const button = document.getElementById("lang-toggle");
  button.textContent = t("langButton");
  button.lang = (lang === "en") ? "my" : "en";   // the button shows the OTHER language
}


// ---------- 2. Home page ----------

function renderHome() {
  // "How to read this site" steps (the numbers come from CSS)
  document.getElementById("how-list").innerHTML =
    UI_TEXT.howSteps[lang].map(step => `<li class="reveal">${step}</li>`).join("");

  // Progress: one small bar per chapter
  const total = CHAPTERS.length;
  const done = CHAPTERS.filter(ch => ch.status === "done").length;
  document.getElementById("progress-bars").innerHTML =
    CHAPTERS.map(ch => `<span class="${ch.status}" title="${t("chapterLabel")} ${ch.id}"></span>`).join("");
  document.getElementById("progress-text").textContent =
    t("progressText").replace("{done}", done).replace("{total}", total);

  // The chapter map: a Part marker, then its chapters.
  // Odd chapters get the "human" card style, even ones the "AI" style,
  // and on laptops they sit on alternating sides of the middle line.
  let html = "";
  for (const part of [0, 1, 2]) {
    const chapters = CHAPTERS.filter(ch => ch.part === part);
    if (part > 0) html += `<div class="part-gap"></div>`;
    if (part === 0) {
      html += `
      <div class="part-marker reveal">
        <span class="knot">0</span>
        <div><h3>${t("startHere")}</h3></div>
      </div>`;
    } else {
      html += `
      <div class="part-marker reveal">
        <span class="knot">${part === 1 ? "I" : "II"}</span>
        <div>
          <h3>${t("part" + part)}</h3>
          <small>${t("chapterCount").replace("{n}", chapters.length)}</small>
        </div>
      </div>`;
    }

    for (const ch of chapters) {
      const style = (ch.id % 2 === 1) ? "human" : "ai";
      const side = (ch.id % 2 === 1) ? "" : "right";
      html += `
        <div class="ch-item ${ch.status} ${side} reveal">
          <a class="ch-card ${style}" href="chapter.html?ch=${ch.id}">
            <span class="ch-num">${chLabel(ch)}</span>
            <span class="ch-title">${escapeHtml(ch.title[lang])}</span>
            <span class="ch-status">${ch.status === "done" ? t("statusDone") : t("statusSoon")}</span>
            <span class="ghost" aria-hidden="true">${twoDigits(ch.id)}</span>
          </a>
        </div>`;
    }
  }
  document.getElementById("timeline-items").innerHTML = html;
}


// ---------- 3. Chapter page ----------

// Turn a list of { en, my } items into <ul><li>…</li></ul>
// Turn **text** into bold text and new lines into line breaks (used in list items, e.g. the Chapter 3 rules)
function bold(html) {
  return html
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replaceAll("\n", "<br>");   // a new line in the text = a line break
}

function listHtml(items) {
  if (items.length === 0) {
    return `<p class="empty">${t("notWrittenYet")}</p>`;
  }
  // Optional picture under a list item (set image: "images/....svg" on the item)
  return "<ul>" + items.map(item =>
    `<li>${bold(pick(item))}${item.image ? `<img class="lesson-img" src="${item.image}" alt="" loading="lazy">` : ""}</li>`
  ).join("") + "</ul>";
}

// The 6 sections: [id used in the link, heading key]
const SECTIONS = [
  ["big-idea", "secBigIdea"],
  ["lessons", "secLessons"],
  ["terms", "secTerms"],
  ["co-intelligence", "secCoIntel"],
  ["reflection", "secReflection"],
  ["questions", "secQuestions"],
];

function renderChapter() {
  // Read the number from the address, e.g. chapter.html?ch=3 → 3
  const param = new URLSearchParams(location.search).get("ch");
  const id = Number(param);
  const ch = param === null ? undefined : CHAPTERS.find(c => c.id === id);
  const index = CHAPTERS.indexOf(ch);   // position in the list (the intro is position 0)
  const top = document.getElementById("chapter-top");
  const box = document.getElementById("chapter");
  const toc = document.getElementById("toc");

  if (!ch) {
    top.innerHTML = `<div class="chapter-top-inner"><h1>${t("notFound")}</h1></div>`;
    document.querySelector(".chapter-nav").hidden = true;
    return;
  }

  document.title = `${ch.title[lang]} · Co-Intelligence Book Summary`;

  // Top area: painted cover art behind the chapter title
  top.innerHTML = `
    <div class="chapter-top-inner">
      <p class="kicker">${chLabel(ch)}${ch.part > 0 ? " · " + t("part" + ch.part) : ""}</p>
      <h1>${escapeHtml(ch.title[lang])}</h1>
    </div>`;

  if (ch.status !== "done") {
    // Not read yet → friendly message, and no side menu
    toc.innerHTML = "";
    box.innerHTML = `
      <section class="coming-soon">
        <span class="icon" aria-hidden="true">📖</span>
        <h2>${t("comingSoon")}</h2>
        <p>${t("comingSoonNote")}</p>
      </section>`;
  } else {
    // Side menu with links to the 6 sections
    toc.innerHTML = `<p>${t("inThisChapter")}</p>` +
      SECTIONS.map(([sid, key]) => `<a href="#${sid}">${t(key)}</a>`).join("");

    // What goes inside each section
    const terms = ch.terms.length === 0
      ? `<p class="empty">${t("notWrittenYet")}</p>`
      : `<div class="terms">` + ch.terms.map(term =>
          `<div class="term-card"><b>${escapeHtml(term.term)}</b>${pick(term)}</div>`).join("") + `</div>`;

    // Optional picture above the terms (set image: "images/....jpg" in chapters.js)
    const picture = ch.image ? `<img class="sec-img" src="${ch.image}" alt="">` : "";

    // Optional spotlight box under the key lessons
    const spotlight = ch.spotlight ? `
      <aside class="spotlight">
        <h3>${pick(ch.spotlight.title)}</h3>
        ${richText(ch.spotlight.text)}
      </aside>` : "";

    const insides = {
      "big-idea": paragraphs(ch.bigIdea),   // each new line = a new paragraph
      "lessons": listHtml(ch.lessons) + spotlight,
      "terms": picture + terms,
      "co-intelligence": listHtml(ch.coIntelligence),
      "reflection": `<div class="note">${richText(ch.reflection)}</div>`,
      "questions": listHtml(ch.questions),
    };

    box.innerHTML = SECTIONS.map(([sid, key], i) => `
      <section id="${sid}" class="sec ${sid} reveal">
        <h2><span class="n">${twoDigits(i + 1)}</span>${t(key)}</h2>
        ${insides[sid]}
      </section>`).join("");
  }

  // "Up next" card: invites the reader to keep going
  const upNext = document.getElementById("up-next");
  const nextCh = CHAPTERS[index + 1];   // undefined after the last chapter
  if (nextCh) {
    upNext.href = `chapter.html?ch=${nextCh.id}`;
    upNext.innerHTML = `
      <small>${t("upNext")} · ${chLabel(nextCh)}</small>
      <strong>${escapeHtml(nextCh.title[lang])} →</strong>`;
  } else {
    upNext.href = "index.html#chapters";
    upNext.innerHTML = `<small>${t("finished")}</small><strong>${t("backHome")} →</strong>`;
  }

  // Previous / Next links (hidden on the first and last chapter)
  const prev = document.getElementById("prev-link");
  const next = document.getElementById("next-link");
  const prevCh = CHAPTERS[index - 1];
  if (prevCh) prev.href = `chapter.html?ch=${prevCh.id}`;
  if (nextCh) next.href = `chapter.html?ch=${nextCh.id}`;
  prev.style.visibility = prevCh ? "visible" : "hidden";
  next.style.visibility = nextCh ? "visible" : "hidden";
}


// ---------- 4. Glossary page ----------

function renderGlossary() {
  // Collect the terms from every finished chapter, and remember where each came from
  const allTerms = [];
  for (const ch of CHAPTERS) {
    if (ch.status !== "done") continue;
    for (const term of ch.terms) {
      allTerms.push({ ...term, chapter: ch });
    }
  }
  allTerms.sort((a, b) => a.term.localeCompare(b.term));   // A → Z

  const search = document.getElementById("glossary-search");
  search.placeholder = t("searchPlaceholder");

  const list = document.getElementById("glossary-list");
  if (allTerms.length === 0) {
    search.hidden = true;
    list.innerHTML = `
      <section class="coming-soon">
        <span class="icon" aria-hidden="true">📖</span>
        <p>${t("glossaryEmpty")}</p>
      </section>`;
    return;
  }

  // Show only the terms that contain what the reader typed
  function showTerms() {
    const query = search.value.trim().toLowerCase();
    const matches = allTerms.filter(term =>
      (term.term + " " + term.en + " " + term.my).toLowerCase().includes(query));

    list.innerHTML = matches.length === 0
      ? `<p class="empty">${t("noMatch")}</p>`
      : matches.map(term => `
          <section class="term">
            <h3>${escapeHtml(term.term)}</h3>
            <p>${pick(term)}</p>
            <a class="from" href="chapter.html?ch=${term.chapter.id}">${chLabel(term.chapter)} →</a>
          </section>`).join("");
  }
  search.oninput = showTerms;
  showTerms();
}


// ---------- 5. Calm motion ----------

// Things gently fade up as they scroll into view
const revealWatcher = new IntersectionObserver(function (entries) {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealWatcher.unobserve(entry.target);
    }
  }
}, { threshold: 0.12 });

function watchReveals() {
  document.querySelectorAll(".reveal:not(.show)").forEach(el => revealWatcher.observe(el));
}

// On every scroll:
// 1) the thin line at the top grows with how far you've read
// 2) on the home page, the middle line of the chapter map "fills" as you pass it
window.addEventListener("scroll", function () {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  document.getElementById("read-bar").style.width = percent + "%";

  const timeline = document.getElementById("timeline");
  if (timeline) {
    const box = timeline.getBoundingClientRect();
    // how much of the timeline is above the middle of the screen
    const passed = window.innerHeight * 0.6 - box.top;
    const fill = Math.max(0, Math.min(1, passed / box.height));
    document.getElementById("seam-fill").style.height = (fill * 100) + "%";
  }
}, { passive: true });


// ---------- 6. Start everything ----------

function render() {
  document.documentElement.lang = lang;   // <html lang="en"> or "my", so the CSS picks the right font
  fillUiText();

  const page = document.body.dataset.page;
  if (page === "home") renderHome();
  if (page === "chapter") renderChapter();
  if (page === "glossary") renderGlossary();

  watchReveals();
}

// When the language button is clicked: switch, remember, redraw
document.getElementById("lang-toggle").addEventListener("click", function () {
  lang = (lang === "en") ? "my" : "en";
  try { localStorage.setItem("lang", lang); } catch (error) {}
  render();
});

render();
