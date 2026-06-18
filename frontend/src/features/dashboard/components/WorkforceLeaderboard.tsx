import React from 'react';
import { Star } from 'lucide-react';
import { Mechanic } from '../../../types';

interface WorkforceLeaderboardProps {
  mechanics: Mechanic[];
}

export const WorkforceLeaderboard: React.FC<WorkforceLeaderboardProps> = ({ mechanics }) => {
  const getRankBadge = (idx: number) => {
    switch (idx) {
      case 0:
        return (
          <span className="w-5 h-5 rounded bg-brand-primary/10 border border-brand-primary/30 text-brand-primary font-mono text-[10px] font-extrabold flex items-center justify-center shadow-brand-glow animate-pulse">
            1
          </span>
        );
      case 1:
        return (
          <span className="w-5 h-5 rounded bg-brand-info/10 border border-brand-info/30 text-brand-info font-mono text-[10px] font-extrabold flex items-center justify-center">
            2
          </span>
        );
      case 2:
        return (
          <span className="w-5 h-5 rounded bg-orange-500/10 border border-orange-500/30 text-orange-400 font-mono text-[10px] font-extrabold flex items-center justify-center">
            3
          </span>
        );
      default:
        return (
          <span className="w-5 h-5 rounded bg-zinc-900 border border-white/5 text-zinc-550 font-mono text-[10px] flex items-center justify-center">
            {idx + 1}
          </span>
        );
    }
  };

  return (
    <div className="glass-panel p-6 rounded-xl lg:col-span-2">
      <div className="flex justify-between items-center mb-5">
        <div>
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Active Workforce Leaderboard</h2>
          <p className="text-[10px] text-zinc-500 font-medium">Highest rated dispatch responders today</p>
        </div>
      </div>

      <div className="space-y-3">
        {mechanics.slice(0, 4).map((mech, idx) => (
          <div 
            key={mech.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-zinc-900/10 border border-white/5 rounded-xl hover:border-brand-primary/15 hover:bg-zinc-900/20 transition-all group relative overflow-hidden"
          >
            {/* Top highlight indicator line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex items-center space-x-3.5 flex-1 min-w-0">
              <div className="flex-shrink-0">
                {getRankBadge(idx)}
              </div>
              <div className="relative">
                <img src={mech.avatar} className="w-9 h-9 rounded-xl object-cover border border-white/10 shadow-sm" alt="" />
                <span className={`absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full border border-[#08090d] ${
                  mech.status === 'available' ? 'bg-brand-success pulse-glow-success' : 'bg-orange-450'
                }`} />
              </div>
              <div className="min-w-0">
                <div className="font-extrabold text-white text-xs group-hover:text-brand-primary transition-colors flex items-center">
                  {mech.name}
                </div>
                <div className="text-[9px] font-bold text-zinc-500 tracking-wider uppercase mt-0.5">{mech.vehicleType}</div>
              </div>
            </div>

            {/* Performance Telemetry Grid */}
            <div className="grid grid-cols-3 gap-6 items-center mt-3 sm:mt-0 text-left sm:text-right flex-shrink-0">
              <div className="flex flex-col">
                <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-wider">Rating</span>
                <div className="flex items-center text-xs mt-0.5">
                  <Star className="w-3 h-3 fill-brand-primary text-brand-primary mr-1" />
                  <span className="font-bold text-zinc-200 telemetry-num">{mech.rating}</span>
                </div>
              </div>

              <div className="flex flex-col">
                <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-wider">Satisfaction</span>
                <div className="flex items-center space-x-1.5 mt-1">
                  <div className="w-12 bg-zinc-900 border border-white/5 rounded-full h-1 overflow-hidden">
                    <div className="bg-gradient-to-r from-brand-primary to-brand-success h-full" style={{ width: `${mech.satisfactionRate}%` }} />
                  </div>
                  <span className="text-[9px] text-zinc-450 font-bold telemetry-num">{mech.satisfactionRate}%</span>
                </div>
              </div>

              <div className="flex flex-col text-right">
                <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-wider">Revenue Today</span>
                <span className="text-xs font-extrabold text-white telemetry-num mt-0.5">₹{mech.todayRevenue}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
