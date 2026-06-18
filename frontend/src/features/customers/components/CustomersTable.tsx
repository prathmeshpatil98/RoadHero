import React from 'react';
import { Calendar, ChevronRight } from 'lucide-react';
import { Badge } from '../../../components/ui/PremiumComponents';
import { Customer } from '../../../types';

interface CustomersTableProps {
  filteredCustomers: Customer[];
  onSelectCustomer: (id: string) => void;
}

export const CustomersTable: React.FC<CustomersTableProps> = ({ filteredCustomers, onSelectCustomer }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/5 bg-zinc-950/20 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">
            <th className="px-6 py-3.5">Customer</th>
            <th className="px-6 py-3.5">Contact</th>
            <th className="px-6 py-3.5">Total Rescues</th>
            <th className="px-6 py-3.5">Average Satisfaction</th>
            <th className="px-6 py-3.5">Account Value</th>
            <th className="px-6 py-3.5">Status</th>
            <th className="px-6 py-3.5"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {filteredCustomers.length === 0 ? (
            <tr>
              <td colSpan={7} className="text-center py-10 text-xs text-zinc-500">
                No customer accounts matching query.
              </td>
            </tr>
          ) : (
            filteredCustomers.map((cust) => (
              <tr
                key={cust.id}
                onClick={() => onSelectCustomer(cust.id)}
                className="text-xs text-zinc-300 hover:bg-white/[0.01] transition-colors cursor-pointer group"
              >
                <td className="px-6 py-4.5 flex items-center space-x-3.5">
                  <img src={cust.avatar} className="w-9 h-9 rounded-xl object-cover border border-white/10" alt="" />
                  <div>
                    <div className="font-bold text-white group-hover:text-brand-400 transition-all">{cust.name}</div>
                    <div className="text-[10px] text-zinc-500 flex items-center mt-0.5">
                      <Calendar className="w-3.5 h-3.5 text-zinc-650 mr-1" />
                      Joined {new Date(cust.activeSince).toLocaleDateString([], { month: 'short', year: 'numeric' })}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4.5 text-zinc-400">
                  <div>{cust.email}</div>
                  <div className="text-[10px] text-zinc-500 font-mono mt-0.5">{cust.phone}</div>
                </td>
                <td className="px-6 py-4.5 font-bold text-zinc-200">{cust.serviceCount} rescues</td>
                <td className="px-6 py-4.5 font-semibold text-zinc-200">⭐ {cust.averageSatisfaction.toFixed(1)}</td>
                <td className="px-6 py-4.5 font-extrabold text-white">₹{cust.lifetimeValue}</td>
                <td className="px-6 py-4.5">
                  <Badge variant={cust.status === 'active' ? 'available' : cust.status === 'churn_risk' ? 'busy' : 'offline'}>
                    {cust.status.replace('_', ' ').toUpperCase()}
                  </Badge>
                </td>
                <td className="px-6 py-4.5 text-right">
                  <ChevronRight className="w-4.5 h-4.5 text-zinc-650 group-hover:text-zinc-350 transition-colors" />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
