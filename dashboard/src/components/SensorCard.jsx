import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';

const SensorCard = ({ label, value, unit, Icon, trend, color, max = 100 }) => {
  const numericValue = parseFloat(value) || 0;
  const pct = Math.min(100, Math.max(0, (numericValue / max) * 100));

  // Build arc SVG for gauge
  const r = 28;
  const circ = 2 * Math.PI * r;
  const filled = (pct / 100) * circ;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-5 group h-full flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <div className={`p-2.5 rounded-lg bg-slate-900 border border-slate-800 ${color}`}>
          <Icon size={18} />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${Number(trend) >= 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
            {Number(trend) >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>

      {/* Circular Gauge */}
      <div className="flex items-center justify-center my-1">
        <div className="relative w-16 h-16">
          <svg viewBox="0 0 70 70" className="w-full h-full -rotate-90">
            <circle cx="35" cy="35" r={r} fill="none" stroke="#1e293b" strokeWidth="5" />
            <motion.circle
              cx="35" cy="35" r={r}
              fill="none"
              stroke="url(#grad)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={`${circ}`}
              initial={{ strokeDashoffset: circ }}
              animate={{ strokeDashoffset: circ - filled }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[11px] font-black text-white">{Math.round(pct)}%</span>
          </div>
        </div>
      </div>

      <div>
        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-0.5">{label}</p>
        <div className="flex items-baseline gap-1">
          <motion.span
            key={value}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-black text-white"
          >
            {value}
          </motion.span>
          <span className="text-sm font-medium text-slate-500">{unit}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default SensorCard;
