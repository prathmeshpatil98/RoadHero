import { create } from 'zustand';
import { Mechanic, EmergencyRequest, Customer, Transaction, Review, AIRecommendation, Report } from '../types';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
}

interface RoadHeroState {
  mechanics: Mechanic[];
  requests: EmergencyRequest[];
  customers: Customer[];
  transactions: Transaction[];
  reviews: Review[];
  recommendations: AIRecommendation[];
  reports: Report[];
  notifications: NotificationItem[];
  
  // Actions
  dispatchMechanic: (requestId: string, mechanicId: string) => void;
  updateRequestStatus: (requestId: string, status: EmergencyRequest['status']) => void;
  cancelRequest: (requestId: string) => void;
  createRequest: (request: Omit<EmergencyRequest, 'id' | 'createdAt' | 'status' | 'assignedMechanicId' | 'etaMinutes' | 'completedAt' | 'paymentStatus'>) => void;
  applyRecommendation: (recommendationId: string) => void;
  dismissRecommendation: (recommendationId: string) => void;
  addReport: (name: string, type: Report['type'], format: Report['format'], scheduledInterval: Report['scheduledInterval']) => void;
  deleteReport: (id: string) => void;
  addNotification: (title: string, message: string, type: NotificationItem['type']) => void;
  markNotificationAsRead: (id: string) => void;
  clearAllNotifications: () => void;
}

// Initial mock data centered around Kolhapur, Maharashtra coordinates
const initialMechanics: Mechanic[] = [
  {
    id: 'mech-1',
    name: 'Amit Patil',
    email: 'amit.patil@roadhero.co.in',
    phone: '+91 98230 12049',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    status: 'available',
    rating: 4.9,
    reviewsCount: 124,
    latitude: 16.6975,
    longitude: 74.2425, // Rajarampuri
    vehicleType: 'Tata Nexon EV flatbed',
    vehiclePlate: 'MH-09-RH-1001',
    todayRevenue: 3200,
    lifetimeRescues: 940,
    satisfactionRate: 98,
    utilizationPercent: 78
  },
  {
    id: 'mech-2',
    name: 'Rajesh Chavan',
    email: 'rajesh.chavan@roadhero.co.in',
    phone: '+91 98199 30498',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    status: 'busy',
    rating: 4.7,
    reviewsCount: 98,
    latitude: 16.7135,
    longitude: 74.2580, // Shahu Market Yard
    vehicleType: 'Mahindra XUV700 Service Van',
    vehiclePlate: 'MH-09-RH-1002',
    todayRevenue: 5100,
    lifetimeRescues: 712,
    satisfactionRate: 95,
    utilizationPercent: 92
  },
  {
    id: 'mech-3',
    name: 'Vikram Shinde',
    email: 'vikram.shinde@roadhero.co.in',
    phone: '+91 98760 83129',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    status: 'available',
    rating: 4.95,
    reviewsCount: 146,
    latitude: 16.7090,
    longitude: 74.2460, // Tarabai Park
    vehicleType: 'Toyota Fortuner Heavy Crane',
    vehiclePlate: 'MH-09-RH-1003',
    todayRevenue: 2400,
    lifetimeRescues: 1205,
    satisfactionRate: 99,
    utilizationPercent: 65
  },
  {
    id: 'mech-4',
    name: 'Pooja Deshmukh',
    email: 'pooja.deshmukh@roadhero.co.in',
    phone: '+91 98920 72210',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    status: 'offline',
    rating: 4.8,
    reviewsCount: 84,
    latitude: 16.6912,
    longitude: 74.2185, // Rankala Lake
    vehicleType: 'Maruti Swift Rescue Car',
    vehiclePlate: 'MH-09-RH-1004',
    todayRevenue: 0,
    lifetimeRescues: 490,
    satisfactionRate: 96,
    utilizationPercent: 0
  },
  {
    id: 'mech-5',
    name: 'Arjun Jadhav',
    email: 'arjun.jadhav@roadhero.co.in',
    phone: '+91 98210 29188',
    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    status: 'available',
    rating: 4.6,
    reviewsCount: 110,
    latitude: 16.7042,
    longitude: 74.2515, // Kawala Naka
    vehicleType: 'Ola S1 Pro Assist Scooter',
    vehiclePlate: 'MH-09-RH-1005',
    todayRevenue: 1500,
    lifetimeRescues: 832,
    satisfactionRate: 92,
    utilizationPercent: 42
  },
  {
    id: 'mech-6',
    name: 'Sanjay Kulkarni',
    email: 'sanjay.kulkarni@roadhero.co.in',
    phone: '+91 98330 43177',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    status: 'busy',
    rating: 4.92,
    reviewsCount: 158,
    latitude: 16.7210,
    longitude: 74.2690, // Gandhinagar Road
    vehicleType: 'Hyundai Creta flatbed',
    vehiclePlate: 'MH-09-RH-1006',
    todayRevenue: 4800,
    lifetimeRescues: 1350,
    satisfactionRate: 98,
    utilizationPercent: 88
  }
];

