import React, { useState } from 'react';
import { useRoadHeroStore } from '../../store/useRoadHeroStore';
import { Badge } from '../../components/ui/PremiumComponents';
import { 
  FileText, Download, Calendar, Plus, Trash2, 
  Search, ShieldAlert, Sparkles, Filter, ChevronRight, CheckCircle2 
} from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const reports = useRoadHeroStore((state) => state.reports);
  const addReport = useRoadHeroStore((state) => state.addReport);
  const deleteReport = useRoadHeroStore((state) => state.deleteReport);

  // Form states for creating a scheduled report
  const [reportName, setReportName] = useState('');
  const [reportType, setReportType] = useState<'revenue' | 'operations' | 'mechanics' | 'customers' | 'reviews'>('operations');
  const [reportFormat, setReportFormat] = useState<'pdf' | 'xlsx' | 'csv'>('pdf');
  const [interval, setInterval] = useState<'daily' | 'weekly' | 'monthly' | 'none'>('weekly');
  const [successMsg, setSuccessMsg] = useState(false);

  // Handle report generation
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportName.trim()) return;

    const schedInterval = interval === 'none' ? null : interval;
    addReport(reportName, reportType, reportFormat, schedInterval);
    
    // Reset form
    setReportName('');
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Enterprise Reporting</h1>
        <p className="text-xs text-zinc-400 mt-1">Compile custom metrics spreadsheets, audit logistics logs, and automate scheduled delivery.</p>
      </div>

      {/* Grid: Create Report vs Scheduled list */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Create Report Form */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Compile Custom Report</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {/* Name */}
            <div className="space-y-1">
              <label className="text-zinc-500 uppercase font-bold text-[10px]">Report File Name</label>
              <input
                type="text"
                placeholder="e.g. June Operations Velocity"
                className="w-full px-3 py-2 bg-zinc-900 border border-white/5 rounded-xl text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-500/50"
                value={reportName}
                onChange={(e) => setReportName(e.target.value)}
                required
              />
            </div>

            {/* Type */}
            <div className="space-y-1">
              <label className="text-zinc-500 uppercase font-bold text-[10px]">Category Segment</label>
              <select
                className="w-full py-2 px-3 bg-zinc-900 border border-white/5 rounded-xl text-zinc-300 focus:outline-none focus:border-brand-500/50"
                value={reportType}
                onChange={(e) => setReportType(e.target.value as any)}
              >
                <option value="operations">Operations & Dispatch Delay</option>
                <option value="revenue">Financial Billings & Refunds</option>
                <option value="mechanics">Workforce Utilization & Performance</option>
                <option value="customers">Customer Lifetime Value (CRM)</option>
                <option value="reviews">Reputation NPS & Sentiments</option>
              </select>
            </div>

            {/* Format & Interval */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-zinc-500 uppercase font-bold text-[10px]">File Format</label>
                <select
                  className="w-full py-2 px-3 bg-zinc-900 border border-white/5 rounded-xl text-zinc-300 focus:outline-none focus:border-brand-500/50"
                  value={reportFormat}
                  onChange={(e) => setReportFormat(e.target.value as any)}
                >
                  <option value="pdf">PDF Document</option>
                  <option value="xlsx">Excel Sheet (XLSX)</option>
                  <option value="csv">CSV Flatfile</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-zinc-500 uppercase font-bold text-[10px]">Delivery Cron</label>
                <select
                  className="w-full py-2 px-3 bg-zinc-900 border border-white/5 rounded-xl text-zinc-300 focus:outline-none focus:border-brand-500/50"
                  value={interval}
                  onChange={(e) => setInterval(e.target.value as any)}
                >
                  <option value="none">One-off Generate</option>
                  <option value="daily">Daily Cron</option>
                  <option value="weekly">Weekly Cron</option>
                  <option value="monthly">Monthly Cron</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-2.5 bg-brand-500 hover:bg-brand-600 text-black font-extrabold rounded-xl transition-all shadow-brand-glow text-xs flex items-center justify-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Compile & Schedule</span>
            </button>

            {successMsg && (
              <div className="flex items-center space-x-1.5 text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 p-2 rounded-xl text-[10px]">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Report added successfully to the index ledger!</span>
              </div>
            )}
          </form>
        </div>

        {/* Scheduled Automated Reports List */}
        <div className="glass-panel p-5 rounded-2xl lg:col-span-2">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Scheduled cron reports</h2>
          
          <div className="space-y-3.5">
            {reports.filter(r => r.scheduledInterval !== null).length === 0 ? (
              <p className="text-xs text-zinc-500 italic py-6 text-center">No automated reports are scheduled in cron.</p>
            ) : (
              reports
                .filter((r) => r.scheduledInterval !== null)
                .map((rep) => (
                  <div key={rep.id} className="p-3 bg-zinc-900/60 border border-white/5 rounded-xl text-xs flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-zinc-800 border border-white/5 text-brand-400 rounded-lg">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-white font-mono">{rep.name}</div>
                        <div className="text-[10px] text-zinc-500 mt-0.5">
                          Format: <span className="font-bold text-zinc-400 uppercase">{rep.format}</span>
                          <span className="mx-1.5">|</span>
                          Category: <span className="font-bold text-zinc-400 uppercase">{rep.type}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <Badge variant="pending">
                        {rep.scheduledInterval?.toUpperCase()}
                      </Badge>
                      
                      <button
                        onClick={() => deleteReport(rep.id)}
                        className="p-1 hover:bg-red-500/10 hover:text-red-400 text-zinc-500 rounded-lg transition-colors"
                        title="Delete Schedule"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>

      </div>

      {/* Generated Reports History Log */}
      <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
        <div className="p-4 bg-zinc-950/40 border-b border-white/5">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">Historical Compilation Archive</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-zinc-950/20 text-zinc-500 text-[10px] uppercase font-bold tracking-wider">
                <th className="px-6 py-3.5">Report Filename</th>
                <th className="px-6 py-3.5">Segment Category</th>
                <th className="px-6 py-3.5">Format</th>
                <th className="px-6 py-3.5">Compiled At</th>
                <th className="px-6 py-3.5">File Size</th>
                <th className="px-6 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs text-zinc-300">
              {reports.map((rep) => (
                <tr key={rep.id} className="hover:bg-white/[0.01] transition-colors">
                  <td className="px-6 py-4 font-bold font-mono text-white flex items-center space-x-2 pt-5">
                    <FileText className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                    <span>{rep.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-zinc-400 uppercase">{rep.type}</span>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={rep.format === 'pdf' ? 'failed' : rep.format === 'xlsx' ? 'completed' : 'low'}>
                      {rep.format.toUpperCase()}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-zinc-400">
                    {new Date(rep.generatedAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                  </td>
                  <td className="px-6 py-4 font-semibold text-zinc-200">{rep.fileSize}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      className="p-1 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white"
                      title="Download Compiled File"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
