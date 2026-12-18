import { PROJECTS as projects } from "./data/projects.js";

const gridEl = document.getElementById("projects-grid");
const countEl = document.getElementById("projects-count");
const searchEl = document.getElementById("project-search");
const filterBtns = document.querySelectorAll("#filter-pills .filter-pill");
const menuBtn = document.getElementById("menu-btn");
const mainNav = document.getElementById("main-nav");

let activeFilter = "all";
let searchQuery = "";

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  mainNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderProjects() {
  if (!gridEl) return;
  const q = searchQuery.trim().toLowerCase();

  const list = projects.filter((p) => {
    const matchCat = activeFilter === "all" || p.category === activeFilter;
    if (!matchCat) return false;
    if (!q) return true;
    const hay = [p.name, p.tagline, p.categoryLabel, p.badge, ...(p.tech || [])]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });

  if (countEl) {
    countEl.textContent = `Showing ${list.length} of ${projects.length} tools`;
  }

  if (list.length === 0) {
    gridEl.innerHTML = `<div class="empty-msg">No tools matched "${escapeHtml(searchQuery)}". Try clearing the filter.</div>`;
    return;
  }

  gridEl.innerHTML = list
    .map((p) => {
      const tags = (p.tech || [])
        .slice(0, 3)
        .map((t) => `<span class="p-tag">${escapeHtml(t)}</span>`)
        .join("");

      let primaryBtn = `<a href="${p.projectRoute}" class="btn btn--secondary btn--xs">Details</a>`;
      if (p.websiteUrl) {
        primaryBtn = `<a href="${p.websiteUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--xs">Website ↗</a>`;
      } else if (p.releaseUrl && p.releaseUrl.endsWith(".exe")) {
        primaryBtn = `<a href="${p.releaseUrl}" download class="btn btn--primary btn--xs">Download .exe</a>`;
      }

      const setupBtn = p.setupUrl
        ? `<a href="${p.setupUrl}" download class="btn btn--secondary btn--xs">Setup</a>`
        : "";

      return `
        <article class="p-card">
          <div class="p-card__head">
            <div class="p-card__icon" aria-hidden="true">
              ${p.logoSvg || ""}
            </div>
            <span class="chip">${escapeHtml(p.version || p.badge || p.categoryLabel)}</span>
          </div>

          <h3 class="p-card__title">
            <a href="${p.websiteUrl || p.projectRoute}" ${p.websiteUrl ? 'target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(p.name)}</a>
          </h3>

          <p class="p-card__tagline">${escapeHtml(p.tagline)}</p>

          <div class="p-card__tags">${tags}</div>

          <div class="p-card__actions">
            ${primaryBtn}
            ${setupBtn}
            <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="p-card__gh">GitHub ↗</a>
          </div>
        </article>
      `;
    })
    .join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter || "all";
    renderProjects();
  });
});

if (searchEl) {
  searchEl.addEventListener("input", (e) => {
    searchQuery = e.target.value || "";
    renderProjects();
  });
}

renderProjects();
