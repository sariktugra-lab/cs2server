"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Check, Lock, Monitor, Moon, Sun } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import {
  ACCENTS,
  BANNERS,
  FRAMES,
  type ProfileCustomization,
} from "../customization";

export type CustomizeTab = "banner" | "frame" | "theme";

interface CustomizeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialTab: CustomizeTab;
  value: ProfileCustomization;
  onChange: (patch: Partial<ProfileCustomization>) => void;
}

export function CustomizeDialog({
  open,
  onOpenChange,
  initialTab,
  value,
  onChange,
}: CustomizeDialogProps) {
  const [tab, setTab] = useState<CustomizeTab>(initialTab);
  const { theme, setTheme } = useTheme();

  // Sync the active tab whenever the dialog is (re)opened from a section button.
  useEffect(() => {
    if (open) setTab(initialTab);
  }, [open, initialTab]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-strong max-w-2xl">
        <DialogHeader>
          <DialogTitle>Profili Özelleştir</DialogTitle>
          <DialogDescription>
            Banner, avatar çerçevesi ve tema tercihlerini buradan ayarla.
          </DialogDescription>
        </DialogHeader>

        <Tabs
          value={tab}
          onValueChange={(v) => setTab(v as CustomizeTab)}
          className="mt-2"
        >
          <TabsList className="w-full">
            <TabsTrigger value="banner">Banner</TabsTrigger>
            <TabsTrigger value="frame">Çerçeve</TabsTrigger>
            <TabsTrigger value="theme">Tema</TabsTrigger>
          </TabsList>

          {/* Banner */}
          <TabsContent value="banner" className="mt-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {BANNERS.map((banner) => {
                const selected = value.bannerId === banner.id;
                return (
                  <button
                    key={banner.id}
                    type="button"
                    onClick={() => onChange({ bannerId: banner.id })}
                    className={cn(
                      "group relative h-20 overflow-hidden rounded-xl ring-2 transition",
                      banner.className,
                      selected
                        ? "ring-primary"
                        : "ring-transparent hover:ring-border",
                    )}
                  >
                    <span className="absolute inset-0 bg-grid opacity-40" />
                    {selected && (
                      <span className="absolute right-2 top-2 grid size-5 place-items-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3" />
                      </span>
                    )}
                    <span className="absolute bottom-2 left-2 text-xs font-semibold">
                      {banner.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </TabsContent>

          {/* Frame */}
          <TabsContent value="frame" className="mt-4">
            <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
              {FRAMES.map((frame) => {
                const selected = value.frameId === frame.id;
                return (
                  <button
                    key={frame.id}
                    type="button"
                    onClick={() => onChange({ frameId: frame.id })}
                    className="flex flex-col items-center gap-2"
                  >
                    <span
                      className={cn(
                        "relative grid size-14 place-items-center rounded-xl bg-gradient-to-br from-primary/40 to-chart-2/30 text-xs font-black text-white",
                        frame.ring,
                        selected && "outline outline-2 outline-offset-2 outline-primary",
                      )}
                    >
                      AB
                      {frame.premium && (
                        <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-amber-400 text-amber-950">
                          <Lock className="size-2.5" />
                        </span>
                      )}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {frame.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </TabsContent>

          {/* Theme */}
          <TabsContent value="theme" className="mt-4 space-y-5">
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Görünüm
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "dark", label: "Koyu", icon: Moon },
                  { id: "light", label: "Açık", icon: Sun },
                  { id: "system", label: "Sistem", icon: Monitor },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTheme(id)}
                    className={cn(
                      "flex flex-col items-center gap-1.5 rounded-xl p-4 ring-1 transition",
                      theme === id
                        ? "bg-primary/10 ring-primary"
                        : "bg-background/40 ring-border hover:ring-foreground/20",
                    )}
                  >
                    <Icon className="size-5" />
                    <span className="text-xs font-medium">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Vurgu Rengi
              </p>
              <div className="flex flex-wrap gap-3">
                {ACCENTS.map((accent) => {
                  const selected = value.accentId === accent.id;
                  return (
                    <button
                      key={accent.id}
                      type="button"
                      onClick={() => onChange({ accentId: accent.id })}
                      aria-label={accent.name}
                      className={cn(
                        "grid size-10 place-items-center rounded-full ring-2 transition",
                        selected
                          ? "ring-foreground"
                          : "ring-transparent hover:ring-border",
                      )}
                      style={{ background: accent.swatch }}
                    >
                      {selected && (
                        <Check className="size-4 text-white drop-shadow" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
