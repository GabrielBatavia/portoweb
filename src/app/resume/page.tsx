import type { Metadata } from "next";
import { config } from "@/data/config";
import ResumeView from "./resume-view";

const title = "Résumé | Gabriel Batavia Xaverius";
const description =
  "Curriculum Vitae of Gabriel Batavia Xaverius — Informatics Engineering Undergraduate, Applied AI & Software Development.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/resume" },
  openGraph: {
    title,
    description,
    url: "/resume",
    siteName: config.author,
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: config.ogImg,
        width: 1200,
        height: 630,
        alt: `${config.author} résumé preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [config.ogImg],
  },
};

export default function ResumePage() {
  return <ResumeView />;
}
