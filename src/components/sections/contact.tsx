"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { Check, Copy, FileText, Mail, ArrowUpRight, Sparkles } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { useAssistant } from "../assistant/assistant-provider";

const ContactSection = () => {
  const [copied, setCopied] = useState(false);
  const { openDrawer } = useAssistant();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(config.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard permission blocked */
    }
  };

  return (
    <SectionWrapper
      id="contact"
      className="min-h-[90vh] max-w-7xl mx-auto py-20 sm:py-24 px-4 sm:px-6 flex flex-col justify-center scroll-mt-16"
    >
      <SectionHeader
        id="contact"
        title={
          <>
            LET&apos;S WORK <br />
            TOGETHER
          </>
        }
        desc="Open to research collaborations, applied AI engineering roles, and software verification projects."
        className="static mb-12"
      />

      {/* Leaves right half unobstructed for the rotating 3D keyboard */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start mt-2">
        <Card className="pointer-events-auto md:col-span-6 lg:col-span-6 bg-card/75 backdrop-blur-xl border-border/80 rounded-2xl shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl sm:text-3xl font-bold">
              Direct Channels
            </CardTitle>
            <CardDescription className="text-sm sm:text-base text-muted-foreground">
              Based in {config.location}. Reach me directly by email, chat with
              my AI portfolio guide, or connect on LinkedIn and GitHub.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-border bg-background/50 p-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Professional Email
                  </p>
                  <a
                    href={`mailto:${config.email}`}
                    className="block truncate text-sm sm:text-base font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    {config.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCopyEmail}
                  className="gap-1.5 rounded-full"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </Button>
                <a
                  href={`mailto:${config.email}`}
                  className={cn(
                    buttonVariants({ size: "sm" }),
                    "cursor-can-hover gap-1.5 rounded-full"
                  )}
                >
                  <span>Email</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openDrawer()}
              className="flex w-full items-center justify-between rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm font-semibold text-primary hover:bg-primary/15 transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Ask Gabriel AI about my availability & work
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <Link
                href={config.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-border bg-secondary/25 px-4 py-3 text-sm font-medium text-foreground hover:border-primary/60 hover:text-primary transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <SiLinkedin className="h-4 w-4 text-primary" aria-hidden="true" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href={config.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-border bg-secondary/25 px-4 py-3 text-sm font-medium text-foreground hover:border-primary/60 hover:text-primary transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <SiGithub className="h-4 w-4 text-primary" aria-hidden="true" />
                  GitHub
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/resume"
                className="flex items-center justify-between rounded-xl border border-border bg-secondary/25 px-4 py-3 text-sm font-medium text-foreground hover:border-primary/60 hover:text-primary transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                  Résumé PDF
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;
