import React from 'react';
import { 
  LayoutDashboard, 
  ToggleLeft, 
  Activity, 
  Zap, 
  ShieldCheck, 
  Settings,
  Home,
  Wifi,
  WifiOff
} from 'lucide-react';
import { motion } from 'framer-motion';

const SidebarItem = ({ item, activeTab, setActiveTab, index }) => {
  const isSelected = activeTab === item.id;

  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={() => setActiveTab(item.id)}
      className={`sidebar-item w-full group ${isSelected ? 'active' : ''}`}
    >
      <div className={`p-2 rounded-lg transition-colors ${isSelected ? 'text-indigo-400' : 'group-hover:text-white'}`}>
        <item.icon size={20} />
      </div>
      <span className="font-medium">{item.label}</span>
      
      {isSelected && (
        <motion.div 
          layoutId="sidebar-active"
          className="absolute inset-0 bg-indigo-500/5 rounded-xl border border-indigo-500/10 -z-10"
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
    </motion.button>
  );
};

const Sidebar = ({ activeTab, setActiveTab, isConnected }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard',         icon: LayoutDashboard },
    { id: 'control',   label: 'Device Control',    icon: ToggleLeft },
    { id: 'sensors',   label: 'Sensor Monitoring', icon: Activity },
    { id: 'energy',    label: 'Energy Usage',      icon: Zap },
    { id: 'security',  label: 'Security',          icon: ShieldCheck },
    { id: 'settings',  label: 'Settings',          icon: Settings },
  ];

  // Determine status based on what's actually connected:
  // isConnected = backend socket
  // For ESP32: true only when backend is also connected (future: can add esp32Connected prop)
  const backendOnline = isConnected;

  const statusLabel  = backendOnline ? 'ONLINE'  : 'OFFLINE';
  const dotColor     = backendOnline ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]';
  const textColor    = backendOnline ? 'text-green-500' : 'text-rose-500';
  const subText      = backendOnline ? 'Backend connected' : 'Server unreachable';

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#010309] border-r border-white/5 p-6 flex flex-col gap-8 z-50">
      <div className="flex items-center gap-3 px-2">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-2xl shadow-indigo-600/40 animate-float">
          <Home className="text-white w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-500">
          SmartHome
        </h1>
      </div>

      <nav className="flex flex-col gap-1.5">
        {menuItems.map((item, idx) => (
          <SidebarItem 
            key={item.id} 
            item={item} 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            index={idx}
          />
        ))}
      </nav>

      <div className="mt-auto">
        {/* Real-time status card */}
        <motion.div
          animate={{ borderColor: backendOnline ? 'rgba(34,197,94,0.15)' : 'rgba(244,63,94,0.15)' }}
          transition={{ duration: 0.5 }}
          className="glass-card p-4 flex flex-col gap-3 border"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">System Status</span>
            <div className="flex items-center gap-1.5">
              <motion.span
                animate={{ opacity: backendOnline ? [1, 0.3, 1] : 1 }}
                transition={{ repeat: backendOnline ? Infinity : 0, duration: 1.5 }}
                className={`w-2 h-2 rounded-full ${dotColor}`}
              />
              <span className={`text-[10px] font-black ${textColor}`}>{statusLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {backendOnline
              ? <Wifi size={12} className="text-slate-500 shrink-0" />
              : <WifiOff size={12} className="text-rose-500 shrink-0" />
            }
            <span className={`text-[10px] transition-colors ${backendOnline ? 'text-slate-400' : 'text-rose-400/70'}`}>
              {subText}
            </span>
          </div>

          {/* ESP32 row */}
          <div className="flex items-center justify-between pt-2 border-t border-white/5">
            <span className="text-[9px] text-slate-600 uppercase tracking-widest">ESP32 Node-01</span>
            <span className={`text-[9px] font-black uppercase tracking-widest ${backendOnline ? 'text-slate-500' : 'text-rose-500/60'}`}>
              {backendOnline ? 'Waiting...' : 'Disconnected'}
            </span>
          </div>
        </motion.div>
      </div>
    </aside>
  );
};

export default Sidebar;
