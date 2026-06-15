"use client";

import { useMemo } from "react";
import { Container } from "@/components/common/container";
import { analyzeDna } from "../analysis";
import { DnaHero } from "./dna-hero";
import { DnaRadar } from "./dna-radar";
import { TraitBreakdown } from "./trait-breakdown";
import { AiAnalysis } from "./ai-analysis";
import { SimilarPlayers } from "./similar-players";

export function DnaView() {
  const dna = useMemo(() => analyzeDna(), []);

  return (
    <Container className="space-y-5 py-8 sm:py-10">
      <DnaHero
        overall={dna.overall}
        archetype={dna.archetype}
        traits={dna.traits}
        lastWeek={dna.lastWeek}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <DnaRadar traits={dna.traits} lastWeek={dna.lastWeek} />
        <TraitBreakdown traits={dna.traits} lastWeek={dna.lastWeek} />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <AiAnalysis description={dna.description} />
        <SimilarPlayers players={dna.similar} />
      </div>
    </Container>
  );
}
