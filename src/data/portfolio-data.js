export const PROFILE = {
  name: "Gabriel Batavia Xaverius",
  shortName: "Gabriel",
  wordmarkCode: "GBX / 26",
  headline: "Applied AI · Computer Vision · Software Development",
  location: "Taichung, Taiwan",
  availability: "Open to AI engineering opportunities",
  intro:
    "Informatics engineering undergraduate and research intern at National Formosa University. I study how visual inspection models respond to changes in image conditions and have built LLM applications for mobile and web.",
  about:
    "I’m an informatics engineering undergraduate at the State Polytechnic of Malang. My work spans industrial anomaly detection, AI-assisted software development, and technical leadership in robotics. I’m interested in how teams verify AI-assisted work and keep people accountable for decisions.",
  email: "gabrielbatavia7@gmail.com",
  linkedin: "https://www.linkedin.com/in/gabriel-batavia-xaverius/",
  github: "https://github.com/GabrielBatavia",
  cvHref: "/Gabriel-Batavia-CV.pdf",
};

export const PROJECTS = [
  {
    id: "visual-defect-detection",
    category: "Research · Domain Shift",
    title: "Visual Defect Detection in Cast Parts",
    summary:
      "I evaluated how controlled brightness and contrast changes affect a defect detector built with Simplified PatchCore. Some digital shifts increased false alarms at a fixed threshold.",
    evidenceNote: "README & research report · Digital shifts on study dataset",
    featured: true,
    image: "/assets/projects/visual-defect-detection.png",
    github:
      "https://github.com/GabrielBatavia/industrial-visual-anomaly-domain-shift#project-overview",
    skills: ["Python", "PyTorch", "OpenCV", "Anomaly Detection", "Model Evaluation"],
    details: [
      {
        heading: "Context & Problem",
        body: "Industrial anomaly detectors are often calibrated on clean reference captures, yet inspection cameras face lighting drift. I evaluated how controlled digital brightness and contrast changes affect a Simplified PatchCore detector on cast-part imagery.",
      },
      {
        heading: "Personal Contribution & Finding",
        body: "Built and executed the perturbation evaluation workflow on the study dataset. Under a fixed decision threshold, certain digital intensity and contrast shifts raised false-alarm rates, highlighting why threshold calibration and domain-shift testing matter before shop-floor deployment.",
      },
      {
        heading: "Scope & Evidence",
        body: "Scope covers controlled digital perturbations on the benchmark study dataset; documented in the project README and research report on GitHub.",
      },
    ],
  },
  {
    id: "llmforautism",
    category: "Applied AI · Assistive Tech",
    title: "LLMForAutism",
    summary:
      "I helped develop an LLM-based assistive communication application with Malang Autism Center. The project placed second in the KMIPN Innovation Creation category in 2025.",
    evidenceNote: "CV (2024–2025) · 2nd Place, KMIPN Innovation Creation (2025)",
    featured: true,
    image: "/assets/projects/llmforautism.png",
    skills: ["LLM Integration", "Prompt Engineering"],
    details: [
      {
        heading: "Problem & Collaboration",
        body: "Children and learners with autism often benefit from structured, predictable communication support tailored to real caregiving routines. Working alongside Malang Autism Center, I helped build an LLM-based assistive communication application designed for supportive interaction.",
      },
      {
        heading: "Recognition & Context",
        body: "Developed across 2024–2025 and awarded 2nd Place in the Innovation Creation Category at KMIPN (2025).",
      },
    ],
  },
  {
    id: "qr-attendance",
    category: "Full-Stack PWA · SMK MM",
    title: "QR-Based School Attendance System",
    summary:
      "I worked on a QR attendance web app for SMK MM using Next.js, Supabase, and PostgreSQL. The July 2026 milestone documented 23 automated tests and a successful production build.",
    evidenceNote: "CV (Jul 2026) · 23 automated tests & production build",
    featured: true,
    image: "/assets/projects/qr-attendance.png",
    skills: ["Next.js", "Supabase", "PostgreSQL", "SQL"],
    details: [
      {
        heading: "Overview",
        body: "Independent project for SMK MM to record attendance with a QR-based progressive web app backed by Next.js, Supabase, and PostgreSQL.",
      },
      {
        heading: "Architecture & Verification",
        bullets: [
          "Role-based access control and PostgreSQL row-level security to control attendance data access.",
          "Audit logs and attendance reporting workflows.",
          "The July 2026 milestone documented 23 automated tests and a successful production build.",
        ],
      },
    ],
  },
  {
    id: "kopoin",
    category: "Product Lead · MechaMinds",
    title: "Kopoin — Digital Cooperatives Expo",
    summary:
      "I led a three-person MechaMinds team and defined the product strategy, requirements, and user journeys for a gamified cooperative platform. We proposed a SIMKOPDES integration.",
    evidenceNote: "CV (Jul 2026) · Team Lead & Product Manager",
    featured: true,
    image: "/assets/projects/kopoin.png",
    skills: ["Product Strategy", "Requirements", "User Journeys"],
    details: [
      {
        heading: "Leadership & Scope",
        body: "As Team Lead and Product Manager for the three-member MechaMinds team, I shaped the product strategy, functional requirements, and end-to-end user journeys for a gamified digital cooperative platform.",
      },
      {
        heading: "Integration Proposal",
        body: "Proposed an integration with SIMKOPDES in July 2026.",
      },
    ],
  },
  {
    id: "ai-edu-career",
    category: "Applied AI · COMPFEST 16",
    title: "AI Education & Career Platform",
    summary:
      "I helped build an LLM-powered education and career preparation platform. Our team earned 2nd Runner-Up and Audience Favourite at COMPFEST 16.",
    evidenceNote: "CV (2024) · 2nd Runner-Up & Audience Favourite, COMPFEST 16",
    featured: false,
    image: "/assets/projects/ai-edu-career.png",
    skills: ["LLM Integration"],
    details: [
      {
        heading: "Overview",
        body: "Helped build an LLM-powered platform for education and career preparation.",
      },
      {
        heading: "Competition Outcome",
        body: "Awarded 2nd Runner-Up and Audience Favourite at COMPFEST 16, Universitas Indonesia (2024).",
      },
    ],
  },
  {
    id: "iot-peatland",
    category: "IoT & Monitoring · Electro Weeks",
    title: "IoT Peatland Fire Prevention System",
    summary:
      "I integrated environmental sensors and monitoring logic for early detection of peatland fire risks. The project placed second at the Electro Weeks National Competition.",
    evidenceNote: "CV (2025) · 2nd Place, Electro Weeks National Competition",
    featured: false,
    image: "/assets/projects/iot-peatland.png",
    skills: ["IoT Sensors", "Monitoring Logic"],
    details: [
      {
        heading: "Overview",
        body: "Integrated environmental sensors and monitoring logic to detect early signs of peatland fire risk.",
      },
      {
        heading: "Competition Outcome",
        body: "Placed 2nd at the Electro Weeks National Competition (2025).",
      },
    ],
  },
  {
    id: "aroc-web",
    category: "Robotics Web · AROC_PL",
    title: "AROC Web",
    summary:
      "I added a match documentation gallery to the homepage and interactive video on the team profile page.",
    evidenceNote: "GitHub README & two verified commits · Polinema Robotics",
    featured: false,
    image: "/assets/projects/aroc-web.png",
    github:
      "https://github.com/GabrielBatavia/aroc_web#kontribusi-gabriel-batavia-xaverius",
    skills: ["Next.js", "Git"],
    details: [
      {
        heading: "Overview",
        body: "Web showcase contribution for Polinema Robotics (AROC_PL), documenting humanoid soccer robot competitions and team profiles.",
      },
      {
        heading: "Recorded Contributions",
        body: "Added the match documentation gallery on the homepage and interactive video presentation on the team profile page, documented in the repository README and commit history.",
      },
    ],
  },
];

