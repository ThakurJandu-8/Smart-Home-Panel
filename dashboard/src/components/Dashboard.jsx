import React, { useState, useEffect } from 'react';
import {
  Thermometer, Droplets, Sun, Wind, Shield, Zap,
  Activity, Lightbulb, Fan, Lock, Clock, Home,
  TrendingUp, TrendingDown, Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SensorCard from './SensorCard';
import ToggleSwitch from './ToggleSwitch';
import { TemperatureHistory, EnergyConsumption } from './DashboardCharts';

// Live clock component
const LiveClock = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="text-right">
      <p className="text-3xl font-black text-white tracking-tight tabular-nums">
        {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      </p>
      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
        {time.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })}
      </p>
    </div>
  );
};

// Mini stat card for overview strips
const StatChip = ({ label, value, unit, delta, color }) => (
  <div className="flex-1 glass-card p-4 min-w-[120px]">
    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">{label}</p>
    <div className="flex items-baseline gap-1">
      <span className={`text-xl font-black ${color}`}>{value}</span>
      <span className="text-xs text-slate-500">{unit}</span>
    </div>
    {delta !== undefined && (
      <p className={`text-[9px] font-bold mt-1 ${delta >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
        {delta >= 0 ? '▲' : '▼'} {Math.abs(delta)} from last hour
      </p>
    )}
  </div>
);

const Dashboard = ({ data, toggleDevice, logs = [] }) => {
  const gasOk = data.sensors.gas === 'Normal';
  const motionActive = data.sensors.motion === 'Active';

  const activeDevices = Object.values(data.devices).filter(Boolean).length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col gap-6"
    >
      {/* === TOP HERO ROW === */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-4xl font-black text-white leading-tight">
            Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, Thakur 👋
          </h1>
          <p className="text-slate-500 mt-1">
            <span className={`font-bold ${activeDevices > 0 ? 'text-indigo-400' : 'text-slate-500'}`}>{activeDevices} device{activeDevices !== 1 ? 's' : ''}</span> active &nbsp;·&nbsp;
            <span className={`font-bold ${gasOk ? 'text-emerald-400' : 'text-rose-400'}`}>{gasOk ? 'Air quality safe' : 'Gas alert!'}</span> &nbsp;·&nbsp;
            <span className={`font-bold ${motionActive ? 'text-amber-400' : 'text-slate-500'}`}>{motionActive ? 'Motion detected' : 'All clear'}</span>
          </p>
        </div>
        <LiveClock />
      </div>

      {/* === SENSOR QUICK STATS === */}
      <div className="flex gap-4 overflow-x-auto pb-1">
        <StatChip label="Temperature" value={data.sensors.temperature} unit="°C" delta={0.5} color="text-orange-400" />
        <StatChip label="Humidity" value={data.sensors.humidity} unit="%" delta={-2} color="text-blue-400" />
        <StatChip label="Light Level" value={data.sensors.light} unit="lux" delta={10} color="text-yellow-400" />
        <StatChip label="Power Usage" value={data.energy.power} unit="W" delta={null} color="text-indigo-400" />
        <StatChip label="Devices On" value={activeDevices} unit="" delta={null} color="text-purple-400" />
      </div>

      {/* === SENSOR CARDS === */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest">Environmental Sensors</h2>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Live</span>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <SensorCard label="Temperature" value={data.sensors.temperature} unit="°C" Icon={Thermometer} trend={0.5} color="text-orange-400" max={50} />
          <SensorCard label="Humidity" value={data.sensors.humidity} unit="%" Icon={Droplets} trend={-1.2} color="text-blue-400" max={100} />
          <SensorCard label="Light" value={data.sensors.light} unit="lux" Icon={Sun} trend={5} color="text-yellow-400" max={1000} />
          <SensorCard label="Gas" value={gasOk ? '0.02' : '0.8'} unit="ppm" Icon={Wind} color={gasOk ? "text-emerald-400" : "text-rose-400"} max={1} />
          <SensorCard label="Motion" value={motionActive ? 'Yes' : 'No'} Icon={Shield} color={motionActive ? "text-rose-400" : "text-purple-400"} max={1} />
        </div>
      </section>

      {/* === MAIN 3-COL GRID === */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Device Controls */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">Device Control</h2>
            <div className="grid grid-cols-2 gap-4">
              <ToggleSwitch label="Living Room Light" room="Floor 1" Icon={Lightbulb} isOn={data.devices.light} onToggle={() => toggleDevice('light')} color="amber" />
              <ToggleSwitch label="Ceiling Fan" room="Bedroom" Icon={Fan} isOn={data.devices.fan} onToggle={() => toggleDevice('fan')} color="indigo" />
              <ToggleSwitch label="Main Entrance Lock" room="Security" Icon={Lock} isOn={data.devices.doorLock} onToggle={() => toggleDevice('doorLock')} color="emerald" />
              <ToggleSwitch label="Alarm System" room="Security" Icon={Shield} isOn={data.devices.alarm} onToggle={() => toggleDevice('alarm')} color="rose" />
            </div>
          </div>

          {/* Temperature Chart */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-base font-bold text-white">Temperature History</h3>
                <p className="text-xs text-slate-500 mt-0.5">Last {data.tempHistory?.length || 0} readings</p>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                <Cpu size={12} className="text-indigo-400" />
                ESP32-S3 DHT11
              </div>
            </div>
            <TemperatureHistory data={data.tempHistory} />
          </div>
        </div>

        {/* Right side panels */}
        <div className="space-y-6">
          {/* Energy panel */}
          <div className="glass-card p-6 relative overflow-hidden">
            <div className="absolute -right-6 -top-6 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-black text-white uppercase tracking-widest">Energy</h3>
              <Zap className="text-amber-400" size={18} />
            </div>
            <motion.div
              key={data.energy.power}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-baseline gap-1 mb-1"
            >
              <span className="text-5xl font-black text-white">{data.energy.power}</span>
              <span className="text-lg text-slate-500">W</span>
            </motion.div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Current Load</p>
            <div className="flex gap-4 mt-4 mb-4">
              <div>
                <span className="text-sm font-bold text-white">{data.energy.voltage}V</span>
                <p className="text-[9px] text-slate-500 uppercase tracking-widest">Voltage</p>
              </div>
              <div>
                <span className="text-sm font-bold text-white">{data.energy.current}A</span>
                <p className="text-[9px] text-slate-500 uppercase tracking-widest">Current</p>
              </div>
              <div>
                <span className="text-sm font-bold text-white">4.2<span className="text-slate-500 text-[10px]"> kWh</span></span>
                <p className="text-[9px] text-slate-500 uppercase tracking-widest">Today</p>
              </div>
            </div>
            <EnergyConsumption data={data.energy.history} />
          </div>

          {/* Activity log */}
          <div className="glass-card flex flex-col overflow-hidden" style={{ maxHeight: 320 }}>
            <div className="p-4 border-b border-white/5 flex items-center gap-3">
              <Activity size={15} className="text-indigo-400" />
              <span className="text-sm font-black text-white uppercase tracking-tight">Activity Log</span>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-white/5">
              <AnimatePresence>
                {logs.length > 0 ? logs.slice(0, 12).map((log, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="px-4 py-2.5 flex items-start gap-3 hover:bg-white/[0.02]"
                  >
                    <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${log.type === 'success' ? 'bg-emerald-500' : log.type === 'error' ? 'bg-rose-500' : 'bg-indigo-500'
                      }`} />
                    <div>
                      <p className="text-xs text-slate-300">{log.event}</p>
                      <p className="text-[9px] text-slate-600 mt-0.5">{log.time}</p>
                    </div>
                  </motion.div>
                )) : (
                  <div className="p-8 text-center text-slate-600 text-xs italic">Connecting to system...</div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
