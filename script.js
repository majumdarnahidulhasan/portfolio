/* Main interactions. Project content lives in projects.js so adding projects needs no edits here. */
document.addEventListener("DOMContentLoaded", () => {
  const projectGrid = document.querySelector("#project-grid");
  const dialog = document.querySelector("#project-dialog");
  const dialogContent = document.querySelector("#dialog-content");
  const imageDialog = document.querySelector("#image-dialog");
  const lightboxImage = document.querySelector("#lightbox-image");

  // Render the project cards from the projects array.
  function renderProjects(filter = "All Projects") {
    const filtered = projects.filter(project => filter === "All Projects" || project.category.includes(filter));
    projectGrid.innerHTML = "";
    if (!filtered.length) {
      projectGrid.innerHTML = '<p class="empty-state">No projects in this category yet.</p>';
      return;
    }
    filtered.forEach((project, index) => {
      const card = document.createElement("article");
      card.className = "project-card reveal is-visible";
      const image = document.createElement("img");
      image.src = project.thumbnail;
      image.alt = `${project.title} dashboard preview`;
      image.loading = "lazy";
      const visual = document.createElement("div");
      visual.className = "project-thumb";
      visual.append(image);
      const body = document.createElement("div");
      body.className = "project-body";
      const tags = document.createElement("div");
      tags.className = "project-tags";
      project.category.forEach(category => {
        const tag = document.createElement("span"); tag.textContent = category; tags.append(tag);
      });
      const title = document.createElement("h3"); title.textContent = project.title;
      const industry = document.createElement("p"); industry.className = "project-industry"; industry.textContent = project.industry;
      const description = document.createElement("p"); description.className = "project-description"; description.textContent = project.description;
      const button = document.createElement("button"); button.className = "project-link"; button.type = "button"; button.textContent = "View project details ↗";
      button.addEventListener("click", () => openProject(project.id));
      body.append(tags, title, industry, description, button);
      card.append(visual, body); projectGrid.append(card);
    });
  }

  function safeLink(url, label) {
    if (!url) return `<span class="detail-unavailable">${label} not added yet</span>`;
    return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${label} ↗</a>`;
  }
  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
  }
  function list(items) {
    return `<ul>${(items || []).map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }
  function openProject(id) {
    const project = projects.find(item => item.id === id);
    if (!project) return;
    const screenshots = (project.screenshots || []).map((src, index) =>
      `<button class="screenshot-button" type="button" data-image="${escapeHtml(src)}" aria-label="Open screenshot ${index + 1}"><img src="${escapeHtml(src)}" alt="${escapeHtml(project.title)} screenshot ${index + 1}" loading="lazy"></button>`
    ).join("");
    dialogContent.innerHTML = `
      <span class="section-label">PROJECT CASE STUDY · ${escapeHtml(project.industry)}</span>
      <h2 id="dialog-title">${escapeHtml(project.title)}</h2>
      <p class="dialog-lede">${escapeHtml(project.description)}</p>
      <div class="detail-tags">${(project.tools || []).map(tool => `<span>${escapeHtml(tool)}</span>`).join("")}</div>
      <div class="detail-section"><h3>Project overview</h3><p>${escapeHtml(project.dataset || "Dataset details not provided.")}</p></div>
      <div class="detail-section"><h3>Business problem</h3><p>${escapeHtml(project.problem)}</p></div>
      <div class="detail-section"><h3>Project objectives</h3>${list(project.objectives)}</div>
      <div class="detail-section"><h3>Tools and technologies</h3><p>${escapeHtml((project.tools || []).join(" · "))}</p></div>
      <div class="detail-section"><h3>Data cleaning process & methodology</h3>${list(project.methodology)}</div>
      <div class="detail-section"><h3>Important techniques</h3>${list(project.techniques)}</div>
      <div class="detail-section"><h3>Dashboard screenshots</h3><div class="screenshot-gallery">${screenshots || "<p>No screenshots added yet.</p>"}</div></div>
      <div class="detail-section"><h3>Key findings</h3>${list(project.findings)}</div>
      <div class="detail-section"><h3>Business recommendations</h3>${list(project.recommendations)}</div>
      <div class="detail-actions">${safeLink(project.github, "GitHub repository")}${project.report ? `<a href="${escapeHtml(project.report)}" download>Download PDF report ↓</a>` : '<span class="detail-unavailable">PDF report not added yet</span>'}</div>
      <p class="demo-disclaimer">Check the project description and dataset notes for its demonstration status. Do not present synthetic-data examples as client work.</p>`;
    dialogContent.querySelectorAll(".screenshot-button").forEach(button => button.addEventListener("click", () => {
      lightboxImage.src = button.dataset.image; lightboxImage.alt = button.querySelector("img").alt; imageDialog.showModal();
    }));
    dialog.showModal();
  }

  document.querySelectorAll(".filter-button").forEach(button => button.addEventListener("click", () => {
    document.querySelector(".filter-button.active")?.classList.remove("active");
    button.classList.add("active"); renderProjects(button.dataset.filter);
  }));
  document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  document.querySelector(".image-close").addEventListener("click", () => imageDialog.close());
  imageDialog.addEventListener("click", event => { if (event.target === imageDialog) imageDialog.close(); });
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && imageDialog.open) imageDialog.close(); });

  // Responsive navigation.
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("open", !expanded);
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); menuToggle.setAttribute("aria-label", "Open navigation menu");
  }));

  // Active navigation link based on the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) navAnchors.forEach(anchor => {
          anchor.classList.toggle("active", anchor.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));
  } else document.querySelectorAll(".reveal").forEach(item => item.classList.add("is-visible"));

  // This static form validates locally and prepares an email; it does not claim to submit online.
  const contactForm = document.querySelector("#contact-form");
  const formNote = document.querySelector("#form-note");
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) {
      formNote.textContent = "Please complete the required fields with a valid email address.";
      return;
    }
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`Portfolio enquiry: ${data.get("projectType")}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nCompany: ${data.get("company") || "Not provided"}\nProject type: ${data.get("projectType")}\n\nMessage:\n${data.get("message")}`
    );
    window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
    formNote.textContent = "Your email app should open with a prepared enquiry. Replace the placeholder email address in index.html and script.js before publishing.";
  });

  document.querySelector("#copyright-year").textContent = new Date().getFullYear();
  renderProjects();
});