export const ADDITIONAL_RESEARCH = {
  title: "Industrial Sound Anomaly Detection (Exploratory Study)",
  description:
    "Exploratory research comparing methods for detecting unusual industrial machine sounds across recording conditions.",
  href: "https://github.com/GabrielBatavia/Industrial-Sound-Anomaly-Domain-Shift-",
};

export const EXPERIENCE = [
  {
    id: "nfu",
    period: "Sep 2026 – Present",
    active: true,
    title: "International Research Intern",
    company: "National Formosa University, Taiwan · FTIP (TEEP)",
    bullets: [
      "I run anomaly-detection experiments under domain shift with Professor Meng Hua Li and contribute to an in-progress manuscript.",
      "Selected through a Taiwanese government selection process for an international research internship.",
    ],
    skills: ["python", "pytorch", "anomaly-detection", "experimental-evaluation", "model-evaluation"],
  },
  {
    id: "petrokimia",
    period: "Jan 2026 – Jun 2026",
    active: false,
    title: "Computer Vision Engineer Intern",
    company: "PT Petrokimia Gresik · Supply Chain Department",
    bullets: [
      "I contributed to internal workflow applications and supported computer-vision training, annotation, and AI validation in the Supply Chain Department.",
      "Used company-provided generative AI tools for software development and gained first-hand experience with AI-assisted code review in an operational context.",
    ],
    skills: ["laravel", "postgresql", "data-annotation", "model-evaluation", "git"],
  },
  {
    id: "letconnect",
    period: "Apr 2025 – Jun 2026",
    active: false,
    title: "AI Engineer (Part-time)",
    company: "CV LetConnect Canada · Mental Health Technology",
    bullets: [
      "I designed LLM architectures and inference pipelines, supported mobile and web integrations including app store releases, and presented technical demos to clients and foundation partners.",
      "Contributed to technical collaborations with three foundations.",
    ],
    skills: ["llm-integration"],
  },
  {
    id: "aroc",
    period: "Nov 2024 – Nov 2026",
    active: false,
    title: "Head of Image Processing Division",
    company: "Polinema Robotics · AROC_PL",
    bullets: [
      "I led eight members working on real-time computer vision and decision-making systems for humanoid soccer robots and mentored teammates in applied AI and robotics software.",
    ],
    skills: ["opencv", "yolo", "python", "c", "git"],
  },
];

