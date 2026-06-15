"use client";

import * as React from "react";
import { ThemeProvider } from "./theme-provider";
import { QueryProvider } from "./query-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { PwaRegister } from "./pwa-register";

/**
 * Single composition root for all client-side providers.
 * Order matters: theme outermost so toasts/tooltips inherit it.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <QueryProvider>
        <TooltipProvider delayDuration={200}>
          {children}
          <Toaster position="top-right" richColors closeButton />
          <PwaRegister />
        </TooltipProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
