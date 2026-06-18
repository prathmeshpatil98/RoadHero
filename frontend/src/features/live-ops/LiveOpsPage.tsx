import React, { useState } from 'react';
import { useRoadHeroStore } from '../../store/useRoadHeroStore';
import { LiveOperationsMap } from './components/LiveOperationsMap';
import { DispatchSidebar } from './components/DispatchSidebar';

export const LiveOpsPage: React.FC = () => {
  const requests = useRoadHeroStore((state) => state.requests);
  const mechanics = useRoadHeroStore((state) => state.mechanics);
  const dispatchMechanic = useRoadHeroStore((state) => state.dispatchMechanic);
  const updateRequestStatus = useRoadHeroStore((state) => state.updateRequestStatus);
  const cancelRequest = useRoadHeroStore((state) => state.cancelRequest);

  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([16.7050, 74.2433]);
  const [mapZoom, setMapZoom] = useState(13);

  const handleSelectRequest = (reqId: string, lat: number, lng: number) => {
    setSelectedRequest(reqId);
    setMapCenter([lat, lng]);
    setMapZoom(14);
  };

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col lg:flex-row gap-6">
      {/* Dispatch Panel Sidebar */}
      <DispatchSidebar
        requests={requests}
        mechanics={mechanics}
        selectedRequest={selectedRequest}
        onSelectRequest={handleSelectRequest}
        onCloseDetails={() => setSelectedRequest(null)}
        onDispatchMechanic={dispatchMechanic}
        onUpdateRequestStatus={updateRequestStatus}
        onCancelRequest={cancelRequest}
      />

      {/* Map Area */}
      <LiveOperationsMap
        requests={requests}
        mechanics={mechanics}
        mapCenter={mapCenter}
        mapZoom={mapZoom}
        onSelectRequest={handleSelectRequest}
      />
    </div>
  );
};
