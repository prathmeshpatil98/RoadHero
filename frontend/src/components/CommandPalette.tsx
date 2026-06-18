import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Compass, ShieldAlert, Users, CreditCard, Brain, Settings, FileText, Star, Activity, User, Bell } from 'lucide-react';
import { useRoadHeroStore } from '../store/useRoadHeroStore';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const mechanics = useRoadHeroStore((state) => state.mechanics);
  const requests = useRoadHeroStore((state) => state.requests);

  // Toggle command palette via Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggle, here we just assume toggle trigger
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  // Command items definitions
  const pages = [
    { name: 'Dashboard Overview', path: '/', icon: <Compass className="w-4 h-4" /> },
    { name: 'Live Operations Center', path: '/live-ops', icon: <Activity className="w-4 h-4" /> },
    { name: 'Emergency Requests Table', path: '/requests', icon: <ShieldAlert className="w-4 h-4" /> },
    { name: 'Mechanics Workforce', path: '/mechanics', icon: <Users className="w-4 h-4" /> },
    { name: 'Customer Intelligence', path: '/customers', icon: <User className="w-4 h-4" /> },
    { name: 'Financial Operations (Payments)', path: '/payments', icon: <CreditCard className="w-4 h-4" /> },
    { name: 'Reputation Management (Reviews)', path: '/reviews', icon: <Star className="w-4 h-4" /> },
    { name: 'Executive Analytics Center', path: '/analytics', icon: <Compass className="w-4 h-4" /> },
    { name: 'AI Forecast & Insights', path: '/ai-insights', icon: <Brain className="w-4 h-4" /> },
    { name: 'Enterprise Reporting Module', path: '/reports', icon: <FileText className="w-4 h-4" /> },
    { name: 'System Settings', path: '/settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const filteredPages = pages.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  
  const filteredMechanics = mechanics
    .filter(m => m.name.toLowerCase().includes(search.toLowerCase()))
    .map(m => ({
      name: `Mechanic: ${m.name} (${m.status})`,
      action: () => navigate(`/mechanics?id=${m.id}`),
      icon: <Users className="w-4 h-4 text-brand-400" />
    }));

  const filteredRequests = requests
    .filter(r => r.customerName.toLowerCase().includes(search.toLowerCase()) || r.id.toLowerCase().includes(search.toLowerCase()))
    .map(r => ({
      name: `Request ${r.id}: ${r.customerName} - ${r.issueType}`,
      action: () => navigate(`/requests?id=${r.id}`),
      icon: <ShieldAlert className="w-4 h-4 text-red-400" />
    }));

  const items = [
    ...filteredPages.map(p => ({
      name: p.name,
      action: () => navigate(p.path),
      icon: p.icon
    })),
    ...filteredMechanics,
    ...filteredRequests
  ];

  // Keyboard navigation inside menu
  useEffect(() => {
    const handleNav = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % items.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + items.length) % items.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (items[selectedIndex]) {
          items[selectedIndex].action();
          onClose();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleNav);
    return () => window.removeEventListener('keydown', handleNav);
  }, [isOpen, selectedIndex, items, onClose]);

  // Reset selection index when search string changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.15 }}
          ref={containerRef}
          className="w-full max-w-xl glass-panel rounded-2xl overflow-hidden shadow-2xl"
        >
          {/* Search Input */}
          <div className="flex items-center px-4 py-3.5 border-b border-white/5 bg-zinc-900/50">
            <Search className="w-5 h-5 text-zinc-400 mr-3" />
            <input
              type="text"
              placeholder="Search command menu, mechanics, or active calls..."
              className="flex-1 bg-transparent border-0 text-zinc-100 placeholder-zinc-500 focus:ring-0 text-sm outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
            <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded border border-white/5 font-mono">ESC</span>
          </div>

          {/* Results List */}
          <div className="max-h-80 overflow-y-auto py-2">
            {items.length === 0 ? (
              <div className="py-8 text-center text-sm text-zinc-500">
                No commands or matching records found.
              </div>
            ) : (
              <div className="px-2">
                {items.map((item, index) => {
                  const isSelected = index === selectedIndex;
                  return (
                    <button
                      key={index}
                      onClick={() => {
                        item.action();
                        onClose();
                      }}
                      className={`w-full flex items-center px-3 py-2.5 rounded-xl text-left text-sm transition-all ${
                        isSelected 
                          ? 'bg-brand-500/10 text-white border border-brand-500/20' 
                          : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40 border border-transparent'
                      }`}
                    >
                      <span className={`mr-3 p-1.5 rounded-lg ${isSelected ? 'bg-brand-500/10 text-brand-400' : 'bg-zinc-800/60'}`}>
                        {item.icon}
                      </span>
                      <span className="flex-1 font-medium">{item.name}</span>
                      {isSelected && (
                        <span className="text-[10px] text-brand-400 font-mono">↵ ENTER</span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer controls guide */}
          <div className="flex justify-between items-center px-4 py-2.5 border-t border-white/5 bg-zinc-950/60 text-[10px] text-zinc-500">
            <div className="flex items-center space-x-3">
              <span>↑↓ Navigation</span>
              <span>↵ Select</span>
            </div>
            <span>RoadHero Command Center v1.0</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
