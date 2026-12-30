import { EXPERIENCE, SkillNames, SKILLS } from "@/data/constants";
import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ExperienceSection = () => {
  return (
    <SectionWrapper id="experience" className="py-20 sm:py-24 px-4 sm:px-6 scroll-mt-16">
      <div className="w-full max-w-4xl mx-auto">
        <SectionHeader
          id="experience"
          title="Experience & Leadership"
          desc="Research internships, applied AI engineering, enterprise workflows, and robotics leadership."
          className="static mb-12"
        />

        <div className="flex flex-col gap-6 md:gap-8 relative">
          {EXPERIENCE.map((exp, index) => (
            <div key={exp.id} className="relative pointer-events-auto">
              <ExperienceCard experience={exp} index={index} />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const ExperienceCard = ({
  experience,
  index,
}: {
  experience: (typeof EXPERIENCE)[0];
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: index * 0.06,
        ease: "easeOut",
      }}
      viewport={{ once: true, margin: "-40px" }}
    >
      <Card
        className={cn(
          "group bg-card/90 backdrop-blur-sm text-card-foreground border-border",
          "hover:border-primary/50 transition-colors duration-300 shadow-sm"
        )}
      >
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
            <div className="space-y-1">
              <CardTitle className="text-xl font-bold tracking-tight">
                {experience.title}
              </CardTitle>
              <div className="text-sm sm:text-base font-medium text-primary">
                {experience.company}
              </div>
            </div>
            <ol className="relative flex flex-col gap-2 md:items-end shrink-0">
              {experience.periods.map((p, i) => {
                const active = p.end === "Present";
                return (
                  <li
                    key={i}
                    className={cn(
                      "relative flex items-center gap-2 md:flex-row-reverse font-mono text-xs",
                      active ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    <span className="relative flex size-2 shrink-0">
                      {active && (
                        <span className="absolute inset-0 rounded-full bg-primary/60 motion-safe:animate-ping" />
                      )}
                      <span
                        className={cn(
                          "relative size-2 rounded-full",
                          active
                            ? "bg-primary"
                            : "border border-muted-foreground/50 bg-card"
                        )}
                      />
                    </span>
                    {p.start} – {p.end}
                  </li>
                );
              })}
            </ol>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <ul className="list-disc list-outside ml-4 space-y-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {experience.description.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {experience.skills.map((skillName) => {
              const skill = SKILLS[skillName as SkillNames];
              return (
                <Badge
                  key={skillName}
                  variant="outline"
                  className="gap-1.5 text-xs font-normal text-foreground/85 bg-secondary/40 border-border/70"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={skill.icon}
                    alt=""
                    width={14}
                    height={14}
                    className="w-3.5 h-3.5 object-contain"
                  />
                  {skill.label}
                </Badge>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ExperienceSection;
