import React, { useState } from 'react';
import { useRoadHeroStore } from '../../store/useRoadHeroStore';
import { MechanicsGrid } from './components/MechanicsGrid';
import { ShiftUtilizationChart } from './components/ShiftUtilizationChart';
import { Search } from 'lucide-react';

export const MechanicsPage: React.FC = () => {
  const mechanics = useRoadHeroStore((state) => state.mechanics);
  const requests = useRoadHeroStore((state) => state.requests);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Filter mechanics
  const filteredMechanics = mechanics.filter((mech) => {
    const matchesSearch = mech.name.toLowerCase().includes(search.toLowerCase()) || 
                          mech.vehicleType.toLowerCase().includes(search.toLowerCase()) ||
                          mech.vehiclePlate.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || mech.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Workforce Management</h1>
          <p className="text-xs text-zinc-400 mt-1">Monitor responder availability, shift metrics, and active ratings.</p>
        </div>
        
        {/* Status quick counts */}
        <div className="flex items-center space-x-3 text-xs">
          <div className="glass-panel px-3 py-1.5 rounded-xl border border-white/5 text-zinc-400">
            <span className="text-emerald-400 font-bold mr-1">●</span>
            {mechanics.filter(m => m.status === 'available').length} Available
          </div>
          <div className="glass-panel px-3 py-1.5 rounded-xl border border-white/5 text-zinc-400">
            <span className="text-orange-400 font-bold mr-1">●</span>
            {mechanics.filter(m => m.status === 'busy').length} Busy
          </div>
          <div className="glass-panel px-3 py-1.5 rounded-xl border border-white/5 text-zinc-400">
            <span className="text-zinc-500 font-bold mr-1">●</span>
            {mechanics.filter(m => m.status === 'offline').length} Offline
          </div>
        </div>
      </div>

      {/* Grid of Search, Filters, and Utilization Graph */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ShiftUtilizationChart mechanics={mechanics} />

        {/* Filters Panel */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Workforce Search</h2>
            
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search by name, plate number..."
                className="w-full pl-9 pr-4 py-1.5 bg-zinc-900 border border-white/5 rounded-xl text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-500/50"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-zinc-500 font-bold uppercase">Status Group</label>
              <div className="flex flex-wrap gap-1.5">
                {['all', 'available', 'busy', 'offline'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-3 py-1.5 rounded-xl text-xs transition-colors ${
                      statusFilter === status
                        ? 'bg-brand-500/10 text-brand-400 border border-brand-500/25 font-bold'
                        : 'bg-zinc-900/60 text-zinc-400 hover:text-white border border-transparent'
                    }`}
                  >
                    {status.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mechanic Cards Grid */}
      <MechanicsGrid filteredMechanics={filteredMechanics} requests={requests} />
    </div>
  );
};
