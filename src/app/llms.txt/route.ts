import { config } from "@/data/config";
import {
  AWARDS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  SPEAKING,
} from "@/data/constants";
import projects, { ADDITIONAL_RESEARCH } from "@/data/projects";

export function GET() {
  const projectLines = projects.map((p) => {
    const source = p.github ? ` (${p.github})` : "";
    return `- **${p.title}** (${p.category}): ${p.summary}${source}`;
  });

  const experienceLines = EXPERIENCE.flatMap((e) => [
    `### ${e.title} — ${e.company}`,
    e.periods.map((p) => `${p.start} - ${p.end}`).join(", "),
    "",
    ...e.description.map((d) => `- ${d}`),
    "",
  ]);

  const educationLines = EDUCATION.map(
    (edu) => `- **${edu.institution}** — ${edu.program} (${edu.period}). ${edu.detail}`
  );

  const awardLines = AWARDS.map(
    (a) => `- ${a.title} — ${a.context} (${a.year})`
  );

  const certLines = CERTIFICATIONS.map(
    (c) => `- ${c.title} — ${c.issuer}${c.date ? ` (${c.date})` : ""}`
  );

  const speakingLines = SPEAKING.map(
    (s) => `- ${s.role}: ${s.event} — ${s.detail}`
  );

  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline} (${config.location})`,
    "",
    config.intro,
    "",
    "## Selected Work",
    "",
    ...projectLines,
    `- **${ADDITIONAL_RESEARCH.title}**: ${ADDITIONAL_RESEARCH.description} (${ADDITIONAL_RESEARCH.href})`,
    "",
    "## Experience & Leadership",
    "",
    ...experienceLines,
    "## Education",
    "",
    ...educationLines,
    "",
    "## Awards & Certifications",
    "",
    ...awardLines,
    ...certLines,
    "",
    "## Speaking & Mentoring",
    "",
    ...speakingLines,
    "",
    "## Links & Contact",
    "",
    `- Résumé: ${config.site}/resume`,
    `- Email: ${config.email}`,
    `- GitHub: ${config.social.github}`,
    `- LinkedIn: ${config.social.linkedin}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
