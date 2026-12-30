import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ReactNode } from "react";

const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

export type ProjectSkillBadge = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const skillBadge = (title: string, file: string): ProjectSkillBadge => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const PROJECT_SKILLS = {
  python: skillBadge("Python", "python.svg"),
  pytorch: skillBadge("PyTorch", "pytorch.svg"),
  opencv: skillBadge("OpenCV", "opencv.svg"),
  anomaly: skillBadge("Anomaly Detection", "anomaly-detection.svg"),
  evaluation: skillBadge("Model Evaluation", "model-evaluation.svg"),
  llm: skillBadge("LLM Integration", "llm-integration.svg"),
  nextjs: skillBadge("Next.js", "nextjs.svg"),
  supabase: skillBadge("Supabase", "supabase.svg"),
  postgres: skillBadge("PostgreSQL", "postgresql.svg"),
  sql: skillBadge("SQL", "sql.svg"),
  git: skillBadge("Git", "git.svg"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  summary: string;
  evidenceNote: string;
  featured: boolean;
  src: string;
  skills: {
    primary: ProjectSkillBadge[];
    supporting: ProjectSkillBadge[];
  };
  content: React.ReactNode;
  github?: string;
  live?: string;
};

export const ADDITIONAL_RESEARCH = {
  title: "Industrial Sound Anomaly Detection (Exploratory Study)",
  description:
    "Exploratory research comparing methods for detecting unusual industrial machine sounds across recording conditions.",
  href: "https://github.com/GabrielBatavia/Industrial-Sound-Anomaly-Domain-Shift-",
};

const projects: Project[] = [
  {
    id: "visual-defect-detection",
    category: "Research · Domain Shift",
    title: "Visual Defect Detection in Cast Parts",
    summary:
      "I evaluated how controlled brightness and contrast changes affect a defect detector built with Simplified PatchCore. Some digital shifts increased false alarms at a fixed threshold.",
    evidenceNote: "README & research report · Digital shifts on study dataset",
    featured: true,
    src: "/assets/projects/visual-defect-detection.png",
    github:
      "https://github.com/GabrielBatavia/industrial-visual-anomaly-domain-shift#project-overview",
    skills: {
      primary: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.pytorch,
        PROJECT_SKILLS.opencv,
      ],
      supporting: [PROJECT_SKILLS.anomaly, PROJECT_SKILLS.evaluation],
    },
    content: (
      <div className="space-y-6">
        <TypographyP className="text-muted-foreground leading-relaxed">
          Industrial anomaly detectors are often calibrated on clean studio or
          reference captures, yet inspection cameras face lighting drift. I
          evaluated how controlled digital brightness and contrast changes affect
          a Simplified PatchCore detector on cast-part imagery.
        </TypographyP>
        <div>
          <TypographyH3 className="mb-2 text-lg font-semibold">
            Personal Contribution & Finding
          </TypographyH3>
          <TypographyP className="text-muted-foreground leading-relaxed">
            Built and executed the perturbation evaluation workflow on the study
            dataset. Under a fixed decision threshold, certain digital intensity
            and contrast shifts raised false-alarm rates, highlighting why
            threshold calibration and domain-shift testing matter before shop-floor
            deployment.
          </TypographyP>
        </div>
        <div>
          <TypographyH3 className="mb-2 text-lg font-semibold">
            Scope & Evidence
          </TypographyH3>
          <TypographyP className="text-muted-foreground leading-relaxed">
            Scope covers controlled digital perturbations on the benchmark study
            dataset; documented in the project README and research report on
            GitHub.
          </TypographyP>
        </div>
      </div>
    ),
  },
  {
    id: "llmforautism",
    category: "Applied AI · Assistive Tech",
    title: "LLMForAutism",
    summary:
      "I helped develop an LLM-based assistive communication application with Malang Autism Center. The project placed second in the KMIPN Innovation Creation category in 2025.",
    evidenceNote: "CV (2024–2025) · 2nd Place, KMIPN Innovation Creation (2025)",
    featured: true,
    src: "/assets/projects/llmforautism.png",
    skills: {
      primary: [PROJECT_SKILLS.llm],
      supporting: [],
    },
    content: (
      <div className="space-y-6">
        <TypographyP className="text-muted-foreground leading-relaxed">
          Children and learners with autism often benefit from structured,
          predictable communication support tailored to real caregiving routines.
          Working alongside Malang Autism Center, I helped build an LLM-based
          assistive communication application designed for supportive interaction.
        </TypographyP>
        <div>
          <TypographyH3 className="mb-2 text-lg font-semibold">
            Recognition & Context
          </TypographyH3>
          <TypographyP className="text-muted-foreground leading-relaxed">
            Developed across 2024–2025 and awarded 2nd Place in the Innovation
            Creation Category at KMIPN (2025).
          </TypographyP>
        </div>
      </div>
    ),
  },
  {
    id: "qr-attendance",
    category: "Full-Stack PWA · SMK MM",
    title: "QR-Based School Attendance System",
    summary:
      "I worked on a QR attendance web app for SMK MM using Next.js, Supabase, and PostgreSQL. The July 2026 milestone documented 23 automated tests and a successful production build.",
    evidenceNote: "CV (Jul 2026) · 23 automated tests & production build",
    featured: true,
    src: "/assets/projects/qr-attendance.png",
    skills: {
      primary: [
        PROJECT_SKILLS.nextjs,
        PROJECT_SKILLS.supabase,
        PROJECT_SKILLS.postgres,
      ],
      supporting: [PROJECT_SKILLS.sql],
    },
    content: (
      <div className="space-y-6">
        <TypographyP className="text-muted-foreground leading-relaxed">
          I worked on an independent project for SMK MM to record
          attendance with a QR-based progressive web app backed by Next.js,
          Supabase, and PostgreSQL.
        </TypographyP>
        <div>
          <TypographyH3 className="mb-2 text-lg font-semibold">
            Architecture & Verification
          </TypographyH3>
          <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
            <li>
              The system used role-based access control and PostgreSQL
              row-level security to control who could access attendance data.
            </li>
            <li>
              The system also included audit logs and attendance reports.
            </li>
            <li>
              The July 2026 milestone documented 23 automated tests and a
              successful production build.
            </li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: "kopoin",
    category: "Product Lead · MechaMinds",
    title: "Kopoin — Digital Cooperatives Expo",
    summary:
      "I led a three-person MechaMinds team and defined the product strategy, requirements, and user journeys for a gamified cooperative platform. We proposed a SIMKOPDES integration.",
    evidenceNote: "CV (Jul 2026) · Team Lead & Product Manager",
    featured: true,
    src: "/assets/projects/kopoin.png",
    skills: {
      primary: [],
      supporting: [],
    },
    content: (
      <div className="space-y-6">
        <TypographyP className="text-muted-foreground leading-relaxed">
          As Team Lead and Product Manager for the three-member MechaMinds team, I
          shaped the product strategy, functional requirements, and end-to-end
          user journeys for a gamified digital cooperative platform.
        </TypographyP>
        <div>
          <TypographyH3 className="mb-2 text-lg font-semibold">
            Scope & Integration Proposal
          </TypographyH3>
          <TypographyP className="text-muted-foreground leading-relaxed">
            Proposed an integration with SIMKOPDES in July 2026.
          </TypographyP>
        </div>
      </div>
    ),
  },
  {
    id: "ai-edu-career",
    category: "Applied AI · COMPFEST 16",
    title: "AI Education & Career Platform",
    summary:
      "I helped build an LLM-powered education and career preparation platform. Our team earned 2nd Runner-Up and Audience Favourite at COMPFEST 16.",
    evidenceNote: "CV (2024) · 2nd Runner-Up & Audience Favourite, COMPFEST 16",
    featured: false,
    src: "/assets/projects/ai-edu-career.png",
    skills: {
      primary: [PROJECT_SKILLS.llm],
      supporting: [],
    },
    content: (
      <div className="space-y-6">
        <TypographyP className="text-muted-foreground leading-relaxed">
          I helped build an LLM-powered platform for education and career
          preparation.
        </TypographyP>
        <div>
          <TypographyH3 className="mb-2 text-lg font-semibold">
            Competition Outcome
          </TypographyH3>
          <TypographyP className="text-muted-foreground leading-relaxed">
            Awarded 2nd Runner-Up and Audience Favourite at COMPFEST 16,
            Universitas Indonesia (2024).
          </TypographyP>
        </div>
      </div>
    ),
  },
  {
    id: "iot-peatland",
    category: "IoT & Monitoring · Electro Weeks",
    title: "IoT Peatland Fire Prevention System",
    summary:
      "I integrated environmental sensors and monitoring logic for early detection of peatland fire risks. The project placed second at the Electro Weeks National Competition.",
    evidenceNote: "CV (2025) · 2nd Place, Electro Weeks National Competition",
    featured: false,
    src: "/assets/projects/iot-peatland.png",
    skills: {
      primary: [],
      supporting: [],
    },
    content: (
      <div className="space-y-6">
        <TypographyP className="text-muted-foreground leading-relaxed">
          I integrated environmental sensors and monitoring logic to detect
          early signs of peatland fire risk.
        </TypographyP>
        <div>
          <TypographyH3 className="mb-2 text-lg font-semibold">
            Competition Outcome
          </TypographyH3>
          <TypographyP className="text-muted-foreground leading-relaxed">
            Placed 2nd at the Electro Weeks National Competition (2025).
          </TypographyP>
        </div>
      </div>
    ),
  },
  {
    id: "aroc-web",
    category: "Robotics Web · AROC_PL",
    title: "AROC Web",
    summary:
      "I added a match documentation gallery to the homepage and interactive video on the team profile page.",
    evidenceNote: "GitHub README & two verified commits · Polinema Robotics",
    featured: false,
    src: "/assets/projects/aroc-web.png",
    github:
      "https://github.com/GabrielBatavia/aroc_web#kontribusi-gabriel-batavia-xaverius",
    skills: {
      primary: [PROJECT_SKILLS.nextjs, PROJECT_SKILLS.git],
      supporting: [],
    },
    content: (
      <div className="space-y-6">
        <TypographyP className="text-muted-foreground leading-relaxed">
          Web showcase contribution for Polinema Robotics (AROC_PL), documenting
          humanoid soccer robot competitions and team profiles.
        </TypographyP>
        <div>
          <TypographyH3 className="mb-2 text-lg font-semibold">
            Recorded Contributions
          </TypographyH3>
          <TypographyP className="text-muted-foreground leading-relaxed">
            Added the match documentation gallery on the homepage and interactive
            video presentation on the team profile page, documented in the
            repository README and commit history.
          </TypographyP>
        </div>
      </div>
    ),
  },
];

export default projects;
