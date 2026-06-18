import React from 'react';
import { useRoadHeroStore } from '../../store/useRoadHeroStore';
import { DashboardKpiGrid } from './components/DashboardKpiGrid';
import { RevenueVolumeCharts } from './components/RevenueVolumeCharts';
import { WorkforceLeaderboard } from './components/WorkforceLeaderboard';
import { ActivityFeedTimeline } from './components/ActivityFeedTimeline';

export const DashboardPage: React.FC = () => {
  const requests = useRoadHeroStore((state) => state.requests);
  const mechanics = useRoadHeroStore((state) => state.mechanics);
  const notifications = useRoadHeroStore((state) => state.notifications);

  const activeRescues = requests.filter(r => r.status === 'dispatched' || r.status === 'in_progress').length;

  return (
    <div className="space-y-8">
      {/* Upper Title Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center">
            Rescue Control Command Center
            <span className="ml-3 px-2.5 py-1 bg-brand-500/10 text-brand-400 border border-brand-500/25 rounded-full text-xs font-bold tracking-wider uppercase animate-pulse">
              Live Kolhapur Ops
            </span>
          </h1>
          <p className="text-zinc-400 text-sm mt-1">Real-time status updates, dispatch automation, and executive telemetry.</p>
        </div>
        
        {/* Quick telemetry indicators */}
        <div className="flex items-center space-x-3 text-xs">
          <div className="glass-panel px-3.5 py-2 rounded-xl flex items-center space-x-2">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
            <span className="text-zinc-300 font-bold">14 Fleet Online</span>
          </div>
          <div className="glass-panel px-3.5 py-2 rounded-xl flex items-center space-x-2">
            <span className="w-2 h-2 bg-amber-400 rounded-full" />
            <span className="text-zinc-300 font-bold">{activeRescues} Rescues Active</span>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <DashboardKpiGrid requests={requests} mechanics={mechanics} />

      {/* Charts Grid */}
      <RevenueVolumeCharts requests={requests} />

      {/* Leaderboards and Live Timeline Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <WorkforceLeaderboard mechanics={mechanics} />
        <ActivityFeedTimeline notifications={notifications} requests={requests} />
      </div>
    </div>
  );
};
