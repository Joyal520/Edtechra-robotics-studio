// Central Image & Circuit Diagram Mapping System for EdTechra Electronics Academy
// Automatically unifies all 100 existing educational illustrations with all 75 supplied technical diagrams.
window.DIAGRAM_ASSETS = {
  "ref-esp32-devkit-top-view": {
    "path": "assets/diagrams/reference/esp32-devkit-top-view.png",
    "alt": "ESP32 DevKit V1 Top View",
    "title": "ESP32 DevKit V1 Top View",
    "pins": "30-pin layout (3V3, VIN, GND, EN, BOOT, GPIO)",
    "notes": "OK: Matches 30-pin ESP-WROOM-32 DevKit V1",
    "kind": "reference"
  },
  "ref-esp32-pinout-master": {
    "path": "assets/diagrams/reference/esp32-pinout-master.png",
    "alt": "ESP32 Master Pinout",
    "title": "ESP32 Master Pinout",
    "pins": "All 30 pins; Input-only: 34,35,36,39; Avoid: 0,2,12,15",
    "notes": "OK: Verified 30-pin ESP32 DevKit V1 pinout; GPIO 0 noted on BOOT button",
    "kind": "reference"
  },
  "ref-breadboard-layout": {
    "path": "assets/diagrams/reference/breadboard-layout.png",
    "alt": "Breadboard Layout Reference",
    "title": "Breadboard Layout Reference",
    "pins": "Power rails (+,-), 5-hole terminal columns, central trench",
    "notes": "OK: Standard solderless breadboard internal connectivity",
    "kind": "reference"
  },
  "ref-project-pin-map-table": {
    "path": "assets/diagrams/reference/project-pin-map-table.png",
    "alt": "Project Pin Map Master Table",
    "title": "Project Pin Map Master Table",
    "pins": "All 30 ESP32 projects",
    "notes": "OK: Zero GPIO conflicts; no avoid-pins used",
    "kind": "reference"
  },
  "safety-led-polarity": {
    "path": "assets/diagrams/safety/led-polarity.png",
    "alt": "LED Polarity & Resistor Safety",
    "title": "LED Polarity & Resistor Safety",
    "pins": "Anode (+), Cathode (-), 220 Ω resistor",
    "notes": "OK: Standard LED polarity and series resistor protection",
    "kind": "safety"
  },
  "safety-resistor-colour-code-220": {
    "path": "assets/diagrams/safety/resistor-colour-code-220.png",
    "alt": "220 Ohm Resistor Colour Code",
    "title": "220 Ohm Resistor Colour Code",
    "pins": "Red-Red-Brown-Gold (220 Ω ±5%)",
    "notes": "OK: Verified 4-band IEC 60062 colour code",
    "kind": "safety"
  },
  "safety-echo-voltage-divider": {
    "path": "assets/diagrams/safety/echo-voltage-divider.png",
    "alt": "HC-SR04 ECHO Voltage Divider",
    "title": "HC-SR04 ECHO Voltage Divider",
    "pins": "VIN (5V), GPIO 5 (TRIG), GPIO 18 (ECHO via 1 kΩ / 2 kΩ), GND",
    "notes": "OK: 5V * 2k/(1k+2k) = 3.33V safe for 3.3V ESP32 GPIO",
    "kind": "safety"
  },
  "safety-battery-safety": {
    "path": "assets/diagrams/safety/battery-safety.png",
    "alt": "Battery & Low-Voltage Safety",
    "title": "Battery & Low-Voltage Safety",
    "pins": "Low-voltage DC only (3.3V-12V), Common GND, no mains",
    "notes": "OK: Core low-voltage electrical safety rules",
    "kind": "safety"
  },
  "safety-motor-driver-power-and-common-ground": {
    "path": "assets/diagrams/safety/motor-driver-power-and-common-ground.png",
    "alt": "Motor Driver Power & Common Ground",
    "title": "Motor Driver Power & Common Ground",
    "pins": "L298N +12V, Battery Pack, USB Power Bank, Common GND",
    "notes": "OK: Separate motor power and mandatory common ground",
    "kind": "safety"
  },
  "safety-relay-low-voltage-load": {
    "path": "assets/diagrams/safety/relay-low-voltage-load.png",
    "alt": "Relay Low-Voltage DC Load Safety",
    "title": "Relay Low-Voltage DC Load Safety",
    "pins": "VIN (5V), GPIO 26, GND, Relay COM/NO, 5V-6V supply, Flyback Diode",
    "notes": "OK: Low-voltage DC only; never mains",
    "kind": "safety"
  },
  "wiring-first-led": {
    "path": "assets/diagrams/wiring/first-led__wiring.png",
    "alt": "First LED Wiring",
    "title": "First LED Wiring",
    "pins": "Red LED: GPIO 23 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "kind": "wiring"
  },
  "schematic-first-led": {
    "path": "assets/diagrams/schematics/first-led__schematic.png",
    "alt": "First LED Schematic",
    "title": "First LED Schematic",
    "pins": "Red LED: GPIO 23 (220 Ω); GND",
    "notes": "OK: Standard IEEE symbols; 220 Ω series resistor per LED",
    "kind": "schematic"
  },
  "wiring-one-second-blink": {
    "path": "assets/diagrams/wiring/one-second-blink__wiring.png",
    "alt": "One-Second Blink Wiring",
    "title": "One-Second Blink Wiring",
    "pins": "Red LED: GPIO 23 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "kind": "wiring"
  },
  "schematic-one-second-blink": {
    "path": "assets/diagrams/schematics/one-second-blink__schematic.png",
    "alt": "One-Second Blink Schematic",
    "title": "One-Second Blink Schematic",
    "pins": "Red LED: GPIO 23 (220 Ω); GND",
    "notes": "OK: Standard IEEE symbols; 220 Ω series resistor per LED",
    "kind": "schematic"
  },
  "wiring-fast-blink": {
    "path": "assets/diagrams/wiring/fast-blink__wiring.png",
    "alt": "Fast Blink Wiring",
    "title": "Fast Blink Wiring",
    "pins": "Red LED: GPIO 23 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "kind": "wiring"
  },
  "schematic-fast-blink": {
    "path": "assets/diagrams/schematics/fast-blink__schematic.png",
    "alt": "Fast Blink Schematic",
    "title": "Fast Blink Schematic",
    "pins": "Red LED: GPIO 23 (220 Ω); GND",
    "notes": "OK: Standard IEEE symbols; 220 Ω series resistor per LED",
    "kind": "schematic"
  },
  "wiring-sos-signal": {
    "path": "assets/diagrams/wiring/sos-signal__wiring.png",
    "alt": "SOS Signal Wiring",
    "title": "SOS Signal Wiring",
    "pins": "Red LED: GPIO 23 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "kind": "wiring"
  },
  "schematic-sos-signal": {
    "path": "assets/diagrams/schematics/sos-signal__schematic.png",
    "alt": "SOS Signal Schematic",
    "title": "SOS Signal Schematic",
    "pins": "Red LED: GPIO 23 (220 Ω); GND",
    "notes": "OK: Standard IEEE symbols; 220 Ω series resistor per LED",
    "kind": "schematic"
  },
  "wiring-traffic-lights": {
    "path": "assets/diagrams/wiring/traffic-lights__wiring.png",
    "alt": "Traffic Lights Wiring",
    "title": "Traffic Lights Wiring",
    "pins": "Red: GPIO 25 (220 Ω), Yellow: GPIO 26 (220 Ω), Green: GPIO 27 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "kind": "wiring"
  },
  "schematic-traffic-lights": {
    "path": "assets/diagrams/schematics/traffic-lights__schematic.png",
    "alt": "Traffic Lights Schematic",
    "title": "Traffic Lights Schematic",
    "pins": "Red: GPIO 25 (220 Ω), Yellow: GPIO 26 (220 Ω), Green: GPIO 27 (220 Ω); GND",
    "notes": "OK: Standard IEEE symbols; 220 Ω series resistor per LED",
    "kind": "schematic"
  },
  "wiring-running-lights": {
    "path": "assets/diagrams/wiring/running-lights__wiring.png",
    "alt": "Running Lights Wiring",
    "title": "Running Lights Wiring",
    "pins": "LED 1: GPIO 16 (220 Ω), LED 2: GPIO 17 (220 Ω), LED 3: GPIO 18 (220 Ω), LED 4: GPIO 19 (220 Ω), LED 5: GPIO 21 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "kind": "wiring"
  },
  "schematic-running-lights": {
    "path": "assets/diagrams/schematics/running-lights__schematic.png",
    "alt": "Running Lights Schematic",
    "title": "Running Lights Schematic",
    "pins": "LED 1: GPIO 16 (220 Ω), LED 2: GPIO 17 (220 Ω), LED 3: GPIO 18 (220 Ω), LED 4: GPIO 19 (220 Ω), LED 5: GPIO 21 (220 Ω); GND",
    "notes": "OK: Standard IEEE symbols; 220 Ω series resistor per LED",
    "kind": "schematic"
  },
  "wiring-knight-rider": {
    "path": "assets/diagrams/wiring/knight-rider__wiring.png",
    "alt": "Knight Rider Wiring",
    "title": "Knight Rider Wiring",
    "pins": "LED 1: GPIO 16 (220 Ω), LED 2: GPIO 17 (220 Ω), LED 3: GPIO 18 (220 Ω), LED 4: GPIO 19 (220 Ω), LED 5: GPIO 21 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "kind": "wiring"
  },
  "schematic-knight-rider": {
    "path": "assets/diagrams/schematics/knight-rider__schematic.png",
    "alt": "Knight Rider Schematic",
    "title": "Knight Rider Schematic",
    "pins": "LED 1: GPIO 16 (220 Ω), LED 2: GPIO 17 (220 Ω), LED 3: GPIO 18 (220 Ω), LED 4: GPIO 19 (220 Ω), LED 5: GPIO 21 (220 Ω); GND",
    "notes": "OK: Standard IEEE symbols; 220 Ω series resistor per LED",
    "kind": "schematic"
  },
  "wiring-random-lights": {
    "path": "assets/diagrams/wiring/random-lights__wiring.png",
    "alt": "Random Lights Wiring",
    "title": "Random Lights Wiring",
    "pins": "LED 1: GPIO 16 (220 Ω), LED 2: GPIO 17 (220 Ω), LED 3: GPIO 18 (220 Ω), LED 4: GPIO 19 (220 Ω), LED 5: GPIO 21 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "kind": "wiring"
  },
  "schematic-random-lights": {
    "path": "assets/diagrams/schematics/random-lights__schematic.png",
    "alt": "Random Lights Schematic",
    "title": "Random Lights Schematic",
    "pins": "LED 1: GPIO 16 (220 Ω), LED 2: GPIO 17 (220 Ω), LED 3: GPIO 18 (220 Ω), LED 4: GPIO 19 (220 Ω), LED 5: GPIO 21 (220 Ω); GND",
    "notes": "OK: Standard IEEE symbols; 220 Ω series resistor per LED",
    "kind": "schematic"
  },
  "wiring-dj-lights": {
    "path": "assets/diagrams/wiring/dj-lights__wiring.png",
    "alt": "DJ Lights Wiring",
    "title": "DJ Lights Wiring",
    "pins": "LED 1: GPIO 16 (220 Ω), LED 2: GPIO 17 (220 Ω), LED 3: GPIO 18 (220 Ω), LED 4: GPIO 19 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "kind": "wiring"
  },
  "schematic-dj-lights": {
    "path": "assets/diagrams/schematics/dj-lights__schematic.png",
    "alt": "DJ Lights Schematic",
    "title": "DJ Lights Schematic",
    "pins": "LED 1: GPIO 16 (220 Ω), LED 2: GPIO 17 (220 Ω), LED 3: GPIO 18 (220 Ω), LED 4: GPIO 19 (220 Ω); GND",
    "notes": "OK: Standard IEEE symbols; 220 Ω series resistor per LED",
    "kind": "schematic"
  },
  "wiring-police-lights": {
    "path": "assets/diagrams/wiring/police-lights__wiring.png",
    "alt": "Police Lights Wiring",
    "title": "Police Lights Wiring",
    "pins": "Red: GPIO 25 (220 Ω), Blue: GPIO 26 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "kind": "wiring"
  },
  "schematic-police-lights": {
    "path": "assets/diagrams/schematics/police-lights__schematic.png",
    "alt": "Police Lights Schematic",
    "title": "Police Lights Schematic",
    "pins": "Red: GPIO 25 (220 Ω), Blue: GPIO 26 (220 Ω); GND",
    "notes": "OK: Standard IEEE symbols; 220 Ω series resistor per LED",
    "kind": "schematic"
  },
  "wiring-first-buzzer": {
    "path": "assets/diagrams/wiring/first-buzzer__wiring.png",
    "alt": "First Buzzer Wiring",
    "title": "First Buzzer Wiring",
    "pins": "Active Buzzer (3.3V): + GPIO 22, - GND",
    "notes": "OK: Verified buzzer and INPUT_PULLUP button connections",
    "kind": "wiring"
  },
  "schematic-first-buzzer": {
    "path": "assets/diagrams/schematics/first-buzzer__schematic.png",
    "alt": "First Buzzer Schematic",
    "title": "First Buzzer Schematic",
    "pins": "Active Buzzer (3.3V): + GPIO 22, - GND",
    "notes": "OK: Standard IEEE symbols; verified pins",
    "kind": "schematic"
  },
  "wiring-sos-sound": {
    "path": "assets/diagrams/wiring/sos-sound__wiring.png",
    "alt": "SOS Sound Wiring",
    "title": "SOS Sound Wiring",
    "pins": "Active Buzzer (3.3V): + GPIO 22, - GND",
    "notes": "OK: Verified buzzer and INPUT_PULLUP button connections",
    "kind": "wiring"
  },
  "schematic-sos-sound": {
    "path": "assets/diagrams/schematics/sos-sound__schematic.png",
    "alt": "SOS Sound Schematic",
    "title": "SOS Sound Schematic",
    "pins": "Active Buzzer (3.3V): + GPIO 22, - GND",
    "notes": "OK: Standard IEEE symbols; verified pins",
    "kind": "schematic"
  },
  "wiring-electronic-doorbell": {
    "path": "assets/diagrams/wiring/electronic-doorbell__wiring.png",
    "alt": "Electronic Doorbell Wiring",
    "title": "Electronic Doorbell Wiring",
    "pins": "Buttons (INPUT_PULLUP -> GND): GPIO 4; Active Buzzer (3.3V): + GPIO 22, - GND",
    "notes": "OK: Verified buzzer and INPUT_PULLUP button connections",
    "kind": "wiring"
  },
  "schematic-electronic-doorbell": {
    "path": "assets/diagrams/schematics/electronic-doorbell__schematic.png",
    "alt": "Electronic Doorbell Schematic",
    "title": "Electronic Doorbell Schematic",
    "pins": "Buttons (INPUT_PULLUP -> GND): GPIO 4; Active Buzzer (3.3V): + GPIO 22, - GND",
    "notes": "OK: Standard IEEE symbols; verified pins",
    "kind": "schematic"
  },
  "wiring-police-siren": {
    "path": "assets/diagrams/wiring/police-siren__wiring.png",
    "alt": "Police Siren Wiring",
    "title": "Police Siren Wiring",
    "pins": "Passive Buzzer: + GPIO 22, - GND",
    "notes": "OK: Verified buzzer and INPUT_PULLUP button connections",
    "kind": "wiring"
  },
  "schematic-police-siren": {
    "path": "assets/diagrams/schematics/police-siren__schematic.png",
    "alt": "Police Siren Schematic",
    "title": "Police Siren Schematic",
    "pins": "Passive Buzzer: + GPIO 22, - GND",
    "notes": "OK: Standard IEEE symbols; verified pins",
    "kind": "schematic"
  },
  "soil-moisture-traffic-light": {
    "path": "assets/diagrams/soil-traffic/soil-moisture-traffic-light.png",
    "alt": "ESP32 soil moisture sensor connected to red, yellow and green LED indicators.",
    "title": "Soil Moisture Traffic Light System",
    "pins": "Soil AO -> GPIO 34; Red -> GPIO 25; Yellow -> GPIO 26; Green -> GPIO 27",
    "kind": "reference"
  },
  "soil-traffic-circuit": {
    "path": "assets/diagrams/soil-traffic/complete-circuit.svg",
    "alt": "Complete Circuit Diagram: Soil AO GPIO 34, Red GPIO 25, Yellow GPIO 26, Green GPIO 27",
    "title": "Soil Moisture Traffic Light System — Complete Circuit Diagram",
    "pins": "Soil VCC: 3V3, GND: GND, AO: GPIO 34; Red: GPIO 25 (220 Ω); Yellow: GPIO 26 (220 Ω); Green: GPIO 27 (220 Ω)",
    "kind": "wiring"
  },
  "soil-traffic-breadboard": {
    "path": "assets/diagrams/soil-traffic/breadboard-wiring.svg",
    "alt": "Breadboard Wiring: Capacitive Soil Sensor and 3 Traffic Light LEDs",
    "title": "Breadboard Layout — Soil Sensor & Three Traffic Light LEDs",
    "pins": "Soil AO -> GPIO 34; Red -> GPIO 25; Yellow -> GPIO 26; Green -> GPIO 27; Common GND",
    "kind": "wiring"
  },
  "soil-traffic-conditions": {
    "path": "assets/diagrams/soil-traffic/three-conditions.svg",
    "alt": "Three Soil Conditions: Dry Soil (Red), Average Moisture (Yellow), Good Moisture (Green)",
    "title": "Three Soil Conditions — DRY, AVERAGE, GOOD",
    "pins": "Dry -> Red LED; Average -> Yellow LED; Good -> Green LED",
    "kind": "reference"
  },
  "proj-virtual-buzzer-wire": {
    "path": "assets/diagrams/projects/virtual-buzzer-wire.png",
    "alt": "Virtual Buzzer Wire Game — ESP32 circuit with wire loop, wand, and buzzer.",
    "title": "Virtual Buzzer Wire Game",
    "pins": "Buzzer (+): GPIO 25; Buzzer (-): GND",
    "kind": "reference"
  },
  "proj-virtual-locker": {
    "path": "assets/diagrams/projects/virtual-locker.png",
    "alt": "Unlock the Virtual Locker — ESP32 Morse code secret locker with passive buzzer and solenoid lock.",
    "title": "Unlock the Virtual Locker",
    "pins": "Passive Buzzer (+): GPIO 18; Passive Buzzer (-): GND",
    "kind": "reference"
  },
  "proj-soilsense-monitor": {
    "path": "assets/diagrams/projects/soilsense-monitor.jpg",
    "alt": "SoilSense – Smart Soil Moisture Monitor: ESP32 microcontroller reading capacitive soil moisture sensor with live digital gauge.",
    "title": "SoilSense – Smart Soil Moisture Monitor",
    "pins": "Sensor VCC: 3V3; Sensor GND: GND; Sensor AOUT: GPIO 34",
    "kind": "reference"
  },
  "wiring-soilsense-monitor": {
    "path": "assets/diagrams/wiring/soilsense-monitor__wiring.svg",
    "alt": "SoilSense Wiring Diagram: Capacitive Soil Moisture Sensor VCC to 3V3, GND to GND, AOUT to ESP32 GPIO 34",
    "title": "SoilSense — ESP32 & Soil Sensor Wiring",
    "pins": "VCC: 3V3; GND: GND; AOUT: GPIO 34",
    "kind": "wiring"
  },
  "proj-finger-light-controller": {
    "path": "assets/diagrams/projects/finger-light-controller.jpg",
    "alt": "Finger Light Controller — ESP32 + AI Hand Tracking controlling 5 LEDs with webcam finger counting.",
    "title": "Finger Light Controller",
    "pins": "LED 1: GPIO 16; LED 2: GPIO 17; LED 3: GPIO 18; LED 4: GPIO 19; LED 5: GPIO 21; GND",
    "kind": "reference"
  },
  "wiring-finger-light-controller": {
    "path": "assets/diagrams/wiring/finger-light-controller__wiring.svg",
    "alt": "Finger Light Controller Wiring Diagram: 5 LEDs with 220 Ohm resistors on ESP32 GPIO 16, 17, 18, 19, 21 and common GND",
    "title": "Finger Light Controller — 5-LED ESP32 Wiring",
    "pins": "LED 1: GPIO 16; LED 2: GPIO 17; LED 3: GPIO 18; LED 4: GPIO 19; LED 5: GPIO 21 (220 Ω each); GND",
    "kind": "wiring"
  },
  "proj-water-tank-buzzer-alert": {
    "path": "assets/diagrams/projects/water-tank-buzzer-alert.jpg",
    "alt": "Smart Water Tank Buzzer Alert — ESP32 with analogue water level sensor in a container and active buzzer on breadboard.",
    "title": "Smart Water Tank Buzzer Alert",
    "pins": "Water Sensor Signal: GPIO 34; Active Buzzer IN: GPIO 25; Common 3V3 & GND",
    "kind": "reference"
  },
  "wiring-water-tank-buzzer-alert": {
    "path": "assets/diagrams/wiring/water-tank-buzzer-alert__wiring.svg",
    "alt": "Smart Water Tank Buzzer Alert Wiring Diagram: Water Sensor on GPIO 34, Active Buzzer Module on GPIO 25, 3V3 and GND",
    "title": "Smart Water Tank Buzzer Alert — ESP32 Wiring",
    "pins": "Sensor VCC: 3V3, GND: GND, Signal: GPIO 34; Buzzer VCC: 3V3, GND: GND, IN: GPIO 25",
    "kind": "wiring"
  },
  "proj-automatic-water-tank-filling": {
    "path": "assets/diagrams/projects/automatic-water-tank-filling.jpg",
    "alt": "Automatic Water Tank Filling System — ESP32, water sensor in receiving tank, relay module, external battery supply, and DC pump in source tank.",
    "title": "Automatic Water Tank Filling System",
    "pins": "Sensor Signal: GPIO 34; Relay IN: GPIO 26; External Pump Supply -> COM / NO -> Pump",
    "kind": "reference"
  },
  "wiring-automatic-water-tank-filling": {
    "path": "assets/diagrams/wiring/automatic-water-tank-filling__wiring.svg",
    "alt": "Automatic Water Tank Filling System Wiring Diagram: Sensor on GPIO 34, Relay IN on GPIO 26, Pump via COM and NO",
    "title": "Automatic Water Tank Filling System — Complete Wiring",
    "pins": "Sensor: VCC 3V3, GND GND, Signal GPIO 34; Relay: IN GPIO 26; Pump: Supply+ -> COM, NO -> Pump+",
    "kind": "wiring"
  },
  "relay-com-no-nc": {
    "path": "assets/diagrams/wiring/automatic-water-tank-filling__relay.svg",
    "alt": "Understanding the Relay: COM, NO, and NC terminals in OFF and ON states",
    "title": "Understanding the Relay — COM, NO & NC",
    "pins": "COM (Common), NO (Normally Open), NC (Normally Closed)",
    "kind": "schematic"
  },
  "proj-water-pump-controller": {
    "path": "assets/diagrams/projects/water-pump-controller.jpg",
    "alt": "ESP32 Water Pump Controller (Relay + Wi-Fi App) — ESP32, 1-channel relay, smartphone Wi-Fi app, and DC water pump.",
    "title": "ESP32 Water Pump Controller",
    "pins": "Relay IN: GPIO 26; Wi-Fi AP: WaterPump_Controller (192.168.4.1); Pump via COM & NO",
    "kind": "reference"
  },
  "wiring-water-pump-controller": {
    "path": "assets/diagrams/wiring/water-pump-controller__wiring.svg",
    "alt": "ESP32 Water Pump Controller Wiring Diagram: Relay IN on GPIO 26, Pump switched via COM and NO",
    "title": "ESP32 Water Pump Controller — Wiring Diagram",
    "pins": "Relay: VCC 3.3V/5V, GND GND, IN GPIO 26; Pump: Supply+ -> COM, NO -> Pump+",
    "kind": "wiring"
  },
  "wiring-virtual-buzzer-wire": {
    "path": "assets/diagrams/wiring/virtual-buzzer-wire__wiring.svg",
    "alt": "Virtual Buzzer Wire Game Wiring Diagram: ESP32 GPIO 25 to Buzzer (+), GND to Buzzer (-)",
    "title": "Virtual Buzzer Wire Game — ESP32 Wiring",
    "pins": "Buzzer (+): GPIO 25; Buzzer (-): GND",
    "kind": "wiring"
  },
  "wiring-virtual-locker": {
    "path": "assets/diagrams/wiring/virtual-locker__wiring.svg",
    "alt": "Unlock the Virtual Locker Wiring Diagram: ESP32 GPIO 18 to Passive Buzzer (+), GND to Passive Buzzer (-)",
    "title": "Unlock the Virtual Locker — ESP32 Wiring",
    "pins": "Passive Buzzer (+): GPIO 18; Passive Buzzer (-): GND",
    "kind": "wiring"
  },
  "wiring-esp32-interactive-mini-piano": {
    "path": "assets/diagrams/wiring/esp32-interactive-mini-piano__wiring.svg",
    "alt": "ESP32 Interactive Mini Piano Wiring Diagram (GPIO 18 to Passive Buzzer +, GND to -)",
    "title": "ESP32 Interactive Mini Piano — Wiring Diagram (GPIO 18 + GND)",
    "pins": "Passive Buzzer: (+) GPIO 18, (-) GND; USB to Computer (115200 baud)",
    "notes": "Verified 30-pin ESP32 DevKit V1 GPIO 18 passive buzzer wiring",
    "kind": "wiring"
  },
  "wiring-mini-piano": {
    "path": "assets/diagrams/wiring/mini-piano__wiring.png",
    "alt": "Mini Piano Wiring",
    "title": "Mini Piano Wiring",
    "pins": "Buttons (INPUT_PULLUP -> GND): GPIO 4, GPIO 21, GPIO 19, GPIO 18; Passive Buzzer: + GPIO 22, - GND",
    "notes": "OK: Verified buzzer and INPUT_PULLUP button connections",
    "kind": "wiring"
  },
  "schematic-mini-piano": {
    "path": "assets/diagrams/schematics/mini-piano__schematic.png",
    "alt": "Mini Piano Schematic",
    "title": "Mini Piano Schematic",
    "pins": "Buttons (INPUT_PULLUP -> GND): GPIO 4, GPIO 21, GPIO 19, GPIO 18; Passive Buzzer: + GPIO 22, - GND",
    "notes": "OK: Standard IEEE symbols; verified pins",
    "kind": "schematic"
  },
  "wiring-security-alarm": {
    "path": "assets/diagrams/wiring/security-alarm__wiring.png",
    "alt": "Security Alarm Wiring",
    "title": "Security Alarm Wiring",
    "pins": "HC-SR04: VCC VIN(5V), TRIG GPIO 5, ECHO GPIO 18 (1 kΩ/2 kΩ divider); Red LED: GPIO 23 (220 Ω); Active Buzzer: GPIO 22; GND",
    "notes": "OK: 1k/2k divider on ECHO; 220 Ω on LED; 3.3V active buzzer",
    "kind": "wiring"
  },
  "schematic-security-alarm": {
    "path": "assets/diagrams/schematics/security-alarm__schematic.png",
    "alt": "Security Alarm Schematic",
    "title": "Security Alarm Schematic",
    "pins": "HC-SR04: VCC VIN(5V), TRIG GPIO 5, ECHO GPIO 18 (1 kΩ/2 kΩ divider); Red LED: GPIO 23 (220 Ω); Active Buzzer: GPIO 22; GND",
    "notes": "OK: Verified HC-SR04 divider, LED, and buzzer schematic",
    "kind": "schematic"
  },
  "wiring-light-detector": {
    "path": "assets/diagrams/wiring/light-detector__wiring.png",
    "alt": "Light Detector Wiring",
    "title": "Light Detector Wiring",
    "pins": "LDR: 3V3 -> GPIO 34; 10 kΩ: GPIO 34 -> GND; Red LED: GPIO 23 (220 Ω) -> GND",
    "notes": "OK: LDR divider on input-only GPIO 34; 220 Ω on LED",
    "kind": "wiring"
  },
  "schematic-light-detector": {
    "path": "assets/diagrams/schematics/light-detector__schematic.png",
    "alt": "Light Detector Schematic",
    "title": "Light Detector Schematic",
    "pins": "LDR: 3V3 -> GPIO 34; 10 kΩ: GPIO 34 -> GND; Red LED: GPIO 23 (220 Ω) -> GND",
    "notes": "OK: Standard IEEE symbols; verified LDR divider",
    "kind": "schematic"
  },
  "wiring-automatic-night-light": {
    "path": "assets/diagrams/wiring/automatic-night-light__wiring.png",
    "alt": "Automatic Night Light Wiring",
    "title": "Automatic Night Light Wiring",
    "pins": "LDR: 3V3 -> GPIO 34; 10 kΩ: GPIO 34 -> GND; Red LED: GPIO 23 (220 Ω) -> GND",
    "notes": "OK: LDR divider on input-only GPIO 34; 220 Ω on LED",
    "kind": "wiring"
  },
  "schematic-automatic-night-light": {
    "path": "assets/diagrams/schematics/automatic-night-light__schematic.png",
    "alt": "Automatic Night Light Schematic",
    "title": "Automatic Night Light Schematic",
    "pins": "LDR: 3V3 -> GPIO 34; 10 kΩ: GPIO 34 -> GND; Red LED: GPIO 23 (220 Ω) -> GND",
    "notes": "OK: Standard IEEE symbols; verified LDR divider",
    "kind": "schematic"
  },
  "wiring-temperature-monitor": {
    "path": "assets/diagrams/wiring/temperature-monitor__wiring.png",
    "alt": "Temperature Monitor Wiring",
    "title": "Temperature Monitor Wiring",
    "pins": "DHT11: VCC 3V3, DATA GPIO 32, GND; OLED 0.96\" I2C: VCC 3V3, GND, SDA GPIO 21, SCL GPIO 22",
    "notes": "OK: 3.3V power to DHT11 and OLED; I2C on 21/22",
    "kind": "wiring"
  },
  "schematic-temperature-monitor": {
    "path": "assets/diagrams/schematics/temperature-monitor__schematic.png",
    "alt": "Temperature Monitor Schematic",
    "title": "Temperature Monitor Schematic",
    "pins": "DHT11: VCC 3V3, DATA GPIO 32, GND; OLED 0.96\" I2C: VCC 3V3, GND, SDA GPIO 21, SCL GPIO 22",
    "notes": "OK: Standard schematic; verified DHT11 + OLED pins",
    "kind": "schematic"
  },
  "wiring-soil-moisture-detector": {
    "path": "assets/diagrams/wiring/soil-moisture-detector__wiring.png",
    "alt": "Soil Moisture Detector Wiring",
    "title": "Soil Moisture Detector Wiring",
    "pins": "Soil Sensor: VCC 3V3, GND, AO GPIO 35; Status LED: GPIO 23 (220 Ω)",
    "notes": "OK: Verified analog sensor and 220 Ω LED connections",
    "kind": "wiring"
  },
  "schematic-soil-moisture-detector": {
    "path": "assets/diagrams/schematics/soil-moisture-detector__schematic.png",
    "alt": "Soil Moisture Detector Schematic",
    "title": "Soil Moisture Detector Schematic",
    "pins": "Soil Sensor: VCC 3V3, GND, AO GPIO 35; Status LED: GPIO 23 (220 Ω)",
    "notes": "OK: Standard IEEE symbols; verified pins",
    "kind": "schematic"
  },
  "wiring-water-level-monitor": {
    "path": "assets/diagrams/wiring/water-level-monitor__wiring.png",
    "alt": "Water Level Monitor Wiring",
    "title": "Water Level Monitor Wiring",
    "pins": "Water Sensor: VCC 3V3, GND, AO GPIO 33; Red: GPIO 25 (220 Ω), Yellow: GPIO 26 (220 Ω), Green: GPIO 27 (220 Ω)",
    "notes": "OK: Verified analog sensor and 220 Ω LED connections",
    "kind": "wiring"
  },
  "schematic-water-level-monitor": {
    "path": "assets/diagrams/schematics/water-level-monitor__schematic.png",
    "alt": "Water Level Monitor Schematic",
    "title": "Water Level Monitor Schematic",
    "pins": "Water Sensor: VCC 3V3, GND, AO GPIO 33; Red: GPIO 25 (220 Ω), Yellow: GPIO 26 (220 Ω), Green: GPIO 27 (220 Ω)",
    "notes": "OK: Standard IEEE symbols; verified pins",
    "kind": "schematic"
  },
  "wiring-water-tank-alarm": {
    "path": "assets/diagrams/wiring/water-tank-alarm__wiring.png",
    "alt": "Water Tank Alarm Wiring",
    "title": "Water Tank Alarm Wiring",
    "pins": "Water Sensor: VCC 3V3, GND, AO GPIO 33; Red: GPIO 25 (220 Ω), Yellow: GPIO 26 (220 Ω), Green: GPIO 27 (220 Ω)",
    "notes": "OK: Verified analog sensor and 220 Ω LED connections",
    "kind": "wiring"
  },
  "schematic-water-tank-alarm": {
    "path": "assets/diagrams/schematics/water-tank-alarm__schematic.png",
    "alt": "Water Tank Alarm Schematic",
    "title": "Water Tank Alarm Schematic",
    "pins": "Water Sensor: VCC 3V3, GND, AO GPIO 33; Red: GPIO 25 (220 Ω), Yellow: GPIO 26 (220 Ω), Green: GPIO 27 (220 Ω)",
    "notes": "OK: Standard IEEE symbols; verified pins",
    "kind": "schematic"
  },
  "wiring-automatic-plant-watering": {
    "path": "assets/diagrams/wiring/automatic-plant-watering__wiring.png",
    "alt": "Automatic Plant Watering Wiring",
    "title": "Automatic Plant Watering Wiring",
    "pins": "Soil Sensor (3V3, AO GPIO 35, GND); Relay: IN GPIO 26, VCC VIN(5V), GND; 5V-6V DC Pump on own 5-6V Battery via COM/NO + Flyback Diode; Common GND",
    "notes": "OK: Low-voltage DC load via relay COM/NO; common GND; no mains",
    "kind": "wiring"
  },
  "schematic-automatic-plant-watering": {
    "path": "assets/diagrams/schematics/automatic-plant-watering__schematic.png",
    "alt": "Automatic Plant Watering Schematic",
    "title": "Automatic Plant Watering Schematic",
    "pins": "Soil Sensor (3V3, AO GPIO 35, GND); Relay: IN GPIO 26, VCC VIN(5V), GND; 5V-6V DC Pump on own 5-6V Battery via COM/NO + Flyback Diode; Common GND",
    "notes": "OK: Standard IEEE symbols; low-voltage DC only",
    "kind": "schematic"
  },
  "wiring-smart-irrigation": {
    "path": "assets/diagrams/wiring/smart-irrigation__wiring.png",
    "alt": "Smart Irrigation Wiring",
    "title": "Smart Irrigation Wiring",
    "pins": "Soil Sensor (3V3, AO GPIO 35, GND); Relay: IN GPIO 26, VCC VIN(5V), GND; 5V-6V DC Pump on own 5-6V Battery via COM/NO + Flyback Diode; Common GND",
    "notes": "OK: Low-voltage DC load via relay COM/NO; common GND; no mains",
    "kind": "wiring"
  },
  "schematic-smart-irrigation": {
    "path": "assets/diagrams/schematics/smart-irrigation__schematic.png",
    "alt": "Smart Irrigation Schematic",
    "title": "Smart Irrigation Schematic",
    "pins": "Soil Sensor (3V3, AO GPIO 35, GND); Relay: IN GPIO 26, VCC VIN(5V), GND; 5V-6V DC Pump on own 5-6V Battery via COM/NO + Flyback Diode; Common GND",
    "notes": "OK: Standard IEEE symbols; low-voltage DC only",
    "kind": "schematic"
  },
  "wiring-automatic-fan": {
    "path": "assets/diagrams/wiring/automatic-fan__wiring.png",
    "alt": "Automatic Fan Wiring",
    "title": "Automatic Fan Wiring",
    "pins": "DHT11 (3V3, DATA GPIO 32, GND); Relay: IN GPIO 26, VCC VIN(5V), GND; 5V DC Fan on own 5-6V Battery via COM/NO; Common GND",
    "notes": "OK: Low-voltage DC load via relay COM/NO; common GND; no mains",
    "kind": "wiring"
  },
  "schematic-automatic-fan": {
    "path": "assets/diagrams/schematics/automatic-fan__schematic.png",
    "alt": "Automatic Fan Schematic",
    "title": "Automatic Fan Schematic",
    "pins": "DHT11 (3V3, DATA GPIO 32, GND); Relay: IN GPIO 26, VCC VIN(5V), GND; 5V DC Fan on own 5-6V Battery via COM/NO; Common GND",
    "notes": "OK: Standard IEEE symbols; low-voltage DC only",
    "kind": "schematic"
  },
  "wiring-smart-street-light": {
    "path": "assets/diagrams/wiring/smart-street-light__wiring.png",
    "alt": "Smart Street Light Wiring",
    "title": "Smart Street Light Wiring",
    "pins": "LDR Divider (3V3->LDR->GPIO 34, 10 kΩ->GND); Relay: IN GPIO 26, VCC VIN(5V), GND; 5V LED Lamp on own 5-6V Battery via COM/NO; Common GND",
    "notes": "OK: Low-voltage DC load via relay COM/NO; common GND; no mains",
    "kind": "wiring"
  },
  "schematic-smart-street-light": {
    "path": "assets/diagrams/schematics/smart-street-light__schematic.png",
    "alt": "Smart Street Light Schematic",
    "title": "Smart Street Light Schematic",
    "pins": "LDR Divider (3V3->LDR->GPIO 34, 10 kΩ->GND); Relay: IN GPIO 26, VCC VIN(5V), GND; 5V LED Lamp on own 5-6V Battery via COM/NO; Common GND",
    "notes": "OK: Standard IEEE symbols; low-voltage DC only",
    "kind": "schematic"
  },
  "wiring-mini-robot-car": {
    "path": "assets/diagrams/wiring/mini-robot-car__wiring.png",
    "alt": "Mini Robot Car Wiring",
    "title": "Mini Robot Car Wiring",
    "pins": "L298N: IN1 GPIO 27, IN2 GPIO 26, IN3 GPIO 25, IN4 GPIO 33, ENA GPIO 14, ENB GPIO 32; 2x TT Motors on OUT1-4; Battery->+12V/GND; USB Power Bank->ESP32; Common GND",
    "notes": "OK: Motors on L298N only; separate power; common GND",
    "kind": "wiring"
  },
  "schematic-mini-robot-car": {
    "path": "assets/diagrams/schematics/mini-robot-car__schematic.png",
    "alt": "Mini Robot Car Schematic",
    "title": "Mini Robot Car Schematic",
    "pins": "L298N: IN1 GPIO 27, IN2 GPIO 26, IN3 GPIO 25, IN4 GPIO 33, ENA GPIO 14, ENB GPIO 32; 2x TT Motors on OUT1-4; Battery->+12V/GND; USB Power Bank->ESP32; Common GND",
    "notes": "OK: Standard IEEE schematic; verified L298N & common GND",
    "kind": "schematic"
  },
  "wiring-obstacle-avoiding-robot": {
    "path": "assets/diagrams/wiring/obstacle-avoiding-robot__wiring.png",
    "alt": "Obstacle-Avoiding Robot Wiring",
    "title": "Obstacle-Avoiding Robot Wiring",
    "pins": "L298N: IN1 GPIO 27, IN2 GPIO 26, IN3 GPIO 25, IN4 GPIO 33, ENA GPIO 14, ENB GPIO 32; 2x TT Motors on OUT1-4; Battery->+12V/GND; USB Power Bank->ESP32; Common GND; HC-SR04: TRIG GPIO 5, ECHO GPIO 18 (1 kΩ/2 kΩ divider), VCC VIN",
    "notes": "OK: Motors on L298N only; separate power; common GND",
    "kind": "wiring"
  },
  "schematic-obstacle-avoiding-robot": {
    "path": "assets/diagrams/schematics/obstacle-avoiding-robot__schematic.png",
    "alt": "Obstacle-Avoiding Robot Schematic",
    "title": "Obstacle-Avoiding Robot Schematic",
    "pins": "L298N: IN1 GPIO 27, IN2 GPIO 26, IN3 GPIO 25, IN4 GPIO 33, ENA GPIO 14, ENB GPIO 32; 2x TT Motors on OUT1-4; Battery->+12V/GND; USB Power Bank->ESP32; Common GND; HC-SR04: TRIG GPIO 5, ECHO GPIO 18 (1 kΩ/2 kΩ divider), VCC VIN",
    "notes": "OK: Standard IEEE schematic; verified L298N & common GND",
    "kind": "schematic"
  },
  "wiring-line-following-robot": {
    "path": "assets/diagrams/wiring/line-following-robot__wiring.png",
    "alt": "Line-Following Robot Wiring",
    "title": "Line-Following Robot Wiring",
    "pins": "L298N: IN1 GPIO 27, IN2 GPIO 26, IN3 GPIO 25, IN4 GPIO 33, ENA GPIO 14, ENB GPIO 32; 2x TT Motors on OUT1-4; Battery->+12V/GND; USB Power Bank->ESP32; Common GND; 2x IR Line Sensors: OUT GPIO 34 & GPIO 35, VCC 3V3, GND",
    "notes": "OK: Motors on L298N only; separate power; common GND",
    "kind": "wiring"
  },
  "schematic-line-following-robot": {
    "path": "assets/diagrams/schematics/line-following-robot__schematic.png",
    "alt": "Line-Following Robot Schematic",
    "title": "Line-Following Robot Schematic",
    "pins": "L298N: IN1 GPIO 27, IN2 GPIO 26, IN3 GPIO 25, IN4 GPIO 33, ENA GPIO 14, ENB GPIO 32; 2x TT Motors on OUT1-4; Battery->+12V/GND; USB Power Bank->ESP32; Common GND; 2x IR Line Sensors: OUT GPIO 34 & GPIO 35, VCC 3V3, GND",
    "notes": "OK: Standard IEEE schematic; verified L298N & common GND",
    "kind": "schematic"
  },
  "wiring-bluetooth-robot": {
    "path": "assets/diagrams/wiring/bluetooth-robot__wiring.png",
    "alt": "Bluetooth Robot Wiring",
    "title": "Bluetooth Robot Wiring",
    "pins": "L298N: IN1 GPIO 27, IN2 GPIO 26, IN3 GPIO 25, IN4 GPIO 33, ENA GPIO 14, ENB GPIO 32; 2x TT Motors on OUT1-4; Battery->+12V/GND; USB Power Bank->ESP32; Common GND; Built-in ESP32 Bluetooth (no extra module)",
    "notes": "OK: Motors on L298N only; separate power; common GND",
    "kind": "wiring"
  },
  "schematic-bluetooth-robot": {
    "path": "assets/diagrams/schematics/bluetooth-robot__schematic.png",
    "alt": "Bluetooth Robot Schematic",
    "title": "Bluetooth Robot Schematic",
    "pins": "L298N: IN1 GPIO 27, IN2 GPIO 26, IN3 GPIO 25, IN4 GPIO 33, ENA GPIO 14, ENB GPIO 32; 2x TT Motors on OUT1-4; Battery->+12V/GND; USB Power Bank->ESP32; Common GND; Built-in ESP32 Bluetooth (no extra module)",
    "notes": "OK: Standard IEEE schematic; verified L298N & common GND",
    "kind": "schematic"
  },
  "schematic-first-led-battery-only": {
    "path": "assets/diagrams/schematics/first-led-battery-only__schematic.png",
    "alt": "First LED (Battery Only) Schematic",
    "title": "First LED (Battery Only) Schematic",
    "pins": "9 V Battery, 330 Ω, 1 LED (No ESP32)",
    "notes": "OK: 330 Ω series resistor limits LED current",
    "kind": "schematic"
  },
  "schematic-switch-controlled-led": {
    "path": "assets/diagrams/schematics/switch-controlled-led__schematic.png",
    "alt": "Switch-Controlled LED Schematic",
    "title": "Switch-Controlled LED Schematic",
    "pins": "9 V Battery, Switch, 330 Ω, 1 LED (No ESP32)",
    "notes": "OK: SPST switch + 330 Ω series resistor",
    "kind": "schematic"
  },
  "schematic-two-led-series": {
    "path": "assets/diagrams/schematics/two-led-series__schematic.png",
    "alt": "Two LEDs in Series Schematic",
    "title": "Two LEDs in Series Schematic",
    "pins": "9 V Battery, 330 Ω, 2 LEDs in Series (No ESP32)",
    "notes": "OK: 2 LEDs wired anode-to-cathode in series",
    "kind": "schematic"
  },
  "schematic-series-led": {
    "path": "assets/diagrams/schematics/series-led__schematic.png",
    "alt": "Series LED Circuit Schematic",
    "title": "Series LED Circuit Schematic",
    "pins": "9 V Battery, 330 Ω, 3 LEDs in Series (No ESP32)",
    "notes": "OK: 3 LEDs in series with 330 Ω resistor",
    "kind": "schematic"
  },
  "schematic-parallel-led": {
    "path": "assets/diagrams/schematics/parallel-led__schematic.png",
    "alt": "Parallel LED Circuit Schematic",
    "title": "Parallel LED Circuit Schematic",
    "pins": "9 V Battery, 2x 330 Ω, 2 LEDs in Parallel (No ESP32)",
    "notes": "OK: Separate 330 Ω resistor per parallel LED branch",
    "kind": "schematic"
  }
};

