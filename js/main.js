/* ============================================================
   Site behavior — you should not need to edit this file.
   Projects are edited in js/projects.js instead.
   ============================================================ */

/* ---------- Theme toggle (persists across visits) ---------- */
(function () {
  const root = document.documentElement;
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) { /* private mode */ }
  });
})();

/* ---------- Mobile nav ---------- */
(function () {
  const burger = document.getElementById("navBurger");
  const links = document.getElementById("navLinks");
  if (!burger || !links) return;
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
  });
})();

/* ---------- Footer year ---------- */
(function () {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

/* ---------- Project cards (generated from js/projects.js) ---------- */
(function () {
  const grid = document.getElementById("projectsGrid");
  if (!grid || typeof PROJECTS === "undefined") return;

  function cardHTML(p) {
    const thumb = p.image
      ? `<img src="${p.image}" alt="Screenshot of ${p.title}" loading="lazy" />`
      : `<span class="placeholder">[ ${p.id}.png — add screenshot ]</span>`;
    const tags = p.tags.slice(0, 4).map((t) => `<span class="chip">${t}</span>`).join("");
    return `
      <a class="project-card reveal" href="project.html?id=${encodeURIComponent(p.id)}" data-category="${p.category}">
        <div class="card-thumb">${thumb}</div>
        <div class="card-body">
          <span class="card-cat">// ${p.category.toUpperCase()}</span>
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <div class="card-tags">${tags}</div>
          <span class="card-link">Read case study →</span>
        </div>
      </a>`;
  }

  grid.innerHTML = PROJECTS.map(cardHTML).join("");

  /* Filters */
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      const f = btn.dataset.filter;
      grid.querySelectorAll(".project-card").forEach((card) => {
        const show = f === "all" || card.dataset.category === f;
        card.style.display = show ? "" : "none";
      });
    });
  });

  observeReveals(); // cards were added after initial load
})();

/* ---------- Reveal-on-scroll ---------- */
function observeReveals() {
  const els = document.querySelectorAll(".reveal:not(.in)");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}
observeReveals();

/* ---------- Starfield + Mars trajectory (hero signature) ---------- */
(function () {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx = canvas.getContext("2d");
  let stars = [];
  let w, h, dpr, marsX, marsY, t = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.offsetWidth;
    h = canvas.offsetHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(160, Math.floor((w * h) / 9000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.3 + 0.3,
      p: Math.random() * Math.PI * 2,       // twinkle phase
      s: 0.4 + Math.random() * 0.8          // twinkle speed
    }));
    marsX = w * 0.82;
    marsY = h * 0.24;
  }

  function colors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      star: cs.getPropertyValue("--data").trim() || "#8fb8de",
      mars: cs.getPropertyValue("--accent").trim() || "#ff5c38"
    };
  }

  function draw() {
    const c = colors();
    ctx.clearRect(0, 0, w, h);

    // Stars (gentle twinkle)
    stars.forEach((st) => {
      const tw = reduceMotion ? 0.7 : 0.45 + 0.55 * Math.abs(Math.sin(st.p + t * 0.001 * st.s));
      ctx.globalAlpha = 0.25 + tw * 0.45;
      ctx.fillStyle = c.star;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Trajectory arc: from lower-left toward Mars, drawn over ~5s
    const progress = reduceMotion ? 1 : Math.min(1, t / 5000);
    const x0 = w * 0.06, y0 = h * 0.88;
    const cx = w * 0.55, cy = h * 0.05; // control point (high arc)
    ctx.strokeStyle = c.mars;
    ctx.globalAlpha = 0.4;
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 7]);
    ctx.beginPath();
    const steps = 80;
    const upto = Math.floor(steps * progress);
    for (let i = 0; i <= upto; i++) {
      const u = i / steps;
      const x = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * marsX;
      const y = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * marsY;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // Mars: small glowing dot at the arc's end
    if (progress > 0.97) {
      const pulse = reduceMotion ? 0 : Math.sin(t * 0.002) * 1.2;
      const g = ctx.createRadialGradient(marsX, marsY, 0, marsX, marsY, 16 + pulse);
      g.addColorStop(0, c.mars);
      g.addColorStop(1, "transparent");
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(marsX, marsY, 16 + pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = c.mars;
      ctx.beginPath();
      ctx.arc(marsX, marsY, 3.5, 0, Math.PI * 2);
      ctx.fill();
      // Tiny label
      ctx.font = "11px 'IBM Plex Mono', monospace";
      ctx.fillStyle = c.mars;
      ctx.globalAlpha = 0.8;
      ctx.fillText("MARS", marsX + 12, marsY + 4);
      ctx.globalAlpha = 1;
    }
  }

  let raf;
  function loop(ts) {
    t = ts;
    draw();
    if (!reduceMotion) raf = requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener("resize", () => { resize(); draw(); });

  // Redraw with new colors when the theme changes
  new MutationObserver(draw).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"]
  });

  // Pause when tab is hidden (battery-friendly)
  document.addEventListener("visibilitychange", () => {
    if (reduceMotion) return;
    if (document.hidden) cancelAnimationFrame(raf);
    else raf = requestAnimationFrame(loop);
  });

  if (reduceMotion) { t = 6000; draw(); }
  else raf = requestAnimationFrame(loop);
})();
