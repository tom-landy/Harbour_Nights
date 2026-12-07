/* Harbour Lights brief site. Renders everything from data.js. No build step. */

const $ = (sel) => document.querySelector(sel);
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---------- dates ----------
const DAY = 86400000;
const parseDate = (s) => new Date(s + "T12:00:00");
const W1 = parseDate(WEEK1_MONDAY);
const weekOf = (d) => Math.floor((d - W1) / (7 * DAY)) + 1;
const fmt = (d, opts = { weekday: "short", day: "numeric", month: "short", year: "numeric" }) =>
  d.toLocaleDateString("en-GB", opts);
const weekLabel = (n) => (n < 1 ? "Before week 1" : "Week " + n);
const forProblem = (list, n) => list === "All" || list.includes(n);

// ---------- block rendering ----------
function blocksToHtml(blocks) {
  return blocks
    .map((b) => {
      switch (b.type) {
        case "p":
          return b.label
            ? `<p><strong>${esc(b.label)}:</strong> ${esc(b.text)}</p>`
            : `<p>${esc(b.text)}</p>`;
        case "h":
          return `<h2>${esc(b.text)}</h2>`;
        case "h3":
          return `<h3>${esc(b.text)}</h3>`;
        case "ul":
          return `<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
        case "ol":
          return `<ol>${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ol>`;
        case "note":
          return `<p class="callout">${esc(b.text)}</p>`;
        case "table":
          return tableHtml(b.head, b.rows);
      }
      return "";
    })
    .join("\n");
}

function tableHtml(head, rows) {
  const isNum = (s) => /^[£\d.,%\s-]+$/.test(s) && /\d/.test(s);
  return `<div class="table-wrap"><table>
    <thead><tr>${head.map((x) => `<th>${esc(x)}</th>`).join("")}</tr></thead>
    <tbody>${rows
      .map((r) => `<tr>${r.map((c, i) => `<td${i > 0 && isNum(c) ? ' class="num"' : ""}>${esc(c)}</td>`).join("")}</tr>`)
      .join("")}</tbody></table></div>`;
}

// ---------- markdown (for pasting into ChatGPT) ----------
function blocksToMd(blocks, level = 3) {
  const hashes = "#".repeat(level);
  return blocks
    .map((b) => {
      switch (b.type) {
        case "p":
          return b.label ? `**${b.label}:** ${b.text}` : b.text;
        case "h":
          return `${hashes} ${b.text}`;
        case "h3":
          return `${hashes}# ${b.text}`;
        case "ul":
          return b.items.map((i) => `- ${i}`).join("\n");
        case "ol":
          return b.items.map((i, n) => `${n + 1}. ${i}`).join("\n");
        case "note":
          return `> ${b.text}`;
        case "table":
          return tableMd(b.head, b.rows);
      }
      return "";
    })
    .join("\n\n");
}
function tableMd(head, rows) {
  const cell = (s) => String(s).replace(/\|/g, "\\|");
  return [
    `| ${head.map((x) => cell(x || "Measure")).join(" | ")} |`,
    `| ${head.map(() => "---").join(" | ")} |`,
    ...rows.map((r) => `| ${r.map(cell).join(" | ")} |`),
  ].join("\n");
}
const stakeholderProblems = (s) => (s.problems === "All" ? "All" : s.problems.join(", "));
function stakeholdersMd(list) {
  return tableMd(
    ["Card", "Who", "What they say", "Power", "Interest", "Problems"],
    list.map((s) => [s.id, s.who + (s.role ? ", " + s.role : ""), `"${s.says}"`, s.power, s.interest, stakeholderProblems(s)])
  );
}
function milestonesMd(n) {
  return MILESTONES.filter((m) => n == null || forProblem(m.problems, n))
    .map((m) => {
      const d = parseDate(m.date);
      return `- ${fmt(d)} (${weekLabel(weekOf(d))}): ${m.text}`;
    })
    .join("\n");
}
const released = () => EVENTS.filter((e) => e.released);

function packMd(n) {
  const pr = PROBLEMS.find((x) => x.n === n);
  const evs = released().filter((e) => e.problem === n);
  return [
    `# ${BRIEF.title}`,
    BRIEF.intro,
    `## The situation`,
    blocksToMd(SITUATION),
    `## The two hotels at a glance`,
    blocksToMd(HOTELS),
    `## How this works`,
    blocksToMd(HOW),
    `## Stakeholder cards`,
    STAKEHOLDER_INTRO,
    stakeholdersMd(STAKEHOLDERS),
    `## Problem ${n} pack: ${pr.title.toLowerCase()}`,
    blocksToMd(pr.blocks),
    `## Key dates for Problem ${n}`,
    `Week 1 starts on Monday ${fmt(W1, { day: "numeric", month: "long", year: "numeric" })}. Weeks run Monday to Sunday.`,
    milestonesMd(n),
    `## Your brief`,
    blocksToMd(YOUR_BRIEF),
    `## Test events released so far for Problem ${n}`,
    evs.length ? evs.map((e) => `- Week ${e.week}: ${e.text}`).join("\n") : "None released yet.",
  ].join("\n\n");
}

// ---------- JSON ----------
function tableObjects(b) {
  const keys = b.head.map((k) => k || "Measure");
  return b.rows.map((r) => Object.fromEntries(keys.map((k, i) => [k, r[i]])));
}
function blocksToJson(blocks) {
  const out = { text: [], tables: {} };
  for (const b of blocks) {
    if (b.type === "table") out.tables[b.id] = tableObjects(b);
    else if (b.type === "p" || b.type === "note") out.text.push(b.label ? { label: b.label, text: b.text } : { text: b.text });
  }
  if (!Object.keys(out.tables).length) delete out.tables;
  return out;
}
function problemJson(pr) {
  return {
    problem: pr.n,
    title: pr.title,
    deadline: pr.deadline,
    budget: pr.budget,
    ...blocksToJson(pr.blocks),
  };
}
function stakeholdersJson(list) {
  return list.map((s) => ({ card: s.id, who: s.who, role: s.role, says: s.says, power: s.power, interest: s.interest, problems: s.problems }));
}
function milestonesJson(n) {
  return MILESTONES.filter((m) => n == null || forProblem(m.problems, n)).map((m) => ({
    date: m.date,
    week: weekOf(parseDate(m.date)),
    what: m.text,
  }));
}
function fullJson(n) {
  const base = {
    title: BRIEF.title,
    intro: BRIEF.intro,
    week1Monday: WEEK1_MONDAY,
    situation: SITUATION.map((b) => b.text),
    hotels: blocksToJson(HOTELS),
    problemsOverview: blocksToJson(HOW).tables.problems,
    stakeholders: stakeholdersJson(STAKEHOLDERS),
  };
  if (n == null) {
    return { ...base, keyDates: milestonesJson(), problems: PROBLEMS.map(problemJson), testEventsReleased: released() };
  }
  const pr = PROBLEMS.find((x) => x.n === n);
  return {
    ...base,
    keyDates: milestonesJson(n),
    problem: problemJson(pr),
    testEventsReleased: released().filter((e) => e.problem === n).map(({ week, text }) => ({ week, text })),
  };
}

// ---------- download / copy ----------
function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
async function copy(text, btn) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    const ta = Object.assign(document.createElement("textarea"), { value: text });
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    ok = document.execCommand("copy");
    ta.remove();
  }
  const old = btn.textContent;
  btn.textContent = ok ? "Copied" : "Copy failed, use Download";
  setTimeout(() => (btn.textContent = old), 1800);
}
const ACTIONS = {
  "copy-md": (n, btn) => copy(packMd(n), btn),
  "dl-md": (n) => download(`harbour-lights-problem-${n}.md`, packMd(n), "text/markdown"),
  "dl-json": (n) => download(`harbour-lights-problem-${n}.json`, JSON.stringify(fullJson(n), null, 2), "application/json"),
  "dl-all": () => download("harbour-lights-all.json", JSON.stringify(fullJson(), null, 2), "application/json"),
  print: () => window.print(),
};
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const n = btn.dataset.n ? Number(btn.dataset.n) : null;
  ACTIONS[btn.dataset.action](n, btn);
});

