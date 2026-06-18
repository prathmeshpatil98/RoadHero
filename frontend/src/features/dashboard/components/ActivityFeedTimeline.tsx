import React from 'react';
import { AlertCircle, CheckCircle2, TrendingUp, MapPin } from 'lucide-react';
import { EmergencyRequest } from '../../../types';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
}

interface ActivityFeedTimelineProps {
  notifications: NotificationItem[];
  requests: EmergencyRequest[];
}

export const ActivityFeedTimeline: React.FC<ActivityFeedTimelineProps> = ({ notifications, requests }) => {
  const regionalData = [
    { name: 'Mission District', load: 'HIGH LOAD', active: 3, speed: '11 min avg', isHigh: true },
    { name: 'SOMA & Financial', load: 'MID LOAD', active: 1, speed: '15 min avg', isHigh: false },
    { name: 'Union Square', load: 'LOW LOAD', active: 0, speed: '12 min avg', isHigh: false },
    { name: 'Marina & Sunset', load: 'HIGH LOAD', active: 2, speed: '16 min avg', isHigh: true },
  ];

  const getLogTag = (type: string) => {
    switch (type) {
      case 'error':
        return <span className="text-brand-critical font-mono font-bold mr-1.5">[CRIT_ERR]</span>;
      case 'warning':
        return <span className="text-orange-400 font-mono font-bold mr-1.5">[SYS_WARN]</span>;
      case 'success':
        return <span className="text-brand-success font-mono font-bold mr-1.5">[DISP_OK]</span>;
      default:
        return <span className="text-brand-info font-mono font-bold mr-1.5">[SYS_INFO]</span>;
    }
  };

  return (
    <div className="glass-panel p-6 rounded-xl flex flex-col justify-between h-full">
      <div>
        <div className="flex justify-between items-center mb-5">
          <div>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Live Activity Feed</h2>
            <p className="text-[10px] text-zinc-500 font-medium">Real-time dispatcher server logs</p>
          </div>
        </div>

        <div className="space-y-3">
          {notifications.slice(0, 4).map((notif) => (
            <div key={notif.id} className="flex items-start space-x-2.5 p-2.5 rounded-lg bg-zinc-900/10 border border-white/2 hover:border-white/5 transition-all text-xs">
              <div className="mt-0.5 flex-shrink-0">
                {notif.type === 'error' && <AlertCircle className="w-3.5 h-3.5 text-brand-critical animate-pulse" />}
                {notif.type === 'success' && <CheckCircle2 className="w-3.5 h-3.5 text-brand-success" />}
                {notif.type === 'warning' && <AlertCircle className="w-3.5 h-3.5 text-orange-400" />}
                {notif.type === 'info' && <TrendingUp className="w-3.5 h-3.5 text-brand-info" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline space-x-1.5">
                  {getLogTag(notif.type)}
                  <span className="font-bold text-zinc-200 truncate">{notif.title}</span>
                </div>
                <div className="text-[10px] text-zinc-400 mt-0.5 leading-relaxed font-mono">{notif.message}</div>
                <span className="text-[8px] text-zinc-650 font-bold uppercase tracking-wider block mt-1.5 font-mono telemetry-num">
                  {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/5 pt-4 mt-6">
        <h3 className="text-[10px] font-extrabold text-zinc-500 uppercase tracking-widest mb-3">Regional Performance Clusters</h3>
        <div className="grid grid-cols-2 gap-3 text-xs">
          {regionalData.map((reg, idx) => (
            <div key={idx} className="bg-zinc-900/15 p-3 rounded-xl border border-white/5 hover:border-brand-primary/10 hover:bg-zinc-900/25 transition-all group relative overflow-hidden">
              <div className="font-extrabold text-zinc-250 truncate flex items-center justify-between">
                <span className="flex items-center text-xs">
                  <MapPin className="w-3 h-3 text-brand-primary mr-1.5 flex-shrink-0" />
                  {reg.name}
                </span>
                <span className="text-[8px] font-mono text-zinc-600 tracking-wider">[ ACT: {reg.active} ]</span>
              </div>
              <div className="flex justify-between items-center mt-3 text-[9px] font-mono">
                <span className={`flex items-center font-bold ${reg.isHigh ? 'text-brand-critical' : 'text-brand-success'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${reg.isHigh ? 'bg-brand-critical pulse-glow-critical' : 'bg-brand-success pulse-glow-success'}`} />
                  {reg.load}
                </span>
                <span className="text-zinc-400 font-bold telemetry-num">{reg.speed}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
