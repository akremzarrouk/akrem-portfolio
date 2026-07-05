/* ============================================================
   Renders a single project's case study from js/projects.js
   based on the URL, e.g. project.html?id=mars-rover-pathfinding
   You should not need to edit this file.
   ============================================================ */

(function () {
  const root = document.getElementById("caseRoot");
  if (!root || typeof PROJECTS === "undefined") return;

  const id = new URLSearchParams(window.location.search).get("id");
  const p = PROJECTS.find((x) => x.id === id);

  /* Fallback: unknown or missing id */
  if (!p) {
    document.title = "Project not found - Akrem Zarrouk";
    root.innerHTML = `
      <div class="case-header">
        <a class="back-link" href="index.html#projects">← All projects</a>
        <p class="eyebrow"><span class="dim">//</span> 404</p>
        <h1>Project not found.</h1>
        <p class="lede">That link doesn't match any project. Head back and pick one from the grid.</p>
      </div>`;
    return;
  }

  document.title = `${p.title} - Akrem Zarrouk`;

  const idx = PROJECTS.indexOf(p);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  const heroImg = p.image
    ? `<img src="${p.image}" alt="Screenshot of ${p.title}" />`
    : `<div class="img-placeholder">[ Add a hero screenshot: set "image" for "${p.id}" in js/projects.js ]</div>`;

  const links = [
    p.liveUrl ? `<a class="btn btn-primary" href="${p.liveUrl}" target="_blank" rel="noopener">Visit live site ↗</a>` : "",
    p.repoUrl ? `<a class="btn btn-ghost" href="${p.repoUrl}" target="_blank" rel="noopener">View code ↗</a>` : ""
  ].join("");

  const sections = (p.caseStudy || [])
    .map(
      (s, i) => `
      <section class="case-section reveal">
        <p class="eyebrow"><span class="dim">//</span> ${String(i + 1).padStart(2, "0")}</p>
        <h2>${s.heading}</h2>
        <p>${s.body}</p>
      </section>`
    )
    .join("");

  const gallery =
    p.gallery && p.gallery.length
      ? `<div class="gallery">${p.gallery
          .map((g) => `<figure class="shot"><img src="${g}" alt="Screenshot from ${p.title}" loading="lazy" /></figure>`)
          .join("")}</div>`
      : "";

  root.innerHTML = `
    <div class="case-header">
      <a class="back-link" href="index.html#projects">← All projects</a>
      <p class="eyebrow"><span class="dim">//</span> ${p.category.toUpperCase()}</p>
      <h1>${p.title}</h1>
      <p class="lede">${p.description}</p>
      <div class="case-meta">
        <div class="meta-item"><span class="k">YEAR</span><span class="v">${p.year || "-"}</span></div>
        <div class="meta-item"><span class="k">ROLE</span><span class="v">${p.role || "-"}</span></div>
        <div class="meta-item"><span class="k">STATUS</span><span class="v">${p.status || "-"}</span></div>
        <div class="meta-item"><span class="k">STACK</span><span class="v">${p.tags.join(" · ")}</span></div>
      </div>
      ${links ? `<div class="case-links">${links}</div>` : ""}
    </div>
    <div class="case-hero-img reveal">${heroImg}</div>
    <div class="case-body">${sections}</div>
    ${gallery}
    <nav class="case-nav">
      <a class="btn btn-ghost" href="index.html#projects">← All projects</a>
      <a class="btn btn-ghost" href="project.html?id=${encodeURIComponent(next.id)}">Next: ${next.title} →</a>
    </nav>`;
})();
