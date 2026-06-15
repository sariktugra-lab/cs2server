"use client";

import { useState } from "react";
import { Eye, Layout, Palette, RotateCcw, SlidersHorizontal } from "lucide-react";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useMounted } from "@/hooks/use-mounted";
import { useDesignerStore } from "../designer.store";
import { AppearanceControls } from "./appearance-controls";
import { LayoutControls } from "./layout-controls";
import { ContentControls } from "./content-controls";
import { PreviewCard } from "./preview-card";
import { SaveIndicator } from "./save-indicator";

export function DesignerView() {
  const mounted = useMounted();
  const reset = useDesignerStore((s) => s.reset);
  const [tab, setTab] = useState("appearance");

  return (
    <Container className="py-8 sm:py-10">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary ring-1 ring-primary/20">
            <Palette className="size-3.5" />
            Profil Tasarımcısı
          </span>
          <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
            Profilini <span className="text-gradient">tasarla</span>
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {mounted && <SaveIndicator />}
          <Button variant="outline" size="sm" onClick={reset} className="gap-1.5">
            <RotateCcw className="size-4" />
            Sıfırla
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,400px)]">
        {/* Controls */}
        <div className="order-last lg:order-first">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="appearance" className="gap-1.5">
                <Palette className="size-4" /> Görünüm
              </TabsTrigger>
              <TabsTrigger value="layout" className="gap-1.5">
                <Layout className="size-4" /> Düzen
              </TabsTrigger>
              <TabsTrigger value="content" className="gap-1.5">
                <SlidersHorizontal className="size-4" /> İçerik
              </TabsTrigger>
            </TabsList>

            <div className="glass-card mt-4 p-5">
              {!mounted ? (
                <ControlsSkeleton />
              ) : (
                <>
                  <TabsContent value="appearance" className="mt-0">
                    <AppearanceControls />
                  </TabsContent>
                  <TabsContent value="layout" className="mt-0">
                    <LayoutControls />
                  </TabsContent>
                  <TabsContent value="content" className="mt-0">
                    <ContentControls />
                  </TabsContent>
                </>
              )}
            </div>
          </Tabs>
        </div>

        {/* Live preview */}
        <div className="order-first lg:order-last">
          <div className="lg:sticky lg:top-24">
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <Eye className="size-4 text-primary" />
              Canlı Önizleme
            </p>
            {mounted ? (
              <PreviewCard />
            ) : (
              <Skeleton className="mx-auto h-96 w-full max-w-md rounded-2xl" />
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}

function ControlsSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="space-y-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-12 w-full" />
        </div>
      ))}
    </div>
  );
}
