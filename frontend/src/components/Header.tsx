import React, { useState } from 'react';
import { Search, Bell, Check, ShieldAlert, Sparkles, AlertTriangle, CheckCircle, ChevronDown, Sun, Moon } from 'lucide-react';
import { useRoadHeroStore } from '../store/useRoadHeroStore';
import { AnimatePresence, motion } from 'framer-motion';

interface HeaderProps {
  onOpenCommandPalette: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenCommandPalette }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeOrg, setActiveOrg] = useState('SF Command Center');
  const [showOrgDropdown, setShowOrgDropdown] = useState(false);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return document.documentElement.classList.contains('light') ? 'light' : 'dark';
  });

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    if (nextTheme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
    localStorage.setItem('theme', nextTheme);
    window.dispatchEvent(new Event('theme-changed'));
  };

  const notifications = useRoadHeroStore((state) => state.notifications);
  const markAsRead = useRoadHeroStore((state) => state.markNotificationAsRead);
  const clearAll = useRoadHeroStore((state) => state.clearAllNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <ShieldAlert className="w-3.5 h-3.5 text-brand-critical" />;
      case 'warning':
        return <AlertTriangle className="w-3.5 h-3.5 text-orange-400" />;
      case 'success':
        return <CheckCircle className="w-3.5 h-3.5 text-brand-success" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-brand-primary" />;
    }
  };

  return (
    <header className="h-16 sticky top-0 bg-background/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-6 z-40 select-none">
      {/* Search Bar / Command Palette Trigger */}
      <div className="flex items-center flex-1 max-w-md">
        <button
          onClick={onOpenCommandPalette}
          className="w-full flex items-center px-4 py-2 rounded-xl text-left bg-zinc-900/30 border border-white/5 text-zinc-400 hover:text-zinc-200 hover:border-white/10 transition-all text-xs group cursor-pointer"
        >
          <Search className="w-4 h-4 mr-2.5 text-zinc-500 group-hover:text-zinc-400" />
          <span className="flex-1 text-zinc-500 group-hover:text-zinc-400 font-medium">SEARCH COMMAND CONSOLE...</span>
          <kbd className="hidden sm:inline-flex items-center text-[9px] bg-zinc-900 text-zinc-500 border border-white/5 rounded px-1.5 py-0.5 font-mono">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right Navigation Actions */}
      <div className="flex items-center space-x-4">
        {/* Organization Switcher */}
        <div className="relative">
          <button
            onClick={() => setShowOrgDropdown(!showOrgDropdown)}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-zinc-900/20 border border-white/5 rounded-lg text-[10px] uppercase font-extrabold tracking-wider text-zinc-350 hover:text-white hover:bg-zinc-800/30 transition-all cursor-pointer"
          >
            <span>{activeOrg}</span>
            <ChevronDown className="w-3 h-3 text-zinc-500" />
          </button>
          
          <AnimatePresence>
            {showOrgDropdown && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowOrgDropdown(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 mt-2 w-48 glass-panel rounded-xl shadow-xl py-1.5 border border-white/5 z-50 text-[11px]"
                >
                  <div className="px-3 py-1.5 text-[9px] text-zinc-500 uppercase font-extrabold tracking-widest border-b border-white/5 mb-1">
                    Select Operations Hub
                  </div>
                  {['SF Command Center', 'LA Dispatch Hub', 'NYC Operations', 'Global Fleet Command'].map((org) => (
                    <button
                      key={org}
                      onClick={() => {
                        setActiveOrg(org);
                        setShowOrgDropdown(false);
                      }}
                      className="w-full text-left px-3 py-2 text-zinc-300 hover:bg-brand-primary/5 hover:text-white transition-colors cursor-pointer font-medium"
                    >
                      {org}
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Notifications Center */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 bg-zinc-900/20 hover:bg-zinc-900/55 rounded-lg border border-white/5 text-zinc-400 hover:text-white transition-all relative cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-brand-critical text-[8px] font-extrabold text-white rounded-full flex items-center justify-center border border-background-soft pulse-glow-critical">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 mt-2 w-80 glass-panel rounded-xl shadow-2xl border border-white/5 z-50 overflow-hidden"
                >
                  {/* Popover Header */}
                  <div className="flex justify-between items-center px-4 py-3 bg-background-soft border-b border-white/5">
                    <span className="text-[10px] uppercase font-bold text-white tracking-wider flex items-center">
                      MISSION TELEMETRY ALERTS
                      {unreadCount > 0 && (
                        <span className="ml-2 bg-brand-primary/10 text-brand-primary px-1.5 py-0.5 rounded text-[8px] border border-brand-primary/20 font-extrabold telemetry-num">
                          {unreadCount} NEW
                        </span>
                      )}
                    </span>
                    <button
                      onClick={clearAll}
                      className="text-[9px] uppercase font-bold text-zinc-550 hover:text-white inline-flex items-center transition-colors cursor-pointer"
                      title="Clear notifications"
                    >
                      <Check className="w-3 h-3 mr-0.5" />
                      CLEAR ALL
                    </button>
                  </div>

                  {/* Popover Body List */}
                  <div className="max-h-72 overflow-y-auto divide-y divide-white/5">
                    {notifications.length === 0 ? (
                      <div className="py-8 text-center text-xs text-zinc-500 font-medium">
                        No operational alerts in queue.
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => markAsRead(notif.id)}
                          className={`p-3 text-left transition-colors cursor-pointer ${
                            notif.read ? 'bg-transparent hover:bg-white/[0.01]' : 'bg-brand-primary/[0.01] hover:bg-brand-primary/[0.02]'
                          }`}
                        >
                          <div className="flex items-start space-x-2.5">
                            <div className="mt-0.5 p-1 bg-zinc-900 border border-white/5 rounded-md flex-shrink-0">
                              {getIcon(notif.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between items-start">
                                <p className={`text-xs font-bold truncate ${notif.read ? 'text-zinc-400' : 'text-white'}`}>
                                  {notif.title}
                                </p>
                                <span className="text-[9px] text-zinc-500 font-medium telemetry-num flex-shrink-0 ml-2">
                                  {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>
                              <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed truncate-2-lines">
                                {notif.message}
                              </p>
                              {!notif.read && (
                                <span className="inline-flex items-center text-[8px] uppercase tracking-wide text-brand-primary mt-1.5 font-bold">
                                  <Check className="w-2.5 h-2.5 mr-0.5" /> mark read
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Popover Footer */}
                  <div className="p-2 bg-background-soft border-t border-white/5 text-center">
                    <button
                      onClick={() => setShowNotifications(false)}
                      className="text-[9px] uppercase tracking-widest text-brand-primary hover:text-white font-extrabold transition-colors cursor-pointer"
                    >
                      VIEW DISPATCH LOGS
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 bg-zinc-900/20 hover:bg-zinc-900/55 rounded-lg border border-white/5 text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center relative overflow-hidden"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          <motion.div
            key={theme}
            initial={{ y: -15, opacity: 0, rotate: -45 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 15, opacity: 0, rotate: 45 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="flex items-center justify-center"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-brand-primary" />
            ) : (
              <Moon className="w-4 h-4 text-brand-info" />
            )}
          </motion.div>
        </button>

        {/* Sync Status Accent */}
        <div className="flex items-center space-x-1.5 bg-brand-success/5 border border-brand-success/15 px-2.5 py-1.5 rounded-lg">
          <span className="w-1.5 h-1.5 bg-brand-success rounded-full pulse-glow-success" />
          <span className="text-[8px] font-extrabold tracking-widest uppercase text-brand-success telemetry-num">LIVE LINK OK</span>
        </div>
      </div>
    </header>
  );
};
