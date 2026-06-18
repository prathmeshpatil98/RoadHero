import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { CommandPalette } from './CommandPalette';
import { motion, AnimatePresence } from 'framer-motion';

export const Layout: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-background text-zinc-100 font-sans antialiased overflow-hidden">
      {/* Sidebar Layout */}
      <Sidebar 
        collapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />

      {/* Main Panel Viewport */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Navbar */}
        <Header 
          onOpenCommandPalette={() => setCommandPaletteOpen(true)} 
        />

        {/* Scrollable View Area */}
        <main className="flex-1 overflow-y-auto bg-zinc-950/40 relative">
          {/* Background Glow Spheres */}
          <div className="glow-container">
            <div className="glow-sphere w-[350px] h-[350px] bg-brand-primary/5 top-[-10%] left-[20%]" />
            <div className="glow-sphere w-[400px] h-[400px] bg-brand-success/5 bottom-[10%] right-[10%]" />
            <div className="glow-sphere w-[300px] h-[300px] bg-brand-info/5 top-[30%] right-[30%]" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={window.location.pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="p-6 md:p-8 max-w-[1600px] mx-auto w-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Command Palette Overlay */}
      <CommandPalette 
        isOpen={commandPaletteOpen} 
        onClose={() => setCommandPaletteOpen(false)} 
      />
    </div>
  );
};
