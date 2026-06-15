"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useMounted } from "@/hooks/use-mounted";
import { useAcademyStore } from "../academy.store";

const dateFmt = new Intl.DateTimeFormat("tr-TR", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

export function CommentsSection({ contentId }: { contentId: string }) {
  const mounted = useMounted();
  const comments = useAcademyStore((s) =>
    s.comments.filter((c) => c.contentId === contentId),
  );
  const addComment = useAcademyStore((s) => s.addComment);
  const [draft, setDraft] = useState("");

  const submit = () => {
    const res = addComment(contentId, draft);
    if (res.ok) {
      setDraft("");
      toast.success(res.message);
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className="glass-card p-5">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        <MessageSquare className="size-4 text-primary" />
        Yorumlar {mounted && `(${comments.length})`}
      </h3>

      {/* Add */}
      <div className="mb-5 flex gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-chart-2 text-xs font-bold text-white">
          Sen
        </span>
        <div className="flex-1 space-y-2">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={2}
            maxLength={500}
            placeholder="Bir yorum yaz..."
            className="w-full resize-none rounded-lg bg-background/40 p-3 text-sm ring-1 ring-border outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
          <div className="flex justify-end">
            <Button size="sm" onClick={submit} disabled={draft.trim().length < 2} className="gap-1.5">
              <Send className="size-3.5" />
              Gönder
            </Button>
          </div>
        </div>
      </div>

      {/* List */}
      {mounted && (
        <ul className="space-y-4">
          {comments.length === 0 && (
            <li className="py-4 text-center text-sm text-muted-foreground">
              İlk yorumu sen yap!
            </li>
          )}
          {comments.map((c) => (
            <motion.li
              key={c.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3"
            >
              <span className={cn("grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br text-xs font-bold text-white", c.avatarColor)}>
                {c.author.slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 text-sm">
                  <span className="font-semibold">{c.author}</span>
                  <span className="text-[11px] text-muted-foreground">
                    {dateFmt.format(new Date(c.createdAt))}
                  </span>
                </p>
                <p className="mt-0.5 text-sm text-muted-foreground">{c.body}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
}
