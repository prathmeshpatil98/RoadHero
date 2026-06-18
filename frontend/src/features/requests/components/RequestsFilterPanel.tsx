import React from 'react';
import { Search, Filter } from 'lucide-react';

interface RequestsFilterPanelProps {
  search: string;
  onSearchChange: (val: string) => void;
  statusFilter: string;
  onStatusFilterChange: (val: string) => void;
  priorityFilter: string;
  onPriorityFilterChange: (val: string) => void;
}

export const RequestsFilterPanel: React.FC<RequestsFilterPanelProps> = ({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 glass-panel rounded-2xl border border-white/5">
      <div className="relative md:col-span-2">
        <Search className="w-4.5 h-4.5 text-zinc-500 absolute left-3.5 top-3" />
        <input
          type="text"
          placeholder="Search by customer name, plate, ticket ID..."
          className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-white/5 rounded-xl text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-500/50"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Status Filter */}
      <div className="flex items-center space-x-2">
        <Filter className="w-4 h-4 text-zinc-500 flex-shrink-0" />
        <select
          className="w-full py-2 px-3 bg-zinc-900 border border-white/5 rounded-xl text-xs text-zinc-300 focus:outline-none focus:border-brand-500/50"
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="dispatched">Dispatched</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Priority Filter */}
      <div className="flex items-center space-x-2">
        <Filter className="w-4 h-4 text-zinc-500 flex-shrink-0" />
        <select
          className="w-full py-2 px-3 bg-zinc-900 border border-white/5 rounded-xl text-xs text-zinc-300 focus:outline-none focus:border-brand-500/50"
          value={priorityFilter}
          onChange={(e) => onPriorityFilterChange(e.target.value)}
        >
          <option value="all">All Priorities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
    </div>
  );
};