// ---------- shared fragments ----------
function stakeholderCards(list) {
  return `<div class="cards">${list
    .map(
      (s) => `<article class="sh">
      <div class="sh-top"><span class="sh-id">${s.id}</span><span class="sh-probs">Problems: ${esc(stakeholderProblems(s))}</span></div>
      <h3>${esc(s.who)}</h3>
      ${s.role ? `<div class="sh-role">${esc(s.role)}</div>` : ""}
      <blockquote>"${esc(s.says)}"</blockquote>
      <div class="sh-pi"><span class="pill lvl-${s.power.toLowerCase()}">Power: ${s.power}</span><span class="pill lvl-${s.interest.toLowerCase()}">Interest: ${s.interest}</span></div>
    </article>`
    )
    .join("")}</div>`;
}
function milestonesHtml(n) {
  return tableHtml(
    ["Date", "Week", "What"],
    MILESTONES.filter((m) => n == null || forProblem(m.problems, n)).map((m) => {
      const d = parseDate(m.date);
      return [fmt(d), weekLabel(weekOf(d)), m.text];
    })
  );
}
function eventsHtml(list, showProblem) {
  if (!list.length) return "";
  return `<ul class="events">${list
    .map((e) =>
      e.released
        ? `<li class="ev on"><span class="ev-wk">Week ${e.week}${showProblem ? ` · Problem ${e.problem}` : ""}</span>${esc(e.text)}</li>`
        : `<li class="ev off"><span class="ev-wk">Week ${e.week}${showProblem ? ` · Problem ${e.problem}` : ""}</span>Not released yet</li>`
    )
    .join("")}</ul>`;
}
const toolbar = (n) => `<div class="toolbar no-print">
  <button data-action="copy-md" data-n="${n}">Copy pack for ChatGPT</button>
  <button data-action="dl-md" data-n="${n}">Download as text (.md)</button>
  <button data-action="dl-json" data-n="${n}">Download data (.json)</button>
  <button data-action="print">Print</button>
</div>`;

