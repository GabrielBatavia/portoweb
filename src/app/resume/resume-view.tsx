"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Download, ExternalLink, ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ResumeDoodle from "./resume-doodle";

const RESUME_PATH = "/Gabriel_Batavia_Xaverius_CV.pdf";

export default function ResumeView() {
  return (
    <main id="main-content" className="flex min-h-screen flex-col font-sans">
      <style
        dangerouslySetInnerHTML={{
          __html:
            "@media (max-width: 767px){ header { display: none !important; } }",
        }}
      />

      <div className="mx-auto w-full max-w-4xl shrink-0 px-4 pt-16 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-4 flex flex-wrap items-center justify-between gap-3"
        >
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to portfolio
          </Link>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={RESUME_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "inline-flex items-center gap-1.5 rounded-full text-xs sm:text-sm font-medium"
              )}
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Open PDF</span>
              <span className="sm:hidden">Open</span>
            </a>
            <a
              href={RESUME_PATH}
              download="Gabriel_Batavia_Xaverius_CV.pdf"
              className={cn(
                buttonVariants({ size: "sm" }),
                "inline-flex items-center gap-2 rounded-full text-xs sm:text-sm font-semibold"
              )}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-1 items-center justify-center px-2 pb-6 md:items-start md:px-4 md:pb-24">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="aspect-[210/297] w-full overflow-hidden rounded-2xl bg-white shadow-xl"
        >
          <ResumeDoodle
            src={`${RESUME_PATH}#toolbar=0&navpanes=0&view=FitH`}
            title="Gabriel Batavia Xaverius — Curriculum Vitae"
          />
        </motion.div>
      </div>
    </main>
  );
}
