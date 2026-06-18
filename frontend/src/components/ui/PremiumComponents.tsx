import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, RefreshCw, AlertTriangle } from 'lucide-react';

// Status and Priority Badge colors mapped to premium dark palette
export const Badge: React.FC<{
  variant: 'critical' | 'high' | 'medium' | 'low' | 'pending' | 'dispatched' | 'in_progress' | 'completed' | 'cancelled' | 'paid' | 'unpaid' | 'failed' | 'available' | 'busy' | 'offline';
  className?: string;
  children: React.ReactNode;
}> = ({ variant, children, className = '' }) => {
  const styles = {
    critical: 'bg-brand-critical/10 text-brand-critical border-brand-critical/20',
    high: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    medium: 'bg-brand-primary/10 text-brand-primary border-brand-primary/20',
    low: 'bg-brand-info/10 text-brand-info border-brand-info/20',
    pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    dispatched: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    in_progress: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    completed: 'bg-brand-success/10 text-brand-success border-brand-success/20',
    cancelled: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
    paid: 'bg-brand-success/10 text-brand-success border-brand-success/20',
    unpaid: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    failed: 'bg-brand-critical/10 text-brand-critical border-brand-critical/20',
    available: 'bg-brand-success/10 text-brand-success border-brand-success/20',
    busy: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    offline: 'bg-zinc-700/10 text-zinc-500 border-zinc-700/20',
  };

  const dots = {
    critical: 'bg-brand-critical pulse-glow-critical',
    high: 'bg-orange-400',
    medium: 'bg-brand-primary',
    low: 'bg-brand-info',
    pending: 'bg-yellow-400',
    dispatched: 'bg-purple-400',
    in_progress: 'bg-blue-400',
    completed: 'bg-brand-success pulse-glow-success',
    cancelled: 'bg-zinc-400',
    paid: 'bg-brand-success',
    unpaid: 'bg-yellow-400',
    failed: 'bg-brand-critical',
    available: 'bg-brand-success pulse-glow-success',
    busy: 'bg-orange-400',
    offline: 'bg-zinc-550',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wider border ${styles[variant]} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${dots[variant]}`} />
      {children}
    </span>
  );
};

// Determinstic sparkline generator for KPI cards
const getSparklineDataPoints = (title: string, isPositive: boolean) => {
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = title.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  const points = [];
  const count = 9;
  for (let i = 0; i < count; i++) {
    // Generate wave that feels techy and natural
    const val = Math.abs(Math.sin(hash + i) * 15) + (isPositive ? i * 1.8 : (count - i) * 1.2);
    points.push(val);
  }
  
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  
  return points.map((p, idx) => {
    const x = (idx / (count - 1)) * 100;
    const y = 26 - ((p - min) / range) * 22; // Fit in 30px height, pad top/bottom
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
};

// Metric Card with subtle hover effects and mini-trend graphs
export const MetricCard: React.FC<{
  title: string;
  value: string | number;
  trend?: {
    value: number | string;
    isPositive: boolean;
    label?: string;
  };
  icon: React.ReactNode;
  subtitle?: string;
  loading?: boolean;
}> = ({ title, value, trend, icon, subtitle, loading }) => {
  if (loading) {
    return <SkeletonLoader className="h-32" />;
  }

  const isPositiveTrend = trend ? trend.isPositive : true;
  const sparklinePoints = getSparklineDataPoints(title, isPositiveTrend);
  const sparklinePointsArr = sparklinePoints.split(' ');
  const lastPoint = sparklinePointsArr[sparklinePointsArr.length - 1].split(',');
  const lastY = lastPoint[1] ? parseFloat(lastPoint[1]) : 15;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="glass-card p-5 rounded-xl relative overflow-hidden flex flex-col justify-between h-full group border-t-brand-primary/10"
    >
      <div className="absolute top-0 right-0 w-20 h-20 bg-brand-primary/2 rounded-full blur-2xl pointer-events-none group-hover:bg-brand-primary/4 transition-colors" />
      
      <div>
        <div className="flex justify-between items-center">
          <span className="text-[9px] uppercase font-bold text-zinc-500 tracking-wider">{title}</span>
          <span className="text-[8px] font-mono font-bold text-zinc-650 tracking-wider uppercase group-hover:text-brand-primary/40 transition-colors">[ FEED_OK ]</span>
        </div>
        
        <div className="mt-4 flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold tracking-tight text-white telemetry-num">{value}</h3>
            {subtitle && (
              <p className="text-[10px] text-zinc-500 mt-1 font-medium leading-none">{subtitle}</p>
            )}
          </div>
          <div className="w-9 h-9 bg-zinc-900 border border-white/5 rounded-full text-brand-primary group-hover:border-brand-primary/10 group-hover:text-brand-primary flex items-center justify-center shadow-glass-sm transition-all">
            {icon}
          </div>
        </div>
      </div>

      {trend && (
        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <span className={`inline-flex items-center text-xs font-bold ${trend.isPositive ? 'text-brand-success' : 'text-brand-critical'}`}>
              {trend.isPositive ? <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> : <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />}
              {trend.value}
            </span>
            <span className="text-[10px] text-zinc-500 font-medium">{trend.label || 'vs last week'}</span>
          </div>

          {/* Real SVG Mini Sparkline */}
          <div className="h-6 w-20 opacity-60 group-hover:opacity-90 transition-opacity">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 100 30">
              <defs>
                <linearGradient id={`grad-${title.replace(/\s+/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={trend.isPositive ? 'var(--brand-success)' : 'var(--brand-critical)'} stopOpacity="0.2" />
                  <stop offset="100%" stopColor={trend.isPositive ? 'var(--brand-success)' : 'var(--brand-critical)'} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d={`M 0,30 L ${sparklinePoints} L 100,30 Z`}
                fill={`url(#grad-${title.replace(/\s+/g, '')})`}
              />
              <path
                d={`M ${sparklinePoints}`}
                fill="none"
                stroke={trend.isPositive ? 'var(--brand-success)' : 'var(--brand-critical)'}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="100"
                cy={lastY}
                r="1.5"
                fill={trend.isPositive ? 'var(--brand-success)' : 'var(--brand-critical)'}
                className={trend.isPositive ? "animate-pulse" : ""}
              />
            </svg>
          </div>
        </div>
      )}
    </motion.div>
  );
};