window.CIRCUIT_BY_SLUG = {
  "first-led": {
    "wiring": "wiring-first-led",
    "pins": "Red LED: GPIO 23 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "schematic": "schematic-first-led"
  },
  "one-second-blink": {
    "wiring": "wiring-one-second-blink",
    "pins": "Red LED: GPIO 23 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "schematic": "schematic-one-second-blink"
  },
  "fast-blink": {
    "wiring": "wiring-fast-blink",
    "pins": "Red LED: GPIO 23 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "schematic": "schematic-fast-blink"
  },
  "sos-signal": {
    "wiring": "wiring-sos-signal",
    "pins": "Red LED: GPIO 23 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "schematic": "schematic-sos-signal"
  },
  "traffic-lights": {
    "wiring": "wiring-traffic-lights",
    "pins": "Red: GPIO 25 (220 Ω), Yellow: GPIO 26 (220 Ω), Green: GPIO 27 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "schematic": "schematic-traffic-lights"
  },
  "running-lights": {
    "wiring": "wiring-running-lights",
    "pins": "LED 1: GPIO 16 (220 Ω), LED 2: GPIO 17 (220 Ω), LED 3: GPIO 18 (220 Ω), LED 4: GPIO 19 (220 Ω), LED 5: GPIO 21 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "schematic": "schematic-running-lights"
  },
  "knight-rider": {
    "wiring": "wiring-knight-rider",
    "pins": "LED 1: GPIO 16 (220 Ω), LED 2: GPIO 17 (220 Ω), LED 3: GPIO 18 (220 Ω), LED 4: GPIO 19 (220 Ω), LED 5: GPIO 21 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "schematic": "schematic-knight-rider"
  },
  "random-lights": {
    "wiring": "wiring-random-lights",
    "pins": "LED 1: GPIO 16 (220 Ω), LED 2: GPIO 17 (220 Ω), LED 3: GPIO 18 (220 Ω), LED 4: GPIO 19 (220 Ω), LED 5: GPIO 21 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "schematic": "schematic-random-lights"
  },
  "dj-lights": {
    "wiring": "wiring-dj-lights",
    "pins": "LED 1: GPIO 16 (220 Ω), LED 2: GPIO 17 (220 Ω), LED 3: GPIO 18 (220 Ω), LED 4: GPIO 19 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "schematic": "schematic-dj-lights"
  },
  "police-lights": {
    "wiring": "wiring-police-lights",
    "pins": "Red: GPIO 25 (220 Ω), Blue: GPIO 26 (220 Ω); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to GND",
    "schematic": "schematic-police-lights"
  },
  "first-buzzer": {
    "wiring": "wiring-first-buzzer",
    "pins": "Active Buzzer (3.3V): + GPIO 22, - GND",
    "notes": "OK: Verified buzzer and INPUT_PULLUP button connections",
    "schematic": "schematic-first-buzzer"
  },
  "sos-sound": {
    "wiring": "wiring-sos-sound",
    "pins": "Active Buzzer (3.3V): + GPIO 22, - GND",
    "notes": "OK: Verified buzzer and INPUT_PULLUP button connections",
    "schematic": "schematic-sos-sound"
  },
  "electronic-doorbell": {
    "wiring": "wiring-electronic-doorbell",
    "pins": "Buttons (INPUT_PULLUP -> GND): GPIO 4; Active Buzzer (3.3V): + GPIO 22, - GND",
    "notes": "OK: Verified buzzer and INPUT_PULLUP button connections",
    "schematic": "schematic-electronic-doorbell"
  },
  "police-siren": {
    "wiring": "wiring-police-siren",
    "pins": "Passive Buzzer: + GPIO 22, - GND",
    "notes": "OK: Verified buzzer and INPUT_PULLUP button connections",
    "schematic": "schematic-police-siren"
  },
  "virtual-buzzer-wire": {
    "wiring": "wiring-virtual-buzzer-wire",
    "pins": "Buzzer (+): GPIO 25, Buzzer (-): GND",
    "notes": "OK: Direct USB Web Serial control on GPIO 25 at 115200 baud",
    "schematic": "schematic-first-buzzer"
  },
  "virtual-locker": {
    "wiring": "wiring-virtual-locker",
    "pins": "Passive Buzzer (+): GPIO 18, Passive Buzzer (-): GND",
    "notes": "OK: Passive buzzer PWM tone() on GPIO 18 at 115200 baud",
    "schematic": "schematic-police-siren"
  },
  "soil-moisture-traffic-lights": {
    "wiring": "soil-traffic-circuit",
    "pins": "Soil VCC: 3.3V, GND: GND, AO: GPIO 34; Red: GPIO 25 (220 Ω); Yellow: GPIO 26 (220 Ω); Green: GPIO 27 (220 Ω)",
    "notes": "Analogue output AO on safe 3.3V ADC GPIO 34; 220 Ω series resistor per LED"
  },
  "soilsense-monitor": {
    "wiring": "wiring-soilsense-monitor",
    "pins": "Sensor VCC: 3V3, GND: GND, AOUT: GPIO 34",
    "notes": "OK: 3.3V safe ADC1 input on GPIO 34 at 115200 baud",
    "schematic": "schematic-soil-moisture-detector"
  },
  "finger-light-controller": {
    "wiring": "wiring-finger-light-controller",
    "pins": "LED 1: GPIO 16, LED 2: GPIO 17, LED 3: GPIO 18, LED 4: GPIO 19, LED 5: GPIO 21 (220 Ω each); GND",
    "notes": "OK: 220 Ω series resistor per LED; cathodes to common GND; 115200 baud USB Serial",
    "schematic": "schematic-dj-lights"
  },
  "water-tank-buzzer-alert": {
    "wiring": "wiring-water-tank-buzzer-alert",
    "pins": "Water Sensor: VCC 3.3V, GND GND, Signal GPIO 34; Active Buzzer Module: VCC 3.3V, GND GND, IN GPIO 25",
    "notes": "Use a 3.3V Active Buzzer Module on GPIO 25; bare buzzers may require a transistor driver.",
    "schematic": "schematic-water-tank-alarm"
  },
  "automatic-water-tank-filling": {
    "wiring": "wiring-automatic-water-tank-filling",
    "pins": "Water Sensor: VCC 3.3V, GND GND, Signal GPIO 34; Relay IN: GPIO 26 (check 3.3V/5V module rating); Pump: External Supply+ -> COM, NO -> Pump+",
    "notes": "Use COM & NO with separate pump power supply + 1N4007 flyback diode; never power pump from ESP32 GPIO.",
    "schematic": "relay-com-no-nc"
  },
  "water-pump-controller": {
    "wiring": "wiring-water-pump-controller",
    "pins": "Relay IN: GPIO 26, VCC: 3.3V (or VIN/5V if module requires), GND: GND; Pump: External Supply+ -> COM, NO -> Pump+",
    "notes": "Wi-Fi AP SSID: WaterPump_Controller (pass: pump1234) at http://192.168.4.1; never route pump current through ESP32.",
    "schematic": "relay-com-no-nc"
  },
  "esp32-interactive-mini-piano": {
    "wiring": "wiring-esp32-interactive-mini-piano",
    "pins": "Passive Buzzer: (+) GPIO 18, (-) GND; USB to Computer (115200 baud)",
    "notes": "Verified 30-pin ESP32 DevKit V1 GPIO 18 passive buzzer wiring"
  },
  "mini-piano": {
    "wiring": "wiring-mini-piano",
    "pins": "Buttons (INPUT_PULLUP -> GND): GPIO 4, GPIO 21, GPIO 19, GPIO 18; Passive Buzzer: + GPIO 22, - GND",
    "notes": "OK: Verified buzzer and INPUT_PULLUP button connections",
    "schematic": "schematic-mini-piano"
  },
  "security-alarm": {
    "wiring": "wiring-security-alarm",
    "pins": "HC-SR04: VCC VIN(5V), TRIG GPIO 5, ECHO GPIO 18 (1 kΩ/2 kΩ divider); Red LED: GPIO 23 (220 Ω); Active Buzzer: GPIO 22; GND",
    "notes": "OK: 1k/2k divider on ECHO; 220 Ω on LED; 3.3V active buzzer",
    "schematic": "schematic-security-alarm"
  },
  "light-detector": {
    "wiring": "wiring-light-detector",
    "pins": "LDR: 3V3 -> GPIO 34; 10 kΩ: GPIO 34 -> GND; Red LED: GPIO 23 (220 Ω) -> GND",
    "notes": "OK: LDR divider on input-only GPIO 34; 220 Ω on LED",
    "schematic": "schematic-light-detector"
  },
  "automatic-night-light": {
    "wiring": "wiring-automatic-night-light",
    "pins": "LDR: 3V3 -> GPIO 34; 10 kΩ: GPIO 34 -> GND; Red LED: GPIO 23 (220 Ω) -> GND",
    "notes": "OK: LDR divider on input-only GPIO 34; 220 Ω on LED",
    "schematic": "schematic-automatic-night-light"
  },
  "temperature-monitor": {
    "wiring": "wiring-temperature-monitor",
    "pins": "DHT11: VCC 3V3, DATA GPIO 32, GND; OLED 0.96\" I2C: VCC 3V3, GND, SDA GPIO 21, SCL GPIO 22",
    "notes": "OK: 3.3V power to DHT11 and OLED; I2C on 21/22",
    "schematic": "schematic-temperature-monitor"
  },
  "soil-moisture-detector": {
    "wiring": "wiring-soil-moisture-detector",
    "pins": "Soil Sensor: VCC 3V3, GND, AO GPIO 35; Status LED: GPIO 23 (220 Ω)",
    "notes": "OK: Verified analog sensor and 220 Ω LED connections",
    "schematic": "schematic-soil-moisture-detector"
  },
  "water-level-monitor": {
    "wiring": "wiring-water-level-monitor",
    "pins": "Water Sensor: VCC 3V3, GND, AO GPIO 33; Red: GPIO 25 (220 Ω), Yellow: GPIO 26 (220 Ω), Green: GPIO 27 (220 Ω)",
    "notes": "OK: Verified analog sensor and 220 Ω LED connections",
    "schematic": "schematic-water-level-monitor"
  },
  "water-tank-alarm": {
    "wiring": "wiring-water-tank-alarm",
    "pins": "Water Sensor: VCC 3V3, GND, AO GPIO 33; Red: GPIO 25 (220 Ω), Yellow: GPIO 26 (220 Ω), Green: GPIO 27 (220 Ω)",
    "notes": "OK: Verified analog sensor and 220 Ω LED connections",
    "schematic": "schematic-water-tank-alarm"
  },
  "automatic-plant-watering": {
    "wiring": "wiring-automatic-plant-watering",
    "pins": "Soil Sensor (3V3, AO GPIO 35, GND); Relay: IN GPIO 26, VCC VIN(5V), GND; 5V-6V DC Pump on own 5-6V Battery via COM/NO + Flyback Diode; Common GND",
    "notes": "OK: Low-voltage DC load via relay COM/NO; common GND; no mains",
    "schematic": "schematic-automatic-plant-watering"
  },
  "smart-irrigation": {
    "wiring": "wiring-smart-irrigation",
    "pins": "Soil Sensor (3V3, AO GPIO 35, GND); Relay: IN GPIO 26, VCC VIN(5V), GND; 5V-6V DC Pump on own 5-6V Battery via COM/NO + Flyback Diode; Common GND",
    "notes": "OK: Low-voltage DC load via relay COM/NO; common GND; no mains",
    "schematic": "schematic-smart-irrigation"
  },
  "automatic-fan": {
    "wiring": "wiring-automatic-fan",
    "pins": "DHT11 (3V3, DATA GPIO 32, GND); Relay: IN GPIO 26, VCC VIN(5V), GND; 5V DC Fan on own 5-6V Battery via COM/NO; Common GND",
    "notes": "OK: Low-voltage DC load via relay COM/NO; common GND; no mains",
    "schematic": "schematic-automatic-fan"
  },
  "smart-street-light": {
    "wiring": "wiring-smart-street-light",
    "pins": "LDR Divider (3V3->LDR->GPIO 34, 10 kΩ->GND); Relay: IN GPIO 26, VCC VIN(5V), GND; 5V LED Lamp on own 5-6V Battery via COM/NO; Common GND",
    "notes": "OK: Low-voltage DC load via relay COM/NO; common GND; no mains",
    "schematic": "schematic-smart-street-light"
  },
  "mini-robot-car": {
    "wiring": "wiring-mini-robot-car",
    "pins": "L298N: IN1 GPIO 27, IN2 GPIO 26, IN3 GPIO 25, IN4 GPIO 33, ENA GPIO 14, ENB GPIO 32; 2x TT Motors on OUT1-4; Battery->+12V/GND; USB Power Bank->ESP32; Common GND",
    "notes": "OK: Motors on L298N only; separate power; common GND",
    "schematic": "schematic-mini-robot-car"
  },
  "obstacle-avoiding-robot": {
    "wiring": "wiring-obstacle-avoiding-robot",
    "pins": "L298N: IN1 GPIO 27, IN2 GPIO 26, IN3 GPIO 25, IN4 GPIO 33, ENA GPIO 14, ENB GPIO 32; 2x TT Motors on OUT1-4; Battery->+12V/GND; USB Power Bank->ESP32; Common GND; HC-SR04: TRIG GPIO 5, ECHO GPIO 18 (1 kΩ/2 kΩ divider), VCC VIN",
    "notes": "OK: Motors on L298N only; separate power; common GND",
    "schematic": "schematic-obstacle-avoiding-robot"
  },
  "line-following-robot": {
    "wiring": "wiring-line-following-robot",
    "pins": "L298N: IN1 GPIO 27, IN2 GPIO 26, IN3 GPIO 25, IN4 GPIO 33, ENA GPIO 14, ENB GPIO 32; 2x TT Motors on OUT1-4; Battery->+12V/GND; USB Power Bank->ESP32; Common GND; 2x IR Line Sensors: OUT GPIO 34 & GPIO 35, VCC 3V3, GND",
    "notes": "OK: Motors on L298N only; separate power; common GND",
    "schematic": "schematic-line-following-robot"
  },
  "bluetooth-robot": {
    "wiring": "wiring-bluetooth-robot",
    "pins": "L298N: IN1 GPIO 27, IN2 GPIO 26, IN3 GPIO 25, IN4 GPIO 33, ENA GPIO 14, ENB GPIO 32; 2x TT Motors on OUT1-4; Battery->+12V/GND; USB Power Bank->ESP32; Common GND; Built-in ESP32 Bluetooth (no extra module)",
    "notes": "OK: Motors on L298N only; separate power; common GND",
    "schematic": "schematic-bluetooth-robot"
  },
  "first-led-battery-only": {
    "schematic": "schematic-first-led-battery-only",
    "pins": "9 V Battery, 330 Ω, 1 LED (No ESP32)",
    "notes": "OK: 330 Ω series resistor limits LED current"
  },
  "switch-controlled-led": {
    "schematic": "schematic-switch-controlled-led",
    "pins": "9 V Battery, Switch, 330 Ω, 1 LED (No ESP32)",
    "notes": "OK: SPST switch + 330 Ω series resistor"
  },
  "two-led-series": {
    "schematic": "schematic-two-led-series",
    "pins": "9 V Battery, 330 Ω, 2 LEDs in Series (No ESP32)",
    "notes": "OK: 2 LEDs wired anode-to-cathode in series"
  },
  "series-led": {
    "schematic": "schematic-series-led",
    "pins": "9 V Battery, 330 Ω, 3 LEDs in Series (No ESP32)",
    "notes": "OK: 3 LEDs in series with 330 Ω resistor"
  },
  "parallel-led": {
    "schematic": "schematic-parallel-led",
    "pins": "9 V Battery, 2x 330 Ω, 2 LEDs in Parallel (No ESP32)",
    "notes": "OK: Separate 330 Ω resistor per parallel LED branch"
  }
};

window.ASSET_MAP = Object.assign({}, window.__EXISTING_ASSETS || {}, window.DIAGRAM_ASSETS);

window.getAsset = function(id) {
  return window.ASSET_MAP[id] || null;
};

window.getCircuitDiagrams = function(slug) {
  const entry = window.CIRCUIT_BY_SLUG[slug];
  if (!entry) return null;
  return {
    wiring: entry.wiring ? window.ASSET_MAP[entry.wiring] : null,
    wiringId: entry.wiring || null,
    schematic: entry.schematic ? window.ASSET_MAP[entry.schematic] : null,
    schematicId: entry.schematic || null,
    pins: entry.pins || '',
    notes: entry.notes || ''
  };
};
