import { resolveSiteUrl } from "@/lib/site";

const config = {
  title: "Gabriel Batavia Xaverius | Applied AI · Computer Vision · Software Development",
  description: {
    long: "Informatics engineering undergraduate and research intern at National Formosa University. Evaluating how visual inspection models respond to changes in image conditions and building LLM applications for mobile and web.",
    short:
      "Applied AI, Computer Vision, and Software Development portfolio of Gabriel Batavia Xaverius.",
  },
  keywords: [
    "Gabriel Batavia Xaverius",
    "Applied AI",
    "Computer Vision",
    "Anomaly Detection",
    "Domain Shift",
    "Simplified PatchCore",
    "Software Development",
    "Next.js",
    "PyTorch",
    "LLM Applications",
    "State Polytechnic of Malang",
    "National Formosa University",
  ],
  author: "Gabriel Batavia Xaverius",
  tagline: "Applied AI · Computer Vision · Software Development",
  location: "Taichung, Taiwan",
  intro:
    "Informatics engineering undergraduate and research intern at National Formosa University. I study how visual inspection models respond to changes in image conditions and have built LLM applications for mobile and web.",
  about:
    "I’m an informatics engineering undergraduate at the State Polytechnic of Malang. My work spans industrial anomaly detection, AI-assisted software development, and technical leadership in robotics. I’m interested in how teams verify AI-assisted work and keep people accountable for decisions.",
  email: "gabrielbatavia7@gmail.com",
  site: resolveSiteUrl(),

  // Empty until repository publication is approved by the user
  githubUsername: "GabrielBatavia",
  githubRepo: "",

  get ogImg() {
    return "/assets/seo/og-image.png";
  },
  social: {
    linkedin: "https://www.linkedin.com/in/gabriel-batavia-xaverius/",
    github: "https://github.com/GabrielBatavia",
  },
};

export { config };
