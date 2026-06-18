import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Phone, Car, MapPin, Info, Send, CheckCircle } from 'lucide-react';
import { Badge } from '../../../components/ui/PremiumComponents';
import { Mechanic, EmergencyRequest } from '../../../types';

interface RequestDetailDrawerProps {
  selectedRequestId: string | null;
  selectedRequest: EmergencyRequest | undefined;
  assignedMech: Mechanic | undefined;
  onClose: () => void;
  onUpdateStatus: (id: string, status: EmergencyRequest['status']) => void;
  onCancel: (id: string) => void;
}

export const RequestDetailDrawer: React.FC<RequestDetailDrawerProps> = ({
  selectedRequestId,
  selectedRequest,
  assignedMech,
  onClose,
  onUpdateStatus,
  onCancel,
}) => {
  if (!selectedRequestId || !selectedRequest) return null;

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
        
        {/* Drawer Container */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-zinc-950 border-l border-white/5 z-50 flex flex-col justify-between overflow-hidden shadow-2xl"
        >
          {/* Drawer Header */}
          <div className="p-5 bg-zinc-900 border-b border-white/5 flex justify-between items-center">
            <div>
              <span className="text-[10px] font-bold text-zinc-500 font-mono">TICKET telemetry log</span>
              <h2 className="text-md font-bold text-white mt-0.5">
                Request Details {selectedRequest.id}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-zinc-800 rounded-lg border border-white/5 text-zinc-400 hover:text-white"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Drawer Content Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
            
            {/* Visual Status Grid */}
            <div className="grid grid-cols-2 gap-4 bg-zinc-900/40 p-4 border border-white/5 rounded-2xl">
              <div>
                <span className="text-[10px] text-zinc-500 uppercase font-bold">Severity</span>
                <div className="mt-1">
                  <Badge variant={selectedRequest.priority}>{selectedRequest.priority.toUpperCase()}</Badge>
                </div>
              </div>
              <div>
                <span className="text-[10px] text-zinc-500 uppercase font-bold">Progress Status</span>
                <div className="mt-1">
                  <Badge variant={selectedRequest.status}>{selectedRequest.status.replace('_', ' ').toUpperCase()}</Badge>
                </div>
              </div>
            </div>

            {/* Customer Details */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Customer intelligence</h3>
              <div className="glass-panel p-4 rounded-xl border border-white/5 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-500 flex items-center">
                    <User className="w-3.5 h-3.5 mr-1.5" /> Name
                  </span>
                  <span className="font-bold text-white">{selectedRequest.customerName}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-500 flex items-center">
                    <Phone className="w-3.5 h-3.5 mr-1.5" /> Contact
                  </span>
                  <span className="font-medium text-zinc-300">{selectedRequest.customerPhone}</span>
                </div>
              </div>
            </div>

            {/* Vehicle Specs */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Stranded Vehicle Specs</h3>
              <div className="glass-panel p-4 rounded-xl border border-white/5 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-500 flex items-center">
                    <Car className="w-3.5 h-3.5 mr-1.5" /> Model
                  </span>
                  <span className="font-bold text-white">{selectedRequest.vehicleModel}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-500">License Plate</span>
                  <span className="font-bold text-brand-400 font-mono">{selectedRequest.vehiclePlate}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-500">Color Variant</span>
                  <span className="font-medium text-zinc-300">{selectedRequest.vehicleColor}</span>
                </div>
              </div>
            </div>

            {/* Dispatch Details */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Dispatch Coordination</h3>
              <div className="glass-panel p-4 rounded-xl border border-white/5 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-500 flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1.5" /> Address
                  </span>
                  <span className="font-medium text-zinc-200 text-right truncate max-w-xs">{selectedRequest.address}</span>
                </div>
                {assignedMech ? (
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500">Assigned Mechanic</span>
                    <span className="font-bold text-white">{assignedMech.name} ({assignedMech.vehiclePlate})</span>
                  </div>
                ) : (
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500">Responder Assigned</span>
                    <span className="text-yellow-500 font-semibold flex items-center">
                      <Info className="w-3.5 h-3.5 mr-1" /> Unassigned
                    </span>
                  </div>
                )}
                {selectedRequest.etaMinutes && (
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500">Estimated Proximity ETA</span>
                    <span className="font-bold text-brand-400">{selectedRequest.etaMinutes} mins</span>
                  </div>
                )}
              </div>
            </div>

            {/* Incident Notes */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Incident Log Notes</h3>
              <div className="bg-zinc-900 border border-white/5 p-4 rounded-xl text-xs text-zinc-400 italic">
                "{selectedRequest.notes}"
              </div>
            </div>

            {/* Financial Summary */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Financial Summary</h3>
              <div className="glass-panel p-4 rounded-xl border border-white/5 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-500">Base Dispatch Rate</span>
                  <span className="text-zinc-300">₹1200.00</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-500">Service Line Surcharge</span>
                  <span className="text-zinc-300">₹{(selectedRequest.cost - 1200).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-xs pt-2 border-t border-white/5">
                  <span className="text-zinc-400 font-bold">Total Invoice Due</span>
                  <span className="text-white font-extrabold">₹{selectedRequest.cost}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-500">Billing Status</span>
                  <Badge variant={selectedRequest.paymentStatus === 'paid' ? 'paid' : 'unpaid'}>
                    {selectedRequest.paymentStatus.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Drawer Actions */}
          <div className="p-4 bg-zinc-900 border-t border-white/5 flex space-x-3 text-xs">
            {selectedRequest.status === 'pending' && (
              <a
                href={`/live-ops?id=${selectedRequest.id}`}
                className="flex-1 py-2 bg-brand-500 hover:bg-brand-600 text-black text-center font-bold rounded-xl transition-all text-xs flex items-center justify-center space-x-1.5 shadow-brand-glow"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Open Live Dispatch Panel</span>
              </a>
            )}
            
            {selectedRequest.status === 'dispatched' && (
              <button
                onClick={() => onUpdateStatus(selectedRequest.id, 'in_progress')}
                className="flex-1 py-2 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl transition-all text-xs"
              >
                Set as In Progress
              </button>
            )}

            {selectedRequest.status === 'in_progress' && (
              <button
                onClick={() => onUpdateStatus(selectedRequest.id, 'completed')}
                className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-600 text-black font-bold rounded-xl transition-all text-xs flex items-center justify-center"
              >
                <CheckCircle className="w-3.5 h-3.5 mr-1" />
                Resolve Rescue Call
              </button>
            )}

            {(selectedRequest.status === 'pending' || selectedRequest.status === 'dispatched' || selectedRequest.status === 'in_progress') && (
              <button
                onClick={() => {
                  onCancel(selectedRequest.id);
                  onClose();
                }}
                className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-all text-xs border border-red-500/15"
              >
                Cancel Call
              </button>
            )}
          </div>

        </motion.div>
      </>
    </AnimatePresence>
  );
};
