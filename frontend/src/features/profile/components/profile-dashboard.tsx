"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import {
  Award,
  BarChart3,
  Backpack,
  History,
  Medal,
  Ticket,
} from "lucide-react";
import { Container } from "@/components/common/container";
import {
  DEFAULT_CUSTOMIZATION,
  getAccent,
  type ProfileCustomization,
} from "../customization";
import { MOCK_PROFILE } from "../data";
import type { PlayerProfile } from "../types";
import { ProfileHeader } from "./profile-header";
import { StatOverview } from "./stat-overview";
import { PerformanceCharts } from "./performance-charts";
import { BestLoadout } from "./best-loadout";
import { RecentMatches } from "./recent-matches";
import { Inventory } from "./inventory";
import { BattlePassCard } from "./battle-pass-card";
import { Badges } from "./badges";
import { AchievementShowcase } from "./achievement-showcase";
import { Favorites } from "./favorites";
import { CustomizeDialog, type CustomizeTab } from "./customize-dialog";

/**
 * `profile` is optional: the icon fields in the mock carry React components,
 * which cannot cross the Server→Client boundary as props. So the client owns
 * the data import. When a real (serializable) API payload exists, pass it in.
 */
export function ProfileDashboard({
  profile = MOCK_PROFILE,
}: {
  profile?: PlayerProfile;
}) {
  const [customization, setCustomization] = useState<ProfileCustomization>(
    DEFAULT_CUSTOMIZATION,
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogTab, setDialogTab] = useState<CustomizeTab>("banner");

  const openCustomize = (tab: CustomizeTab = "banner") => {
    setDialogTab(tab);
    setDialogOpen(true);
  };

  const patchCustomization = (patch: Partial<ProfileCustomization>) =>
    setCustomization((prev) => ({ ...prev, ...patch }));

  // Retint the entire profile by overriding the --primary token locally.
  const accentStyle = {
    "--primary": getAccent(customization.accentId).primary,
    "--ring": getAccent(customization.accentId).primary,
  } as CSSProperties;

  return (
    <div style={accentStyle} className="pb-20 pt-6 sm:pt-8">
      <Container className="space-y-6">
        <ProfileHeader
          profile={profile}
          customization={customization}
          onCustomize={openCustomize}
        />

        <StatOverview profile={profile} />

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main column */}
          <div className="space-y-6 lg:col-span-2">
            <Panel icon={<BarChart3 className="size-4" />} title="İstatistik Grafikleri">
              <PerformanceCharts profile={profile} />
            </Panel>

            <BestLoadout profile={profile} />

            <Panel icon={<History className="size-4" />} title="Son Maçlar">
              <RecentMatches profile={profile} />
            </Panel>

            <Panel
              icon={<Backpack className="size-4" />}
              title="Envanter"
              hint={`${profile.inventory.length} öğe`}
            >
              <Inventory profile={profile} />
            </Panel>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Panel icon={<Ticket className="size-4" />} title="Battle Pass">
              <BattlePassCard profile={profile} />
            </Panel>

            <Panel
              icon={<Medal className="size-4" />}
              title="Rozetler"
              hint={`${profile.badges.length}`}
            >
              <Badges profile={profile} />
            </Panel>

            <Panel icon={<Award className="size-4" />} title="Achievement Vitrini">
              <AchievementShowcase profile={profile} />
            </Panel>

            <Favorites profile={profile} />
          </div>
        </div>
      </Container>

      <CustomizeDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        initialTab={dialogTab}
        value={customization}
        onChange={patchCustomization}
      />
    </div>
  );
}

function Panel({
  icon,
  title,
  hint,
  children,
}: {
  icon: ReactNode;
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          <span className="text-primary">{icon}</span>
          {title}
        </h2>
        {hint && (
          <span className="text-xs text-muted-foreground">{hint}</span>
        )}
      </div>
      {children}
    </section>
  );
}
