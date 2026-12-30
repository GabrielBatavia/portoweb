// 24 keycap skills ordered in 4 rows x 6 columns
export enum SkillNames {
  PYTHON = "python",
  OPENCV = "opencv",
  PYTORCH = "pytorch",
  TENSORFLOW = "tensorflow",
  KERAS = "keras",
  YOLO = "yolo",
  ANOMALY_DETECTION = "anomaly-detection",
  MODEL_EVALUATION = "model-evaluation",
  DATA_ANNOTATION = "data-annotation",
  EXPERIMENTAL_EVALUATION = "experimental-evaluation",
  LLM_INTEGRATION = "llm-integration",
  RAG = "rag",
  AI_AGENTS = "ai-agents",
  PROMPT_ENGINEERING = "prompt-engineering",
  C = "c",
  SQL = "sql",
  NEXTJS = "nextjs",
  DJANGO = "django",
  LARAVEL = "laravel",
  FLASK = "flask",
  POSTGRESQL = "postgresql",
  SUPABASE = "supabase",
  GIT = "git",
  CICD = "cicd",
}

export type SkillCategory =
  | "Vision & ML"
  | "Evaluation & LLM"
  | "Application Development"
  | "Software & Data";

export type Skill = {
  id: number;
  name: string;
  label: string;
  keycapLabel: string;
  category: SkillCategory;
  shortDescription: string;
  color: string;
  icon: string;
  keyboardIcon?: string;
  keyboardColor?: string;
  shortcut?: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  // Row 1: Vision & ML
  [SkillNames.PYTHON]: {
    id: 1,
    name: "python",
    label: "Python",
    keycapLabel: "Python",
    category: "Vision & ML",
    shortDescription:
      "Primary language for anomaly-detection experiments, computer vision pipelines, and backend services.",
    color: "#f59e0b",
    icon: "/assets/logos/python.svg",
    keyboardIcon: "/assets/keyboard/logos/python.svg",
    keyboardColor: "#d97706",
  },
  [SkillNames.OPENCV]: {
    id: 2,
    name: "opencv",
    label: "OpenCV",
    keycapLabel: "OpenCV",
    category: "Vision & ML",
    shortDescription:
      "Image preprocessing, controlled brightness/contrast perturbations, and real-time robot vision.",
    color: "#f59e0b",
    icon: "/assets/logos/opencv.svg",
    keyboardIcon: "/assets/keyboard/logos/opencv.svg",
    keyboardColor: "#3a3530",
  },
  [SkillNames.PYTORCH]: {
    id: 3,
    name: "pytorch",
    label: "PyTorch",
    keycapLabel: "PyTorch",
    category: "Vision & ML",
    shortDescription:
      "Used to implement and evaluate Simplified PatchCore models for visual defect detection.",
    color: "#f59e0b",
    icon: "/assets/logos/pytorch.svg",
    keyboardIcon: "/assets/keyboard/logos/pytorch.svg",
    keyboardColor: "#b45309",
  },
  [SkillNames.TENSORFLOW]: {
    id: 4,
    name: "tensorflow",
    label: "TensorFlow",
    keycapLabel: "TensorFlow",
    category: "Vision & ML",
    shortDescription:
      "Applied machine learning modeling and training workflows across academic and applied projects.",
    color: "#f59e0b",
    icon: "/assets/logos/tensorflow.svg",
    keyboardIcon: "/assets/keyboard/logos/tensorflow.svg",
    keyboardColor: "#2d2925",
  },
  [SkillNames.KERAS]: {
    id: 5,
    name: "keras",
    label: "Keras",
    keycapLabel: "Keras",
    category: "Vision & ML",
    shortDescription:
      "Rapid prototyping and training of neural network models in computer vision coursework and projects.",
    color: "#f59e0b",
    icon: "/assets/logos/keras.svg",
    keyboardIcon: "/assets/keyboard/logos/keras.svg",
    keyboardColor: "#46403a",
  },
  [SkillNames.YOLO]: {
    id: 6,
    name: "yolo",
    label: "YOLO",
    keycapLabel: "YOLO",
    category: "Vision & ML",
    shortDescription:
      "Real-time object detection for humanoid soccer robot perception at Polinema Robotics (AROC_PL).",
    color: "#f59e0b",
    icon: "/assets/logos/yolo.svg",
    keyboardIcon: "/assets/keyboard/logos/yolo.svg",
    keyboardColor: "#92400e",
  },

  // Row 2: Evaluation & LLM
  [SkillNames.ANOMALY_DETECTION]: {
    id: 7,
    name: "anomaly-detection",
    label: "Anomaly Detection",
    keycapLabel: "Anomaly",
    category: "Evaluation & LLM",
    shortDescription:
      "Visual defect inspection in cast parts under controlled domain shifts at National Formosa University.",
    color: "#f59e0b",
    icon: "/assets/logos/anomaly-detection.svg",
    keyboardIcon: "/assets/keyboard/logos/anomaly-detection.svg",
    keyboardColor: "#f59e0b",
  },
  [SkillNames.MODEL_EVALUATION]: {
    id: 8,
    name: "model-evaluation",
    label: "Model Evaluation",
    keycapLabel: "Eval",
    category: "Evaluation & LLM",
    shortDescription:
      "Measuring threshold sensitivity, false-alarm drift, and reliability across shifted conditions.",
    color: "#f59e0b",
    icon: "/assets/logos/model-evaluation.svg",
    keyboardIcon: "/assets/keyboard/logos/model-evaluation.svg",
    keyboardColor: "#332e2a",
  },
  [SkillNames.DATA_ANNOTATION]: {
    id: 9,
    name: "data-annotation",
    label: "Data Annotation",
    keycapLabel: "Annotate",
    category: "Evaluation & LLM",
    shortDescription:
      "Supported industrial computer-vision dataset annotation and validation at PT Petrokimia Gresik.",
    color: "#f59e0b",
    icon: "/assets/logos/data-annotation.svg",
    keyboardIcon: "/assets/keyboard/logos/data-annotation.svg",
    keyboardColor: "#292521",
  },
  [SkillNames.EXPERIMENTAL_EVALUATION]: {
    id: 10,
    name: "experimental-evaluation",
    label: "Experimental Evaluation",
    keycapLabel: "Exp. Eval",
    category: "Evaluation & LLM",
    shortDescription:
      "Designing reproducible experiments and documenting evidence for research manuscripts.",
    color: "#f59e0b",
    icon: "/assets/logos/experimental-evaluation.svg",
    keyboardIcon: "/assets/keyboard/logos/experimental-evaluation.svg",
    keyboardColor: "#4f4841",
  },
  [SkillNames.LLM_INTEGRATION]: {
    id: 11,
    name: "llm-integration",
    label: "LLM Integration",
    keycapLabel: "LLM",
    category: "Evaluation & LLM",
    shortDescription:
      "Designed LLM inference pipelines and integrations for mobile and web apps at CV LetConnect Canada.",
    color: "#f59e0b",
    icon: "/assets/logos/llm-integration.svg",
    keyboardIcon: "/assets/keyboard/logos/llm-integration.svg",
    keyboardColor: "#b45309",
  },
  [SkillNames.RAG]: {
    id: 12,
    name: "rag",
    label: "RAG",
    keycapLabel: "RAG",
    category: "Evaluation & LLM",
    shortDescription:
      "Retrieval-augmented generation workflows grounding assistant responses in structured knowledge.",
    color: "#f59e0b",
    icon: "/assets/logos/rag.svg",
    keyboardIcon: "/assets/keyboard/logos/rag.svg",
    keyboardColor: "#3a3530",
  },

  // Row 3: Application Development
  [SkillNames.AI_AGENTS]: {
    id: 13,
    name: "ai-agents",
    label: "AI Agents",
    keycapLabel: "Agents",
    category: "Application Development",
    shortDescription:
      "Building task-oriented LLM workflows with human oversight and verification guardrails.",
    color: "#f59e0b",
    icon: "/assets/logos/ai-agents.svg",
    keyboardIcon: "/assets/keyboard/logos/ai-agents.svg",
    keyboardColor: "#2d2925",
  },
  [SkillNames.PROMPT_ENGINEERING]: {
    id: 14,
    name: "prompt-engineering",
    label: "Prompt Engineering",
    keycapLabel: "Prompt",
    category: "Application Development",
    shortDescription:
      "Structured prompting for assistive communication (LLMForAutism) and career guidance apps.",
    color: "#f59e0b",
    icon: "/assets/logos/prompt-engineering.svg",
    keyboardIcon: "/assets/keyboard/logos/prompt-engineering.svg",
    keyboardColor: "#46403a",
  },
  [SkillNames.C]: {
    id: 15,
    name: "c",
    label: "C",
    keycapLabel: "C",
    category: "Application Development",
    shortDescription:
      "Systems programming fundamentals and embedded/low-level coursework in Informatics Engineering.",
    color: "#f59e0b",
    icon: "/assets/logos/c.svg",
    keyboardIcon: "/assets/keyboard/logos/c.svg",
    keyboardColor: "#292521",
  },
  [SkillNames.SQL]: {
    id: 16,
    name: "sql",
    label: "SQL",
    keycapLabel: "SQL",
    category: "Application Development",
    shortDescription:
      "Relational schema design, queries, and row-level access policies across production apps.",
    color: "#f59e0b",
    icon: "/assets/logos/sql.svg",
    keyboardIcon: "/assets/keyboard/logos/sql.svg",
    keyboardColor: "#332e2a",
  },
  [SkillNames.NEXTJS]: {
    id: 17,
    name: "nextjs",
    label: "Next.js",
    keycapLabel: "Next.js",
    category: "Application Development",
    shortDescription:
      "Built the QR-based school attendance PWA (SMK MM) and interactive web applications.",
    color: "#f59e0b",
    icon: "/assets/logos/nextjs.svg",
    keyboardIcon: "/assets/keyboard/logos/nextjs.svg",
    keyboardColor: "#d97706",
  },
  [SkillNames.DJANGO]: {
    id: 18,
    name: "django",
    label: "Django",
    keycapLabel: "Django",
    category: "Application Development",
    shortDescription:
      "Python web backend development with structured ORM models and API endpoints.",
    color: "#f59e0b",
    icon: "/assets/logos/django.svg",
    keyboardIcon: "/assets/keyboard/logos/django.svg",
    keyboardColor: "#2d2925",
  },

  // Row 4: Software & Data
  [SkillNames.LARAVEL]: {
    id: 19,
    name: "laravel",
    label: "Laravel",
    keycapLabel: "Laravel",
    category: "Software & Data",
    shortDescription:
      "Contributed to enterprise Supply Chain workflow applications during internship at PT Petrokimia Gresik.",
    color: "#f59e0b",
    icon: "/assets/logos/laravel.svg",
    keyboardIcon: "/assets/keyboard/logos/laravel.svg",
    keyboardColor: "#3a3530",
  },
  [SkillNames.FLASK]: {
    id: 20,
    name: "flask",
    label: "Flask",
    keycapLabel: "Flask",
    category: "Software & Data",
    shortDescription:
      "Lightweight Python APIs for serving ML/LLM inference and rapid prototype endpoints.",
    color: "#f59e0b",
    icon: "/assets/logos/flask.svg",
    keyboardIcon: "/assets/keyboard/logos/flask.svg",
    keyboardColor: "#292521",
  },
  [SkillNames.POSTGRESQL]: {
    id: 21,
    name: "postgresql",
    label: "PostgreSQL",
    keycapLabel: "PostgreSQL",
    category: "Software & Data",
    shortDescription:
      "Database backend for enterprise internship workflows and the SMK MM attendance system.",
    color: "#f59e0b",
    icon: "/assets/logos/postgresql.svg",
    keyboardIcon: "/assets/keyboard/logos/postgresql.svg",
    keyboardColor: "#4f4841",
  },
  [SkillNames.SUPABASE]: {
    id: 22,
    name: "supabase",
    label: "Supabase",
    keycapLabel: "Supabase",
    category: "Software & Data",
    shortDescription:
      "Auth, role-based access control, and row-level security for the QR-Based School Attendance System.",
    color: "#f59e0b",
    icon: "/assets/logos/supabase.svg",
    keyboardIcon: "/assets/keyboard/logos/supabase.svg",
    keyboardColor: "#92400e",
  },
  [SkillNames.GIT]: {
    id: 23,
    name: "git",
    label: "Git",
    keycapLabel: "Git",
    category: "Software & Data",
    shortDescription:
      "Version control and collaborative code review across research, robotics, and software teams.",
    color: "#f59e0b",
    icon: "/assets/logos/git.svg",
    keyboardIcon: "/assets/keyboard/logos/git.svg",
    keyboardColor: "#332e2a",
  },
  [SkillNames.CICD]: {
    id: 24,
    name: "cicd",
    label: "CI/CD",
    keycapLabel: "CI/CD",
    category: "Software & Data",
    shortDescription:
      "Automated checks, builds, and container deployment workflows across web projects.",
    color: "#f59e0b",
    icon: "/assets/logos/cicd.svg",
    keyboardIcon: "/assets/keyboard/logos/cicd.svg",
    keyboardColor: "#b45309",
  },
};

