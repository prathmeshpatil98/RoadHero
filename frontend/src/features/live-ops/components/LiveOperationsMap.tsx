import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Mechanic, EmergencyRequest } from '../../../types';

interface LiveOperationsMapProps {
  requests: EmergencyRequest[];
  mechanics: Mechanic[];
  mapCenter: [number, number];
  mapZoom: number;
  onSelectRequest: (id: string, lat: number, lng: number) => void;
}

const MapController: React.FC<{ center: [number, number]; zoom: number }> = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
};

export const LiveOperationsMap: React.FC<LiveOperationsMapProps> = ({
  requests,
  mechanics,
  mapCenter,
  mapZoom,
  onSelectRequest,
}) => {
  const [isLightMode, setIsLightMode] = React.useState(() => document.documentElement.classList.contains('light'));

  React.useEffect(() => {
    const handleThemeChange = () => {
      setIsLightMode(document.documentElement.classList.contains('light'));
    };
    window.addEventListener('theme-changed', handleThemeChange);
    return () => {
      window.removeEventListener('theme-changed', handleThemeChange);
    };
  }, []);

  const createMechanicMarkerIcon = (status: 'available' | 'busy' | 'offline', initial: string) => {
    const color = 
      status === 'available' 
        ? 'bg-emerald-500 border-emerald-400 text-black' 
        : status === 'busy' 
          ? 'bg-orange-500 border-orange-400 text-black' 
          : 'bg-zinc-700 border-zinc-600 text-zinc-400';
    return L.divIcon({
      className: 'custom-mech-icon',
      html: `<div class="w-8 h-8 rounded-xl ${color} border-2 flex items-center justify-center font-extrabold text-xs shadow-glass-sm">${initial}</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });
  };

  const createRequestMarkerIcon = (priority: 'critical' | 'high' | 'medium' | 'low') => {
    const color = 
      priority === 'critical' 
        ? 'bg-red-500 border-red-400 shadow-red-500/50' 
        : priority === 'high' 
          ? 'bg-orange-500 border-orange-400 shadow-orange-500/50' 
          : priority === 'medium' 
            ? 'bg-yellow-500 border-yellow-400 shadow-yellow-500/30' 
            : 'bg-blue-500 border-blue-400 shadow-blue-500/30';
    return L.divIcon({
      className: 'custom-req-icon',
      html: `<div class="w-7 h-7 rounded-full ${color} border-2 flex items-center justify-center shadow-lg relative">
        <span class="absolute inset-0 rounded-full bg-inherit animate-ping opacity-75"></span>
        <span class="w-2.5 h-2.5 rounded-full bg-zinc-950"></span>
      </div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });
  };

  return (
    <div className="flex-1 glass-panel rounded-2xl overflow-hidden border border-white/5 relative h-full min-h-[300px]">
      <div className="absolute top-4 left-4 z-[1000] pointer-events-none flex flex-col space-y-2">
        <div className="glass-panel p-3 rounded-xl shadow-lg pointer-events-auto bg-zinc-950/80 border border-white/10 text-xs">
          <h4 className="font-bold text-white mb-1.5">Map Legend</h4>
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded bg-emerald-500 border border-emerald-400 inline-block" />
              <span className="text-zinc-300">Available Mechanic</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded bg-orange-500 border border-orange-400 inline-block" />
              <span className="text-zinc-300">Busy Fleet Vehicle</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 border border-red-400 inline-block animate-ping" />
              <span className="text-zinc-300">Emergency Call Ticket</span>
            </div>
          </div>
        </div>
      </div>

      <MapContainer
        center={mapCenter}
        zoom={mapZoom}
        className="w-full h-full"
        zoomControl={true}
      >
        <TileLayer
          url={
            isLightMode
              ? "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
              : "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          }
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        
        <MapController center={mapCenter} zoom={mapZoom} />

        {requests
          .filter((r) => r.status !== 'completed' && r.status !== 'cancelled')
          .map((req) => (
            <Marker
              key={req.id}
              position={[req.latitude, req.longitude]}
              icon={createRequestMarkerIcon(req.priority)}
              eventHandlers={{
                click: () => {
                  onSelectRequest(req.id, req.latitude, req.longitude);
                },
              }}
            >
              <Popup>
                <div className="text-xs p-1 text-zinc-200">
                  <div className="flex justify-between items-center font-bold mb-1">
                    <span className="text-brand-400">CALL {req.id}</span>
                    <span>{req.priority.toUpperCase()}</span>
                  </div>
                  <div className="font-semibold">{req.customerName}</div>
                  <div className="text-zinc-400">{req.issueType} • {req.vehicleModel}</div>
                  <div className="text-zinc-400 mt-1">{req.address}</div>
                  <button
                    onClick={() => onSelectRequest(req.id, req.latitude, req.longitude)}
                    className="mt-2 w-full py-1 bg-brand-500 hover:bg-brand-600 text-black font-bold rounded text-[9px] transition-colors"
                  >
                    Dispatch Options
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}

        {mechanics
          .filter((m) => m.status !== 'offline')
          .map((mech) => {
            const nameParts = mech.name.split(' ');
            const initials = nameParts.length > 1 ? nameParts[0][0] + nameParts[1][0] : nameParts[0][0];
            return (
              <Marker
                key={mech.id}
                position={[mech.latitude, mech.longitude]}
                icon={createMechanicMarkerIcon(mech.status, initials)}
              >
                <Popup>
                  <div className="text-xs p-1 text-zinc-200">
                    <div className="flex items-center space-x-2 font-bold mb-1">
                      <img src={mech.avatar} className="w-6 h-6 rounded-md object-cover" alt="" />
                      <span className="text-white">{mech.name}</span>
                    </div>
                    <div className="text-zinc-400">{mech.vehicleType} ({mech.vehiclePlate})</div>
                    <div className="text-zinc-400 mt-0.5">Rating: {mech.rating} ★</div>
                    <div className="mt-1">
                      Status: <span className={mech.status === 'available' ? 'text-emerald-400 font-semibold' : 'text-orange-400 font-semibold'}>
                        {mech.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
      </MapContainer>
    </div>
  );
};
