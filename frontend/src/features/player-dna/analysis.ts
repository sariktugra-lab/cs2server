import { getTrait, TRAIT_ORDER } from "./constants";
import {
  ARCHETYPES,
  PLAYER_STATS,
  PLAYER_STATS_LAST_WEEK,
  SIMILAR_POOL,
} from "./data";
import type {
  Archetype,
  DnaResult,
  PlayerStatsInput,
  SimilarPlayer,
  TraitId,
  TraitScores,
} from "./types";

const clamp = (v: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, v));
const scale = (x: number, lo: number, hi: number) =>
  clamp(((x - lo) / (hi - lo)) * 100);
const r = (v: number) => Math.round(v);

/** Derives the 10 DNA traits from raw player statistics. */
export function computeTraits(s: PlayerStatsInput): TraitScores {
  return {
    aggression: r(
      0.5 * scale(s.openingAttempts, 0.1, 0.3) +
        0.3 * scale(s.adr, 60, 110) +
        0.2 * scale(100 - s.survivalRate, 40, 70),
    ),
    teamplay: r(
      0.4 * scale(s.tradePct, 45, 75) +
        0.3 * scale(s.assistsPerRound, 0.08, 0.25) +
        0.3 * scale(s.kast, 60, 82),
    ),
    sniper: r(0.85 * scale(s.awpRatio, 0.05, 0.6) + 0.15 * scale(s.openingSuccess, 45, 70)),
    support: r(
      0.4 * scale(s.utilityDamagePerRound, 3, 9) +
        0.3 * scale(s.flashAssistsPerRound, 0.05, 0.25) +
        0.3 * scale(s.assistsPerRound, 0.08, 0.25),
    ),
    clutch: r(0.7 * scale(s.clutchWon, 20, 50) + 0.3 * scale(s.clutchAttempts, 1.5, 4)),
    entry: r(0.6 * scale(s.openingSuccess, 45, 72) + 0.4 * scale(s.openingAttempts, 0.1, 0.3)),
    patience: r(
      0.6 * scale(s.survivalRate, 30, 55) + 0.4 * scale(0.3 - s.openingAttempts, 0, 0.2),
    ),
    risk: r(0.5 * scale(s.openingAttempts, 0.1, 0.3) + 0.5 * scale(100 - s.survivalRate, 45, 70)),
    utility: r(
      0.6 * scale(s.utilityDamagePerRound, 3, 9) + 0.4 * scale(s.flashAssistsPerRound, 0.05, 0.25),
    ),
    gameiq: r(
      0.3 * scale(s.kast, 60, 82) +
        0.25 * scale(s.winRate, 45, 72) +
        0.2 * scale(s.clutchWon, 20, 50) +
        0.15 * scale(s.utilityDamagePerRound, 3, 9) +
        0.1 * scale(s.hsPct, 40, 70),
    ),
  };
}

const dist = (a: TraitScores, b: TraitScores) =>
  Math.sqrt(TRAIT_ORDER.reduce((sum, k) => sum + (a[k] - b[k]) ** 2, 0));

export const overallScore = (t: TraitScores) =>
  r(TRAIT_ORDER.reduce((s, k) => s + t[k], 0) / TRAIT_ORDER.length);

export function nearestArchetype(t: TraitScores): Archetype {
  return ARCHETYPES.reduce((best, a) =>
    dist(t, a.vector) < dist(t, best.vector) ? a : best,
  );
}

export function similarPlayers(t: TraitScores): SimilarPlayer[] {
  return SIMILAR_POOL.map((p) => ({
    ...p,
    match: clamp(r(100 - dist(t, p.vector) * 0.5), 0, 99),
  }))
    .sort((a, b) => (b.match ?? 0) - (a.match ?? 0))
    .slice(0, 4);
}

const sortedTraits = (t: TraitScores): TraitId[] =>
  [...TRAIT_ORDER].sort((a, b) => t[b] - t[a]);

