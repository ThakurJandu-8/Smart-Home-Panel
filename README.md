# 🏠 SmartHome | IoT Control Center

![SmartHome Panel](dashboard/public/preview.png) *(Add a screenshot here later)*

A premium, full-stack Internet of Things (IoT) web application designed to monitor and control an **ESP32-based Smart Home System**. It features a modern, glassmorphism UI, real-time WebSockets, persistent backend data storage, and complete hardware integration instructions.

---

## ✨ Features

- **🔴 Live Sensor Data:** Real-time updates for Temperature, Humidity, Light Intensity, Gas Levels, and Motion Detection.
- **⚡ Interactive Device Control:** Instantly toggle Relays (Lights, Fans, Locks, Alarms) with live UI feedback.
- **📊 Energy & History Intelligence:** Automatic logging of temperature history and energy consumption usage graphs.
- **⚙️ Advanced Settings:** Fully functional settings UI to manage user profiles, security constraints, display options, and ESP32 IP settings.
- **🛡️ Secure Communication:** Dual-Socket architecture (`Socket.IO` for the web, `ws` for the ESP32) for ultra-low latency.

---

## 🏗️ Project Architecture

The project is split into three main modules:

1. **`/dashboard` (Frontend)**: React + Vite + TailwindCSS app.
2. **`/backend` (Server)**: Node.js express server acting as the bridge between the ESP32 hardware and the frontend.
3. **`/hardware` (Firmware)**: The Arduino `.ino` code running on the physical ESP32 board.

---

## 🚀 Getting Started

### 1. Backend Server Setup
The backend handles the WebSockets and stores settings in a local JSON database.

```bash
cd backend
npm install
npm start
```
The server will start on **http://localhost:5000**. It also listens on **Port 8080** for the frontend, and WebSockets.

### 2. Frontend Dashboard Setup
The frontend is a blazing fast React application built with Vite.

```bash
cd dashboard
npm install
npm run dev
```
The dashboard will open at **http://localhost:5173**.

### 3. ESP32 Hardware Setup
The firmware is written to support a standard **ESP32 (ESP-WROOM-32)**.
1. Open `hardware/esp32_firmware.ino` in the Arduino IDE.
2. Update the WiFi credentials at the top of the file:
   ```cpp
   const char* ssid = "YOUR_WIFI_SSID";
   const char* password = "YOUR_WIFI_PASSWORD";
   ```
3. Read `hardware/hardware_guide.md` for the exact pin wiring diagram to connect your DHT11, Relays, OLED display, and Sensors to the ESP32.
4. Upload to your board.

---

## 🛠️ Tech Stack

**Frontend:**
- [React 18](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) (Animations)
- [Recharts](https://recharts.org/) (Data Visualization)
- [Lucide React](https://lucide.dev/) (Icons)

**Backend:**
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [Socket.IO](https://socket.io/) (Dashboard realtime sync)
- [ws](https://github.com/websockets/ws) (ESP32 lightweight WebSockets)

**Hardware:**
- ESP32 (ESP-WROOM-32)
- Arduino IDE (C++)
- DHT Sensor Library, Adafruit GFX, WebSocketsServer

---

## 📝 License
This project is for educational and personal use. Feel free to modify and build upon it!

**Author:** 
---------------------------------------------------------------------------------
Thakur Chand Choudhary 

---------------------------------------------------------------------------------
