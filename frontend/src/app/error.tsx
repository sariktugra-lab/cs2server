"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";

/** Route segment Error Boundary. Catches render/data errors within the shell. */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Forward to your observability pipeline (Sentry, etc.) here.
    console.error("Route error:", error);
  }, [error]);

  return (
    <Container className="grid min-h-[70vh] place-items-center py-20">
      <div className="flex max-w-xl flex-col items-center text-center">
        <div className="grid size-16 place-items-center rounded-2xl bg-destructive/10 ring-1 ring-destructive/30">
          <AlertTriangle className="size-8 text-destructive" />
        </div>
        <h1 className="mt-6 text-2xl font-bold sm:text-3xl">
          Bir şeyler ters gitti
        </h1>
        <p className="mt-3 text-pretty text-muted-foreground">
          Beklenmeyen bir hata oluştu. Tekrar denemeyi ya da ana sayfaya
          dönmeyi seçebilirsin.
        </p>
        {error.digest && (
          <code className="mt-4 rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
            Hata kodu: {error.digest}
          </code>
        )}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" onClick={reset}>
            <RotateCcw className="size-4" />
            Tekrar Dene
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/">
              <Home className="size-4" />
              Ana Sayfa
            </Link>
          </Button>
        </div>
      </div>
    </Container>
  );
}
