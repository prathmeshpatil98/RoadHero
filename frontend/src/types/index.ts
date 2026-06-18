export interface Mechanic {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  status: 'available' | 'busy' | 'offline';
  rating: number;
  reviewsCount: number;
  latitude: number;
  longitude: number;
  vehicleType: string;
  vehiclePlate: string;
  todayRevenue: number;
  lifetimeRescues: number;
  satisfactionRate: number;
  utilizationPercent: number;
}

export interface EmergencyRequest {
  id: string;
  customerName: string;
  customerPhone: string;
  vehicleModel: string;
  vehiclePlate: string;
  vehicleColor: string;
  issueType: 'Flat Tire' | 'Engine Failure' | 'Battery Dead' | 'Fuel Delivery' | 'Lockout' | 'Towing' | 'Accident';
  priority: 'critical' | 'high' | 'medium' | 'low';
  status: 'pending' | 'dispatched' | 'in_progress' | 'completed' | 'cancelled';
  latitude: number;
  longitude: number;
  address: string;
  assignedMechanicId: string | null;
  etaMinutes: number | null;
  cost: number;
  paymentStatus: 'paid' | 'pending' | 'failed';
  createdAt: string;
  completedAt: string | null;
  notes: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  lifetimeValue: number;
  serviceCount: number;
  averageSatisfaction: number;
  activeSince: string;
  status: 'active' | 'churn_risk' | 'inactive';
}

export interface Transaction {
  id: string;
  requestId: string;
  customerName: string;
  amount: number;
  status: 'successful' | 'pending' | 'failed';
  date: string;
  paymentMethod: string;
  invoiceNumber: string;
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  comment: string;
  date: string;
  requestId: string;
}

export interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  impact: string;
  type: 'dispatch' | 'pricing' | 'staffing' | 'maintenance';
  status: 'active' | 'applied' | 'dismissed';
  confidence: number;
}

export interface Report {
  id: string;
  name: string;
  type: 'revenue' | 'operations' | 'mechanics' | 'customers' | 'reviews';
  format: 'pdf' | 'xlsx' | 'csv';
  generatedAt: string;
  fileSize: string;
  scheduledInterval: 'daily' | 'weekly' | 'monthly' | null;
}
