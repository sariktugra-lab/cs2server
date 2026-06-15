"use client";

import { useState, type ReactNode } from "react";
import { Award, ListChecks, Trophy } from "lucide-react";
import { Container } from "@/components/common/container";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SeasonHeader } from "./season-header";
import { LevelTrack } from "./level-track";
import { MissionsPanel } from "./missions-panel";
import { AchievementsPanel } from "./achievements-panel";

export function BattlePassView() {
  const [tab, setTab] = useState("pass");

  return (
    <Container className="space-y-6 py-10 sm:py-12">
      <SeasonHeader />

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 bg-transparent p-0">
          <TabTrigger value="pass" icon={<Trophy className="size-4" />} label="Battle Pass" />
          <TabTrigger value="missions" icon={<ListChecks className="size-4" />} label="Görevler" />
          <TabTrigger value="achievements" icon={<Award className="size-4" />} label="Başarımlar" />
        </TabsList>

        <TabsContent value="pass" className="mt-6">
          <LevelTrack />
        </TabsContent>

        <TabsContent value="missions" className="mt-6">
          <MissionsPanel />
        </TabsContent>

        <TabsContent value="achievements" className="mt-6">
          <AchievementsPanel />
        </TabsContent>
      </Tabs>
    </Container>
  );
}

function TabTrigger({
  value,
  icon,
  label,
}: {
  value: string;
  icon: ReactNode;
  label: string;
}) {
  return (
    <TabsTrigger
      value={value}
      className="flex-none gap-2 rounded-xl border border-transparent px-4 py-2 data-[state=active]:border-primary/30 data-[state=active]:bg-primary/10"
    >
      {icon}
      {label}
    </TabsTrigger>
  );
}
