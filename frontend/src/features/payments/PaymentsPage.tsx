import React, { useState } from 'react';
import { useRoadHeroStore } from '../../store/useRoadHeroStore';
import { Badge } from '../../components/ui/PremiumComponents';
import { 
  DollarSign, TrendingUp, ShieldCheck, ShieldAlert, Search, 
  Download, CreditCard, ChevronRight, FileText, ArrowUpRight 
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const PaymentsPage: React.FC = () => {
  const transactions = useRoadHeroStore((state) => state.transactions);
  const requests = useRoadHeroStore((state) => state.requests);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Compute metrics
  const successfulTxns = transactions.filter(t => t.status === 'successful');
  const failedTxns = transactions.filter(t => t.status === 'failed');
  const pendingTxns = transactions.filter(t => t.status === 'pending');

  const grossRevenue = successfulTxns.reduce((sum, t) => sum + t.amount, 0) + 18940; // mock offset
  const failedCount = failedTxns.length + 8;
  const successRate = ((successfulTxns.length / (transactions.length || 1)) * 100).toFixed(1);

  // Filter transactions
  const filteredTransactions = transactions.filter((txn) => {
    const matchesSearch = 
      txn.customerName.toLowerCase().includes(search.toLowerCase()) ||
      txn.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
      txn.id.toLowerCase().includes(search.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || txn.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Recharts billing volume
  const billingChartData = [
    { week: 'W20', revenue: 2400 },
    { week: 'W21', revenue: 3100 },
    { week: 'W22', revenue: 2800 },
    { week: 'W23', revenue: 4200 },
    { week: 'W24', revenue: 3800 },
    { week: 'W25', revenue: 5100 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Financial Operations (Payments)</h1>
        <p className="text-xs text-zinc-400 mt-1">Audit merchant transactions, invoices, and revenue projections.</p>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-zinc-500">Gross Billings (MTD)</span>
            <DollarSign className="w-5 h-5 text-brand-400" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">₹{grossRevenue}</h3>
            <p className="text-[10px] text-emerald-400 mt-1 font-medium">+15.8% vs last month</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-zinc-500">Transaction Success Rate</span>
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">{successRate}%</h3>
            <p className="text-[10px] text-zinc-500 mt-1">Stripe Gateway Core</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-zinc-500">Failed Payments</span>
            <ShieldAlert className="w-5 h-5 text-red-400" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">{failedCount} Failed</h3>
            <p className="text-[10px] text-red-400 mt-1 font-medium">Retry schedule: 24h</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-xs font-semibold text-zinc-500">Outstanding Invoices</span>
            <FileText className="w-5 h-5 text-yellow-500" />
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-extrabold text-white">₹{pendingTxns.reduce((sum, t) => sum + t.amount, 0) + 480}</h3>
            <p className="text-[10px] text-zinc-500 mt-1">Pending client settlement</p>
          </div>
        </div>
      </div>

      {/* Grid: Chart & Invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Billing Velocity Chart */}
        <div className="glass-panel p-5 rounded-2xl lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Revenue Collection Trend</h2>
              <p className="text-[11px] text-zinc-500">Weekly billing volume aggregated across Kolhapur command</p>
            </div>
            <span className="text-[10px] text-zinc-400 flex items-center font-bold">
              <TrendingUp className="w-3.5 h-3.5 mr-1 text-emerald-400" />
              6-Week velocity
            </span>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={billingChartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenueBilling" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.01)" vertical={false} />
                <XAxis dataKey="week" stroke="#52525b" fontSize={10} tickLine={false} />
                <YAxis stroke="#52525b" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'rgba(15, 15, 18, 0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="revenue" name="Revenue (₹)" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenueBilling)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Invoice Tracker */}
        <div className="glass-panel p-5 rounded-2xl">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Merchant Integrations</h2>
          <p className="text-[11px] text-zinc-500 mb-4">Core payment gateway connections status.</p>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center p-2.5 bg-zinc-900/60 border border-white/5 rounded-xl text-xs">
              <div className="flex items-center space-x-2">
                <CreditCard className="w-4 h-4 text-brand-400" />
                <span className="font-bold text-white">Stripe Gateway</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold">OPERATIONAL</span>
            </div>
            <div className="flex justify-between items-center p-2.5 bg-zinc-900/60 border border-white/5 rounded-xl text-xs">
              <div className="flex items-center space-x-2">
                <CreditCard className="w-4 h-4 text-blue-400" />
                <span className="font-bold text-white">PayPal API</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold">OPERATIONAL</span>
            </div>
            <div className="flex justify-between items-center p-2.5 bg-zinc-900/60 border border-white/5 rounded-xl text-xs">
              <div className="flex items-center space-x-2">
                <CreditCard className="w-4 h-4 text-purple-400" />
                <span className="font-bold text-white">Apple Pay</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold">OPERATIONAL</span>
            </div>
          </div>
        </div>

      </div>

      {/* Transactions Register List */}
      <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
        <div className="p-4 bg-zinc-950/40 border-b border-white/5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by customer name, invoice code..."
              className="w-full pl-9 pr-4 py-1.5 bg-zinc-900 border border-white/5 rounded-xl text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-500/50"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex space-x-2">
            {['all', 'successful', 'pending', 'failed'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 rounded-xl text-[10px] font-bold transition-all uppercase ${
                  statusFilter === st
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25'
                    : 'bg-zinc-900/60 text-zinc-400 hover:text-white border border-transparent'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-zinc-950/20 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">
                <th className="px-6 py-3.5">Invoice Number</th>
                <th className="px-6 py-3.5">Customer Account</th>
                <th className="px-6 py-3.5">Payment Method</th>
                <th className="px-6 py-3.5">Transaction Date</th>
                <th className="px-6 py-3.5">Settlement Cost</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-xs text-zinc-500">
                    No transactions matched search constraints.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((txn) => (
                  <tr
                    key={txn.id}
                    className="text-xs text-zinc-300 hover:bg-white/[0.01] transition-colors"
                  >
                    <td className="px-6 py-4 font-bold font-mono text-white">
                      {txn.invoiceNumber}
                    </td>
                    <td className="px-6 py-4 font-semibold text-zinc-200">{txn.customerName}</td>
                    <td className="px-6 py-4 text-zinc-400 flex items-center space-x-1.5 pt-4.5">
                      <CreditCard className="w-3.5 h-3.5 text-zinc-650" />
                      <span>{txn.paymentMethod}</span>
                    </td>
                    <td className="px-6 py-4 text-zinc-400">
                      {new Date(txn.date).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                    </td>
                    <td className="px-6 py-4 font-extrabold text-white">₹{txn.amount}</td>
                    <td className="px-6 py-4">
                      <Badge variant={txn.status === 'successful' ? 'completed' : txn.status === 'pending' ? 'pending' : 'failed'}>
                        {txn.status.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        className="p-1 hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-white"
                        title="Download Invoice PDF"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
