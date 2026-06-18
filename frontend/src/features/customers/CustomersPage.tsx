import React, { useState } from 'react';
import { useRoadHeroStore } from '../../store/useRoadHeroStore';
import { CustomersTable } from './components/CustomersTable';
import { CustomerDetailDrawer } from './components/CustomerDetailDrawer';
import { Search, Users, DollarSign, Heart, AlertTriangle } from 'lucide-react';

export const CustomersPage: React.FC = () => {
  const customers = useRoadHeroStore((state) => state.customers);
  const requests = useRoadHeroStore((state) => state.requests);

  const [search, setSearch] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);

  // Filter customers list
  const filteredCustomers = customers.filter((cust) => {
    return cust.name.toLowerCase().includes(search.toLowerCase()) ||
           cust.email.toLowerCase().includes(search.toLowerCase()) ||
           cust.phone.toLowerCase().includes(search.toLowerCase());
  });

  const selectedCustomer = customers.find(c => c.id === selectedCustomerId);
  
  // Get service requests history for the selected customer
  const customerRequests = selectedCustomer 
    ? requests.filter(r => r.customerName.toLowerCase() === selectedCustomer.name.toLowerCase())
    : [];

  // General metrics
  const totalBase = customers.length + 1284;
  const avgLtv = (customers.reduce((sum, c) => sum + c.lifetimeValue, 0) / customers.length).toFixed(0);
  const satisfactionRate = 96.4;

  return (
    <div className="space-y-6 relative">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Customer Intelligence Dashboard</h1>
        <p className="text-xs text-zinc-400 mt-1">Manage accounts, audit service frequency, and inspect value metrics.</p>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-zinc-500">Enterprise Accounts</span>
            <Users className="w-5 h-5 text-brand-400" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">{totalBase}</h3>
            <p className="text-[10px] text-emerald-400 mt-1 font-medium">+12 accounts this week</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-zinc-500">Average Lifetime Value</span>
            <DollarSign className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">${avgLtv}</h3>
            <p className="text-[10px] text-zinc-500 mt-1">Direct contracts & pay-per-tow</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-zinc-500">NPS Rating Index</span>
            <Heart className="w-5 h-5 text-red-400" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">{satisfactionRate}%</h3>
            <p className="text-[10px] text-emerald-400 mt-1 font-medium">Excellent rating ratio</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-zinc-500">Churn Risk Flag</span>
            <AlertTriangle className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">
              {customers.filter(c => c.status === 'churn_risk').length} Accounts
            </h3>
            <p className="text-[10px] text-zinc-500 mt-1">Requires service outreach</p>
          </div>
        </div>
      </div>

      {/* Customer search and Table Grid */}
      <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
        <div className="p-4 bg-zinc-950/40 border-b border-white/5">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by customer name, email address, phone..."
              className="w-full pl-9 pr-4 py-1.5 bg-zinc-900 border border-white/5 rounded-xl text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-500/50"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <CustomersTable
          filteredCustomers={filteredCustomers}
          onSelectCustomer={setSelectedCustomerId}
        />
      </div>

      {/* Customer Detail Drawer Overlay */}
      <CustomerDetailDrawer
        selectedCustomerId={selectedCustomerId}
        selectedCustomer={selectedCustomer}
        customerRequests={customerRequests}
        onClose={() => setSelectedCustomerId(null)}
      />
    </div>
  );
};
