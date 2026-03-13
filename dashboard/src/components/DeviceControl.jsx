import React from 'react';
import ToggleSwitch from './ToggleSwitch';
import { motion } from 'framer-motion';
import { 
  Lightbulb, Fan, Lock, Shield, Tv, Thermometer, 
  Coffee, Wind, RefreshCw, Printer
} from 'lucide-react';

const DeviceControl = ({ data, toggleDevice }) => {
  if (!data || !data.devices) return null;

  const categories = [
    { 
      title: 'Lighting',
      color: 'from-amber-500/10 to-transparent',
      border: 'border-amber-500/10',
      devices: [
        { id: 'light', label: 'Living Room Light', room: 'Living Room', icon: Lightbulb, color: 'amber' },
      ] 
    },
    { 
      title: 'Climate',
      color: 'from-indigo-500/10 to-transparent',
      border: 'border-indigo-500/10',
      devices: [
        { id: 'fan', label: 'Ceiling Fan', room: 'Bedroom', icon: Fan, color: 'indigo' },
      ] 
    },
    { 
      title: 'Security',
      color: 'from-emerald-500/10 to-transparent',
      border: 'border-emerald-500/10',
      devices: [
        { id: 'doorLock', label: 'Main Door Lock',  room: 'Entrance', icon: Lock,   color: 'emerald' },
        { id: 'alarm',    label: 'Security Alarm',  room: 'System',   icon: Shield, color: 'rose'    },
      ] 
    }
  ];

  const allOn  = Object.values(data.devices).every(Boolean);
  const allOff = Object.values(data.devices).every(v => !v);
  const activeCount = Object.values(data.devices).filter(Boolean).length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-1">Device Control</h2>
          <p className="text-slate-500">
            <span className="text-indigo-400 font-bold">{activeCount}</span> of {Object.keys(data.devices).length} devices are active
          </p>
        </div>

        {/* Master controls */}
        <div className="flex gap-3">
          <button
            onClick={() => Object.keys(data.devices).forEach(k => !data.devices[k] && toggleDevice(k))}
            disabled={allOn}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            All ON
          </button>
          <button
            onClick={() => Object.keys(data.devices).forEach(k => data.devices[k] && toggleDevice(k))}
            disabled={allOff}
            className="px-5 py-2.5 rounded-xl bg-slate-800 border border-white/10 text-white text-sm font-bold hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            All OFF
          </button>
        </div>
      </div>

      {/* Device categories */}
      <div className="space-y-6">
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 pl-1">
              {cat.title}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {cat.devices.map(device => (
                <ToggleSwitch
                  key={device.id}
                  label={device.label}
                  room={device.room}
                  Icon={device.icon}
                  isOn={data.devices[device.id]}
                  onToggle={() => toggleDevice(device.id)}
                  color={device.color}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick status table */}
      <div className="glass-card overflow-hidden">
        <div className="p-5 border-b border-white/5">
          <h3 className="text-sm font-black text-white uppercase tracking-widest">Status Overview</h3>
        </div>
        <div className="divide-y divide-white/5">
          {Object.entries(data.devices).map(([key, val]) => {
            const labelMap = { light: 'Living Room Light', fan: 'Ceiling Fan', doorLock: 'Door Lock', alarm: 'Alarm System' };
            return (
              <div key={key} className="px-5 py-3 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                <span className="text-sm text-slate-300 font-medium">{labelMap[key] || key}</span>
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-black uppercase tracking-widest ${val ? 'text-emerald-400' : 'text-slate-600'}`}>
                    {val ? 'Active' : 'Standby'}
                  </span>
                  <div className={`w-2 h-2 rounded-full ${val ? 'bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.6)]' : 'bg-slate-700'}`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DeviceControl;
