import React from "react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { config } from "@/data/config";
import {
  AWARDS,
  CERTIFICATIONS,
  EDUCATION,
  LANGUAGES,
  SPEAKING,
} from "@/data/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, BookOpen, GraduationCap, Mic2, ShieldCheck } from "lucide-react";

const AboutSection = () => {
  return (
    <SectionWrapper id="about" className="py-20 sm:py-24 px-4 sm:px-6 scroll-mt-16">
      <div className="mx-auto max-w-6xl space-y-20 pointer-events-auto">
        {/* About + Education */}
        <div className="space-y-10">
          <SectionHeader
            id="about"
            title="About & Education"
            desc="Academic foundation and research focus."
            className="static mb-10"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-5 bg-card/90 backdrop-blur-sm border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2.5 text-lg font-bold">
                  <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
                  <span>Research & Engineering Focus</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
                <p>{config.about}</p>
                <div className="pt-2 border-t border-border/70">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                    Languages
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {LANGUAGES.map((l) => (
                      <span
                        key={l.language}
                        className="rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs text-foreground"
                      >
                        {l.language} ({l.level})
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4">
              {EDUCATION.map((edu) => (
                <Card
                  key={edu.institution}
                  className="bg-card/90 backdrop-blur-sm border-border"
                >
                  <CardHeader className="pb-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <CardTitle className="flex items-center gap-2.5 text-lg font-bold">
                        <GraduationCap
                          className="h-5 w-5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{edu.institution}</span>
                      </CardTitle>
                      <span className="font-mono text-xs text-muted-foreground">
                        {edu.period}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-1.5 text-sm">
                    <p className="font-medium text-foreground">{edu.program}</p>
                    <p className="text-muted-foreground">{edu.detail}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Awards & Certifications */}
        <div id="awards" className="space-y-8 scroll-mt-24">
          <div className="text-center space-y-2">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground">
              Awards & Certifications
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              National innovation honours and technical credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-card/90 backdrop-blur-sm border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2.5 text-lg font-bold">
                  <Award className="h-5 w-5 text-primary" aria-hidden="true" />
                  <span>Honours & Competitions</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {AWARDS.map((item) => (
                    <li
                      key={`${item.title}-${item.year}`}
                      className="flex items-start justify-between gap-4 border-b border-border/50 pb-3 last:border-none last:pb-0"
                    >
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {item.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {item.context}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-primary">
                        {item.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card/90 backdrop-blur-sm border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2.5 text-lg font-bold">
                  <ShieldCheck
                    className="h-5 w-5 text-primary"
                    aria-hidden="true"
                  />
                  <span>Certifications & Training</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <li
                      key={cert.title}
                      className="flex items-start justify-between gap-4 border-b border-border/50 pb-3 last:border-none last:pb-0"
                    >
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {cert.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {cert.issuer}
                        </p>
                      </div>
                      {cert.date && (
                        <span className="shrink-0 font-mono text-xs text-muted-foreground">
                          {cert.date}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Speaking & Mentoring */}
        <div id="speaking" className="space-y-8 scroll-mt-24">
          <div className="text-center space-y-2">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground">
              Speaking & Mentoring
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Community talks, technical workshops, and student mentoring.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SPEAKING.map((item) => (
              <Card
                key={item.event}
                className="bg-card/90 backdrop-blur-sm border-border"
              >
                <CardHeader className="pb-2">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary mb-2">
                    <Mic2 className="h-3 w-3" aria-hidden="true" />
                    {item.role}
                  </span>
                  <CardTitle className="text-base font-bold">
                    {item.event}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.detail}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
