import React, { Suspense } from "react";
import Link from "next/link";
import { footer } from "./config";
import { buttonVariants } from "../ui/button";
import { cn } from "@/lib/utils";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";

function CopyrightYear() {
  const year = new Date().getFullYear();
  return <>{year}</>;
}

function Footer() {
  return (
    <footer className="flex w-full shrink-0 flex-col items-center gap-4 border-t border-border px-4 pt-6 pb-24 sm:flex-row md:px-6 md:pr-56 md:pb-6 sm:justify-between bg-background/85 backdrop-blur-sm">
      <div className="flex flex-col items-center sm:items-start gap-1 text-xs text-muted-foreground">
        <p>
          ©{" "}
          <Suspense fallback={null}>
            <CopyrightYear />
          </Suspense>{" "}
          {config.author}. MIT License.
        </p>
        <p>
          3D template adapted from{" "}
          <Link
            href="https://github.com/Naresh-Khatri/3d-portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-foreground"
          >
            Naresh-Khatri/3d-portfolio
          </Link>
          .
        </p>
      </div>
      <SocialMediaButtons />
      <nav aria-label="Footer navigation" className="flex flex-wrap gap-2 sm:gap-4 z-10">
        {footer.map((link) => (
          <Link
            className={cn(
              buttonVariants({ variant: "link", size: "sm" }),
              "cursor-can-hover text-xs"
            )}
            href={link.href}
            key={link.href}
          >
            {link.title}
          </Link>
        ))}
      </nav>
    </footer>
  );
}

export default Footer;