export const SKILL_CATEGORIES: { title: SkillCategory; keys: SkillNames[] }[] = [
  {
    title: "Vision & ML",
    keys: [
      SkillNames.PYTHON,
      SkillNames.OPENCV,
      SkillNames.PYTORCH,
      SkillNames.TENSORFLOW,
      SkillNames.KERAS,
      SkillNames.YOLO,
    ],
  },
  {
    title: "Evaluation & LLM",
    keys: [
      SkillNames.ANOMALY_DETECTION,
      SkillNames.MODEL_EVALUATION,
      SkillNames.DATA_ANNOTATION,
      SkillNames.EXPERIMENTAL_EVALUATION,
      SkillNames.LLM_INTEGRATION,
      SkillNames.RAG,
    ],
  },
  {
    title: "Application Development",
    keys: [
      SkillNames.AI_AGENTS,
      SkillNames.PROMPT_ENGINEERING,
      SkillNames.C,
      SkillNames.SQL,
      SkillNames.NEXTJS,
      SkillNames.DJANGO,
    ],
  },
  {
    title: "Software & Data",
    keys: [
      SkillNames.LARAVEL,
      SkillNames.FLASK,
      SkillNames.POSTGRESQL,
      SkillNames.SUPABASE,
      SkillNames.GIT,
      SkillNames.CICD,
    ],
  },
];