// ---------- pages ----------
const PAGES = {
  "": {
    nav: "Start here",
    render: () => `
      <p class="eyebrow">${esc(BRIEF.issued)}</p>
      <h1>${esc(BRIEF.title)}</h1>
      <p class="lead">${esc(BRIEF.intro)}</p>
      <h2>How to use this site</h2>
      <ol class="steps">
        <li><a href="#/situation">The situation</a>, <a href="#/hotels">The two hotels at a glance</a> and <a href="#/stakeholders">Stakeholder cards</a>. Everyone reads these.</li>
        <li><a href="#/how">How this works</a>: the four problems, their deadlines and budgets, and the week calendar.</li>
        <li>Pick one problem and read only that pack.</li>
        <li><a href="#/brief">Your brief</a>: what the app must do, the tools, and what you hand in.</li>
        <li>Check <a href="#/events">Test events</a> during the build. Your teacher releases them one at a time.</li>
      </ol>
      <p>Each problem page has buttons to copy the whole pack (situation, hotels, stakeholders, your problem and the brief) as text for ChatGPT, or download it as data your app can load.</p>
      <h2>The four problems</h2>
      <div class="pcards">${PROBLEMS.map(
        (pr) => `<a class="pcard" href="#/problem-${pr.n}">
          <span class="pnum">${pr.n}</span>
          <strong>${esc(pr.title)}</strong>
          <span>Deadline: ${esc(pr.deadline)}</span>
          <span>Budget: ${esc(pr.budget)}</span>
        </a>`
      ).join("")}</div>`,
  },
  situation: { nav: "The situation", render: () => `<h1>The situation</h1>${blocksToHtml(SITUATION)}` },
  hotels: { nav: "The two hotels", render: () => `<h1>The two hotels at a glance</h1>${blocksToHtml(HOTELS)}` },
  how: {
    nav: "How this works",
    render: () => {
      const weeks = [];
      for (let w = 1; w <= 26; w++) {
        const mon = new Date(W1.getTime() + (w - 1) * 7 * DAY);
        const fri = new Date(mon.getTime() + 4 * DAY);
        const ms = MILESTONES.filter((m) => weekOf(parseDate(m.date)) === w).map((m) => m.text).join("; ");
        weeks.push([String(w), fmt(mon), fmt(fri), ms]);
      }
      return `<h1>How this works</h1>${blocksToHtml(HOW)}
        <h2>Key dates</h2>${milestonesHtml()}
        <h2>Week calendar</h2>
        <p>Week 1 starts on Monday 5 July 2027. Weeks run Monday to Sunday. The calendar runs to the end of December because some targets are measured then.</p>
        ${tableHtml(["Week", "Monday", "Friday", "Fixed dates this week"], weeks)}`;
    },
  },
  stakeholders: {
    nav: "Stakeholder cards",
    render: () => `<h1>Stakeholder cards</h1>
      <p>${esc(STAKEHOLDER_INTRO)}</p>
      <div class="filter no-print" role="group" aria-label="Filter by problem">
        <span>Show cards for:</span>
        ${["All", 1, 2, 3, 4].map((f) => `<button data-filter="${f}" class="${f === "All" ? "active" : ""}">${f === "All" ? "Every problem" : "Problem " + f}</button>`).join("")}
      </div>
      <div id="sh-list">${stakeholderCards(STAKEHOLDERS)}</div>`,
    after: () => {
      document.querySelectorAll("[data-filter]").forEach((b) =>
        b.addEventListener("click", () => {
          document.querySelectorAll("[data-filter]").forEach((x) => x.classList.toggle("active", x === b));
          const f = b.dataset.filter;
          const list = f === "All" ? STAKEHOLDERS : STAKEHOLDERS.filter((s) => forProblem(s.problems, Number(f)));
          $("#sh-list").innerHTML = stakeholderCards(list);
        })
      );
    },
  },
  ...Object.fromEntries(
    PROBLEMS.map((pr) => [
      "problem-" + pr.n,
      {
        nav: `Problem ${pr.n}: ${pr.title}`,
        group: "Problem packs",
        render: () => {
          const evs = EVENTS.filter((e) => e.problem === pr.n);
          return `<p class="eyebrow">Problem ${pr.n} pack</p>
          <h1>${esc(pr.title)}</h1>
          <div class="chips"><span>Deadline: ${esc(pr.deadline)}</span><span>Budget: ${esc(pr.budget)}</span></div>
          ${toolbar(pr.n)}
          ${blocksToHtml(pr.blocks)}
          <h2>Key dates for this problem</h2>${milestonesHtml(pr.n)}
          <h2>Stakeholders for this problem</h2>
          <p>${esc(STAKEHOLDER_INTRO)} Cards marked "All" apply to every problem.</p>
          ${stakeholderCards(STAKEHOLDERS.filter((s) => forProblem(s.problems, pr.n)))}
          <h2>Test events for this problem</h2>
          <p>${esc(EVENTS_INTRO)}</p>
          ${eventsHtml(evs, false)}`;
        },
      },
    ])
  ),
  brief: { nav: "Your brief", render: () => `<h1>Your brief</h1>${blocksToHtml(YOUR_BRIEF)}` },
  events: {
    nav: "Test events",
    render: () => {
      const n = released().length;
      return `<h1>Test events</h1><p>${esc(EVENTS_INTRO)}</p>
        <p class="callout">${n} of ${EVENTS.length} events released so far.</p>
        ${eventsHtml(EVENTS, true)}`;
    },
  },
  data: {
    nav: "Downloads",
    render: () => `<h1>Downloads</h1>
      <p>Use these to get the brief into ChatGPT or into your app as starting data. Each problem download includes the situation, the hotels table, all stakeholder cards, your problem pack, the key dates and any test events released for your problem.</p>
      <div class="dl-grid">${PROBLEMS.map(
        (pr) => `<div class="dl">
          <strong>Problem ${pr.n}: ${esc(pr.title)}</strong>
          <button data-action="copy-md" data-n="${pr.n}">Copy pack for ChatGPT</button>
          <button data-action="dl-md" data-n="${pr.n}">Download as text (.md)</button>
          <button data-action="dl-json" data-n="${pr.n}">Download data (.json)</button>
        </div>`
      ).join("")}</div>
      <h2>Everything</h2>
      <p><button data-action="dl-all">Download all data (.json)</button> &nbsp; <a href="#/all">Full brief on one page (for printing)</a></p>
      <h2>Tips for using the data in ChatGPT</h2>
      <ul>
        <li>Paste the copied pack first, then describe the app you want. Ask ChatGPT to use the figures exactly as given.</li>
        <li>Check every figure your app shows against this site. Your test log needs one hand-worked check.</li>
        <li>When a test event is released, come back here, read it, and change the data in your app. Do not paste a new pack over your work.</li>
      </ul>`,
  },
  all: {
    nav: "Full brief (print)",
    hidden: true,
    render: () => `<p class="eyebrow">${esc(BRIEF.issued)}</p><h1>${esc(BRIEF.title)}</h1>
      <div class="toolbar no-print"><button data-action="print">Print</button></div>
      <p class="lead">${esc(BRIEF.intro)}</p>
      <h1 class="sec">The situation</h1>${blocksToHtml(SITUATION)}
      <h1 class="sec">The two hotels at a glance</h1>${blocksToHtml(HOTELS)}
      <h1 class="sec">How this works</h1>${blocksToHtml(HOW)}${milestonesHtml()}
      ${PROBLEMS.map((pr) => `<h1 class="sec">Problem ${pr.n} pack: ${esc(pr.title.toLowerCase())}</h1>${blocksToHtml(pr.blocks)}`).join("")}
      <h1 class="sec">Stakeholder cards</h1><p>${esc(STAKEHOLDER_INTRO)}</p>
      ${tableHtml(["Card", "Who", "What they say", "Power", "Interest", "Problems"], STAKEHOLDERS.map((s) => [s.id, s.who + (s.role ? ", " + s.role : ""), `"${s.says}"`, s.power, s.interest, stakeholderProblems(s)]))}
      <h1 class="sec">Your brief</h1>${blocksToHtml(YOUR_BRIEF)}
      <h1 class="sec">Test events</h1><p>${esc(EVENTS_INTRO)}</p>${eventsHtml(EVENTS, true)}`,
  },
};

