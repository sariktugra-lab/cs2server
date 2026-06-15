import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <Container className="py-16">
      <div className="glass-card relative overflow-hidden p-10 text-center sm:p-16">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
        <div className="relative flex flex-col items-center">
          <h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Sıradaki <span className="text-gradient">efsane</span> sen ol
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Ücretsiz hesabını oluştur, ilk maçına gir ve sıralamada yüksel.
            Topluluğa katılmak yalnızca 30 saniye sürer.
          </p>
          <Button asChild size="lg" className="group mt-8 h-12 px-8 text-base">
            <Link href="/register">
              Ücretsiz Kayıt Ol
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </Container>
  );
}
