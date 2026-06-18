import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Compass, Activity, ShieldAlert, Users, User, CreditCard,
  Star, BarChart3, Brain, FileText, Settings,
  ChevronLeft, ChevronRight, Zap
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const location = useLocation();

  const navGroups = [
    {
      title: 'Operations Command',
      items: [
        { name: 'Dashboard', path: '/', icon: <Compass className="w-4.5 h-4.5" /> },
        { name: 'Live Operations', path: '/live-ops', icon: <Activity className="w-4.5 h-4.5" /> },
        { name: 'Emergency Requests', path: '/requests', icon: <ShieldAlert className="w-4.5 h-4.5" /> },
        { name: 'Mechanics', path: '/mechanics', icon: <Users className="w-4.5 h-4.5" /> },
        { name: 'Customers', path: '/customers', icon: <User className="w-4.5 h-4.5" /> },
      ]
    },
    {
      title: 'Finance & Reputation',
      items: [
        { name: 'Payments', path: '/payments', icon: <CreditCard className="w-4.5 h-4.5" /> },
        { name: 'Reviews', path: '/reviews', icon: <Star className="w-4.5 h-4.5" /> },
      ]
    },
    {
      title: 'Intelligence',
      items: [
        { name: 'Analytics', path: '/analytics', icon: <BarChart3 className="w-4.5 h-4.5" /> },
        { name: 'AI Insights', path: '/ai-insights', icon: <Brain className="w-4.5 h-4.5" /> },
        { name: 'Reports', path: '/reports', icon: <FileText className="w-4.5 h-4.5" /> },
      ]
    },
    {
      title: 'System',
      items: [
        { name: 'Settings', path: '/settings', icon: <Settings className="w-4.5 h-4.5" /> },
      ]
    }
  ];

  return (
    <motion.aside
      animate={{ width: collapsed ? 76 : 260 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="h-screen sticky top-0 left-0 bg-background-soft border-r border-white/5 flex flex-col justify-between overflow-x-hidden select-none z-30"
    >
      <div>
        {/* Brand Logo Header */}
        <div className="h-16 flex items-center px-4 justify-between border-b border-white/5 bg-background-soft">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-primary to-orange-500 flex items-center justify-center shadow-brand-glow text-black">
              <Zap className="w-4.5 h-4.5 fill-current text-black" />
            </div>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.05 }}
                className="flex flex-col"
              >
                <span className="font-extrabold text-sm tracking-tight text-white uppercase">RoadHero</span>
                <span className="text-[9px] text-zinc-500 font-bold tracking-widest uppercase">Command Center</span>
              </motion.div>
            )}
          </div>
          <button
            onClick={onToggle}
            className="p-1.5 hover:bg-zinc-900 rounded-lg border border-white/5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Scrollable Navigation List */}
        <nav className="flex-1 py-4 px-3 space-y-5 overflow-y-auto max-h-[calc(100vh-140px)]">
          {navGroups.map((group, groupIdx) => (
            <div key={groupIdx} className="space-y-1">
              {!collapsed && (
                <span className="text-[9px] uppercase font-extrabold text-zinc-650 tracking-widest px-2 block mb-1">
                  {group.title}
                </span>
              )}
              {group.items.map((item, itemIdx) => {
                const isActive = location.pathname === item.path;
                return (
                  <NavLink
                    key={itemIdx}
                    to={item.path}
                    className={() =>
                      `relative flex items-center px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all group ${
                        isActive
                          ? 'text-brand-primary font-bold'
                          : 'text-zinc-450 hover:text-zinc-200 hover:bg-zinc-900/30'
                      }`
                    }
                  >
                    {/* Floating Active Indicator Background */}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 bg-brand-primary/5 border-l-2 border-brand-primary rounded-r-lg"
                      />
                    )}

                    <div className="flex items-center w-full z-10 py-0.5">
                      <span
                        className={`mr-3 transition-colors ${
                          isActive ? 'text-brand-primary' : 'text-zinc-500 group-hover:text-zinc-350'
                        }`}
                      >
                        {item.icon}
                      </span>
                      {!collapsed && (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.15 }}
                        >
                          {item.name}
                        </motion.span>
                      )}
                    </div>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Footer Profile Mini Summary */}
      <div className="p-3 border-t border-white/5 bg-background-soft animate-fade-in">
        <div className="flex items-center space-x-3 p-1 rounded-xl">
          <div className="relative flex-shrink-0">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&h=128&q=80"
              alt="Profile"
              className="w-9 h-9 rounded-lg border border-white/10 shadow-sm object-cover"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-brand-success border-2 border-[#08090d] pulse-glow-success" />
          </div>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col flex-1 min-w-0"
            >
              <span className="text-xs font-extrabold text-white truncate">Agent Henderson</span>
              <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider flex items-center">
                Dispatcher <span className="mx-1">•</span> <span className="text-brand-success font-mono font-bold">LOAD: 12%</span>
              </span>
            </motion.div>
          )}
        </div>
      </div>
    </motion.aside>
  );
};
