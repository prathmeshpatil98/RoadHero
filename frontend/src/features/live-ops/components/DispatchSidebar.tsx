import React, { useState } from 'react';
import { Search, Compass, Car, MapPin, XCircle, User, Navigation, Send } from 'lucide-react';
import { Badge } from '../../../components/ui/PremiumComponents';
import { Mechanic, EmergencyRequest } from '../../../types';

interface DispatchSidebarProps {
  requests: EmergencyRequest[];
  mechanics: Mechanic[];
  selectedRequest: string | null;
  onSelectRequest: (id: string, lat: number, lng: number) => void;
  onCloseDetails: () => void;
  onDispatchMechanic: (requestId: string, mechanicId: string) => void;
  onUpdateRequestStatus: (requestId: string, status: EmergencyRequest['status']) => void;
  onCancelRequest: (requestId: string) => void;
}

export const DispatchSidebar: React.FC<DispatchSidebarProps> = ({
  requests,
  mechanics,
  selectedRequest,
  onSelectRequest,
  onCloseDetails,
  onDispatchMechanic,
  onUpdateRequestStatus,
  onCancelRequest,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const currentReq = requests.find((r) => r.id === selectedRequest);

  const filteredRequests = requests.filter((r) => {
    if (r.status === 'completed' || r.status === 'cancelled') return false;
    return r.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || 
           r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
           r.issueType.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getProximity = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(1);
  };

  const getSortedMechanics = () => {
    if (!currentReq) return [];
    return mechanics
      .filter((m) => m.status === 'available')
      .map((m) => ({
        ...m,
        distance: getProximity(currentReq.latitude, currentReq.longitude, m.latitude, m.longitude),
      }))
      .sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
  };

  const sortedMechanics = getSortedMechanics();

  return (
    <div className="w-full lg:w-96 flex flex-col justify-between glass-panel rounded-2xl overflow-hidden border border-white/5 flex-shrink-0">
      {/* Sidebar Header */}
      <div className="p-4 bg-zinc-950/80 border-b border-white/5">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Dispatch Center Queue</h2>
          <Badge variant="pending">{filteredRequests.length} Active</Badge>
        </div>
        
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search active calls..."
            className="w-full pl-9 pr-4 py-1.5 bg-zinc-900 border border-white/5 rounded-xl text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-500/50"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Requests Scroll List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5 min-h-0">
        {filteredRequests.length === 0 ? (
          <div className="py-8 text-center text-xs text-zinc-500 flex flex-col items-center">
            <Compass className="w-8 h-8 text-zinc-700 mb-2 animate-spin" />
            No active calls to dispatch.
          </div>
        ) : (
          filteredRequests.map((req) => (
            <div
              key={req.id}
              onClick={() => onSelectRequest(req.id, req.latitude, req.longitude)}
              className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                selectedRequest === req.id
                  ? 'bg-brand-500/10 border-brand-500/30'
                  : 'bg-zinc-900/40 border-white/5 hover:border-white/10 hover:bg-zinc-900/60'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] text-zinc-500 font-bold font-mono">TICKET {req.id}</span>
                  <h3 className="text-xs font-bold text-white mt-0.5">{req.customerName}</h3>
                </div>
                <Badge variant={req.priority}>{req.priority.toUpperCase()}</Badge>
              </div>
              
              <div className="flex items-center space-x-1.5 mt-2 text-[11px] text-zinc-400">
                <Car className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0" />
                <span className="truncate">{req.vehicleModel} • {req.issueType}</span>
              </div>

              <div className="flex items-center space-x-1.5 mt-1 text-[11px] text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0" />
                <span className="truncate">{req.address}</span>
              </div>

              <div className="flex justify-between items-center mt-3 pt-2 border-t border-white/5 text-[10px]">
                <span className="text-zinc-500">
                  {new Date(req.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                <span className={`font-semibold ${
                  req.status === 'pending' ? 'text-yellow-400' : 
                  req.status === 'dispatched' ? 'text-purple-400' : 'text-blue-400'
                }`}>
                  {req.status.replace('_', ' ').toUpperCase()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Selected Request Detail / Proximity Dispatch Drawer */}
      <div className="bg-zinc-950 border-t border-white/5 p-4 max-h-80 overflow-y-auto">
        {currentReq ? (
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-[10px] text-zinc-500 font-bold uppercase">Assigned Ticket Telemetry</div>
                <h3 className="text-sm font-bold text-white mt-0.5">{currentReq.customerName}</h3>
                <p className="text-[11px] text-zinc-450 font-medium">{currentReq.customerPhone}</p>
              </div>
              <button
                onClick={onCloseDetails}
                className="p-1 hover:bg-zinc-800 rounded-lg text-zinc-505 hover:text-white"
              >
                <XCircle className="w-4 h-4" />
              </button>
            </div>

            {currentReq.status === 'pending' ? (
              <div className="space-y-3">
                <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                  Nearest Mechanics Available
                </div>
                {sortedMechanics.length === 0 ? (
                  <p className="text-xs text-red-400">No active mechanics are available online.</p>
                ) : (
                  <div className="space-y-1.5 max-h-40 overflow-y-auto">
                    {sortedMechanics.map((mech) => (
                      <div
                        key={mech.id}
                        className="flex items-center justify-between p-2 bg-zinc-900 border border-white/5 rounded-xl hover:border-brand-500/20 transition-all text-xs"
                      >
                        <div className="flex items-center space-x-2">
                          <img src={mech.avatar} className="w-7 h-7 rounded-lg object-cover" alt="" />
                          <div>
                            <div className="font-bold text-white">{mech.name}</div>
                            <div className="text-[10px] text-zinc-500">{mech.distance} km away • ⭐ {mech.rating}</div>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => onDispatchMechanic(currentReq.id, mech.id)}
                          className="px-2.5 py-1 bg-brand-500 hover:bg-brand-600 text-black font-extrabold rounded-lg flex items-center space-x-1 transition-all text-[10px]"
                        >
                          <Send className="w-3 h-3" />
                          <span>Dispatch</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3 bg-zinc-900/60 p-3 rounded-xl border border-white/5">
                <div className="flex items-center space-x-2 text-xs">
                  <User className="w-4 h-4 text-zinc-400" />
                  <div>
                    <span className="text-zinc-500">Responded by: </span>
                    <span className="font-bold text-white">
                      {mechanics.find((m) => m.id === currentReq.assignedMechanicId)?.name || 'Unknown'}
                    </span>
                  </div>
                </div>
                {currentReq.etaMinutes && (
                  <div className="flex items-center space-x-2 text-xs">
                    <Navigation className="w-4 h-4 text-brand-400 animate-pulse" />
                    <div>
                      <span className="text-zinc-500">Estimated Arrival: </span>
                      <span className="font-bold text-brand-400">{currentReq.etaMinutes} mins</span>
                    </div>
                  </div>
                )}

                <div className="flex space-x-2 pt-2">
                  {currentReq.status === 'dispatched' && (
                    <button
                      onClick={() => onUpdateRequestStatus(currentReq.id, 'in_progress')}
                      className="flex-1 py-1.5 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg text-[10px] transition-colors"
                    >
                      Start Progress
                    </button>
                  )}
                  {currentReq.status === 'in_progress' && (
                    <button
                      onClick={() => onUpdateRequestStatus(currentReq.id, 'completed')}
                      className="flex-1 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-black font-bold rounded-lg text-[10px] transition-colors"
                    >
                      Resolve Rescue
                    </button>
                  )}
                  <button
                    onClick={() => onCancelRequest(currentReq.id)}
                    className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg text-xs"
                    title="Cancel Ticket"
                  >
                    <XCircle className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-6 text-xs text-zinc-500">
            Select an emergency call from queue or click a map pin to inspect dispatch options.
          </div>
        )}
      </div>
    </div>
  );
};
