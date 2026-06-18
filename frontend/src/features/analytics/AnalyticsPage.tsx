import React, { useState } from 'react';
import { 
  AreaChart, Area, BarChart, Bar, LineChart, Line, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { TrendingUp, Clock, Users, ArrowUpRight, BarChart2, Calendar } from 'lucide-react';

export const AnalyticsPage: React.FC = () => {
  const [dateRange, setDateRange] = useState('7d');

  // Comparative Mock Data
  const weeklyData = [
    { day: 'Mon', revenue: 1450, responseTime: 12.4, jobs: 18, onlineFleet: 10 },
    { day: 'Tue', revenue: 1980, responseTime: 14.2, jobs: 24, onlineFleet: 12 },
    { day: 'Wed', revenue: 1820, responseTime: 11.8, jobs: 19, onlineFleet: 11 },
    { day: 'Thu', revenue: 2200, responseTime: 15.1, jobs: 28, onlineFleet: 14 },
    { day: 'Fri', revenue: 2900, responseTime: 16.5, jobs: 36, onlineFleet: 15 },
    { day: 'Sat', revenue: 3100, responseTime: 13.9, jobs: 38, onlineFleet: 13 },
    { day: 'Sun', revenue: 2400, responseTime: 10.5, jobs: 22, onlineFleet: 10 },
  ];

  const monthlyData = [
    { name: 'Jan', revenue: 12000, target: 10000, response: 18.2 },
    { name: 'Feb', revenue: 15400, target: 11000, response: 16.5 },
    { name: 'Mar', revenue: 14200, target: 12000, response: 15.1 },
    { name: 'Apr', revenue: 18900, target: 13000, response: 14.8 },
    { name: 'May', revenue: 22500, target: 15000, response: 13.9 },
    { name: 'Jun', revenue: 28400, target: 18000, response: 12.1 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Executive Analytics Center</h1>
          <p className="text-xs text-zinc-400 mt-1">Deep-dive audit logs, dispatch efficiency indices, and financial velocity telemetry.</p>
        </div>

        {/* Date Filter */}
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-zinc-500" />
          <div className="flex bg-zinc-900 border border-white/5 p-1 rounded-xl">
            {['7d', '30d', '6m'].map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ${
                  dateRange === range
                    ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Analytics KPI Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-zinc-500">Gross Billings Growth</span>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">+24.2%</h3>
            <p className="text-[10px] text-emerald-400 mt-1 font-medium">Outperforming annual index by 5.8%</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-zinc-500">Dispatch Delay Redux</span>
            <Clock className="w-5 h-5 text-brand-400" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">-3.8 min</h3>
            <p className="text-[10px] text-zinc-500 mt-1">Due to automatic AI route recommendations</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-zinc-500">Fleet Dispatch Ratio</span>
            <Users className="w-5 h-5 text-blue-400" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">88.5%</h3>
            <p className="text-[10px] text-emerald-400 mt-1 font-medium">Optimal fleet utilization window</p>
          </div>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Revenue Projection Comparative (Area Chart) */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Gross Billings vs Targets</h2>
              <p className="text-[11px] text-zinc-500">Historical performance relative to strategic sales targets</p>
            </div>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenueAnalytics" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.01)" vertical={false} />
                <XAxis dataKey="name" stroke="#52525b" fontSize={10} tickLine={false} />
                <YAxis stroke="#52525b" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'rgba(15, 15, 18, 0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                />
                <Legend verticalAlign="top" height={36} fontSize={10} />
                <Area type="monotone" dataKey="revenue" name="Billings ($)" stroke="#fbbf24" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenueAnalytics)" />
                <Area type="monotone" dataKey="target" name="Target ($)" stroke="#52525b" strokeWidth={1.5} strokeDasharray="5 5" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Operational Dispatch Speeds (Line Chart) */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Average Dispatch Response Speed</h2>
              <p className="text-[11px] text-zinc-500">Average response times plotted against shift fleet sizes</p>
            </div>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.01)" vertical={false} />
                <XAxis dataKey="day" stroke="#52525b" fontSize={10} tickLine={false} />
                <YAxis stroke="#52525b" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'rgba(15, 15, 18, 0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                />
                <Legend verticalAlign="top" height={36} fontSize={10} />
                <Line type="monotone" dataKey="responseTime" name="Response Time (Min)" stroke="#3b82f6" strokeWidth={2.5} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="onlineFleet" name="Active Fleet Count" stroke="#10b981" strokeWidth={1.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Breakdown of Breakdown category counts (Bar Chart) */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Call volume Category breakdown</h2>
              <p className="text-[11px] text-zinc-500">Breakdown workload per week</p>
            </div>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.01)" vertical={false} />
                <XAxis dataKey="day" stroke="#52525b" fontSize={10} tickLine={false} />
                <YAxis stroke="#52525b" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'rgba(15, 15, 18, 0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                />
                <Bar dataKey="jobs" name="Total Dispatches" fill="#fbbf24" radius={[4, 4, 0, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Neighborhood dispatch counts */}
        <div className="glass-panel p-5 rounded-2xl">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Regional performance analytics</h2>
          
          <div className="space-y-3.5">
            {[
              { district: 'Mission & Potrero', load: 'Heavy calls', resolution: '98.5% completion rate', avg: '10.5 min speed' },
              { district: 'SOMA & Financial', load: 'Standard calls', resolution: '96.2% completion rate', avg: '14.2 min speed' },
              { district: 'Richmond & Sunset', load: 'Heavy calls', resolution: '94.8% completion rate', avg: '15.9 min speed' },
              { district: 'Marina & Pac Heights', load: 'Low calls', resolution: '99.0% completion rate', avg: '11.1 min speed' },
            ].map((reg, idx) => (
              <div key={idx} className="p-3 bg-zinc-900/60 border border-white/5 rounded-xl text-xs flex justify-between items-center">
                <div>
                  <div className="font-bold text-white">{reg.district}</div>
                  <div className="text-[10px] text-zinc-500 mt-0.5">{reg.load} • {reg.resolution}</div>
                </div>
                <div className="text-right">
                  <div className="font-extrabold text-brand-400">{reg.avg}</div>
                  <span className="text-[9px] text-zinc-600 block mt-0.5">Response Time</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
