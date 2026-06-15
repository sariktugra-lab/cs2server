import {
  ShieldCheck,
  Swords,
  Trophy,
  BarChart3,
  Server,
  Radio,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/common/section";
import { GlassCard } from "@/components/common/glass-card";

const features = [
  {
    icon: ShieldCheck,
    title: "Anti-Cheat Koruması",
    desc: "Çekirdek seviyesinde anti-cheat ile hile yapanlara karşı korunaklı maçlar.",
  },
  {
    icon: Swords,
    title: "Adil Eşleştirme",
    desc: "ELO tabanlı algoritma ile dengeli ve rekabetçi 5v5 maçlar.",
  },
  {
    icon: Trophy,
    title: "Ödüllü Turnuvalar",
    desc: "Haftalık ve sezonluk turnuvalarda gerçek ödüller için yarış.",
  },
  {
    icon: BarChart3,
    title: "Detaylı İstatistik",
    desc: "K/D, HS%, ADR ve daha fazlası — her maçın derin analizi.",
  },
  {
    icon: Server,
    title: "Düşük Ping Sunucular",
    desc: "Türkiye ve Avrupa genelinde 128-tick premium sunucular.",
  },
  {
    icon: Radio,
    title: "Canlı Yayın & İzleme",
    desc: "Maçları gerçek zamanlı izle, tekrarları sonradan analiz et.",
  },
];

export function FeatureGrid() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Neden Apex Arena"
        title="Rekabetçi oyun için gereken her şey"
        description="Tek bir platformda eşleştirmeden turnuvalara, istatistiklerden topluluğa."
        className="mb-12"
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, desc }) => (
          <GlassCard key={title} interactive className="flex flex-col gap-4">
            <span className="grid size-11 place-items-center rounded-xl bg-primary/12 ring-1 ring-primary/25">
              <Icon className="size-5.5 text-primary" />
            </span>
            <div>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{desc}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}
