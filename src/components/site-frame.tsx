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
      <Header githubStars={githubStars} />
      {children}
      <Footer />
      <AppOverlays />
      <AssistantDrawer />
      <MemoryDrawer />
    </AssistantProvider>
  );
}
