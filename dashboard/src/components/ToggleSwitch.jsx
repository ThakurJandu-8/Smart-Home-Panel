import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ToggleSwitch = ({ label, Icon, isOn, onToggle, color = 'indigo', room }) => {
  const colorMap = {
    indigo: { bg: 'bg-indigo-600', glow: 'shadow-indigo-600/40', text: 'text-indigo-400', icon_bg: 'bg-indigo-500/15 border-indigo-500/20' },
    amber:  { bg: 'bg-amber-500',  glow: 'shadow-amber-500/40',  text: 'text-amber-400',  icon_bg: 'bg-amber-500/15  border-amber-500/20' },
    emerald:{ bg: 'bg-emerald-500',glow: 'shadow-emerald-500/40',text: 'text-emerald-400',icon_bg: 'bg-emerald-500/15 border-emerald-500/20' },
    rose:   { bg: 'bg-rose-500',   glow: 'shadow-rose-500/40',   text: 'text-rose-400',   icon_bg: 'bg-rose-500/15   border-rose-500/20' },
  };
  const c = colorMap[color] || colorMap.indigo;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      onClick={onToggle}
      className={`glass-card p-5 cursor-pointer select-none transition-all duration-300 
        ${isOn ? `border-${color === 'indigo' ? 'indigo' : color}-500/20` : 'border-white/5'}
      `}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl border transition-all duration-300 ${isOn ? c.icon_bg : 'bg-white/5 border-white/5'}`}>
          <Icon size={20} className={isOn ? c.text : 'text-slate-600'} />
        </div>

        {/* Toggle pill */}
        <div
          className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${isOn ? c.bg : 'bg-slate-800'} ${isOn ? `shadow-lg ${c.glow}` : ''}`}
        >
          <motion.div
            animate={{ x: isOn ? 24 : 0 }}
            transition={{ type: 'spring', stiffness: 600, damping: 32 }}
            className="w-4 h-4 bg-white rounded-full shadow"
          />
        </div>
      </div>

      <div>
        {room && <p className="text-[9px] text-slate-600 font-black uppercase tracking-widest mb-0.5">{room}</p>}
        <h4 className="text-sm font-bold text-white">{label}</h4>
        <div className="flex items-center gap-2 mt-1.5">
          <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${isOn ? 'bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.8)]' : 'bg-slate-700'}`} />
          <p className={`text-[10px] font-black uppercase tracking-widest transition-colors ${isOn ? 'text-emerald-500' : 'text-slate-600'}`}>
            {isOn ? 'Active' : 'Standby'}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ToggleSwitch;
