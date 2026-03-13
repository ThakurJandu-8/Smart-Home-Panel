#include <WiFi.h>
#include <WebSocketsServer.h>
#include <ArduinoJson.h>
#include <DHT.h>
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

// --- Standard ESP32 Pin Configuration (Matching your Diagram exact wiring) ---
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64
#define OLED_RESET -1
Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, OLED_RESET);

// Sensors
#define DHTPIN 4
#define DHTTYPE DHT11
#define PIR_PIN 5
#define LDR_PIN 35
#define GAS_PIN 34

// Status & Alert
#define BUZZER_PIN 26
#define LED_GREEN 15
#define LED_RED 16
#define LED_BLUE 17

// Relays
#define RELAY_LIGHT 13
#define RELAY_FAN 12
#define RELAY_LOCK 14
#define RELAY_ALARM 27

DHT dht(DHTPIN, DHTTYPE);
WebSocketsServer webSocket = WebSocketsServer(81);

// States
bool lightState = false;
bool fanState = false;
bool lockState = true;
bool alarmState = false;

void setup() {
  Serial.begin(115200);
  delay(1000);

  // Initialize Standard I2C (SDA=21, SCL=22)
  Wire.begin();
  
  if(!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) { 
    Serial.println(F("SSD1306 allocation failed"));
  }
  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(WHITE);
  display.setCursor(0,0);
  display.println("Smart Home IoT");
  display.println("Connecting...");
  display.display();

  // Pin Modes
  pinMode(RELAY_LIGHT, OUTPUT);
  pinMode(RELAY_FAN, OUTPUT);
  pinMode(RELAY_LOCK, OUTPUT);
  pinMode(RELAY_ALARM, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);
  pinMode(LED_GREEN, OUTPUT);
  pinMode(LED_RED, OUTPUT);
  pinMode(LED_BLUE, OUTPUT);
  pinMode(PIR_PIN, INPUT);

  updateActuators();

  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    digitalWrite(LED_BLUE, !digitalRead(LED_BLUE));
  }
  
  digitalWrite(LED_BLUE, HIGH); // WiFi Connected
  Serial.println("\nWiFi Connected!");
  Serial.print("IP: "); Serial.println(WiFi.localIP());

  updateDisplay("ONLINE", WiFi.localIP().toString());

  dht.begin();
  webSocket.begin();
  webSocket.onEvent(webSocketEvent);
}

void loop() {
  webSocket.loop();

  static unsigned long lastUpdate = 0;
  if (millis() - lastUpdate > 2000) {
    lastUpdate = millis();
    broadcastData();
    checkSecurity();
  }
}

void updateDisplay(String status, String ip) {
  display.clearDisplay();
  display.setCursor(0,0);
  display.setTextSize(1);
  display.println("SmartHome IoT");
  display.println("----------------");
  display.print("Status: "); display.println(status);
  display.print("IP: "); display.println(ip);
  display.println("----------------");
  display.print("Temp: "); display.print(dht.readTemperature()); display.println("C");
  display.display();
}

void checkSecurity() {
  int gasVal = analogRead(GAS_PIN);
  bool motion = digitalRead(PIR_PIN);
  
  if (gasVal > 2500 || (motion && alarmState)) {
    digitalWrite(BUZZER_PIN, HIGH);
    digitalWrite(LED_RED, HIGH);
    digitalWrite(LED_GREEN, LOW);
  } else {
    digitalWrite(BUZZER_PIN, LOW);
    digitalWrite(LED_RED, LOW);
    digitalWrite(LED_GREEN, HIGH);
  }
}

void updateActuators() {
  digitalWrite(RELAY_LIGHT, lightState);
  digitalWrite(RELAY_FAN, fanState);
  digitalWrite(RELAY_LOCK, lockState);
  digitalWrite(RELAY_ALARM, alarmState);
}

void broadcastData() {
  StaticJsonDocument<512> doc;
  
  float t = dht.readTemperature();
  float h = dht.readHumidity();
  
  doc["temp"] = isnan(t) ? 0 : t;
  doc["hum"] = isnan(h) ? 0 : h;
  doc["light"] = map(analogRead(LDR_PIN), 0, 4095, 0, 1000);
  doc["gas"] = (analogRead(GAS_PIN) > 2500) ? "Warning" : "Normal";
  doc["motion"] = digitalRead(PIR_PIN) ? "Active" : "Clear";
  
  JsonObject devices = doc.createNestedObject("devices");
  devices["light"] = lightState;
  devices["fan"] = fanState;
  devices["doorLock"] = lockState;
  devices["alarm"] = alarmState;

  String output;
  serializeJson(doc, output);
  webSocket.broadcastTXT(output);
  
  // Update local display with latest temp
  updateDisplay("RUNNING", WiFi.localIP().toString());
}

void webSocketEvent(uint8_t num, WStype_t type, uint8_t * payload, size_t length) {
  if (type == WStype_TEXT) {
    // Pulse blue LED on data rx
    digitalWrite(LED_BLUE, LOW);
    
    StaticJsonDocument<256> doc;
    DeserializationError error = deserializeJson(doc, payload);

    if (!error) {
      String device = doc["device"];
      bool state = doc["state"];

      if (device == "light") lightState = state;
      else if (device == "fan") fanState = state;
      else if (device == "doorLock") lockState = state;
      else if (device == "alarm") alarmState = state;

      updateActuators();
      broadcastData();
    }
    digitalWrite(LED_BLUE, HIGH);
  }
}
