import React, { useState } from 'react';
import { 
  Shield, 
  ShieldCheck, 
  ShieldAlert, 
  Lock, 
  Unlock, 
  Eye, 
  History,
  AlertOctagon,
  Camera,
  Bell
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ToggleSwitch from './ToggleSwitch';

const Security = ({ data, toggleDevice }) => {
  // Use data directly to stay in sync with system
  const isArmed = data.devices.alarm;

  const securityLogs = [
    { time: '22:10', event: 'Main Door Locked', status: 'Safe' },
    { time: '21:45', event: 'Front Porch Motion', status: 'Detected' },
    { time: '20:30', event: 'Armed Stay Mode', status: 'Active' },
    { time: '18:15', event: 'System Check', status: 'Passed' },
  ];

  const handleArmToggle = () => {
    toggleDevice('alarm');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Security Hub</h2>
          <p className="text-slate-500">Real-time surveillance and access control system.</p>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleArmToggle}
          className={`px-8 py-3 rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 transition-all ${
            isArmed 
            ? 'bg-rose-500 text-white shadow-[0_0_20px_rgba(244,63,94,0.4)]' 
            : 'bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]'
          }`}
        >
          {isArmed ? <ShieldAlert size={20} /> : <ShieldCheck size={20} />}
          {isArmed ? 'System Armed' : 'System Disarmed'}
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Live Camera View Simulation */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card overflow-hidden relative group aspect-video bg-slate-900 flex items-center justify-center border-white/5">
             <div className="absolute inset-0 bg-gradient-to-t from-[#010309] via-transparent to-transparent opacity-60"></div>
             
             {/* Scanning Line Animation */}
             <motion.div 
               animate={{ top: ['0%', '100%', '0%'] }}
               transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
               className="absolute left-0 right-0 h-[1px] bg-indigo-500/50 shadow-[0_0_10px_#6366f1] z-10"
             />

             <div className="text-center space-y-4 z-20">
               <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto border border-white/10 group-hover:border-indigo-500/50 transition-colors">
                  <Camera size={28} className="text-slate-500 animate-pulse" />
               </div>
               <p className="text-slate-400 font-bold tracking-tight">FRONT PORCH - CAMERA 01</p>
               <div className="flex items-center gap-2 justify-center">
                  <span className="w-2 h-2 bg-rose-500 rounded-full animate-ping"></span>
                  <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest">LIVE FEED</span>
               </div>
             </div>

             <div className="absolute top-6 left-6 flex gap-2">
                <span className="bg-black/50 backdrop-blur-md px-3 py-1 rounded-md text-[10px] font-bold text-white border border-white/10">1080P</span>
                <span className="bg-black/50 backdrop-blur-md px-3 py-1 rounded-md text-[10px] font-bold text-white border border-white/10">30 FPS</span>
             </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             <ToggleSwitch 
                label="Main Entrance Lock" 
                Icon={Lock} 
                isOn={data.devices.doorLock} 
                onToggle={() => toggleDevice('doorLock')} 
                color="emerald"
             />

             <ToggleSwitch 
                label="Intruder Alarm" 
                Icon={Bell} 
                isOn={data.devices.alarm} 
                onToggle={() => toggleDevice('alarm')} 
                color="rose"
             />
          </div>
        </div>

        {/* Security Events Sidebar */}
        <div className="space-y-6">
          <div className="glass-card flex flex-col h-full overflow-hidden">
            <div className="p-6 border-b border-white/5 flex items-center gap-3">
               <History size={18} className="text-indigo-400" />
               <h3 className="font-bold text-white uppercase tracking-tight text-sm">Access Logs</h3>
            </div>
            
            <div className="flex-1 overflow-y-auto max-h-[400px]">
               {securityLogs.map((log, idx) => (
                 <div key={idx} className="p-4 border-b border-white/5 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                    <div className="space-y-1">
                       <p className="text-sm text-slate-200 font-medium">{log.event}</p>
                       <p className="text-[10px] text-slate-500 font-bold">{log.time}</p>
                    </div>
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${
                      log.status === 'Detected' ? 'bg-rose-500/10 text-rose-500' : 'bg-emerald-500/10 text-emerald-500'
                    }`}>
                      {log.status}
                    </span>
                 </div>
               ))}
            </div>

            <div className="p-6 bg-rose-500/5 border-t border-rose-500/10 space-y-4">
               <div className="flex items-center gap-3 text-rose-500">
                  <AlertOctagon size={18} />
                  <span className="text-xs font-black uppercase tracking-widest">Emergency Contact</span>
               </div>
               <button className="w-full bg-rose-500/20 border border-rose-500/30 text-rose-500 py-3 rounded-xl font-bold text-sm hover:bg-rose-500 hover:text-white transition-all">
                  SOS: Trigger External Alarm
               </button>
            </div>
          </div>

          <div className="glass-card p-6 relative overflow-hidden group">
            <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <Shield size={80} />
            </div>
            <h4 className="text-white font-bold mb-2">Smart Lockdown</h4>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">Instantly lock all doors, close smart blinds, and activate perimeter sirens.</p>
            <button className="text-indigo-400 text-[10px] font-black uppercase tracking-widest hover:text-indigo-300 transition-colors">
              Configure Protocol →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Security;
