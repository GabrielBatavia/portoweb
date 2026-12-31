"use client";

import React from "react";
import { buttonVariants } from "../ui/button";
import { cn } from "@/lib/utils";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { Mail } from "lucide-react";
import { config } from "@/data/config";
import Link from "next/link";

const BUTTONS = [
  {
    name: "GitHub",
    href: config.social.github,
    icon: <SiGithub className="h-5 w-5" aria-hidden="true" />,
    external: true,
  },
  {
    name: "LinkedIn",
    href: config.social.linkedin,
    icon: <SiLinkedin className="h-5 w-5" aria-hidden="true" />,
    external: true,
  },
  {
    name: "Email",
    href: `mailto:${config.email}`,
    icon: <Mail className="h-5 w-5" aria-hidden="true" />,
    external: false,
  },
];

const SocialMediaButtons = () => {
  return (
    <div className="z-10 flex items-center gap-1">
      {BUTTONS.map((button) => (
        <Link
          href={button.href}
          key={button.name}
          target={button.external ? "_blank" : undefined}
          rel={button.external ? "noopener noreferrer" : undefined}
          aria-label={button.name}
          className={cn(
            buttonVariants({ variant: "ghost", size: "icon" }),
            "cursor-can-hover text-muted-foreground hover:text-primary"
          )}
        >
          {button.icon}
        </Link>
      ))}
    </div>
  );
};

export default SocialMediaButtons;