export type AdditionalSkill = {
  id: string;
  label: string;
  description: string;
  icon: string;
};

export const ADDITIONAL_SKILLS: AdditionalSkill[] = [
  {
    id: "rest-apis",
    label: "REST APIs",
    description:
      "Designing and integrating RESTful services across web, mobile, and ML inference backends.",
    icon: "/assets/logos/rest-apis.svg",
  },
  {
    id: "mysql",
    label: "MySQL",
    description:
      "Relational data modeling and query maintenance for web applications.",
    icon: "/assets/logos/mysql.svg",
  },
  {
    id: "github",
    label: "GitHub",
    description:
      "Repository management, pull-request reviews, and collaborative release workflows.",
    icon: "/assets/logos/github.svg",
  },
  {
    id: "postman",
    label: "Postman",
    description:
      "Endpoint verification and contract testing for backend and integration workflows.",
    icon: "/assets/logos/postman.svg",
  },
  {
    id: "ai-assisted",
    label: "AI-Assisted Development",
    description:
      "Practical experience with company-provided generative AI tools and AI-assisted code review with human accountability.",
    icon: "/assets/logos/ai-assisted.svg",
  },
];

export type Experience = {
  id: number;
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "Sep 2026", end: "Present" }],
    title: "International Research Intern",
    company: "National Formosa University, Taiwan · FTIP (TEEP)",
    description: [
      "I run anomaly-detection experiments under domain shift with Professor Meng Hua Li and contribute to an in-progress manuscript.",
      "Selected through a Taiwanese government selection process for an international research internship.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.PYTORCH,
      SkillNames.ANOMALY_DETECTION,
      SkillNames.EXPERIMENTAL_EVALUATION,
      SkillNames.MODEL_EVALUATION,
    ],
  },
  {
    id: 2,
    periods: [{ start: "Jan 2026", end: "Jun 2026" }],
    title: "Computer Vision Engineer Intern",
    company: "PT Petrokimia Gresik · Supply Chain Department",
    description: [
      "I contributed to internal workflow applications and supported computer-vision training, annotation, and AI validation in the Supply Chain Department.",
      "Used company-provided generative AI tools for software development and gained first-hand experience with AI-assisted code review in an operational context.",
    ],
    skills: [
      SkillNames.LARAVEL,
      SkillNames.POSTGRESQL,
      SkillNames.DATA_ANNOTATION,
      SkillNames.MODEL_EVALUATION,
      SkillNames.GIT,
    ],
  },
  {
    id: 3,
    periods: [{ start: "Apr 2025", end: "Jun 2026" }],
    title: "AI Engineer (Part-time)",
    company: "CV LetConnect Canada · Mental Health Technology",
    description: [
      "I designed LLM architectures and inference pipelines, supported mobile and web integrations including app store releases, and presented technical demos to clients and foundation partners.",
      "Contributed to technical collaborations with three foundations.",
    ],
    skills: [SkillNames.LLM_INTEGRATION],
  },
  {
    id: 4,
    periods: [{ start: "Nov 2024", end: "Nov 2026" }],
    title: "Head of Image Processing Division",
    company: "Polinema Robotics · AROC_PL",
    description: [
      "I led eight members working on real-time computer vision and decision-making systems for humanoid soccer robots and mentored teammates in applied AI and robotics software.",
    ],
    skills: [
      SkillNames.OPENCV,
      SkillNames.YOLO,
      SkillNames.PYTHON,
      SkillNames.C,
      SkillNames.GIT,
    ],
  },
];

