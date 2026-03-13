const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const WebSocket = require('ws');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// --- Configuration ---
const ESP32_IP = "192.168.1.100"; // Update with your ESP32 IP
const ESP32_WS_URL = `ws://${ESP32_IP}:81`;
const PORT = 5000;
const DB_PATH = path.join(__dirname, 'db.json');

// --- State Management ---
let espSocket = null;
let sensorHistory = [];
let systemLogs = [
  { time: new Date().toLocaleTimeString(), event: 'Backend server initialized', type: 'info' }
];

// Initial Profile Data
let userProfile = {
  name: "Thakur",
  email: "admin@smarthome.hub",
  bio: "Smart Home System Administrator. Managing ESP32 Node-01 environment."
};

// Load persistent data if exists
if (fs.existsSync(DB_PATH)) {
  const savedData = JSON.parse(fs.readFileSync(DB_PATH));
  userProfile = savedData.userProfile || userProfile;
}

function saveToDB() {
  fs.writeFileSync(DB_PATH, JSON.stringify({ userProfile, sensorHistory }));
}

// Connect to ESP32
function connectToESP32() {
  console.log(`Connecting to ESP32 at ${ESP32_WS_URL}...`);
  espSocket = new WebSocket(ESP32_WS_URL);

  espSocket.on('open', () => {
    console.log('Successfully connected to ESP32');
    addLog('Hardware Link Established', 'success');
    io.emit('notification', { title: 'Hardware Connected', message: 'ESP32-S3 is now live.', type: 'success' });
  });

  espSocket.on('message', (data) => {
    try {
      const parsedData = JSON.parse(data);
      
      // Store history (max 50 points)
      if (parsedData.temp) {
        sensorHistory.push({
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          value: parsedData.temp,
          hum: parsedData.hum
        });
        if (sensorHistory.length > 50) sensorHistory.shift();
      }

      // Broadcast to all connected dashboards via Socket.io
      io.emit('iot_data', parsedData);
    } catch (e) {
      console.error('Error parsing ESP32 data:', e);
    }
  });

  espSocket.on('error', (err) => {
    console.error('ESP32 WebSocket Error:', err.message);
  });

  espSocket.on('close', () => {
    console.log('ESP32 Connection closed. Retrying in 5s...');
    io.emit('notification', { title: 'Hardware Offline', message: 'Connection to ESP32 lost.', type: 'error' });
    setTimeout(connectToESP32, 5000);
  });
}

function addLog(event, type = 'info') {
  const log = { time: new Date().toLocaleTimeString(), event, type };
  systemLogs.push(log);
  if (systemLogs.length > 100) systemLogs.shift();
  io.emit('new_log', log);
}

connectToESP32();

// API Endpoints
app.get('/api/profile', (req, res) => {
  res.json(userProfile);
});

app.post('/api/profile', (req, res) => {
  userProfile = { ...userProfile, ...req.body };
  saveToDB();
  addLog('User profile updated', 'info');
  io.emit('profile_updated', userProfile);
  res.json({ status: 'success', data: userProfile });
});

app.get('/api/logs', (req, res) => {
  res.json(systemLogs);
});

// Dashboard Socket.io Logic
io.on('connection', (socket) => {
  console.log('Dashboard client connected:', socket.id);
  
  // Send current state and history immediately
  socket.emit('sensor_history', sensorHistory);
  socket.emit('profile_initial', userProfile);
  socket.emit('logs_initial', systemLogs);

  // Handle commands from Dashboard
  socket.on('command', (cmd) => {
    console.log('Command received:', cmd);
    if (espSocket && espSocket.readyState === WebSocket.OPEN) {
      espSocket.send(JSON.stringify(cmd));
      addLog(`Command sent: ${cmd.device} -> ${cmd.state ? 'ON' : 'OFF'}`, 'success');
      io.emit('notification', { 
        title: 'Device Triggered', 
        message: `${cmd.device} set to ${cmd.state ? 'ON' : 'OFF'}`, 
        type: 'info' 
      });
    } else {
      socket.emit('notification', { title: 'Action Failed', message: 'ESP32 is not connected.', type: 'error' });
    }
  });

  socket.on('disconnect', () => {
    console.log('Dashboard client disconnected');
  });
});

server.listen(PORT, () => {
  console.log(`Backend Server running on port ${PORT}`);
});
