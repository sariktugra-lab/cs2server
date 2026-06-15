import { WifiOff } from "lucide-react";
import { Container } from "@/components/common/container";

export const metadata = {
  title: "Çevrimdışı",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <Container className="grid min-h-[70vh] place-items-center py-20">
      <div className="flex max-w-md flex-col items-center text-center">
        <div className="grid size-16 place-items-center rounded-2xl bg-muted ring-1 ring-border">
          <WifiOff className="size-8 text-muted-foreground" />
        </div>
        <h1 className="mt-6 text-2xl font-bold">Çevrimdışısın</h1>
        <p className="mt-3 text-muted-foreground">
          İnternet bağlantın yok gibi görünüyor. Bağlantı geri geldiğinde bu
          sayfa otomatik olarak güncellenecek.
        </p>
      </div>
    </Container>
  );
}
