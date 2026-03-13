import React, { useMemo } from 'react';
import SensorCard from './SensorCard';
import { 
  Thermometer, 
  Droplets, 
  Sun, 
  Wind, 
  Shield 
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SensorMonitoring = ({ data }) => {
  // Ensure we have at least some data for the chart to prevent it from crashing
  const chartData = useMemo(() => {
    if (data?.tempHistory && data.tempHistory.length > 0) {
      return data.tempHistory;
    }
    // Fallback data for the UI if everything is empty
    return [
      { time: '00:00', value: 0 },
      { time: '01:00', value: 0 }
    ];
  }, [data?.tempHistory]);

  if (!data || !data.sensors) {
    return (
      <div className="flex items-center justify-center h-[60vh] text-slate-500">
        <p>Loading environmental data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Sensor Monitoring</h2>
        <p className="text-slate-500">Real-time environmental synchronization.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <SensorCard 
          label="Temperature" 
          value={data.sensors.temperature} 
          unit="°C" 
          Icon={Thermometer} 
          trend={0.5} 
          color="text-orange-400" 
        />
        <SensorCard 
          label="Humidity" 
          value={data.sensors.humidity} 
          unit="%" 
          Icon={Droplets} 
          trend={-1.2} 
          color="text-blue-400" 
        />
        <SensorCard 
          label="Intensity" 
          value={data.sensors.light} 
          unit="lux" 
          Icon={Sun} 
          trend={10} 
          color="text-yellow-400" 
        />
        <SensorCard 
          label="Gas Level" 
          value={data.sensors.gas === 'Normal' ? '0.02' : '0.8'} 
          unit="ppm" 
          Icon={Wind} 
          color="text-emerald-400" 
        />
        <SensorCard 
          label="Motion" 
          value={data.sensors.motion === 'Clear' ? 'None' : 'Active'} 
          Icon={Shield} 
          color="text-purple-400" 
        />
      </div>

      <div className="glass-card p-6 min-h-[400px]">
        <h3 className="text-lg font-bold text-white mb-6 text-center">Temperature Flux History</h3>
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="time" stroke="#475569" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="value" stroke="#6366f1" fillOpacity={1} fill="url(#colorTemp)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default SensorMonitoring;