const initialRequests: EmergencyRequest[] = [
  {
    id: 'req-101',
    customerName: 'Rahul Kamble',
    customerPhone: '+91 98900 89021',
    vehicleModel: 'Tata Nexon EV',
    vehiclePlate: 'MH-09-RH-1001',
    vehicleColor: 'Solid Black',
    issueType: 'Flat Tire',
    priority: 'high',
    status: 'dispatched',
    latitude: 16.6944,
    longitude: 74.2238, // Mahalaxmi Temple
    address: 'Mahalaxmi Temple (East Gate Parking, Kolhapur)',
    assignedMechanicId: 'mech-2',
    etaMinutes: 12,
    cost: 2500,
    paymentStatus: 'pending',
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    completedAt: null,
    notes: 'Stuck in traffic. Has no spare tire. Requires flatbed towing assist.'
  },
  {
    id: 'req-102',
    customerName: 'Anjali Joshi',
    customerPhone: '+91 98211 43189',
    vehicleModel: 'Mahindra XUV700',
    vehiclePlate: 'MH-09-RH-1002',
    vehicleColor: 'Oxford White',
    issueType: 'Battery Dead',
    priority: 'medium',
    status: 'pending',
    latitude: 16.7320,
    longitude: 74.2750, // Shiroli Naka
    address: 'Shiroli Naka (Near Pune-Bangalore Highway)',
    assignedMechanicId: null,
    etaMinutes: null,
    cost: 1500,
    paymentStatus: 'pending',
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    completedAt: null,
    notes: 'Engine won\'t crank. Left headlights on overnight. Parked on shoulder. Needs jump start.'
  },
  {
    id: 'req-103',
    customerName: 'Rohan More',
    customerPhone: '+91 98300 00719',
    vehicleModel: 'Toyota Fortuner',
    vehiclePlate: 'MH-09-RH-1003',
    vehicleColor: 'Matte Black',
    issueType: 'Engine Failure',
    priority: 'critical',
    status: 'in_progress',
    latitude: 16.6340,
    longitude: 74.2880, // Gokul Shirgaon MIDC
    address: 'Gokul Shirgaon MIDC (Opposite Steel Plant)',
    assignedMechanicId: 'mech-6',
    etaMinutes: 4,
    cost: 5000,
    paymentStatus: 'pending',
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    completedAt: null,
    notes: 'Engine smoking, possible cooling line rupture. Blocking factory gates. Critical priority.'
  },
  {
    id: 'req-104',
    customerName: 'Priya Yadav',
    customerPhone: '+91 98450 91130',
    vehicleModel: 'Maruti Suzuki Swift',
    vehiclePlate: 'MH-09-RH-1004',
    vehicleColor: 'Sarge Green',
    issueType: 'Lockout',
    priority: 'medium',
    status: 'completed',
    latitude: 16.6872,
    longitude: 74.2140, // Shalini Palace Road
    address: 'Shalini Palace Road (Rankala Lake Gate)',
    assignedMechanicId: 'mech-1',
    etaMinutes: null,
    cost: 1800,
    paymentStatus: 'paid',
    createdAt: new Date(Date.now() - 120 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
    notes: 'Keys locked in ignition. Door unlocked successfully.'
  },
  {
    id: 'req-105',
    customerName: 'Aditya Chavan',
    customerPhone: '+91 98111 46696',
    vehicleModel: 'Ola S1 Pro',
    vehiclePlate: 'MH-09-RH-1005',
    vehicleColor: 'Chrome Red',
    issueType: 'Fuel Delivery',
    priority: 'low',
    status: 'completed',
    latitude: 16.7042,
    longitude: 74.2515, // Kawala Naka Circle
    address: 'Kawala Naka Circle (Near Star Hotel)',
    assignedMechanicId: 'mech-3',
    etaMinutes: null,
    cost: 1200,
    paymentStatus: 'paid',
    createdAt: new Date(Date.now() - 240 * 60 * 1000).toISOString(),
    completedAt: new Date(Date.now() - 200 * 60 * 1000).toISOString(),
    notes: 'Battery completely dead. Emergency portable charger delivered.'
  },
  {
    id: 'req-106',
    customerName: 'Karan Shinde',
    customerPhone: '+91 98700 83393',
    vehicleModel: 'Hyundai Creta',
    vehiclePlate: 'MH-09-RH-1006',
    vehicleColor: 'Rallye Red',
    issueType: 'Towing',
    priority: 'critical',
    status: 'pending',
    latitude: 16.6975,
    longitude: 74.2425, // Rajarampuri
    address: 'Rajarampuri 2nd Lane (Opposite Janata Bazar)',
    assignedMechanicId: null,
    etaMinutes: null,
    cost: 3500,
    paymentStatus: 'pending',
    createdAt: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    completedAt: null,
    notes: 'Transmission breakdown, car locked in park gear. Needs crane-lift towing.'
  }
];

const initialCustomers: Customer[] = [
  {
    id: 'cust-1',
    name: 'Rahul Kamble',
    email: 'rahul.kamble@gmail.com',
    phone: '+91 98900 89021',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    lifetimeValue: 2400,
    serviceCount: 2,
    averageSatisfaction: 4.8,
    activeSince: '2025-09-15T10:00:00Z',
    status: 'active'
  },
  {
    id: 'cust-2',
    name: 'Anjali Joshi',
    email: 'anjali.joshi@yahoo.co.in',
    phone: '+91 98211 43189',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    lifetimeValue: 850,
    serviceCount: 1,
    averageSatisfaction: 4.0,
    activeSince: '2026-01-20T14:32:00Z',
    status: 'active'
  },
  {
    id: 'cust-3',
    name: 'Rohan More',
    email: 'rohan.more@outlook.com',
    phone: '+91 98300 00719',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    lifetimeValue: 12500,
    serviceCount: 5,
    averageSatisfaction: 5.0,
    activeSince: '2024-03-01T08:15:00Z',
    status: 'active'
  },
  {
    id: 'cust-4',
    name: 'Priya Yadav',
    email: 'priya.yadav@gmail.com',
    phone: '+91 98450 91130',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    lifetimeValue: 3800,
    serviceCount: 3,
    averageSatisfaction: 4.9,
    activeSince: '2024-11-12T16:40:00Z',
    status: 'active'
  },
  {
    id: 'cust-5',
    name: 'Aditya Chavan',
    email: 'aditya.chavan@yahoo.com',
    phone: '+91 98111 46696',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    lifetimeValue: 24500,
    serviceCount: 8,
    averageSatisfaction: 4.6,
    activeSince: '2023-08-10T12:00:00Z',
    status: 'active'
  },
  {
    id: 'cust-6',
    name: 'Karan Shinde',
    email: 'karan.shinde@gmail.com',
    phone: '+91 98700 83393',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    lifetimeValue: 1800,
    serviceCount: 1,
    averageSatisfaction: 5.0,
    activeSince: '2026-06-10T11:20:00Z',
    status: 'active'
  }
];

const initialTransactions: Transaction[] = [
  {
    id: 'txn-001',
    requestId: 'req-104',
    customerName: 'Priya Yadav',
    amount: 1800,
    status: 'successful',
    date: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
    paymentMethod: 'UPI (PhonePe)',
    invoiceNumber: 'INV-2026-004'
  },
  {
    id: 'txn-002',
    requestId: 'req-105',
    customerName: 'Aditya Chavan',
    amount: 1200,
    status: 'successful',
    date: new Date(Date.now() - 200 * 60 * 1000).toISOString(),
    paymentMethod: 'UPI (Google Pay)',
    invoiceNumber: 'INV-2026-005'
  },
  {
    id: 'txn-003',
    requestId: 'req-unknown',
    customerName: 'Sachin Patil',
    amount: 1500,
    status: 'failed',
    date: new Date(Date.now() - 360 * 60 * 1000).toISOString(),
    paymentMethod: 'UPI (Paytm)',
    invoiceNumber: 'INV-2026-003'
  },
  {
    id: 'txn-004',
    requestId: 'req-unknown-2',
    customerName: 'Vijay Deshmukh',
    amount: 3200,
    status: 'successful',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    paymentMethod: 'NetBanking',
    invoiceNumber: 'INV-2026-002'
  },
  {
    id: 'txn-005',
    requestId: 'req-unknown-3',
    customerName: 'Sanjay Chavan',
    amount: 850,
    status: 'successful',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    paymentMethod: 'UPI (PhonePe)',
    invoiceNumber: 'INV-2026-001'
  }
];

const initialReviews: Review[] = [
  {
    id: 'rev-1',
    customerName: 'Priya Yadav',
    rating: 5,
    sentiment: 'positive',
    comment: 'The mechanic Amit Patil arrived in under 15 minutes! Very professional, unlocked my Swift in seconds. Outstanding service!',
    date: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
    requestId: 'req-104'
  },
  {
    id: 'rev-2',
    customerName: 'Aditya Chavan',
    rating: 4,
    sentiment: 'positive',
    comment: 'Quick response and battery charge assist at Kawala Naka. Vikram Shinde was friendly and efficient.',
    date: new Date(Date.now() - 200 * 60 * 1000).toISOString(),
    requestId: 'req-105'
  },
  {
    id: 'rev-3',
    customerName: 'Abhishek Kulkarni',
    rating: 5,
    sentiment: 'positive',
    comment: 'Engine flooded near Shalini Palace. Vikram Shinde towed it straight to the shop. Smooth and high quality flatbed. Highly recommend!',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    requestId: 'req-unknown-4'
  },
  {
    id: 'rev-4',
    customerName: 'Milind Chavan',
    rating: 2,
    sentiment: 'negative',
    comment: 'Dispatcher was slow to update. Tow truck arrived 40 minutes late. The mechanic Rajesh Chavan was helpful, but the logistics wait made me very frustrated.',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    requestId: 'req-unknown-5'
  },
  {
    id: 'rev-5',
    customerName: 'Sunil Shinde',
    rating: 3,
    sentiment: 'neutral',
    comment: 'Service was fine, jump start solved the battery issue. Flat rate was fair, but the app GPS tracking was laggy and jumped around the map.',
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    requestId: 'req-unknown-6'
  }
];

const initialRecommendations: AIRecommendation[] = [
  {
    id: 'rec-1',
    title: 'Surge Dispatch Alert: Rajarampuri',
    description: 'Demand forecasting indicates a 35% rise in battery failure calls over the next 2 hours due to monsoon weather. Recommend redeploying 1 mechanic near Janata Bazar.',
    impact: '+15 min response speed',
    type: 'dispatch',
    status: 'active',
    confidence: 94
  },
  {
    id: 'rec-2',
    title: 'Dynamic Pricing Optimization',
    description: 'Towing request density is peaking along Pune-Bangalore Highway. Recommend implementing a +12% high-demand offset for non-subscription towing bookings.',
    impact: '+₹840 projected daily revenue',
    type: 'pricing',
    status: 'active',
    confidence: 88
  },
  {
    id: 'rec-3',
    title: 'Shift Overlap Extension',
    description: 'Historical data shows a 45% shortage in available flatbeds between 6:00 PM and 8:00 PM. Suggest scheduling Amit Patil for a 1-hour overtime window.',
    impact: 'Reduce dispatch queue backlog by 4 cases',
    type: 'staffing',
    status: 'active',
    confidence: 91
  },
  {
    id: 'rec-4',
    title: 'Preventative Maintenance Flag',
    description: 'Vehicle sensors for Rajesh Chavan\'s flatbed (Plate MH-09-RH-1002) report heavy transmission line temperatures. Recommend scheduling fluid flush within 48 hours.',
    impact: 'Prevent road breakdown downtime',
    type: 'maintenance',
    status: 'active',
    confidence: 97
  }
];

const initialReports: Report[] = [
  {
    id: 'rep-1',
    name: 'Q2 operational_efficiency_report',
    type: 'operations',
    format: 'pdf',
    generatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    fileSize: '4.2 MB',
    scheduledInterval: 'monthly'
  },
  {
    id: 'rep-2',
    name: 'revenue_daily_settlement_june_16',
    type: 'revenue',
    format: 'xlsx',
    generatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    fileSize: '780 KB',
    scheduledInterval: 'daily'
  },
  {
    id: 'rep-3',
    name: 'workforce_utilization_metrics_w24',
    type: 'mechanics',
    format: 'csv',
    generatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    fileSize: '1.4 MB',
    scheduledInterval: 'weekly'
  },
  {
    id: 'rep-4',
    name: 'customer_satisfaction_sentiment_deepdive',
    type: 'reviews',
    format: 'pdf',
    generatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    fileSize: '8.9 MB',
    scheduledInterval: null
  }
];

const initialNotifications: NotificationItem[] = [
  {
    id: 'not-1',
    title: 'New Emergency Call',
    message: 'Karan Shinde reported Towing needed at Rajarampuri.',
    type: 'error',
    timestamp: new Date(Date.now() - 8 * 60 * 1000).toISOString(),
    read: false
  },
  {
    id: 'not-2',
    title: 'Dispatch Accepted',
    message: 'Rajesh Chavan is en route to Rahul Kamble (Tata Nexon EV) with ETA 12 mins.',
    type: 'success',
    timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    read: false
  },
  {
    id: 'not-3',
    title: 'System Alert',
    message: 'Rajesh Chavan flatbed sensor temperature exceedance. See AI insights.',
    type: 'warning',
    timestamp: new Date(Date.now() - 40 * 60 * 1000).toISOString(),
    read: true
  }
];

export const useRoadHeroStore = create<RoadHeroState>((set) => ({
  mechanics: initialMechanics,
  requests: initialRequests,
  customers: initialCustomers,
  transactions: initialTransactions,
  reviews: initialReviews,
  recommendations: initialRecommendations,
  reports: initialReports,
  notifications: initialNotifications,

  // Actions
  dispatchMechanic: (requestId, mechanicId) => {
    set((state) => {
      // Find request and mechanic
      const updatedRequests = state.requests.map((req) => {
        if (req.id === requestId) {
          return {
            ...req,
            status: 'dispatched' as const,
            assignedMechanicId: mechanicId,
            etaMinutes: Math.floor(Math.random() * 15) + 5 // 5 to 20 mins random ETA
          };
        }
        return req;
      });

      const updatedMechanics = state.mechanics.map((mech) => {
        if (mech.id === mechanicId) {
          return { ...mech, status: 'busy' as const };
        }
        return mech;
      });

      const request = state.requests.find((r) => r.id === requestId);
      const mechanic = state.mechanics.find((m) => m.id === mechanicId);
      
      const newNotification: NotificationItem = {
        id: `not-${Date.now()}`,
        title: 'Mechanic Dispatched',
        message: `${mechanic?.name || 'Mechanic'} dispatched to ${request?.customerName || 'customer'} (${request?.issueType || 'assistance'}).`,
        type: 'success',
        timestamp: new Date().toISOString(),
        read: false
      };

      return {
        requests: updatedRequests,
        mechanics: updatedMechanics,
        notifications: [newNotification, ...state.notifications]
      };
    });
  },

  updateRequestStatus: (requestId, status) => {
    set((state) => {
      const request = state.requests.find((r) => r.id === requestId);
      if (!request) return {};

      const assignedMechId = request.assignedMechanicId;

      // Handle completions
      let updatedMechanics = [...state.mechanics];
      let updatedTransactions = [...state.transactions];
      let completedTime = null;
      let payStatus = request.paymentStatus;

      if (status === 'completed') {
        completedTime = new Date().toISOString();
        payStatus = 'paid';

        // Free up mechanic and add rewards
        if (assignedMechId) {
          updatedMechanics = state.mechanics.map((m) => {
            if (m.id === assignedMechId) {
              return {
                ...m,
                status: 'available' as const,
                todayRevenue: m.todayRevenue + request.cost,
                lifetimeRescues: m.lifetimeRescues + 1
              };
            }
            return m;
          });
        }

        // Add successful transaction
        const newTxn: Transaction = {
          id: `txn-${Date.now()}`,
          requestId: request.id,
          customerName: request.customerName,
          amount: request.cost,
          status: 'successful',
          date: completedTime,
          paymentMethod: 'Credit Card (Stripe)',
          invoiceNumber: `INV-2026-${Math.floor(Math.random() * 900) + 100}`
        };
        updatedTransactions = [newTxn, ...state.transactions];
      } else if (status === 'cancelled') {
        // Free up mechanic if they were busy
        if (assignedMechId) {
          updatedMechanics = state.mechanics.map((m) => {
            if (m.id === assignedMechId) {
              return { ...m, status: 'available' as const };
            }
            return m;
          });
        }
      }

      const updatedRequests = state.requests.map((req) => {
        if (req.id === requestId) {
          return {
            ...req,
            status,
            paymentStatus: payStatus,
            completedAt: completedTime,
            etaMinutes: status === 'completed' || status === 'cancelled' ? null : req.etaMinutes
          };
        }
        return req;
      });

      const statusTitles = {
        in_progress: 'Rescue In Progress',
        completed: 'Rescue Completed',
        cancelled: 'Rescue Cancelled',
        pending: 'Rescue Pending',
        dispatched: 'Mechanic Dispatched'
      };

      const newNotification: NotificationItem = {
        id: `not-${Date.now()}`,
        title: statusTitles[status] || 'Request Updated',
        message: `Operation for ${request.customerName} status updated to ${status}.`,
        type: status === 'completed' ? 'success' : status === 'cancelled' ? 'info' : 'info',
        timestamp: new Date().toISOString(),
        read: false
      };

      return {
        requests: updatedRequests,
        mechanics: updatedMechanics,
        transactions: updatedTransactions,
        notifications: [newNotification, ...state.notifications]
      };
    });
  },

  cancelRequest: (requestId) => {
    set((state) => {
      const request = state.requests.find((r) => r.id === requestId);
      if (!request) return {};

      const assignedMechId = request.assignedMechanicId;
      let updatedMechanics = [...state.mechanics];

      if (assignedMechId) {
        updatedMechanics = state.mechanics.map((m) => {
          if (m.id === assignedMechId) {
            return { ...m, status: 'available' as const };
          }
          return m;
        });
      }

      const updatedRequests = state.requests.map((req) => {
        if (req.id === requestId) {
          return {
            ...req,
            status: 'cancelled' as const,
            assignedMechanicId: null,
            etaMinutes: null
          };
        }
        return req;
      });

      const newNotification: NotificationItem = {
        id: `not-${Date.now()}`,
        title: 'Request Cancelled',
        message: `Emergency request ${requestId} for ${request.customerName} has been cancelled.`,
        type: 'warning',
        timestamp: new Date().toISOString(),
        read: false
      };

      return {
        requests: updatedRequests,
        mechanics: updatedMechanics,
        notifications: [newNotification, ...state.notifications]
      };
    });
  },

  createRequest: (requestData) => {
    set((state) => {
      const newId = `req-${Math.floor(Math.random() * 900) + 100}`;
      const newRequest: EmergencyRequest = {
        ...requestData,
        id: newId,
        status: 'pending',
        assignedMechanicId: null,
        etaMinutes: null,
        paymentStatus: 'pending',
        createdAt: new Date().toISOString(),
        completedAt: null
      };

      const newNotification: NotificationItem = {
        id: `not-${Date.now()}`,
        title: 'New Emergency Request',
        message: `${requestData.customerName} reported ${requestData.issueType} at ${requestData.address}.`,
        type: 'error',
        timestamp: new Date().toISOString(),
        read: false
      };

      // Check if customer exists, otherwise add one
      const customerExists = state.customers.some((c) => c.name.toLowerCase() === requestData.customerName.toLowerCase());
      let updatedCustomers = [...state.customers];
      
      if (!customerExists) {
        const newCustomer: Customer = {
          id: `cust-${Date.now()}`,
          name: requestData.customerName,
          email: `${requestData.customerName.toLowerCase().replace(' ', '.')}@roadhero-temp.com`,
          phone: requestData.customerPhone,
          avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 1000000)}?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80`,
          lifetimeValue: 0,
          serviceCount: 1,
          averageSatisfaction: 5.0,
          activeSince: new Date().toISOString(),
          status: 'active'
        };
        updatedCustomers = [newCustomer, ...state.customers];
      } else {
        updatedCustomers = state.customers.map((c) => {
          if (c.name.toLowerCase() === requestData.customerName.toLowerCase()) {
            return {
              ...c,
              serviceCount: c.serviceCount + 1
            };
          }
          return c;
        });
      }

      return {
        requests: [newRequest, ...state.requests],
        customers: updatedCustomers,
        notifications: [newNotification, ...state.notifications]
      };
    });
  },

  applyRecommendation: (recommendationId) => {
    set((state) => {
      const rec = state.recommendations.find((r) => r.id === recommendationId);
      
      const newNotification: NotificationItem = {
        id: `not-${Date.now()}`,
        title: 'AI Recommendation Applied',
        message: `Applied: "${rec?.title || 'Recommendation'}"`,
        type: 'success',
        timestamp: new Date().toISOString(),
        read: false
      };

      return {
        recommendations: state.recommendations.map((r) => {
          if (r.id === recommendationId) {
            return { ...r, status: 'applied' as const };
          }
          return r;
        }),
        notifications: [newNotification, ...state.notifications]
      };
    });
  },

  dismissRecommendation: (recommendationId) => {
    set((state) => ({
      recommendations: state.recommendations.map((r) => {
        if (r.id === recommendationId) {
          return { ...r, status: 'dismissed' as const };
        }
        return r;
      })
    }));
  },

  addReport: (name, type, format, scheduledInterval) => {
    set((state) => {
      const newReport: Report = {
        id: `rep-${Date.now()}`,
        name: name.toLowerCase().replace(/ /g, '_'),
        type,
        format,
        generatedAt: new Date().toISOString(),
        fileSize: `${(Math.random() * 5 + 0.2).toFixed(1)} MB`,
        scheduledInterval
      };

      const newNotification: NotificationItem = {
        id: `not-${Date.now()}`,
        title: 'Report Generated',
        message: `Report "${newReport.name}" has been compiled successfully.`,
        type: 'info',
        timestamp: new Date().toISOString(),
        read: false
      };

      return {
        reports: [newReport, ...state.reports],
        notifications: [newNotification, ...state.notifications]
      };
    });
  },

  deleteReport: (id) => {
    set((state) => ({
      reports: state.reports.filter((rep) => rep.id !== id)
    }));
  },

  addNotification: (title, message, type) => {
    set((state) => ({
      notifications: [
        {
          id: `not-${Date.now()}`,
          title,
          message,
          type,
          timestamp: new Date().toISOString(),
          read: false
        },
        ...state.notifications
      ]
    }));
  },

  markNotificationAsRead: (id) => {
    set((state) => ({
      notifications: state.notifications.map((n) => {
        if (n.id === id) {
          return { ...n, read: true };
        }
        return n;
      })
    }));
  },

  clearAllNotifications: () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true }))
    }));
  }
}));
