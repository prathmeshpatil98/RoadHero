import React from 'react';
import { useRoadHeroStore } from '../../store/useRoadHeroStore';
import { Badge } from '../../components/ui/PremiumComponents';
import { 
  Brain, TrendingUp, Sparkles, AlertTriangle, Check, 
  Clock, ShieldAlert, ArrowUpRight, Award, Compass 
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const AIInsightsPage: React.FC = () => {
  const recommendations = useRoadHeroStore((state) => state.recommendations);
  const applyRecommendation = useRoadHeroStore((state) => state.applyRecommendation);
  const dismissRecommendation = useRoadHeroStore((state) => state.dismissRecommendation);

  // Demand forecast by hour (SF region prediction)
  const forecastData = [
    { hour: '08:00', actual: 4, predicted: 5 },
    { hour: '10:00', actual: 8, predicted: 9 },
    { hour: '12:00', actual: 12, predicted: 14 },
    { hour: '14:00', actual: 15, predicted: 18 },
    { hour: '16:00', actual: 21, predicted: 24 }, // Peak
    { hour: '18:00', actual: 19, predicted: 22 }, // Peak
    { hour: '20:00', actual: 10, predicted: 12 },
    { hour: '22:00', actual: 5, predicted: 6 },
  ];

  const activeRecs = recommendations.filter(r => r.status === 'active');
  const appliedRecs = recommendations.filter(r => r.status === 'applied');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center">
            <Brain className="w-6 h-6 text-brand-400 mr-2" />
            AI Co-Pilot & Forecasts
          </h1>
          <p className="text-xs text-zinc-400 mt-1">Machine learning projections, demand forecasts, and dispatcher suggestions.</p>
        </div>
        
        {/* Model Accuracy status */}
        <div className="flex items-center space-x-1.5 bg-brand-500/10 border border-brand-500/25 px-3 py-1.5 rounded-xl text-xs font-bold text-brand-400">
          <Sparkles className="w-4 h-4 text-brand-400" />
          <span>Model Accuracy: 94.6%</span>
        </div>
      </div>

      {/* Forecasting Telemetry graph */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Projections Graph */}
        <div className="glass-panel p-5 rounded-2xl lg:col-span-2 relative overflow-hidden">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Predictive Demand Curve</h2>
              <p className="text-[11px] text-zinc-500">Predicted breakdown requests vs actual calls</p>
            </div>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.01)" vertical={false} />
                <XAxis dataKey="hour" stroke="#52525b" fontSize={10} tickLine={false} />
                <YAxis stroke="#52525b" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'rgba(15, 15, 18, 0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="predicted" name="Predicted Calls" stroke="#fbbf24" strokeWidth={2.5} fillOpacity={1} fill="url(#colorPredicted)" />
                <Area type="monotone" dataKey="actual" name="Actual Calls" stroke="#3b82f6" strokeWidth={1.5} fillOpacity={1} fill="url(#colorActual)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Peak hour diagnostics */}
        <div className="glass-panel p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Estimated Peak Hours</h2>
            <p className="text-[11px] text-zinc-500 mb-4">ML identified breakdown surge windows.</p>
            
            <div className="space-y-2.5">
              <div className="flex justify-between items-center p-2 bg-zinc-900 border border-white/5 rounded-xl text-xs">
                <span className="text-zinc-400">4:00 PM - 6:00 PM</span>
                <span className="font-extrabold text-red-400">High Risk (Surge)</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-zinc-900 border border-white/5 rounded-xl text-xs">
                <span className="text-zinc-400">8:00 AM - 9:30 AM</span>
                <span className="font-semibold text-yellow-500">Medium Risk</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-zinc-900 border border-white/5 rounded-xl text-xs">
                <span className="text-zinc-400">12:00 PM - 1:30 PM</span>
                <span className="text-zinc-500">Low Risk</span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-3 mt-4 text-[10px] text-zinc-500 leading-snug">
            💡 Protip: Dispatchers can reduce response delays by redeploying available tow-trucks to freeway ramps 15 minutes before the surge peak starts.
          </div>
        </div>

      </div>

      {/* AI Recommendations Action feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Active recommendations feed */}
        <div className="glass-panel p-5 rounded-2xl lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Active Co-Pilot Recommendations</h2>
              <p className="text-[11px] text-zinc-500">Click to apply optimizations to the system configuration</p>
            </div>
            <Badge variant="pending">{activeRecs.length} Active</Badge>
          </div>

          <div className="space-y-3">
            {activeRecs.length === 0 ? (
              <div className="py-8 text-center text-xs text-zinc-500">
                All recommendations applied or dismissed.
              </div>
            ) : (
              activeRecs.map((rec) => (
                <div key={rec.id} className="p-4 bg-zinc-900/60 border border-white/5 rounded-2xl space-y-3 text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="p-1 bg-brand-500/10 text-brand-400 rounded border border-brand-500/25">
                        {rec.type.toUpperCase()}
                      </span>
                      <h4 className="font-bold text-white truncate">{rec.title}</h4>
                    </div>
                    <p className="text-zinc-400 leading-relaxed font-medium">
                      {rec.description}
                    </p>
                    <div className="text-[10px] text-zinc-500 flex items-center">
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-400 mr-1" />
                      Impact: <span className="text-emerald-400 font-bold ml-0.5">{rec.impact}</span>
                      <span className="mx-2 text-zinc-700">|</span>
                      Confidence: <span className="text-zinc-300 font-bold">{rec.confidence}%</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2 flex-shrink-0">
                    <button
                      onClick={() => applyRecommendation(rec.id)}
                      className="px-3.5 py-1.5 bg-brand-500 hover:bg-brand-600 text-black font-extrabold rounded-xl transition-all shadow-brand-glow text-[10px] flex items-center"
                    >
                      <Check className="w-3.5 h-3.5 mr-1" />
                      Apply
                    </button>
                    <button
                      onClick={() => dismissRecommendation(rec.id)}
                      className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-750 text-zinc-400 hover:text-white rounded-xl text-[10px] font-semibold border border-white/5"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Applied History */}
        <div className="glass-panel p-5 rounded-2xl">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Applied Strategy Logs</h2>
          
          <div className="space-y-3">
            {appliedRecs.length === 0 ? (
              <p className="text-xs text-zinc-650 italic">No recommendations applied in this shift yet.</p>
            ) : (
              appliedRecs.map((rec) => (
                <div key={rec.id} className="p-3 bg-emerald-500/[0.01] border border-emerald-500/10 rounded-xl text-xs relative">
                  <div className="flex justify-between items-center font-bold text-emerald-400">
                    <span className="truncate">{rec.title}</span>
                    <Check className="w-4 h-4 flex-shrink-0" />
                  </div>
                  <p className="text-[10px] text-zinc-500 mt-1">{rec.impact}</p>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
