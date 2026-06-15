"use client";

import { Container } from "@/components/common/container";
import { useServerCenter } from "../hooks/use-server-center";
import { LiveHeader } from "./live-header";
import { MetricsGrid } from "./metrics-grid";
import { RoundInfoCard } from "./round-info";
import { KillFeed } from "./kill-feed";
import { MvpCard } from "./mvp-card";
import { RecentConnections } from "./recent-connections";
import { PerfCharts } from "./perf-charts";
import { MapHistory, PlayerHistory } from "./history-tables";

export function ServerCenterView() {
  const sc = useServerCenter();
  const { live, killFeed, mvp, connections, history } = sc.snapshot;

  return (
    <Container className="space-y-4 py-8 sm:py-10">
      <LiveHeader
        live={live}
        servers={sc.servers}
        serverId={sc.serverId}
        onServer={sc.setServerId}
        source={sc.source}
        autoRefresh={sc.autoRefresh}
        onAutoRefresh={sc.setAutoRefresh}
      />

      <MetricsGrid live={live} history={history} />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PerfCharts history={history} />
        </div>
        <RoundInfoCard live={live} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <KillFeed entries={killFeed} />
        <RecentConnections events={connections} />
        <MvpCard mvp={mvp} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <MapHistory entries={sc.mapHistory} />
        <PlayerHistory entries={sc.playerHistory} />
      </div>
    </Container>
  );
}
