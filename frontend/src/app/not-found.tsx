import Link from "next/link";
import { Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";

export default function NotFound() {
  return (
    <Container className="grid min-h-[70vh] place-items-center py-20">
      <div className="flex max-w-xl flex-col items-center text-center">
        <p className="select-none bg-gradient-to-b from-foreground/80 to-foreground/10 bg-clip-text text-[9rem] font-black leading-none tracking-tighter text-transparent sm:text-[12rem]">
          404
        </p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
          Hedef bulunamadı
        </h1>
        <p className="mt-3 text-pretty text-muted-foreground">
          Aradığın sayfa taşınmış, kaldırılmış ya da hiç var olmamış olabilir.
          Üs&apos;e geri dönelim.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/">
              <Home className="size-4" />
              Ana Sayfa
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/servers">
              <Search className="size-4" />
              Sunuculara Göz At
            </Link>
          </Button>
        </div>
      </div>
    </Container>
  );
}
