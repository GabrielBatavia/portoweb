import {
  AWARDS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  SPEAKING,
} from "../data/portfolio-data.js";

const contactActions = `
  <div class="memory-actions">
    <a href="${PROFILE.cvHref}" target="_blank" rel="noreferrer">Open CV ↗</a>
    <a href="mailto:${PROFILE.email}">Email Gabriel</a>
    <a href="${PROFILE.linkedin}" target="_blank" rel="noreferrer">LinkedIn ↗</a>
    <a href="${PROFILE.github}" target="_blank" rel="noreferrer">GitHub ↗</a>
  </div>
`;

export const MEMORY_CONTENT = {
  profile: {
    number: "01",
    title: "Profile",
    html: `
      <div class="memory-intro">
        <span class="memory-intro-label">${PROFILE.location} · ${PROFILE.headline}</span>
        <p class="memory-lead">${PROFILE.intro}</p>
      </div>
      <div class="memory-list">
        ${EDUCATION.map(
          (edu) => `
          <article class="memory-entry">
            <div class="memory-date">${edu.period}</div>
            <div>
              <h3>${edu.institution}</h3>
              <p class="memory-meta">${edu.program}</p>
            </div>
            <p>${edu.detail}</p>
          </article>
        `,
        ).join("")}
        <article class="memory-entry">
          <div class="memory-date">Focus</div>
          <div>
            <h3>Accountable Applied AI</h3>
            <p class="memory-meta">${LANGUAGES.map((l) => `${l.language} (${l.level})`).join(" · ")}</p>
          </div>
          <p>${PROFILE.about}</p>
        </article>
      </div>
      ${contactActions}
    `,
  },
  experience: {
    number: "02",
    title: "Experience",
    html: `
      <div class="memory-intro">
        <span class="memory-intro-label">Four professional &amp; leadership chapters</span>
        <p class="memory-lead">Research internships, applied AI engineering, enterprise workflows, and robotics leadership.</p>
      </div>
      <div class="memory-list">
        ${EXPERIENCE.map(
          (exp) => `
          <article class="memory-entry">
            <div class="memory-date">${exp.period}</div>
            <div>
              <h3>${exp.title}</h3>
              <p class="memory-meta">${exp.company}</p>
            </div>
            <ul>
              ${exp.bullets.map((b) => `<li>${b}</li>`).join("")}
            </ul>
          </article>
        `,
        ).join("")}
      </div>
      <div class="memory-actions">
        <button type="button" data-memory-question="What makes your experience relevant to an AI engineering team?">Ask about this experience</button>
        <a href="${PROFILE.cvHref}" target="_blank" rel="noreferrer">Verify in CV ↗</a>
      </div>
    `,
  },
  work: {
    number: "03",
    title: "Selected work",
    html: `
      <div class="memory-intro">
        <span class="memory-intro-label">Evidence-grounded systems</span>
        <p class="memory-lead">Visual anomaly evaluation, assistive AI, full-stack production workflows, and robotics.</p>
      </div>
      <div class="memory-list">
        ${PROJECTS.map(
          (proj) => `
          <article class="memory-entry">
            <div class="memory-date">${proj.category}</div>
            <div>
              <h3>${proj.title}</h3>
              <p class="memory-meta">${proj.evidenceNote}</p>
            </div>
            <p>${proj.summary}</p>
          </article>
        `,
        ).join("")}
      </div>
      <div class="memory-actions">
        <button type="button" data-memory-question="Which project best represents how you solve real problems?">Ask about these projects</button>
        <a href="mailto:${PROFILE.email}">Discuss a project</a>
      </div>
    `,
  },
  recognition: {
    number: "04",
    title: "Recognition",
    html: `
      <div class="memory-intro">
        <span class="memory-intro-label">Awards · Credentials · Speaking</span>
        <p class="memory-lead">National innovation honours, verified technical credentials, and community mentoring.</p>
      </div>
      <div class="memory-list">
        ${AWARDS.map(
          (award) => `
          <article class="memory-entry">
            <div class="memory-date">${award.year}</div>
            <div><h3>${award.title}</h3><p class="memory-meta">${award.context}</p></div>
            <p></p>
          </article>
        `,
        ).join("")}
        <article class="memory-entry">
          <div class="memory-date">Credentials</div>
          <div><h3>Certifications &amp; Training</h3><p class="memory-meta">Verified qualifications</p></div>
          <ul>
            ${CERTIFICATIONS.map((c) => `<li>${c.title} — ${c.issuer}${c.date ? ` (${c.date})` : ""}</li>`).join("")}
          </ul>
        </article>
        <article class="memory-entry">
          <div class="memory-date">Speaking</div>
          <div><h3>Talks &amp; Mentoring</h3><p class="memory-meta">Community &amp; workshops</p></div>
          <ul>
            ${SPEAKING.map((s) => `<li><strong>${s.role}</strong> · ${s.event} — ${s.detail}</li>`).join("")}
          </ul>
        </article>
      </div>
      ${contactActions}
    `,
  },
};
