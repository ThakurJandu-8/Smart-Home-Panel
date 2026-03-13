import { useState, useEffect, useRef, useCallback } from 'react';
import { io } from 'socket.io-client';

export const useIoTData = () => {
  const [data, setData] = useState({
    sensors: {
      temperature: 24,
      humidity: 45,
      light: 350,
      gas: 'Normal',
      motion: 'Clear'
    },
    devices: {
      light: false,
      fan: false,
      doorLock: true,
      alarm: false
    },
    energy: {
      power: 45,
      voltage: 230,
      current: 0.19,
      history: [12, 15, 10, 18, 22, 14, 16, 20, 25, 22, 19, 21]
    },
    tempHistory: [],
    alerts: []
  });

  const [profile, setProfile] = useState({
    name: "Thakur",
    email: "admin@smarthome.hub",
    bio: "Connecting..."
  });

  const [notifications, setNotifications] = useState([]);
  const [logs, setLogs] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const socketRef = useRef(null);

  const addNotification = useCallback((notif) => {
    const id = Date.now();
    setNotifications(prev => [{ ...notif, id }, ...prev]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  }, []);

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  useEffect(() => {
    const socket = io('http://localhost:5000');
    socketRef.current = socket;

    socket.on('connect', () => {
      setIsConnected(true);
      addNotification({ title: 'System Online', message: 'Connected to control server.', type: 'info' });
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
      addNotification({ title: 'System Offline', message: 'Lost connection to server.', type: 'error' });
    });

    socket.on('iot_data', (incoming) => {
      setData(prev => {
        const newTempHistory = [...prev.tempHistory, {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          value: incoming.temp
        }].slice(-15);

        return {
          ...prev,
          sensors: {
            temperature: incoming.temp || prev.sensors.temperature,
            humidity: incoming.hum || prev.sensors.humidity,
            light: incoming.light || prev.sensors.light,
            gas: incoming.gas || prev.sensors.gas,
            motion: incoming.motion || prev.sensors.motion
          },
          devices: incoming.devices || prev.devices,
          tempHistory: newTempHistory,
        };
      });
    });

    socket.on('profile_initial', setProfile);
    socket.on('profile_updated', setProfile);
    
    socket.on('logs_initial', setLogs);
    socket.on('new_log', (log) => setLogs(prev => [log, ...prev].slice(0, 50)));

    socket.on('notification', (n) => addNotification(n));

    return () => socket.disconnect();
  }, [addNotification]);

  const toggleDevice = (device) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit('command', {
        device: device,
        state: !data.devices[device]
      });
    } else {
      addNotification({ title: 'Action Blocked', message: 'Server is unreachable.', type: 'error' });
    }
  };

  const updateProfile = async (newProfile) => {
    try {
      const res = await fetch('http://localhost:5000/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProfile)
      });
      if (res.ok) {
        addNotification({ title: 'Profile Saved', message: 'User settings updated successfully.', type: 'success' });
      }
    } catch (e) {
      addNotification({ title: 'Update Failed', message: 'Could not contact server.', type: 'error' });
    }
  };

  return { 
    data, 
    toggleDevice, 
    profile, 
    updateProfile, 
    notifications, 
    removeNotification, 
    logs, 
    isConnected 
  };
};
