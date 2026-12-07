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

const stakeholderProblems = (s) => (s.problems === "All" ? "All" : s.problems.join(", "));
const released = () => EVENTS.filter((e) => e.released);
document.addEventListener("click", (e) => {
  if (e.target.closest('[data-action="print"]')) window.print();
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
const toolbar = () => `<div class="toolbar no-print"><button data-action="print">Print this pack</button></div>`;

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
  situation: { nav: "The situation", render: () => `<p class="eyebrow">June 2027</p><h1>The situation</h1>${blocksToHtml(SITUATION)}` },
  hotels: { nav: "The two hotels", render: () => `<p class="eyebrow">The two hotels</p><h1>The two hotels at a glance</h1>${blocksToHtml(HOTELS)}` },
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
      return `<p class="eyebrow">13 weeks, four changes</p><h1>How this works</h1>${blocksToHtml(HOW)}
        <h2>Key dates</h2>${milestonesHtml()}
        <h2>Week calendar</h2>
        <p>Week 1 starts on Monday 5 July 2027. Weeks run Monday to Sunday. The calendar runs to the end of December because some targets are measured then.</p>
        ${tableHtml(["Week", "Monday", "Friday", "Fixed dates this week"], weeks)}`;
    },
  },
  stakeholders: {
    nav: "Stakeholder cards",
    render: () => `<p class="eyebrow">Stakeholders</p><h1>Stakeholder cards</h1>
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
          ${toolbar()}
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
  brief: { nav: "Your brief", render: () => `<p class="eyebrow">Your task</p><h1>Your brief</h1>${blocksToHtml(YOUR_BRIEF)}` },
  events: {
    nav: "Test events",
    render: () => {
      const n = released().length;
      return `<p class="eyebrow">While you build</p><h1>Test events</h1><p>${esc(EVENTS_INTRO)}</p>
        <p class="callout">${n} of ${EVENTS.length} events released so far.</p>
        ${eventsHtml(EVENTS, true)}`;
    },
  },
  all: {
    nav: "Print the full brief",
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
