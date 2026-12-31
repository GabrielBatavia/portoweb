"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import AppOverlays from "@/components/app-overlays";
import { AssistantProvider } from "@/components/assistant/assistant-provider";
import AssistantDrawer from "@/components/assistant/assistant-drawer";
import MemoryDrawer from "@/components/assistant/memory-drawer";

export default function SiteFrame({
  children,
  githubStars,
}: {
  children: React.ReactNode;
  githubStars?: React.ReactNode;
}) {
  const pathname = usePathname();
  const bare = pathname?.startsWith("/components") ?? false;

  if (bare) return <>{children}</>;

  return (
    <AssistantProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[2000] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
      >
        Skip to main content
      </a>
      <Header githubStars={githubStars} />
      {children}
      <Footer />
      <AppOverlays />
      <AssistantDrawer />
      <MemoryDrawer />
    </AssistantProvider>
  );
}