export type EducationEntry = {
  institution: string;
  program: string;
  period: string;
  detail: string;
};

export const EDUCATION: EducationEntry[] = [
  {
    institution: "State Polytechnic of Malang, Indonesia",
    program: "Informatics Engineering (Undergraduate)",
    period: "Aug 2023 – Aug 2027 (expected)",
    detail: "GPA: 3.71 / 4.00",
  },
  {
    institution: "National Formosa University, Taiwan",
    program: "International Research Internship (FTIP / TEEP)",
    period: "Sep 2026 – Jan 2027 (expected)",
    detail:
      "Coursework: Image Processing, Big Data Analysis, IoT and AI, Mandarin.",
  },
];

export type AwardEntry = {
  title: string;
  context: string;
  year: string;
};

export const AWARDS: AwardEntry[] = [
  {
    title: "2nd Place · Innovation Creation Category",
    context: "KMIPN (LLMForAutism with Malang Autism Center)",
    year: "2025",
  },
  {
    title: "2nd Runner-Up & Audience Favourite",
    context: "COMPFEST 16, Universitas Indonesia (AI Educational & Career Platform)",
    year: "2024",
  },
  {
    title: "2nd Place · Electro Weeks National Competition",
    context: "IoT Peatland Fire Prevention System",
    year: "2025",
  },
  {
    title: "Best Innovation",
    context: "Hackathon Compsphere",
    year: "2025",
  },
  {
    title: "Finalist",
    context: "YOters UI/UX Competition",
    year: "2024",
  },
];

