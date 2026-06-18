import React, { useState, useEffect } from 'react';
import { useRoadHeroStore } from '../../store/useRoadHeroStore';
import { Download } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { RequestsFilterPanel } from './components/RequestsFilterPanel';
import { RequestsTable } from './components/RequestsTable';
import { RequestDetailDrawer } from './components/RequestDetailDrawer';

export const RequestsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const requests = useRoadHeroStore((state) => state.requests);
  const mechanics = useRoadHeroStore((state) => state.mechanics);
  const updateRequestStatus = useRoadHeroStore((state) => state.updateRequestStatus);
  const cancelRequest = useRoadHeroStore((state) => state.cancelRequest);

  // Filter States
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortField, setSortField] = useState<'createdAt' | 'cost'>('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);

  // Open ticket if ID passed in URL query
  useEffect(() => {
    const queryId = searchParams.get('id');
    if (queryId) {
      setSelectedRequestId(queryId);
    }
  }, [searchParams]);

  // Handle Sort Toggle
  const handleSort = (field: 'createdAt' | 'cost') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  // Filter and Sort Requests
  const processedRequests = requests
    .filter((req) => {
      const matchesSearch = 
        req.customerName.toLowerCase().includes(search.toLowerCase()) ||
        req.id.toLowerCase().includes(search.toLowerCase()) ||
        req.vehicleModel.toLowerCase().includes(search.toLowerCase()) ||
        req.address.toLowerCase().includes(search.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || req.status === statusFilter;
      const matchesPriority = priorityFilter === 'all' || req.priority === priorityFilter;
      
      return matchesSearch && matchesStatus && matchesPriority;
    })
    .sort((a, b) => {
      let comparison = 0;
      if (sortField === 'createdAt') {
        comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      } else if (sortField === 'cost') {
        comparison = a.cost - b.cost;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

  // Export as CSV
  const handleExport = () => {
    const headers = ['Request ID', 'Customer', 'Phone', 'Vehicle', 'Plate', 'Issue', 'Priority', 'Status', 'Cost', 'Address', 'Created At'];
    const rows = processedRequests.map(req => [
      req.id,
      req.customerName,
      req.customerPhone,
      req.vehicleModel,
      req.vehiclePlate,
      req.issueType,
      req.priority,
      req.status,
      `$${req.cost}`,
      req.address,
      req.createdAt
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `roadhero_requests_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const selectedRequest = requests.find((r) => r.id === selectedRequestId);
  const assignedMech = selectedRequest 
    ? mechanics.find((m) => m.id === selectedRequest.assignedMechanicId) 
    : null;

  return (
    <div className="space-y-6 relative">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Emergency Requests Ledger</h1>
          <p className="text-xs text-zinc-400 mt-1">Audit, monitor, and override active rescue tickets.</p>
        </div>
        <button
          onClick={handleExport}
          className="px-4 py-2 bg-zinc-900 border border-white/5 text-zinc-300 hover:text-white rounded-xl flex items-center space-x-2 transition-all text-xs font-semibold"
        >
          <Download className="w-4 h-4" />
          <span>Export Ledger (CSV)</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <RequestsFilterPanel
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        priorityFilter={priorityFilter}
        onPriorityFilterChange={setPriorityFilter}
      />

      {/* Main Table Panel */}
      <RequestsTable
        processedRequests={processedRequests}
        selectedRequestId={selectedRequestId}
        onSelectRequest={setSelectedRequestId}
        onSort={handleSort}
      />

      {/* Slide Out Details Drawer Overlay */}
      <RequestDetailDrawer
        selectedRequestId={selectedRequestId}
        selectedRequest={selectedRequest}
        assignedMech={assignedMech || undefined}
        onClose={() => setSelectedRequestId(null)}
        onUpdateStatus={updateRequestStatus}
        onCancel={cancelRequest}
      />
    </div>
  );
};
