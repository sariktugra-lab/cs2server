import * as React from "react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { AnimatedBackground } from "@/components/common/animated-background";

/** Global chrome: ambient background + navbar + main + footer. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-[100dvh] flex-col">
      <AnimatedBackground />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
