# ESP32 Circuit Analysis & Integration

I have carefully analyzed your **Cirkit Designer** diagram. Here is a very important finding:

**Your diagram features a standard ESP32 (ESP-WROOM-32), not an ESP32-S3.** 
The previous configuration used pins that would cause a standard ESP32 to crash (like GPIO 8, 9, and 11, which are internal flash memory pins). Your wiring in the diagram actually uses the *correct, safe pins* for a standard ESP32!

I have updated the codebase to perfectly match the exact wiring you drew in the diagram.

## 1. Corrected Pin Mapping (Exact Match to Your Diagram)

| Component | Pin (GPIO) | Type | Notes / Trace from Diagram |
| :--- | :--- | :--- | :--- |
| **I2C SDA (OLED)** | GPIO 21 | Data | Orange wire, 6th pin from top-right. |
| **I2C SCL (OLED)** | GPIO 22 | Clock | Yellow wire, 3rd pin from top-right. |
| **DHT11 Sensor** | GPIO 4 | Input | Green wire, 13th pin from top-right. |
| **PIR Sensor** | GPIO 5 | Input | Cyan wire, 10th pin from top-right. |
| **LDR (Light)** | GPIO 35 | Analog | Orange wire, 6th pin from top-left. Safe analog pin. |
| **MQ (Gas)** | GPIO 34 | Analog | Blue wire, 5th pin from top-left. Safe analog pin. |
| **Buzzer** | GPIO 26 | Output | Purple wire, 7th pin from bottom-left. |
| **Relay 1 (Light)** | GPIO 13 | Output | Cyan wire, 3rd pin from bottom-left. |
| **Relay 2 (Fan)**   | GPIO 12 | Output | Red wire, 4th pin from bottom-left. |
| **Relay 3 (Door)**  | GPIO 14 | Output | Yellow wire, 5th pin from bottom-left. |
| **Relay 4 (Alarm)** | GPIO 27 | Output | Blue wire, 6th pin from bottom-left. |
| **Green LED** | GPIO 15 | Output | Green wire, 16th pin from top-right. |
| **Red LED** | GPIO 16 | Output | Pink wire, 12th pin from top-right. |
| **Blue LED** | GPIO 17 | Output | Blue wire, 11th pin from top-right. |

## 2. Wiring Notes & Best Practices
*   **Power:** You have the VCC of the **MQ Gas Sensor** and the **Relays** connected to the 5V/VIN rail. This is **correct**. They need 5V to trigger reliably.
*   **LDR:** Ensure the LDR module is outputting an analog signal to GPIO 35 (usually labeled "A0" on the module).
*   **Grounds:** All your ground connections cleanly tie back to the common ground rail. This is perfect.

---

### Firmware Update Completed
I have re-written `esp32_firmware.ino` to use these exact pins and removed the "S3" specific code. The display will now automatically use standard I2C pins, and all analog reads are on safe pins (34 and 35).
