"use client";

import { cn } from "@/lib/utils";
import { useDesignerStore } from "../designer.store";
import {
  ACCENTS,
  BACKGROUNDS,
  BANNERS,
  FONTS,
  FRAMES,
} from "../presets";
import { ControlSection, Swatch } from "./control-primitives";

export function AppearanceControls() {
  const d = useDesignerStore();

  return (
    <div className="space-y-6">
      <ControlSection title="Banner">
        <div className="grid grid-cols-3 gap-2">
          {BANNERS.map((b) => (
            <Swatch
              key={b.id}
              selected={d.bannerId === b.id}
              onClick={() => d.setOption({ bannerId: b.id })}
              className={b.className}
              label={b.name}
            />
          ))}
        </div>
      </ControlSection>

      <ControlSection title="Profil Arka Planı">
        <div className="grid grid-cols-3 gap-2">
          {BACKGROUNDS.map((b) => (
            <Swatch
              key={b.id}
              selected={d.backgroundId === b.id}
              onClick={() => d.setOption({ backgroundId: b.id })}
              className={cn("border border-border", b.className)}
              label={b.name}
            >
              <span className="text-[10px] font-medium text-muted-foreground">
                {b.name}
              </span>
            </Swatch>
          ))}
        </div>
      </ControlSection>

      <ControlSection title="Avatar Çerçevesi">
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {FRAMES.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => d.setOption({ frameId: f.id })}
              className="flex flex-col items-center gap-1"
              title={f.name}
            >
              <span
                className={cn(
                  "grid size-11 place-items-center rounded-xl bg-gradient-to-br from-primary/40 to-chart-2/30 text-[10px] font-black text-white",
                  f.ring,
                  d.frameId === f.id && "outline outline-2 outline-offset-2 outline-primary",
                )}
              >
                AB
              </span>
              <span className="text-[10px] text-muted-foreground">{f.name}</span>
            </button>
          ))}
        </div>
      </ControlSection>

      <ControlSection title="Tema Rengi">
        <div className="flex flex-wrap gap-2.5">
          {ACCENTS.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => d.setOption({ accentId: a.id })}
              aria-label={a.name}
              className={cn(
                "size-9 rounded-full ring-2 transition",
                d.accentId === a.id ? "ring-foreground" : "ring-transparent hover:ring-border",
              )}
              style={{ background: a.swatch }}
            />
          ))}
        </div>
      </ControlSection>

      <ControlSection title="Yazı Tipi">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {FONTS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => d.setOption({ fontId: f.id })}
              style={{ fontFamily: f.value }}
              className={cn(
                "flex flex-col items-center gap-0.5 rounded-xl p-3 ring-1 transition",
                d.fontId === f.id ? "bg-primary/10 ring-primary/40" : "ring-border hover:ring-foreground/20",
              )}
            >
              <span className="text-xl font-black">{f.sample}</span>
              <span className="text-[11px] text-muted-foreground">{f.name}</span>
            </button>
          ))}
        </div>
      </ControlSection>
    </div>
  );
}
