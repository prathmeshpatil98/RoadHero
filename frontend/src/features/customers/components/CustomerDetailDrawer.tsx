import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, Calendar, Clock } from 'lucide-react';
import { Badge } from '../../../components/ui/PremiumComponents';
import { Customer, EmergencyRequest } from '../../../types';

interface CustomerDetailDrawerProps {
  selectedCustomerId: string | null;
  selectedCustomer: Customer | undefined;
  customerRequests: EmergencyRequest[];
  onClose: () => void;
}

export const CustomerDetailDrawer: React.FC<CustomerDetailDrawerProps> = ({
  selectedCustomerId,
  selectedCustomer,
  customerRequests,
  onClose,
}) => {
  if (!selectedCustomerId || !selectedCustomer) return null;

  return (
    <AnimatePresence>
      <>
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black z-40"
        />

        {/* Drawer */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-zinc-950 border-l border-white/5 z-50 flex flex-col justify-between overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="p-5 bg-zinc-900 border-b border-white/5 flex justify-between items-center">
            <div>
              <span className="text-[10px] font-bold text-zinc-500 uppercase">Customer intelligence profile</span>
              <h2 className="text-md font-bold text-white mt-0.5">Account Details</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-zinc-800 rounded-lg border border-white/5 text-zinc-400 hover:text-white"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
            
            {/* Profile Widget */}
            <div className="flex items-center space-x-4 p-4 bg-zinc-900/50 rounded-2xl border border-white/5">
              <img src={selectedCustomer.avatar} className="w-14 h-14 rounded-2xl object-cover border border-white/10" alt="" />
              <div>
                <h3 className="text-md font-bold text-white">{selectedCustomer.name}</h3>
                <Badge variant={selectedCustomer.status === 'active' ? 'available' : selectedCustomer.status === 'churn_risk' ? 'busy' : 'offline'}>
                  {selectedCustomer.status.toUpperCase()}
                </Badge>
              </div>
            </div>

            {/* Contact metadata */}
            <div className="glass-panel p-4 rounded-xl border border-white/5 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-500 flex items-center">
                  <Mail className="w-3.5 h-3.5 mr-1.5" /> Email
                </span>
                <span className="font-medium text-zinc-200">{selectedCustomer.email}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-500 flex items-center">
                  <Phone className="w-3.5 h-3.5 mr-1.5" /> Phone
                </span>
                <span className="font-semibold text-zinc-200">{selectedCustomer.phone}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-500 flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1.5" /> Client Since
                </span>
                <span className="font-medium text-zinc-300">
                  {new Date(selectedCustomer.activeSince).toLocaleDateString([], { dateStyle: 'medium' })}
                </span>
              </div>
            </div>

            {/* CRM Value metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-panel p-4 rounded-xl border border-white/5 text-center">
                <div className="text-[10px] text-zinc-500 font-bold">LIFETIME VALUE</div>
                <div className="text-lg font-extrabold text-white mt-1">₹{selectedCustomer.lifetimeValue}</div>
              </div>
              <div className="glass-panel p-4 rounded-xl border border-white/5 text-center">
                <div className="text-[10px] text-zinc-500 font-bold">RESCUE TICKETS</div>
                <div className="text-lg font-extrabold text-white mt-1">{selectedCustomer.serviceCount}</div>
              </div>
            </div>

            {/* Service History timeline logs */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Dispatch Service Logs</h3>
              {customerRequests.length === 0 ? (
                <p className="text-xs text-zinc-500 italic">No historic call logs are recorded for this account.</p>
              ) : (
                <div className="space-y-3 font-medium text-zinc-300">
                  {customerRequests.map((req) => (
                    <div key={req.id} className="bg-zinc-900 border border-white/5 p-3 rounded-xl space-y-2 relative text-xs">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-white font-mono">TICKET #{req.id}</span>
                        <Badge variant={req.status}>{req.status.toUpperCase()}</Badge>
                      </div>
                      
                      <div className="text-zinc-400 leading-relaxed font-semibold">
                        {req.issueType} on {req.vehicleModel} • <span className="font-bold text-zinc-200">₹{req.cost}</span>
                      </div>

                      <p className="text-zinc-500 italic leading-snug">
                        "{req.notes}"
                      </p>

                      <div className="flex justify-between items-center text-[10px] text-zinc-650 pt-1.5 border-t border-white/5">
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {new Date(req.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                        </span>
                        {req.completedAt && (
                          <span>Resolved</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </motion.div>
      </>
    </AnimatePresence>
  );
};
