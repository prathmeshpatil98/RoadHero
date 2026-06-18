import React from 'react';
import { ArrowUpDown, ChevronRight } from 'lucide-react';
import { Badge } from '../../../components/ui/PremiumComponents';
import { EmergencyRequest } from '../../../types';

interface RequestsTableProps {
  processedRequests: EmergencyRequest[];
  selectedRequestId: string | null;
  onSelectRequest: (id: string) => void;
  onSort: (field: 'createdAt' | 'cost') => void;
}

export const RequestsTable: React.FC<RequestsTableProps> = ({
  processedRequests,
  selectedRequestId,
  onSelectRequest,
  onSort,
}) => {
  return (
    <div className="glass-panel rounded-2xl overflow-hidden border border-white/5">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-zinc-950/40 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">
              <th className="px-6 py-4">Request ID</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Vehicle Details</th>
              <th className="px-6 py-4">Issue</th>
              <th className="px-6 py-4">Priority</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 cursor-pointer" onClick={() => onSort('cost')}>
                <div className="flex items-center space-x-1">
                  <span>Cost</span>
                  <ArrowUpDown className="w-3.5 h-3.5" />
                </div>
              </th>
              <th className="px-6 py-4 cursor-pointer" onClick={() => onSort('createdAt')}>
                <div className="flex items-center space-x-1">
                  <span>Reported Time</span>
                  <ArrowUpDown className="w-3.5 h-3.5" />
                </div>
              </th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {processedRequests.length === 0 ? (
              <tr>
                <td colSpan={9} className="text-center py-12 text-sm text-zinc-500">
                  No matching requests found in the ledger.
                </td>
              </tr>
            ) : (
              processedRequests.map((req) => (
                <tr
                  key={req.id}
                  onClick={() => onSelectRequest(req.id)}
                  className={`text-xs text-zinc-300 hover:bg-white/[0.01] transition-colors cursor-pointer group ${
                    selectedRequestId === req.id ? 'bg-white/[0.02]' : ''
                  }`}
                >
                  <td className="px-6 py-4.5 font-bold font-mono text-white group-hover:text-brand-400 transition-colors">
                    #{req.id}
                  </td>
                  <td className="px-6 py-4.5 font-semibold text-white">{req.customerName}</td>
                  <td className="px-6 py-4.5 text-zinc-400">
                    <div>{req.vehicleModel}</div>
                    <div className="text-[10px] text-zinc-500 font-mono">{req.vehiclePlate}</div>
                  </td>
                  <td className="px-6 py-4.5 font-medium">{req.issueType}</td>
                  <td className="px-6 py-4.5">
                    <Badge variant={req.priority}>{req.priority.toUpperCase()}</Badge>
                  </td>
                  <td className="px-6 py-4.5">
                    <Badge variant={req.status}>{req.status.replace('_', ' ').toUpperCase()}</Badge>
                  </td>
                  <td className="px-6 py-4.5 font-bold text-white">₹{req.cost}</td>
                  <td className="px-6 py-4.5 text-zinc-400">
                    {new Date(req.createdAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                  </td>
                  <td className="px-6 py-4.5 text-right">
                    <ChevronRight className="w-4.5 h-4.5 text-zinc-650 group-hover:text-zinc-300 group-hover:translate-x-0.5 transition-all" />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
