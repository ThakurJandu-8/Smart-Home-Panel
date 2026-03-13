import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import DeviceControl from './components/DeviceControl';
import SensorMonitoring from './components/SensorMonitoring';
import EnergyUsage from './components/EnergyUsage';
import Settings from './components/Settings';
import Security from './components/Security';
import Toast from './components/Toast';
import { useIoTData } from './hooks/useIoTData';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { 
    data, 
    toggleDevice, 
    profile, 
    updateProfile, 
    notifications, 
    removeNotification,
    logs,
    isConnected
  } = useIoTData();

  const renderContent = () => {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {activeTab === 'dashboard' && <Dashboard data={data} toggleDevice={toggleDevice} logs={logs} />}
          {activeTab === 'control' && <DeviceControl data={data} toggleDevice={toggleDevice} />}
          {activeTab === 'sensors' && <SensorMonitoring data={data} />}
          {activeTab === 'energy' && <EnergyUsage data={data} />}
          {activeTab === 'security' && <Security data={data} toggleDevice={toggleDevice} />}
          {activeTab === 'settings' && (
            <Settings 
              profile={profile} 
              onUpdateProfile={updateProfile} 
            />
          )}
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <div className="min-h-screen bg-[#010309] flex selection:bg-indigo-500/30">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} isConnected={isConnected} />
      
      <main className="flex-1 ml-64 min-h-screen relative">
        <Header profile={profile} isConnected={isConnected} />
        
        <div className="p-8 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>

      <Toast 
        notifications={notifications} 
        removeNotification={removeNotification} 
      />
    </div>
  );
}

export default App;
