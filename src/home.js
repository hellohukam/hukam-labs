import { PROJECTS } from "./data/projects.js";

const sectionEl = document.getElementById("projects");
const gridEl = document.getElementById("projects-grid");
const countEl = document.getElementById("projects-count");
const pageInfoEl = document.getElementById("projects-page-info");
const pagerEl = document.getElementById("projects-pager");
const btnP1 = document.getElementById("pager-p1");
const btnP2 = document.getElementById("pager-p2");
const btnAll = document.getElementById("pager-all");
const searchEl = document.getElementById("project-search");
const filterBtns = document.querySelectorAll("#filter-pills .idx-tab");

const PAGE_SIZE = 8;
let activeFilter = "all";
let searchQuery = "";
let viewMode = "p1"; // "p1" | "p2" | "all"

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shortTagline(text) {
  const clean = String(text || "").trim();
  return clean.length > 68 ? clean.slice(0, 65).trimEnd() + "..." : clean;
}

function renderCard(p) {
  const primary = p.websiteUrl
    ? `<a href="${p.websiteUrl}" target="_blank" rel="noopener noreferrer">Website ↗</a>`
    : p.releaseUrl && p.releaseUrl.endsWith(".exe")
    ? `<a href="${p.releaseUrl}" download>Download .exe</a>`
    : `<a href="${p.projectRoute}">Details</a>`;

  return `
    <article class="repo-item">
      <div class="repo-item__ico" aria-hidden="true">${p.logoSvg || ""}</div>
      <div class="repo-item__name">${escapeHtml(p.name)}</div>
      <div class="repo-item__tag">${escapeHtml(shortTagline(p.tagline))}</div>
      <div class="repo-item__links">
        ${primary}
        <a class="sec" href="${p.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </article>
  `;
}

function syncPagerButtons(total) {
  const needsPager = total > PAGE_SIZE;
  if (pagerEl) pagerEl.hidden = !needsPager;
  if (sectionEl) sectionEl.classList.toggle("is-expanded", viewMode === "all" && needsPager);

  if (btnP1) btnP1.classList.toggle("is-on", viewMode === "p1");
  if (btnP2) btnP2.classList.toggle("is-on", viewMode === "p2");
  if (btnAll) btnAll.classList.toggle("is-on", viewMode === "all");
}

function renderProjects() {
  if (!gridEl) return;
  const q = searchQuery.trim().toLowerCase();

  const list = PROJECTS.filter((p) => {
    const matchCat = activeFilter === "all" || p.category === activeFilter;
    if (!matchCat) return false;
    if (!q) return true;
    const hay = [p.name, p.tagline, p.categoryLabel, p.badge, ...(p.tech || [])]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });

  if (list.length === 0) {
    gridEl.innerHTML = `<p>No tools matched "${escapeHtml(searchQuery)}".</p>`;
    if (countEl) countEl.textContent = `0 of ${PROJECTS.length} tools`;
    syncPagerButtons(0);
    return;
  }

  let visible = list;
  let rangeLabel = `Showing ${list.length} of ${PROJECTS.length} tools`;
  let pageLabel = `${list.length} matching open-source tools`;

  if (list.length > PAGE_SIZE) {
    if (viewMode === "p1") {
      visible = list.slice(0, PAGE_SIZE);
      rangeLabel = `Showing 1–${visible.length} of ${list.length} tools`;
      pageLabel = `Page 1 of 2 · ${list.length} open-source tools`;
    } else if (viewMode === "p2") {
      visible = list.slice(PAGE_SIZE, PAGE_SIZE * 2);
      rangeLabel = `Showing ${PAGE_SIZE + 1}–${PAGE_SIZE + visible.length} of ${list.length} tools`;
      pageLabel = `Page 2 of 2 · ${list.length} open-source tools`;
    } else {
      visible = list;
      rangeLabel = `Showing all ${list.length} tools`;
      pageLabel = `Expanded · All ${list.length} open-source tools`;
    }
  }

  if (countEl) countEl.textContent = rangeLabel;
  if (pageInfoEl) pageInfoEl.textContent = pageLabel;
  syncPagerButtons(list.length);

  gridEl.innerHTML = visible.map(renderCard).join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("is-on"));
    btn.classList.add("is-on");
    activeFilter = btn.dataset.filter || "all";
    viewMode = "p1";
    renderProjects();
  });
});

if (searchEl) {
  searchEl.addEventListener("input", (e) => {
    searchQuery = e.target.value || "";
    viewMode = "p1";
    renderProjects();
  });
}

if (btnP1) btnP1.addEventListener("click", () => { viewMode = "p1"; renderProjects(); });
if (btnP2) btnP2.addEventListener("click", () => { viewMode = "p2"; renderProjects(); });
if (btnAll) btnAll.addEventListener("click", () => { viewMode = "all"; renderProjects(); });

renderProjects();
