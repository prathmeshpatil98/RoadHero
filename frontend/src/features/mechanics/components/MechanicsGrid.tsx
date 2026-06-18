import React from 'react';
import { Mail, Phone, Compass, Star, Clock, ShieldAlert, MapPin } from 'lucide-react';
import { Badge } from '../../../components/ui/PremiumComponents';
import { Mechanic, EmergencyRequest } from '../../../types';

interface MechanicsGridProps {
  filteredMechanics: Mechanic[];
  requests: EmergencyRequest[];
}

export const MechanicsGrid: React.FC<MechanicsGridProps> = ({ filteredMechanics, requests }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredMechanics.map((mech) => {
        const activeJob = requests.find(r => r.assignedMechanicId === mech.id && (r.status === 'dispatched' || r.status === 'in_progress'));
        
        return (
          <div key={mech.id} className="glass-card rounded-2xl overflow-hidden border border-white/5 flex flex-col justify-between group">
            <div className="p-5 space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-3.5">
                  <div className="relative">
                    <img src={mech.avatar} className="w-12 h-12 rounded-2xl object-cover border border-white/10" alt="" />
                    <span className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-zinc-950 ${
                      mech.status === 'available' ? 'bg-emerald-400' : 
                      mech.status === 'busy' ? 'bg-orange-400' : 'bg-zinc-500'
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-brand-400 transition-colors">
                      {mech.name}
                    </h3>
                    <div className="text-[10px] text-zinc-500 mt-0.5 flex items-center">
                      <Compass className="w-3 h-3 text-zinc-500 mr-1" />
                      {mech.vehicleType}
                    </div>
                  </div>
                </div>
                <Badge variant={mech.status}>{mech.status.toUpperCase()}</Badge>
              </div>

              {/* Contact specs */}
              <div className="space-y-1.5 py-3 border-y border-white/5 text-[11px] text-zinc-400">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500 flex items-center">
                    <Mail className="w-3.5 h-3.5 mr-1 text-zinc-650" /> Email
                  </span>
                  <span>{mech.email}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500 flex items-center">
                    <Phone className="w-3.5 h-3.5 mr-1 text-zinc-650" /> Contact
                  </span>
                  <span>{mech.phone}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500 flex items-center">
                    <Compass className="w-3.5 h-3.5 mr-1 text-zinc-650" /> Plate Code
                  </span>
                  <span className="font-mono text-zinc-300 font-bold">{mech.vehiclePlate}</span>
                </div>
              </div>

              {/* Shift Stats */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-zinc-900/40 p-2 border border-white/5 rounded-xl">
                  <div className="text-[10px] text-zinc-500 font-bold">Shift Rev</div>
                  <div className="text-xs font-extrabold text-white mt-0.5">₹{mech.todayRevenue}</div>
                </div>
                <div className="bg-zinc-900/40 p-2 border border-white/5 rounded-xl">
                  <div className="text-[10px] text-zinc-500 font-bold">Rating</div>
                  <div className="text-xs font-extrabold text-white mt-0.5 flex items-center justify-center">
                    ⭐ {mech.rating}
                  </div>
                </div>
                <div className="bg-zinc-900/40 p-2 border border-white/5 rounded-xl">
                  <div className="text-[10px] text-zinc-500 font-bold">Total Job</div>
                  <div className="text-xs font-extrabold text-white mt-0.5">{mech.lifetimeRescues}</div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-3.5 bg-zinc-950/60 border-t border-white/5 flex items-center justify-between text-xs">
              {activeJob ? (
                <div className="flex items-center space-x-2 text-[10px]">
                  <ShieldAlert className="w-4 h-4 text-orange-400 animate-pulse" />
                  <div>
                    <span className="text-zinc-500">Active Job: </span>
                    <span className="text-zinc-200 font-bold">Ticket {activeJob.id} ({activeJob.issueType})</span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-1.5 text-[10px] text-zinc-500">
                  <Clock className="w-3.5 h-3.5" />
                  <span>No active dispatch assignment</span>
                </div>
              )}
              
              {mech.status !== 'offline' && (
                <div className="text-[10px] text-zinc-400 flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-zinc-650" />
                  <span className="font-semibold text-zinc-300">Kolhapur Hub</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
