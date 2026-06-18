import React from 'react';
import { MetricCard } from '../../../components/ui/PremiumComponents';
import { ShieldAlert, Activity, Users, DollarSign, Star, Clock } from 'lucide-react';
import { Mechanic, EmergencyRequest } from '../../../types';

interface DashboardKpiGridProps {
  requests: EmergencyRequest[];
  mechanics: Mechanic[];
}

export const DashboardKpiGrid: React.FC<DashboardKpiGridProps> = ({ requests, mechanics }) => {
  const totalRequests = requests.length + 142;
  const activeRescues = requests.filter(r => r.status === 'dispatched' || r.status === 'in_progress').length;
  const availableMechanics = mechanics.filter(m => m.status === 'available').length;
  const busyMechanics = mechanics.filter(m => m.status === 'busy').length;
  const offlineMechanics = mechanics.filter(m => m.status === 'offline').length;
  
  const todayRevenue = requests
    .filter(r => r.status === 'completed' && r.paymentStatus === 'paid')
    .reduce((sum, r) => sum + r.cost, 0) + 1250;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
      <MetricCard
        title="Total Requests"
        value={totalRequests}
        trend={{ value: '+14%', isPositive: true, label: 'vs last week' }}
        icon={<ShieldAlert className="w-4.5 h-4.5 text-brand-primary" />}
      />
      <MetricCard
        title="Active Rescues"
        value={activeRescues}
        trend={{ value: '+2 live', isPositive: true, label: 'in dispatch queue' }}
        icon={<Activity className="w-4.5 h-4.5 text-brand-critical animate-pulse" />}
      />
      <MetricCard
        title="Available Fleet"
        value={`${availableMechanics} / ${mechanics.length}`}
        subtitle={`${busyMechanics} Active, ${offlineMechanics} Offline`}
        icon={<Users className="w-4.5 h-4.5 text-brand-info" />}
      />
      <MetricCard
        title="Revenue Today"
        value={`₹${todayRevenue}`}
        trend={{ value: '+28%', isPositive: true, label: 'vs yesterday' }}
        icon={<DollarSign className="w-4.5 h-4.5 text-brand-success" />}
      />
      <MetricCard
        title="Customer CSAT"
        value="4.8 / 5"
        trend={{ value: '98%', isPositive: true, label: 'satisfaction' }}
        icon={<Star className="w-4.5 h-4.5 text-brand-primary fill-brand-primary/20" />}
      />
      <MetricCard
        title="Avg Response Time"
        value="14.5 min"
        trend={{ value: '-8.5%', isPositive: true, label: 'faster dispatch' }}
        icon={<Clock className="w-4.5 h-4.5 text-brand-info" />}
      />
    </div>
  );
};
