import {
  ADDITIONAL_RESEARCH,
  ADDITIONAL_SKILLS,
  AWARDS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  SKILLS,
  SPEAKING,
} from "../data/portfolio-data.js";
import { SkillsKeyboard3D } from "../skills/skills-keyboard-3d.js";

function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function initPortfolioSections({ onAskTrigger }) {
  const workRoot = document.getElementById("work-grid");
  const researchRoot = document.getElementById("additional-research-card");
  const experienceRoot = document.getElementById("experience-list");
  const skillsHtmlRoot = document.getElementById("skills-html-grid");
  const additionalSkillsRoot = document.getElementById("additional-skills-list");
  const inspectorTitle = document.getElementById("skill-inspector-title");
  const inspectorCategory = document.getElementById("skill-inspector-category");
  const inspectorDesc = document.getElementById("skill-inspector-desc");
  const skillsStageWrap = document.getElementById("skills-3d-wrap");
  const skillsStage = document.getElementById("skills-3d-stage");
  const skillsSection = document.getElementById("skills");
  const aboutRoot = document.getElementById("about-grid");
  const awardsRoot = document.getElementById("awards-grid");
  const speakingRoot = document.getElementById("speaking-grid");
  const contactRoot = document.getElementById("contact-card");

  const projectModal = document.getElementById("project-modal");
  const projectModalBackdrop = document.getElementById("project-modal-backdrop");
  const projectModalClose = document.getElementById("project-modal-close");
  const projectModalBody = document.getElementById("project-modal-body");

  let lastProjectFocus = null;

  function openProjectModal(project) {
    if (!projectModal || !projectModalBody || !project) return;
    lastProjectFocus = document.activeElement;
    projectModalBody.innerHTML = `
      <div class="project-modal-media">
        <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} preview" />
      </div>
      <div class="project-modal-head">
        <span class="section-pill">${escapeHtml(project.category)}</span>
        <h3 id="project-modal-title">${escapeHtml(project.title)}</h3>
        <p class="project-modal-evidence">${escapeHtml(project.evidenceNote)}</p>
      </div>
      <div class="project-modal-copy">
        ${project.details
          .map(
            (block) => `
          <section class="project-modal-block">
            <h4>${escapeHtml(block.heading)}</h4>
            ${block.body ? `<p>${escapeHtml(block.body)}</p>` : ""}
            ${
              block.bullets
                ? `<ul>${block.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
                : ""
            }
          </section>
        `,
          )
          .join("")}
      </div>
      <div class="project-modal-tags">
        ${project.skills.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("")}
      </div>
      <div class="project-modal-actions">
        ${
          project.github
            ? `<a class="btn-amber" href="${escapeHtml(project.github)}" target="_blank" rel="noreferrer">View repository &amp; evidence ↗</a>`
            : ""
        }
        <button type="button" class="btn-ghost" data-ask-project="${escapeHtml(project.title)}">Ask AI about this project</button>
      </div>
    `;

    projectModalBody.querySelector("[data-ask-project]")?.addEventListener("click", () => {
      closeProjectModal();
      onAskTrigger?.(`Tell me more about ${project.title}.`);
    });

    projectModalBackdrop.hidden = false;
    projectModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      projectModal.classList.add("is-open");
      projectModalBackdrop.classList.add("is-open");
      projectModalClose?.focus();
    });
  }

  function closeProjectModal() {
    if (!projectModal?.classList.contains("is-open")) return;
    projectModal.classList.remove("is-open");
    projectModalBackdrop.classList.remove("is-open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    window.setTimeout(() => {
      projectModalBackdrop.hidden = true;
      lastProjectFocus?.focus?.();
    }, 220);
  }

  projectModalClose?.addEventListener("click", closeProjectModal);
  projectModalBackdrop?.addEventListener("click", closeProjectModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && projectModal?.classList.contains("is-open")) {
      closeProjectModal();
    }
  });

  if (workRoot) {
    workRoot.innerHTML = PROJECTS.map(
      (project) => `
      <article class="project-card ${project.featured ? "is-featured" : ""}">
        <button type="button" class="project-card-trigger" data-project-id="${escapeHtml(project.id)}" aria-label="Open details for ${escapeHtml(project.title)}">
          <div class="project-thumb">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" loading="lazy" />
            <span class="project-cat">${escapeHtml(project.category)}</span>
          </div>
          <div class="project-body">
            <h3>${escapeHtml(project.title)}</h3>
            <p>${escapeHtml(project.summary)}</p>
            <div class="project-meta-row">
              <span class="project-evidence">${escapeHtml(project.evidenceNote)}</span>
              <span class="project-open-label">Inspect →</span>
            </div>
          </div>
        </button>
      </article>
    `,
    ).join("");

    workRoot.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const match = PROJECTS.find((p) => p.id === btn.dataset.projectId);
        if (match) openProjectModal(match);
      });
    });
  }

  if (researchRoot) {
    researchRoot.innerHTML = `
      <div>
        <span class="section-pill">Exploratory Research</span>
        <h3>${escapeHtml(ADDITIONAL_RESEARCH.title)}</h3>
        <p>${escapeHtml(ADDITIONAL_RESEARCH.description)}</p>
      </div>
      <a class="btn-ghost" href="${escapeHtml(ADDITIONAL_RESEARCH.href)}" target="_blank" rel="noreferrer">View repository ↗</a>
    `;
  }

  if (experienceRoot) {
    experienceRoot.innerHTML = EXPERIENCE.map(
      (exp) => `
      <article class="exp-card">
        <div class="exp-head">
          <div>
            <h3>${escapeHtml(exp.title)}</h3>
            <p class="exp-company">${escapeHtml(exp.company)}</p>
          </div>
          <span class="exp-period ${exp.active ? "is-active" : ""}">
            <span class="period-dot" aria-hidden="true"></span>
            ${escapeHtml(exp.period)}
          </span>
        </div>
        <ul class="exp-bullets">
          ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>
        <div class="exp-skills">
          ${exp.skills
            .map((key) => {
              const skill = SKILLS[key];
              if (!skill) return "";
              return `<span class="skill-tag"><img src="${escapeHtml(skill.icon)}" alt="" width="14" height="14" />${escapeHtml(skill.label)}</span>`;
            })
            .join("")}
        </div>
      </article>
    `,
    ).join("");
  }

  let keyboard3d = null;
  function updateSkillInspector({ title, category, description, name = null }) {
    if (inspectorTitle) inspectorTitle.textContent = title;
    if (inspectorCategory) inspectorCategory.textContent = category;
    if (inspectorDesc) inspectorDesc.textContent = description;

    document.querySelectorAll("[data-skill-key]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.skillKey === name);
    });
    document.querySelectorAll("[data-additional-skill]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.additionalSkill === name);
    });
  }

  if (skillsHtmlRoot) {
    skillsHtmlRoot.innerHTML = SKILL_CATEGORIES.map(
      (group) => `
      <div class="skill-group-card">
        <h3>${escapeHtml(group.title)}</h3>
        <ul class="skill-chip-list">
          ${group.keys
            .map((key) => {
              const skill = SKILLS[key];
              return `
              <li>
                <button type="button" class="skill-chip-btn" data-skill-key="${escapeHtml(skill.name)}">
                  <img src="${escapeHtml(skill.icon)}" alt="" width="16" height="16" />
                  <span>${escapeHtml(skill.label)}</span>
                </button>
              </li>
            `;
            })
            .join("")}
        </ul>
      </div>
    `,
    ).join("");

    skillsHtmlRoot.querySelectorAll("[data-skill-key]").forEach((btn) => {
      const skill = SKILLS[btn.dataset.skillKey];
      if (!skill) return;
      const activate = ({ press }) => {
        updateSkillInspector({
          title: skill.label,
          category: skill.category,
          description: skill.shortDescription,
          name: skill.name,
        });
        keyboard3d?.highlightSkill(skill.name, { press });
      };
      btn.addEventListener("click", () => activate({ press: true }));
      btn.addEventListener("mouseenter", () => activate({ press: false }));
      btn.addEventListener("focus", () => activate({ press: false }));
    });
  }

  if (additionalSkillsRoot) {
    additionalSkillsRoot.innerHTML = ADDITIONAL_SKILLS.map(
      (item) => `
      <li>
        <button type="button" class="skill-chip-btn" data-additional-skill="${escapeHtml(item.id)}">
          <img src="${escapeHtml(item.icon)}" alt="" width="16" height="16" />
          <span>${escapeHtml(item.label)}</span>
        </button>
      </li>
    `,
    ).join("");

    additionalSkillsRoot.querySelectorAll("[data-additional-skill]").forEach((btn) => {
      const item = ADDITIONAL_SKILLS.find((s) => s.id === btn.dataset.additionalSkill);
      if (!item) return;
      const activate = () => {
        updateSkillInspector({
          title: item.label,
          category: "Software & Tooling",
          description: item.description,
          name: item.id,
        });
      };
      btn.addEventListener("click", activate);
      btn.addEventListener("mouseenter", activate);
      btn.addEventListener("focus", activate);
    });
  }

  if (skillsSection && skillsStage) {
    keyboard3d = new SkillsKeyboard3D({
      section: skillsSection,
      stageEl: skillsStage,
      onSelectSkill: (skill) => {
        updateSkillInspector({
          title: skill.label,
          category: skill.category,
          description: skill.shortDescription,
          name: skill.name,
        });
      },
      onStatusChange: ({ available }) => {
        if (skillsStageWrap) {
          skillsStageWrap.classList.toggle("is-fallback", !available);
        }
      },
    });
    keyboard3d.init();
  }

  document.querySelectorAll('[href="#skills"], [data-explore-skills]').forEach((el) => {
    el.addEventListener("click", () => keyboard3d?.triggerLoad());
  });

  if (aboutRoot) {
    aboutRoot.innerHTML = `
      <article class="surface-card about-main-card">
        <h3>Research &amp; Engineering Focus</h3>
        <p>${escapeHtml(PROFILE.about)}</p>
        <div class="lang-block">
          <span class="mini-label">Languages</span>
          <div class="lang-pills">
            ${LANGUAGES.map((l) => `<span class="chip">${escapeHtml(l.language)} · ${escapeHtml(l.level)}</span>`).join("")}
          </div>
        </div>
      </article>
      <div class="edu-stack">
        ${EDUCATION.map(
          (edu) => `
          <article class="surface-card">
            <div class="edu-head">
              <h3>${escapeHtml(edu.institution)}</h3>
              <span class="mono-date">${escapeHtml(edu.period)}</span>
            </div>
            <p class="edu-program">${escapeHtml(edu.program)}</p>
            <p class="edu-detail">${escapeHtml(edu.detail)}</p>
          </article>
        `,
        ).join("")}
      </div>
    `;
  }

  if (awardsRoot) {
    awardsRoot.innerHTML = `
      <article class="surface-card">
        <h3>Honours &amp; Competitions</h3>
        <ul class="credential-list">
          ${AWARDS.map(
            (a) => `
            <li>
              <div>
                <strong>${escapeHtml(a.title)}</strong>
                <span>${escapeHtml(a.context)}</span>
              </div>
              <span class="mono-date amber">${escapeHtml(a.year)}</span>
            </li>
          `,
          ).join("")}
        </ul>
      </article>
      <article class="surface-card">
        <h3>Certifications &amp; Training</h3>
        <ul class="credential-list">
          ${CERTIFICATIONS.map(
            (c) => `
            <li>
              <div>
                <strong>${escapeHtml(c.title)}</strong>
                <span>${escapeHtml(c.issuer)}</span>
              </div>
              ${c.date ? `<span class="mono-date">${escapeHtml(c.date)}</span>` : ""}
            </li>
          `,
          ).join("")}
        </ul>
      </article>
    `;
  }

  if (speakingRoot) {
    speakingRoot.innerHTML = SPEAKING.map(
      (s) => `
      <article class="surface-card">
        <span class="section-pill">${escapeHtml(s.role)}</span>
        <h3>${escapeHtml(s.event)}</h3>
        <p>${escapeHtml(s.detail)}</p>
      </article>
    `,
    ).join("");
  }

  if (contactRoot) {
    contactRoot.innerHTML = `
      <div class="contact-copy">
        <span class="section-pill">Contact</span>
        <h2>Let’s discuss applied AI, vision, or research collaboration.</h2>
        <p>Based in ${escapeHtml(PROFILE.location)}. You can reach me directly by email, inspect my repositories, or return to the AI assistant above.</p>
      </div>
      <div class="contact-actions">
        <a class="btn-amber" href="mailto:${escapeHtml(PROFILE.email)}">${escapeHtml(PROFILE.email)}</a>
        <a class="btn-ghost" href="${escapeHtml(PROFILE.linkedin)}" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a class="btn-ghost" href="${escapeHtml(PROFILE.github)}" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a class="btn-ghost" href="${escapeHtml(PROFILE.cvHref)}" target="_blank" rel="noreferrer">Résumé PDF ↗</a>
        <button type="button" class="btn-ghost" id="contact-ask-btn">Ask AI assistant ↑</button>
      </div>
    `;

    contactRoot.querySelector("#contact-ask-btn")?.addEventListener("click", () => {
      onAskTrigger?.("");
    });
  }

  return {
    destroy() {
      keyboard3d?.destroy();
    },
  };
}
