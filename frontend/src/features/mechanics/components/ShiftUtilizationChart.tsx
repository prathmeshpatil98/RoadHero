import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BarChart3 } from 'lucide-react';
import { Mechanic } from '../../../types';

interface ShiftUtilizationChartProps {
  mechanics: Mechanic[];
}

export const ShiftUtilizationChart: React.FC<ShiftUtilizationChartProps> = ({ mechanics }) => {
  const chartData = mechanics.map((m) => ({
    name: m.name.split(' ')[0],
    utilization: m.utilizationPercent,
    revenue: m.todayRevenue,
  }));

  return (
    <div className="glass-panel p-5 rounded-2xl lg:col-span-2">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Fleet Shift Utilization</h2>
          <p className="text-[11px] text-zinc-500">Percentage of shift spent responding to active calls</p>
        </div>
        <span className="text-[10px] text-zinc-400 flex items-center font-bold">
          <BarChart3 className="w-3.5 h-3.5 mr-1 text-brand-400" />
          Real-time shift log
        </span>
      </div>

      <div className="h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.01)" vertical={false} />
            <XAxis dataKey="name" stroke="#52525b" fontSize={10} tickLine={false} />
            <YAxis stroke="#52525b" fontSize={10} tickLine={false} unit="%" />
            <Tooltip
              contentStyle={{ backgroundColor: 'rgba(15, 15, 18, 0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
            />
            <Bar dataKey="utilization" fill="#fbbf24" radius={[4, 4, 0, 0]} barSize={20}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.utilization > 80 ? '#fbbf24' : entry.utilization > 50 ? '#3b82f6' : '#a1a1aa'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