// Skeletons for responsive dashboards
export const SkeletonLoader: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`animate-pulse bg-zinc-900/60 border border-white/5 rounded-xl ${className}`}>
      <div className="h-full w-full bg-gradient-to-r from-transparent via-white/[0.02] to-transparent bg-[length:200%_100%] animate-[shimmer_1.5s_infinite]" />
    </div>
  );
};

// Premium empty state
export const EmptyState: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}> = ({ icon, title, description, action }) => {
  return (
    <div className="glass-card py-16 px-6 rounded-xl flex flex-col items-center justify-center text-center">
      <div className="p-3.5 bg-zinc-900 rounded-full border border-white/5 text-zinc-500 mb-4 animate-pulse">
        {icon}
      </div>
      <h3 className="text-sm font-bold text-zinc-200 uppercase tracking-wider">{title}</h3>
      <p className="text-xs text-zinc-500 max-w-xs mt-1.5 leading-relaxed">{description}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="mt-6 px-4 py-2 bg-brand-primary hover:bg-brand-primary/90 text-black font-extrabold rounded-xl transition-all shadow-brand-glow hover:shadow-brand-glow/1.5 text-xs uppercase tracking-wider"
        >
          {action.label}
        </button>
      )}
    </div>
  );
};

// Beautiful error state with reload option
export const ErrorState: React.FC<{
  message?: string;
  onRetry?: () => void;
}> = ({ message = 'An error occurred while loading this section.', onRetry }) => {
  return (
    <div className="glass-card py-12 px-6 rounded-xl flex flex-col items-center justify-center text-center border-brand-critical/20 bg-brand-critical/[0.01]">
      <AlertTriangle className="w-9 h-9 text-brand-critical mb-3" />
      <h3 className="text-sm font-bold text-brand-critical uppercase tracking-wider">Telemetry Diagnostic Error</h3>
      <p className="text-xs text-zinc-500 max-w-sm mt-1.5 leading-relaxed">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-5 inline-flex items-center px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-white/5 rounded-xl transition-all text-xs font-bold uppercase tracking-wider"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
          Re-Initialize
        </button>
      )}
    </div>
  );
};
