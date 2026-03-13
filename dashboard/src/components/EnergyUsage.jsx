import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Zap, Battery, Cpu, History } from 'lucide-react';

const EnergyUsage = ({ data }) => {
  const energyData = [
    { name: 'Mon', usage: 45 },
    { name: 'Tue', usage: 52 },
    { name: 'Wed', usage: 38 },
    { name: 'Thu', usage: 65 },
    { name: 'Fri', usage: 48 },
    { name: 'Sat', usage: 70 },
    { name: 'Sun', usage: 61 },
  ];

  const stats = [
    { label: 'Current Load', value: `${data.energy.power}W`, icon: Zap, color: 'text-yellow-400' },
    { label: 'Voltage', value: `${data.energy.voltage}V`, icon: Cpu, color: 'text-indigo-400' },
    { label: 'Today Usage', value: '4.2 kWh', icon: Battery, color: 'text-green-400' },
    { label: 'Est. Bill', value: '₹12.40', icon: History, color: 'text-rose-400' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Energy Intelligence</h2>
        <p className="text-slate-500">Track and optimize your power consumption.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-card p-6 flex items-center gap-4">
            <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">
                {stat.label}
              </p>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card p-8">
        <h3 className="text-lg font-bold text-white mb-8">Weekly Consumption Graph (kWh)</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={energyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis dataKey="name" stroke="#475569" fontSize={12} axisLine={false} tickLine={false} />
              <YAxis stroke="#475569" fontSize={12} axisLine={false} tickLine={false} />
              <Tooltip 
                cursor={{fill: '#ffffff05'}}
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Bar dataKey="usage" radius={[6, 6, 0, 0]}>
                {energyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 5 ? '#6366f1' : '#312e81'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default EnergyUsage;