const INSIGHT: Record<TraitId, { strong: string; weak: string; tip: string }> = {
  aggression: { strong: "rakibe sürekli baskı kurup tempoyu elinde tutuyorsun", weak: "fazla pasif kalıp inisiyatifi rakibe bırakıyorsun", tip: "round başında alan kontrolü için daha erken peek dene" },
  teamplay: { strong: "trade ve asistlerle takımını ayakta tutuyorsun", weak: "bireysel oynayıp takım ekonomisini zorluyorsun", tip: "ölmeden önce bilgi ver ve trade pozisyonunda dur" },
  sniper: { strong: "AWP ile hat tutup açıları kapatıyorsun", weak: "uzun menzilde etkin değilsin", tip: "eco dışı roundlarda AWP timing'ini çeşitlendir" },
  support: { strong: "flash ve utility ile takımına yer açıyorsun", weak: "destek görevlerini ihmal ediyorsun", tip: "giriş öncesi pop-flash atmayı rutinleştir" },
  clutch: { strong: "1vX durumlarında soğukkanlılığını koruyorsun", weak: "kalabalık dezavantajda paniğe kapılıyorsun", tip: "clutch'ta sesi kıs, zaman ve bilgiyi yönet" },
  entry: { strong: "ilk giriş düellolarının çoğunu kazanıyorsun", weak: "entry denemelerinde sık ölüyorsun", tip: "entry öncesi flash desteği iste, kör girme" },
  patience: { strong: "zamanlaman iyi, gereksiz risk almıyorsun", weak: "acele edip erken ölüyorsun", tip: "post-plant ve retake'lerde sabrı koru" },
  risk: { strong: "yüksek riskli oyunlarla momentum yaratıyorsun", weak: "fazla temkinli oynuyorsun", tip: "avantajlı ekonomide kontrollü risk al" },
  utility: { strong: "granat hasarın ve flash verimin yüksek", weak: "utility'yi yeterince kullanmıyorsun", tip: "her round için bir HE + flash setup öğren" },
  gameiq: { strong: "okuma ve karar verme konusunda öndesin", weak: "ekonomi ve rotasyon kararlarını gözden geçir", tip: "rakip ekonomisini takip edip force-buy oku" },
};

/** Composes a natural-language playstyle analysis from the trait vector. */
export function buildDescription(t: TraitScores, archetype: Archetype): string[] {
  const ranked = sortedTraits(t);
  const [t1, t2] = ranked;
  const weakest = ranked[ranked.length - 1];

  const p1 = `Oyun DNA'n ${archetype.name} profiline en yakın — ${archetype.tagline.toLowerCase()}. Genel DNA skorun ${overallScore(t)}/100.`;
  const p2 = `En güçlü yönlerin ${getTrait(t1).label} (${t[t1]}) ve ${getTrait(t2).label} (${t[t2]}): ${INSIGHT[t1].strong} ve ${INSIGHT[t2].strong}.`;
  const p3 = `Gelişime açık alanın ${getTrait(weakest).label} (${t[weakest]}) — ${INSIGHT[weakest].weak}. Öneri: ${INSIGHT[weakest].tip}.`;

  // A signature insight from notable trait combos.
  let p4 = "";
  if (t.sniper >= 70 && t.patience >= 65) p4 = "İmza tarzın: sabırlı AWP oyunu — açıları erken alıp tempoyu kontrol ediyorsun.";
  else if (t.aggression >= 70 && t.entry >= 70) p4 = "İmza tarzın: agresif entry — siteleri ilk sen açıp takımına alan yaratıyorsun.";
  else if (t.support >= 70 && t.utility >= 70) p4 = "İmza tarzın: destek omurgası — utility'nle takımının başarısını sessizce yükseltiyorsun.";
  else if (t.clutch >= 70 && t.gameiq >= 70) p4 = "İmza tarzın: clutch beyni — zor anlarda doğru kararla roundu çeviriyorsun.";
  else p4 = "Çok yönlü bir profilin var; rolünü maç durumuna göre esnetebiliyorsun.";

  return [p1, p2, p3, p4];
}

/** Full DNA analysis for the current player. */
export function analyzeDna(): DnaResult {
  const traits = computeTraits(PLAYER_STATS);
  const lastWeek = computeTraits(PLAYER_STATS_LAST_WEEK);
  const archetype = nearestArchetype(traits);
  return {
    traits,
    lastWeek,
    overall: overallScore(traits),
    archetype,
    description: buildDescription(traits, archetype),
    similar: similarPlayers(traits),
  };
}