export type CertificationEntry = {
  title: string;
  issuer: string;
  date?: string;
};

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    title: "EPC Certified Internet of Things Expert",
    issuer: "GS1 Taiwan",
    date: "22 Dec 2026",
  },
  {
    title: "Foundation Certificate in EPC Architecture Framework Specialist",
    issuer: "GS1 Taiwan",
    date: "27 Oct 2026",
  },
  {
    title: "Microsoft Certified: Azure AI Engineer Associate",
    issuer: "Microsoft",
  },
  {
    title: "AWS re/Start – Cloud Computing Training",
    issuer: "Amazon Web Services",
    date: "2025",
  },
];

export const LANGUAGES = [
  { language: "Indonesian", level: "Native" },
  { language: "English", level: "TOEIC 820" },
  { language: "Mandarin", level: "Beginner" },
];

export type SpeakingEntry = {
  role: string;
  event: string;
  detail: string;
};

export const SPEAKING: SpeakingEntry[] = [
  {
    role: "National Webinar Speaker",
    event: "AI for Mental Health Awareness Among Youth",
    detail: "Hosted with WCC Dian Mutiara Parahita.",
  },
  {
    role: "Workshop Assistant",
    event: "NVIDIA Workshop",
    detail: "Supported AI materials and hands-on technical exercises.",
  },
  {
    role: "Seminar Speaker & Technical Mentor",
    event: "Workshop & Riset Informatika",
    detail: "Covered AI productivity, programming, Figma, and UI/UX.",
  },
];

export const themeDisclaimers = {
  light: [
    "Switching to daylight paper mode for brighter lighting conditions.",
    "Daylight contrast mode ready.",
    "Prefer darker charcoal? Switch back anytime.",
  ],
  dark: [
    "Back to charcoal dark mode.",
    "Charcoal mode active for easier late-night reading.",
    "Warm-white on charcoal restored.",
  ],
};
