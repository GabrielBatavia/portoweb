import verifiedProfile from "@/data/verified-profile.json";

const DEMO_ANSWERS = {
  location:
    "I am currently based in Taichung, Taiwan, where I serve as an International Research Intern (FTIP/TEEP) at National Formosa University (Sep 2026 - Present) while completing my Informatics Engineering undergraduate degree at State Polytechnic of Malang (Aug 2023 - Aug 2027 expected, GPA 3.71/4.00).",
  combinedHistory:
    "I am currently based in Taichung, Taiwan as an International Research Intern at National Formosa University (Sep 2026 - Present). Previously, I interned at PT Petrokimia Gresik (Jan 2026 - Jun 2026, Supply Chain CV workflows) and worked part-time at CV LetConnect Canada (Apr 2025 - Jun 2026, LLM architectures and app integrations).",
  petrokimia:
    "From Jan 2026 to Jun 2026, I worked as a Computer Vision Engineer Intern in the Supply Chain Department at PT Petrokimia Gresik. I contributed to internal workflow applications and supported computer-vision training, data annotation, AI validation, and AI-assisted code review.",
  letconnect:
    "From Apr 2025 to Jun 2026, I worked part-time as an AI Engineer at CV LetConnect Canada (Mental Health Technology). I designed LLM architectures and inference pipelines, supported mobile and web integrations including app store releases, and presented technical demos that contributed to collaborations with three foundations.",
  vision:
    "My computer vision work spans research and leadership: at National Formosa University (Sep 2026 - Present), I run Simplified PatchCore anomaly-detection experiments under controlled brightness and contrast shifts; at PT Petrokimia Gresik (Jan - Jun 2026), I supported CV training, annotation, and validation; and at Polinema Robotics AROC_PL (Nov 2024 - Nov 2026), I led eight members on real-time vision for humanoid soccer robots.",
  product:
    "Yes. At CV LetConnect Canada (Apr 2025 - Jun 2026, Part-time), I designed LLM inference pipelines and supported mobile and web app releases, alongside technical demos for three foundation partners. I also built the QR-Based School Attendance PWA for SMK MM using Next.js, Supabase, and PostgreSQL (Jul 2026 milestone: 23 automated tests and production build).",
  education:
    "I am completing an Informatics Engineering undergraduate degree at State Polytechnic of Malang, Indonesia (Aug 2023 - Aug 2027 expected, GPA 3.71/4.00). I am also an International Research Intern (FTIP/TEEP) at National Formosa University, Taiwan (Sep 2026 - Jan 2027 expected), with coursework in Image Processing, Big Data Analysis, IoT and AI, and Mandarin.",
  awards:
    "Key honours include 2nd Place in Innovation Creation at KMIPN 2025 (LLMForAutism), 2nd Runner-Up & Audience Favourite at COMPFEST 16 (2024), 2nd Place at Electro Weeks National Competition (2025), and Best Innovation at Hackathon Compsphere (2025). Certifications include EPC Certified IoT Expert (GS1 Taiwan, 22 Dec 2026), Foundation Certificate in EPC Architecture Framework Specialist (GS1 Taiwan, 27 Oct 2026), Microsoft Certified: Azure AI Engineer Associate, and AWS re/Start (2025).",
  contact:
    `You can reach Gabriel at ${verifiedProfile.identity.email}, view the résumé at /resume, or connect via LinkedIn (${verifiedProfile.identity.linkedin}) and GitHub (${verifiedProfile.identity.github}).`,
  hire:
    "I combine applied AI research with practical software delivery: running visual anomaly-detection domain-shift experiments at National Formosa University, shipping LLM integrations at CV LetConnect Canada (Apr 2025 - Jun 2026), supporting enterprise CV workflows at PT Petrokimia Gresik (Jan - Jun 2026), and leading eight members at Polinema Robotics AROC_PL.",
  projects:
    "Key projects include Visual Defect Detection in Cast Parts (Simplified PatchCore under controlled digital brightness and contrast shifts), LLMForAutism with Malang Autism Center (2nd Place, KMIPN Innovation Creation 2025), the QR-Based School Attendance System for SMK MM (23 automated tests, Jul 2026), and Kopoin (MechaMinds product lead, Jul 2026).",
  default:
    "I am Gabriel Batavia Xaverius, an Informatics Engineering student and International Research Intern at National Formosa University in Taichung, Taiwan (Sep 2026 - Present). My experience includes PT Petrokimia Gresik (Jan - Jun 2026), CV LetConnect Canada (Apr 2025 - Jun 2026), and Polinema Robotics AROC_PL (Nov 2024 - Nov 2026). Ask about any role, project, education, award, or contact detail.",
};

/**
 * Deterministic, strictly grounded Q&A helper backed by `verified-profile.json`.
 * Shared between server demo mode and the client-side offline profile guide.
 */
export function getDemoAnswer(message: string): string {
  const normalized = message.toLowerCase();
  const mentionsPetro = /petrokimia|gresik|supply chain/.test(normalized);
  const mentionsLetConnect = /letconnect|canada|part-time/.test(normalized);
  if (mentionsPetro && mentionsLetConnect) return DEMO_ANSWERS.combinedHistory;
  if (mentionsPetro) return DEMO_ANSWERS.petrokimia;
  if (mentionsLetConnect) return DEMO_ANSWERS.letconnect;
  if (/contact|email|reach|linkedin|github|resume|cv/.test(normalized)) {
    return DEMO_ANSWERS.contact;
  }
  if (/award|certif|azure|aws|gs1|kmipn|compfest|compsphere|epc/.test(normalized)) {
    return DEMO_ANSWERS.awards;
  }
  if (/education|gpa|polinema|malang|coursework|university|degree|study/.test(normalized)) {
    return DEMO_ANSWERS.education;
  }
  if (/location|where|taiwan|taichung|nfu|formosa/.test(normalized)) return DEMO_ANSWERS.location;
  if (/computer vision|image processing|robot|patchcore|defect|cast/.test(normalized)) {
    return DEMO_ANSWERS.vision;
  }
  if (/ship|product|app store|play store|llm|qr|attendance/.test(normalized)) {
    return DEMO_ANSWERS.product;
  }
  if (/hire|fit|team|intern/.test(normalized)) return DEMO_ANSWERS.hire;
  if (/project|autism|meaningful|strongest|kopoin|work/.test(normalized)) {
    return DEMO_ANSWERS.projects;
  }
  return DEMO_ANSWERS.default;
}
