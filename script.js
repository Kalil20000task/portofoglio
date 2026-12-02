// Builds the page from data.js — you normally don't need to edit this file.
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function linkButtons(l) {
  const out = [];
  if (l.email) out.push(`<a class="btn primary" href="mailto:${esc(l.email)}">Email me</a>`);
  if (l.linkedin) out.push(`<a class="btn" href="${esc(l.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
  if (l.github) out.push(`<a class="btn" href="${esc(l.github)}" target="_blank" rel="noopener">GitHub</a>`);
  if (l.cv) out.push(`<a class="btn" href="${esc(l.cv)}" target="_blank" rel="noopener">Download CV</a>`);
  return out.join("");
}

// Profile
$("nav-name").textContent = PROFILE.name;
$("name").textContent = PROFILE.name;
$("headline").textContent = PROFILE.headline;
$("location").textContent = PROFILE.location;
$("photo").src = PROFILE.photo;
$("photo").alt = `Portrait of ${PROFILE.name}`;
$("about-text").textContent = PROFILE.about;
$("skills").innerHTML = PROFILE.skills.map((s) => `<li>${esc(s)}</li>`).join("");
$("hero-links").innerHTML = linkButtons(PROFILE.links);
$("contact-links").innerHTML = linkButtons(PROFILE.links);
$("footer").textContent = `© ${new Date().getFullYear()} ${PROFILE.name}`;

// Projects
$("project-list").innerHTML = PROJECTS.map((p, i) => {
  const L = p.links || {};
  const btns = [
    L.live && `<a class="btn primary" href="${esc(L.live)}" target="_blank" rel="noopener">${esc(L.liveLabel || "Live demo")} ↗</a>`,
    L.video && `<a class="btn" href="${esc(L.video)}" target="_blank" rel="noopener">Watch demo ▶</a>`,
    L.code && `<a class="btn" href="${esc(L.code)}" target="_blank" rel="noopener">Code</a>`
  ].filter(Boolean).join("");
  const shots = (p.images || []).map((im, j) =>
    `<figure><img src="${esc(im.src)}" alt="${esc(im.caption || p.title)}" loading="lazy" data-p="${i}" data-i="${j}"><figcaption>${esc(im.caption || "")}</figcaption></figure>`
  ).join("");
  return `
  <article class="project">
    <div class="project-head">
      <p class="eyebrow">${esc(p.tag || "")}</p>
      <h3>${esc(p.title)}</h3>
      <p class="summary">${esc(p.summary || "")}</p>
      <div class="hero-links">${btns}</div>
    </div>
    <div class="shots">${shots}</div>
    <div class="project-body">
      <div>
        <h4>The problem</h4><p>${esc(p.problem || "")}</p>
        <h4>What I built</h4><p>${esc(p.solution || "")}</p>
      </div>
      <div>
        <h4>Key features</h4>
        <ul class="features">${(p.features || []).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        <ul class="tech">${(p.tech || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>
    </div>
  </article>`;
}).join("");

// Lightbox
const lb = $("lightbox");
document.addEventListener("click", (e) => {
  const img = e.target.closest(".shots img");
  if (img) {
    const im = PROJECTS[img.dataset.p].images[img.dataset.i];
    $("lb-img").src = im.src; $("lb-cap").textContent = im.caption || "";
    lb.hidden = false;
  } else if (e.target === lb || e.target.classList.contains("lb-close")) {
    lb.hidden = true;
  }
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.hidden = true; });
