(() => {
  "use strict";

  const data = window.PORTFOLIO || {};
  const profile = data.profile || {};
  const byId = (id) => document.getElementById(id);
  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  function safeLink(value) {
    if (!value) return "";
    try {
      const parsed = new URL(value, window.location.href);
      return ["http:", "https:", "mailto:"].includes(parsed.protocol) ? parsed.href : "";
    } catch {
      return "";
    }
  }

  function externalLink(url, label) {
    const href = safeLink(url);
    if (!href) return "";
    return `<a href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} ↗</a>`;
  }

  function renderText(id, value) {
    const element = byId(id);
    if (element) element.textContent = value || "";
  }

  function renderProfile() {
    const name = profile.name || "Portfolio";
    document.title = name;
    renderText("site-name", name);
    renderText("profile-name", name);
    renderText("profile-location", profile.location || "");
    renderText("profile-kicker", profile.kicker || "");
    renderText("profile-summary", profile.summary || "");
    renderText("profile-about-lead", profile.aboutLead || "");
    renderText("profile-about-detail", profile.aboutDetail || "");
    renderText("contact-description", profile.contactDescription || "");
    renderText("current-year", new Date().getFullYear());

    const photo = byId("profile-photo");
    const placeholder = byId("photo-placeholder");
    if (photo) {
      photo.alt = profile.photoAlt || `Portrait of ${name}`;
      photo.src = profile.photoUrl || "assets/profile-photo.jpg";
      photo.addEventListener("load", () => { if (placeholder) placeholder.hidden = true; });
      photo.addEventListener("error", () => {
        photo.hidden = true;
        if (placeholder) {
          const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("");
          placeholder.textContent = initials.toUpperCase() || "";
          placeholder.hidden = false;
        }
      });
    }

    const profileLinks = byId("profile-links");
    if (profileLinks) {
      const items = [
        externalLink(profile.github, "GitHub"),
        externalLink(profile.linkedin, "LinkedIn"),
        profile.email ? `<a href="mailto:${escapeHTML(profile.email)}">Email</a>` : "",
        profile.resumeUrl ? externalLink(profile.resumeUrl, "CV") : ""
      ].filter(Boolean);
      profileLinks.innerHTML = items.join("");
      profileLinks.hidden = items.length === 0;
    }

    const footerLinks = byId("footer-links");
    if (footerLinks) {
      footerLinks.innerHTML = [
        profile.email ? `<a href="mailto:${escapeHTML(profile.email)}">${escapeHTML(profile.email)}</a>` : "",
        externalLink(profile.github, "GitHub"),
        externalLink(profile.linkedin, "LinkedIn")
      ].filter(Boolean).join("");
    }
  }
  function renderResume() {
    const links = byId("resume-links");
    const note = byId("resume-note");

    const href = safeLink(profile.resumeUrl || "");

    if (!links || !note) return;

    if (!href) {
        links.hidden = true;
        note.hidden = false;
        note.textContent =
            "To add your résumé, place its PDF in the assets folder and set profile.resumeUrl in data.js.";
        return;
    }

    const filename = String(profile.resumeUrl)
        .split("/")
        .pop() || "resume.pdf";

    links.innerHTML = `
        <a href="${escapeHTML(href)}"
           target="_blank"
           rel="noopener noreferrer">
           View résumé ↗
        </a>

        <a href="${escapeHTML(href)}"
           download="${escapeHTML(filename)}">
           Download PDF ↓
        </a>
    `;

    links.hidden = false;
    note.hidden = true;
}

  function renderTags(tags = []) {
    if (!Array.isArray(tags) || !tags.length) return "";
    return `<p class="work-tags">${tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</p>`;
  }

  function renderLinks(items) {
    const links = items.map(([url, label]) => externalLink(url, label)).filter(Boolean);
    return links.length ? `<div class="work-links">${links.join("")}</div>` : "";
  }

  function renderWorkList(targetId, items, emptyMessage, linkFields) {
    const target = byId(targetId);
    if (!target) return;
    if (!Array.isArray(items) || items.length === 0) {
      target.innerHTML = `<p class="empty-message">${escapeHTML(emptyMessage)}</p>`;
      return;
    }

    target.innerHTML = items.map((item) => {
      const links = linkFields.map(([field, label]) => [item[field], label]);
      return `
        <article class="work-item">
          <div class="work-title-block">
            <h3 class="work-heading">${escapeHTML(item.title || "Untitled")}</h3>
            <p class="work-type">${escapeHTML(item.type || "")}</p>
          </div>
          <div class="work-detail">
            <p class="work-description">${escapeHTML(item.description || "")}</p>
            ${renderTags(item.tags)}
            ${renderLinks(links)}
          </div>
        </article>`;
    }).join("");
  }

  function renderResearch() {
    const research = data.research || {};
    renderText("research-summary", research.summary || "");
    const topicLine = byId("research-topics");
    if (topicLine) {
      topicLine.innerHTML = Array.isArray(research.topics)
        ? research.topics.map((topic) => `<span>${escapeHTML(topic)}</span>`).join("")
        : "";
      topicLine.hidden = !research.topics || research.topics.length === 0;
    }
    renderWorkList("research-list", research.items, "Research entries will appear here.", [
      ["paperUrl", "Paper"], ["codeUrl", "Code"]
    ]);
  }

  renderProfile();
  renderResume();
  renderWorkList("projects-list", data.projects, "Projects will appear here.", [
    ["codeUrl", "Code"], ["projectUrl", "Project"]
  ]);
  renderResearch();
})();
