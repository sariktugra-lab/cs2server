"use client";

import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useAcademyLibrary, useAcademyStore } from "../academy.store";
import { CATEGORIES, CONTENT_TYPES, getType, LEVELS } from "../constants";
import type { CategoryId, ContentType, Level } from "../types";

const selectCls =
  "w-full rounded-lg bg-background/40 px-3 py-2 text-sm ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function AdminPanel() {
  const library = useAcademyLibrary();
  const togglePublish = useAcademyStore((s) => s.togglePublish);
  const deleteContent = useAcademyStore((s) => s.deleteContent);

  const onDelete = (id: string) => {
    const res = deleteContent(id);
    if (res.ok) toast.success(res.message);
    else toast.error(res.message);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Toplam {library.length} içerik · {library.filter((c) => c.published).length} yayında
        </p>
        <AddContentDialog />
      </div>

      <div className="glass-card divide-y divide-border/60 p-2">
        {library.map((c) => {
          const type = getType(c.type);
          const Icon = type.icon;
          return (
            <div key={c.id} className="flex items-center gap-3 p-2.5">
              <span className={cn("grid size-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-white", type.gradient)}>
                <Icon className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{c.title}</p>
                <p className="text-[11px] text-muted-foreground">
                  {type.label} · @{c.author}
                  {c.custom && " · özel"}
                </p>
              </div>
              <Badge
                variant="secondary"
                className={cn(c.published ? "text-success" : "text-muted-foreground")}
              >
                {c.published ? "Yayında" : "Gizli"}
              </Badge>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => togglePublish(c.id)}
                aria-label="Yayın durumu"
              >
                {c.published ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => onDelete(c.id)}
                aria-label="Sil"
                className="text-destructive"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AddContentDialog() {
  const addContent = useAcademyStore((s) => s.addContent);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [type, setType] = useState<ContentType>("guide");
  const [category, setCategory] = useState<CategoryId>("general");
  const [level, setLevel] = useState<Level>("beginner");
  const [excerpt, setExcerpt] = useState("");
  const [body, setBody] = useState("");

  const submit = () => {
    const res = addContent({
      slug: "",
      type,
      category,
      level,
      title,
      excerpt: excerpt || title,
      author: "admin",
      thumbnail: getType(type).gradient,
      tags: [],
      body: [{ kind: "p", text: body || excerpt || title }],
      published: true,
    });
    if (res.ok) {
      toast.success(res.message);
      setTitle("");
      setExcerpt("");
      setBody("");
      setOpen(false);
    } else {
      toast.error(res.message);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-1.5">
          <Plus className="size-4" /> İçerik Ekle
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-strong max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Yeni İçerik</DialogTitle>
          <DialogDescription>Academy kütüphanesine içerik ekle.</DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <Field label="Başlık">
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="İçerik başlığı" />
          </Field>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Tür">
              <select className={selectCls} value={type} onChange={(e) => setType(e.target.value as ContentType)}>
                {CONTENT_TYPES.map((t) => (
                  <option key={t.id} value={t.id}>{t.label}</option>
                ))}
              </select>
            </Field>
            <Field label="Harita">
              <select className={selectCls} value={category} onChange={(e) => setCategory(e.target.value as CategoryId)}>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </Field>
            <Field label="Seviye">
              <select className={selectCls} value={level} onChange={(e) => setLevel(e.target.value as Level)}>
                {LEVELS.map((l) => (
                  <option key={l.id} value={l.id}>{l.label}</option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Özet">
            <Input value={excerpt} onChange={(e) => setExcerpt(e.target.value)} placeholder="Kısa açıklama" />
          </Field>
          <Field label="İçerik">
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={4}
              placeholder="İçerik metni..."
              className="w-full resize-none rounded-lg bg-background/40 p-3 text-sm ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </Field>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Vazgeç</Button>
          <Button onClick={submit} disabled={!title.trim()} className="gap-1.5">
            <Plus className="size-4" /> Ekle
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