// ---------- nav + router ----------
function buildNav() {
  let html = "";
  let lastGroup = null;
  for (const [key, pg] of Object.entries(PAGES)) {
    if (pg.hidden) continue;
    if (pg.group && pg.group !== lastGroup) html += `<div class="nav-group">${pg.group}</div>`;
    lastGroup = pg.group || null;
    html += `<a href="#/${key}" data-key="${key}"${pg.group ? ' class="sub"' : ""}>${esc(pg.nav)}</a>`;
  }
  const n = released().length;
  $("#nav").innerHTML = html;
  if (n) $('#nav a[data-key="events"]').insertAdjacentHTML("beforeend", ` <span class="badge">${n}</span>`);
}
function route() {
  const key = location.hash.replace(/^#\/?/, "");
  const pg = PAGES[key] || PAGES[""];
  $("#main").innerHTML = pg.render();
  if (pg.after) pg.after();
  document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.key === (PAGES[key] ? key : "")));
  document.title = (key && PAGES[key] ? PAGES[key].nav + " · " : "") + BRIEF.title;
  document.body.classList.remove("nav-open");
  window.scrollTo(0, 0);
}
buildNav();
window.addEventListener("hashchange", route);
$("#menu").addEventListener("click", () => document.body.classList.toggle("nav-open"));
route();