export const SKILLS = {
  python: {
    name: "python",
    label: "Python",
    keycapLabel: "Python",
    category: "Vision & ML",
    shortDescription:
      "Primary language for anomaly-detection experiments, computer vision pipelines, and backend services.",
    icon: "/assets/logos/python.svg",
    keyboardIcon: "/assets/keyboard/logos/python.svg",
    keyboardColor: "#d97706",
  },
  opencv: {
    name: "opencv",
    label: "OpenCV",
    keycapLabel: "OpenCV",
    category: "Vision & ML",
    shortDescription:
      "Image preprocessing, controlled brightness/contrast perturbations, and real-time robot vision.",
    icon: "/assets/logos/opencv.svg",
    keyboardIcon: "/assets/keyboard/logos/opencv.svg",
    keyboardColor: "#3a3530",
  },
  pytorch: {
    name: "pytorch",
    label: "PyTorch",
    keycapLabel: "PyTorch",
    category: "Vision & ML",
    shortDescription:
      "Used to implement and evaluate Simplified PatchCore models for visual defect detection.",
    icon: "/assets/logos/pytorch.svg",
    keyboardIcon: "/assets/keyboard/logos/pytorch.svg",
    keyboardColor: "#b45309",
  },
  tensorflow: {
    name: "tensorflow",
    label: "TensorFlow",
    keycapLabel: "TensorFlow",
    category: "Vision & ML",
    shortDescription:
      "Applied machine learning modeling and training workflows across academic and applied projects.",
    icon: "/assets/logos/tensorflow.svg",
    keyboardIcon: "/assets/keyboard/logos/tensorflow.svg",
    keyboardColor: "#2d2925",
  },
  keras: {
    name: "keras",
    label: "Keras",
    keycapLabel: "Keras",
    category: "Vision & ML",
    shortDescription:
      "Rapid prototyping and training of neural network models in computer vision coursework and projects.",
    icon: "/assets/logos/keras.svg",
    keyboardIcon: "/assets/keyboard/logos/keras.svg",
    keyboardColor: "#46403a",
  },
  yolo: {
    name: "yolo",
    label: "YOLO",
    keycapLabel: "YOLO",
    category: "Vision & ML",
    shortDescription:
      "Real-time object detection for humanoid soccer robot perception at Polinema Robotics (AROC_PL).",
    icon: "/assets/logos/yolo.svg",
    keyboardIcon: "/assets/keyboard/logos/yolo.svg",
    keyboardColor: "#92400e",
  },
  "anomaly-detection": {
    name: "anomaly-detection",
    label: "Anomaly Detection",
    keycapLabel: "Anomaly",
    category: "Evaluation & LLM",
    shortDescription:
      "Visual defect inspection in cast parts under controlled domain shifts at National Formosa University.",
    icon: "/assets/logos/anomaly-detection.svg",
    keyboardIcon: "/assets/keyboard/logos/anomaly-detection.svg",
    keyboardColor: "#f59e0b",
  },
  "model-evaluation": {
    name: "model-evaluation",
    label: "Model Evaluation",
    keycapLabel: "Eval",
    category: "Evaluation & LLM",
    shortDescription:
      "Measuring threshold sensitivity, false-alarm drift, and reliability across shifted conditions.",
    icon: "/assets/logos/model-evaluation.svg",
    keyboardIcon: "/assets/keyboard/logos/model-evaluation.svg",
    keyboardColor: "#332e2a",
  },
  "data-annotation": {
    name: "data-annotation",
    label: "Data Annotation",
    keycapLabel: "Annotate",
    category: "Evaluation & LLM",
    shortDescription:
      "Supported industrial computer-vision dataset annotation and validation at PT Petrokimia Gresik.",
    icon: "/assets/logos/data-annotation.svg",
    keyboardIcon: "/assets/keyboard/logos/data-annotation.svg",
    keyboardColor: "#292521",
  },
  "experimental-evaluation": {
    name: "experimental-evaluation",
    label: "Experimental Evaluation",
    keycapLabel: "Exp. Eval",
    category: "Evaluation & LLM",
    shortDescription:
      "Designing reproducible experiments and documenting evidence for research manuscripts.",
    icon: "/assets/logos/experimental-evaluation.svg",
    keyboardIcon: "/assets/keyboard/logos/experimental-evaluation.svg",
    keyboardColor: "#4f4841",
  },
  "llm-integration": {
    name: "llm-integration",
    label: "LLM Integration",
    keycapLabel: "LLM",
    category: "Evaluation & LLM",
    shortDescription:
      "Designed LLM inference pipelines and integrations for mobile and web apps at CV LetConnect Canada.",
    icon: "/assets/logos/llm-integration.svg",
    keyboardIcon: "/assets/keyboard/logos/llm-integration.svg",
    keyboardColor: "#b45309",
  },
  rag: {
    name: "rag",
    label: "RAG",
    keycapLabel: "RAG",
    category: "Evaluation & LLM",
    shortDescription:
      "Retrieval-augmented generation workflows grounding assistant responses in structured knowledge.",
    icon: "/assets/logos/rag.svg",
    keyboardIcon: "/assets/keyboard/logos/rag.svg",
    keyboardColor: "#3a3530",
  },
  "ai-agents": {
    name: "ai-agents",
    label: "AI Agents",
    keycapLabel: "Agents",
    category: "Application Development",
    shortDescription:
      "Building task-oriented LLM workflows with human oversight and verification guardrails.",
    icon: "/assets/logos/ai-agents.svg",
    keyboardIcon: "/assets/keyboard/logos/ai-agents.svg",
    keyboardColor: "#2d2925",
  },
  "prompt-engineering": {
    name: "prompt-engineering",
    label: "Prompt Engineering",
    keycapLabel: "Prompt",
    category: "Application Development",
    shortDescription:
      "Structured prompting for assistive communication (LLMForAutism) and career guidance apps.",
    icon: "/assets/logos/prompt-engineering.svg",
    keyboardIcon: "/assets/keyboard/logos/prompt-engineering.svg",
    keyboardColor: "#46403a",
  },
  c: {
    name: "c",
    label: "C",
    keycapLabel: "C",
    category: "Application Development",
    shortDescription:
      "Systems programming fundamentals and embedded/low-level coursework in Informatics Engineering.",
    icon: "/assets/logos/c.svg",
    keyboardIcon: "/assets/keyboard/logos/c.svg",
    keyboardColor: "#292521",
  },
  sql: {
    name: "sql",
    label: "SQL",
    keycapLabel: "SQL",
    category: "Application Development",
    shortDescription:
      "Relational schema design, queries, and row-level access policies across production apps.",
    icon: "/assets/logos/sql.svg",
    keyboardIcon: "/assets/keyboard/logos/sql.svg",
    keyboardColor: "#332e2a",
  },
  nextjs: {
    name: "nextjs",
    label: "Next.js",
    keycapLabel: "Next.js",
    category: "Application Development",
    shortDescription:
      "Built the QR-based school attendance PWA (SMK MM) and interactive web applications.",
    icon: "/assets/logos/nextjs.svg",
    keyboardIcon: "/assets/keyboard/logos/nextjs.svg",
    keyboardColor: "#d97706",
  },
  django: {
    name: "django",
    label: "Django",
    keycapLabel: "Django",
    category: "Application Development",
    shortDescription:
      "Python web backend development with structured ORM models and API endpoints.",
    icon: "/assets/logos/django.svg",
    keyboardIcon: "/assets/keyboard/logos/django.svg",
    keyboardColor: "#2d2925",
  },
  laravel: {
    name: "laravel",
    label: "Laravel",
    keycapLabel: "Laravel",
    category: "Software & Data",
    shortDescription:
      "Contributed to enterprise Supply Chain workflow applications during internship at PT Petrokimia Gresik.",
    icon: "/assets/logos/laravel.svg",
    keyboardIcon: "/assets/keyboard/logos/laravel.svg",
    keyboardColor: "#3a3530",
  },
  flask: {
    name: "flask",
    label: "Flask",
    keycapLabel: "Flask",
    category: "Software & Data",
    shortDescription:
      "Lightweight Python APIs for serving ML/LLM inference and rapid prototype endpoints.",
    icon: "/assets/logos/flask.svg",
    keyboardIcon: "/assets/keyboard/logos/flask.svg",
    keyboardColor: "#292521",
  },
  postgresql: {
    name: "postgresql",
    label: "PostgreSQL",
    keycapLabel: "PostgreSQL",
    category: "Software & Data",
    shortDescription:
      "Database backend for enterprise internship workflows and the SMK MM attendance system.",
    icon: "/assets/logos/postgresql.svg",
    keyboardIcon: "/assets/keyboard/logos/postgresql.svg",
    keyboardColor: "#4f4841",
  },
  supabase: {
    name: "supabase",
    label: "Supabase",
    keycapLabel: "Supabase",
    category: "Software & Data",
    shortDescription:
      "Auth, role-based access control, and row-level security for the QR-Based School Attendance System.",
    icon: "/assets/logos/supabase.svg",
    keyboardIcon: "/assets/keyboard/logos/supabase.svg",
    keyboardColor: "#92400e",
  },
  git: {
    name: "git",
    label: "Git",
    keycapLabel: "Git",
    category: "Software & Data",
    shortDescription:
      "Version control and collaborative code review across research, robotics, and software teams.",
    icon: "/assets/logos/git.svg",
    keyboardIcon: "/assets/keyboard/logos/git.svg",
    keyboardColor: "#332e2a",
  },
  cicd: {
    name: "cicd",
    label: "CI/CD",
    keycapLabel: "CI/CD",
    category: "Software & Data",
    shortDescription:
      "Automated checks, builds, and container deployment workflows across web projects.",
    icon: "/assets/logos/cicd.svg",
    keyboardIcon: "/assets/keyboard/logos/cicd.svg",
    keyboardColor: "#b45309",
  },
};

export const SKILL_CATEGORIES = [
  {
    title: "Vision & ML",
    keys: ["python", "opencv", "pytorch", "tensorflow", "keras", "yolo"],
  },
  {
    title: "Evaluation & LLM",
    keys: [
      "anomaly-detection",
      "model-evaluation",
      "data-annotation",
      "experimental-evaluation",
      "llm-integration",
      "rag",
    ],
  },
  {
    title: "Application Development",
    keys: ["ai-agents", "prompt-engineering", "c", "sql", "nextjs", "django"],
  },
  {
    title: "Software & Data",
    keys: ["laravel", "flask", "postgresql", "supabase", "git", "cicd"],
  },
];

export const ADDITIONAL_SKILLS = [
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

export const EDUCATION = [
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
    detail: "Coursework: Image Processing, Big Data Analysis, IoT and AI, Mandarin.",
  },
];

export const AWARDS = [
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

export const CERTIFICATIONS = [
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

export const SPEAKING = [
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
