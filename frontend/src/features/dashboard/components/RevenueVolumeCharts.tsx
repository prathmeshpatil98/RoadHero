import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { TrendingUp } from 'lucide-react';
import { EmergencyRequest } from '../../../types';

interface RevenueVolumeChartsProps {
  requests: EmergencyRequest[];
}

export const RevenueVolumeCharts: React.FC<RevenueVolumeChartsProps> = ({ requests }) => {
  const revenueData = [
    { day: 'Mon', revenue: 1450 },
    { day: 'Tue', revenue: 1980 },
    { day: 'Wed', revenue: 1820 },
    { day: 'Thu', revenue: 2200 },
    { day: 'Fri', revenue: 2900 },
    { day: 'Sat', revenue: 3100 },
    { day: 'Sun', revenue: 2400 },
  ];

  const categoryData = [
    { name: 'Towing', count: requests.filter(r => r.issueType === 'Towing').length + 48, color: 'var(--brand-primary)' },
    { name: 'Flat Tire', count: requests.filter(r => r.issueType === 'Flat Tire').length + 32, color: 'var(--brand-info)' },
    { name: 'Battery Jump', count: requests.filter(r => r.issueType === 'Battery Dead').length + 24, color: 'var(--brand-success)' },
    { name: 'Lockouts', count: requests.filter(r => r.issueType === 'Lockout').length + 18, color: '#a855f7' },
    { name: 'Engine Fail', count: requests.filter(r => r.issueType === 'Engine Failure').length + 14, color: 'var(--brand-critical)' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="glass-panel p-6 rounded-xl lg:col-span-2 relative overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Financial Velocity & Operations
            </h2>
            <p className="text-[10px] text-zinc-500 font-medium">Gross revenue vs rescue frequency comparison</p>
          </div>
          <span className="text-[10px] uppercase font-bold bg-zinc-900 border border-white/5 px-2.5 py-1 rounded-lg text-zinc-400 flex items-center telemetry-num">
            <TrendingUp className="w-3.5 h-3.5 mr-1.5 text-brand-success" />
            7-Day Peak
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenueDashboard" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--brand-primary)" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="var(--brand-primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" />
              <XAxis dataKey="day" stroke="#52525b" fontSize={10} tickLine={false} className="font-mono" />
              <YAxis stroke="#52525b" fontSize={10} tickLine={false} className="font-mono" />
              <Tooltip
                contentStyle={{ 
                  backgroundColor: 'var(--bg-soft)', 
                  border: '1px solid rgba(255,255,255,0.08)', 
                  borderRadius: '12px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)'
                }}
                labelStyle={{ color: '#a1a1aa', fontWeight: 'bold', fontSize: '11px', fontFamily: 'monospace' }}
                itemStyle={{ fontSize: '11px', color: '#fff', fontFamily: 'monospace' }}
              />
              <Area type="monotone" dataKey="revenue" name="Revenue (₹)" stroke="var(--brand-primary)" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenueDashboard)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-xl">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Emergency Category Volume</h2>
            <p className="text-[10px] text-zinc-500 font-medium">Most frequent roadside breakdowns</p>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData} layout="vertical" margin={{ top: 0, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.01)" horizontal={false} />
              <XAxis type="number" stroke="#52525b" fontSize={9} tickLine={false} className="font-mono" />
              <YAxis dataKey="name" type="category" stroke="#52525b" fontSize={10} tickLine={false} />
              <Tooltip
                contentStyle={{ 
                  backgroundColor: 'var(--bg-soft)', 
                  border: '1px solid rgba(255,255,255,0.08)', 
                  borderRadius: '12px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)' 
                }}
                itemStyle={{ fontSize: '11px', color: '#fff', fontFamily: 'monospace' }}
              />
              <Bar dataKey="count" name="Total Calls" radius={[0, 4, 4, 0]} barSize={12}>
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
