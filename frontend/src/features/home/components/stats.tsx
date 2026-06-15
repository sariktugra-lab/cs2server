import { Container } from "@/components/common/container";
import { GlassCard } from "@/components/common/glass-card";

const stats = [
  { value: "120K+", label: "Aktif Oyuncu" },
  { value: "850+", label: "Günlük Maç" },
  { value: "64", label: "Topluluk Sunucusu" },
  { value: "₺250K", label: "Toplam Ödül Havuzu" },
];

export function Stats() {
  return (
    <Container>
      <GlassCard className="grid grid-cols-2 gap-6 p-8 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center text-center">
            <span className="text-3xl font-black text-gradient sm:text-4xl">
              {s.value}
            </span>
            <span className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {s.label}
            </span>
          </div>
        ))}
      </GlassCard>
    </Container>
  );
}
