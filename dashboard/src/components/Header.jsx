import React, { useState, useEffect } from 'react';
import { Bell, User, Search, MapPin, Wifi, WifiOff } from 'lucide-react';
import MagneticButton from './MagneticButton';

const Header = ({ profile, isConnected }) => {
  const [weather, setWeather] = useState({ temp: '--', condition: 'Loading...', city: 'Local' });

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const locRes = await fetch('https://ipapi.co/json/');
        const locData = await locRes.json();
        
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${locData.latitude}&longitude=${locData.longitude}&current_weather=true`
        );
        const weatherData = await weatherRes.json();
        
        setWeather({
          temp: Math.round(weatherData.current_weather.temperature),
          condition: 'Current',
          city: locData.city
        });
      } catch (error) {
        setWeather({ temp: '24', condition: 'Sunny', city: 'India' });
      }
    };
    fetchWeather();
  }, []);

  return (
    <header className="h-20 border-b border-white/5 bg-[#010309]/80 backdrop-blur-2xl flex items-center justify-between px-8 sticky top-0 z-40">
      <div className="flex items-center gap-4 bg-white/5 border border-white/5 px-4 py-2.5 rounded-xl w-96 group focus-within:border-indigo-500/50 transition-all duration-500">
        <Search className="text-slate-500 w-4 h-4 group-focus-within:text-indigo-400 transition-colors" />
        <input 
          type="text" 
          placeholder="Search devices or settings..." 
          className="bg-transparent border-none outline-none text-sm text-slate-300 w-full placeholder:text-slate-600 font-medium"
        />
      </div>

      <div className="flex items-center gap-6">
        <div className={`
          flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-500
          ${isConnected ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'}
        `}>
          {isConnected ? <Wifi size={14} /> : <WifiOff size={14} />}
          <span className="text-[10px] font-black uppercase tracking-widest leading-none">
            {isConnected ? 'Bridge Online' : 'Service Offline'}
          </span>
        </div>

        <div className="flex items-center gap-3 px-5 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
          <MapPin size={14} className="text-indigo-400" />
          <span className="text-[11px] font-black text-indigo-400 uppercase tracking-wider">
            {weather.temp}°C {weather.condition}, {weather.city}
          </span>
        </div>

        <div className="h-6 w-[1px] bg-white/10 mx-2"></div>

        <div className="flex items-center gap-3 pl-2">
          <div className="text-right">
            <p className="text-sm font-bold text-white leading-tight">{profile.name}</p>
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Admin</p>
          </div>
          <MagneticButton>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 p-[1px] cursor-pointer group hover:from-indigo-500 hover:to-purple-500 transition-all duration-500">
              <div className="w-full h-full bg-[#010309] rounded-[10px] flex items-center justify-center overflow-hidden text-slate-500 group-hover:text-white">
                <User size={20} />
              </div>
            </div>
          </MagneticButton>
        </div>
      </div>
    </header>
  );
};

export default Header;
