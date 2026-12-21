// EdTechra Electronics Academy — Verified Projects Data (Part 2: Sensors, Automation, Robotics)
// Every pin assignment matches assets/diagrams/manifest.csv 100%.

window.PROJECTS_DATA = window.PROJECTS_DATA || {};

Object.assign(window.PROJECTS_DATA, {
  // =========================================================================
  // SENSOR PROJECTS (ESP32)
  // =========================================================================
  "light-detector": {
    id: "light-detector",
    name: "Light Detector",
    cat: "Sensor",
    diff: "Medium",
    time: "30 min",
    img: "ldr-bright-light",
    diagramSlug: "light-detector",
    esp32: true,
    explain: "An LDR (Light-Dependent Resistor) changes resistance with brightness. Paired with a 10 kΩ resistor, it creates a voltage divider that ESP32 GPIO 34 can read as a number from 0 to 4095.",
    objective: "Build an LDR light sensor on GPIO 34 with a status LED on GPIO 23 and watch live light readings.",
    safetyDiagrams: ["safety-led-polarity"],
    safetyWarning: "Power the LDR voltage divider from 3V3 (never 5 V/VIN), because ESP32 analog pins tolerate 3.3 V maximum.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Reads analog brightness on input-only GPIO 34." },
      { img: "ldr-sensor", name: "LDR (Photoresistor)", qty: 1, purpose: "Changes resistance based on room light." },
      { img: "resistor-colour-bands", name: "10 kΩ Resistor", qty: 1, purpose: "Forms a voltage divider with the LDR." },
      { img: "led-colours", name: "Red LED + 220 Ω Resistor", qty: 1, purpose: "Lights up when brightness crosses the threshold." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Holds the divider and LED." }
    ],
    pins: [
      ["LDR Leg 1", "ESP32 3V3"],
      ["LDR Leg 2 + 10 kΩ Leg 1 (Junction)", "GPIO 34 (Input-Only ADC)"],
      ["10 kΩ Leg 2", "ESP32 GND"],
      ["Red LED + 220 Ω", "GPIO 23"],
      ["Red LED Cathode (−)", "ESP32 GND"]
    ],
    steps: [
      ["Place the LDR on the breadboard.", "LDR has no polarity — either leg can go on either side.", "ldr-sensor"],
      ["Wire one LDR leg to 3V3 and the other leg to a 10 kΩ resistor.", "Connect the other end of the 10 kΩ resistor to GND.", "wiring-light-detector"],
      ["Connect the LDR + 10 kΩ junction to GPIO 34.", "GPIO 34 is an input-only ADC pin ideal for analog sensors.", "ref-esp32-pinout-master"],
      ["Wire the Red LED + 220 Ω resistor to GPIO 23 and cathode (−) to GND.", "Check every connection against the schematic.", "schematic-light-detector"]
    ],
    code: `// Light Detector — LDR Divider on GPIO 34, LED on GPIO 23
const int LDR_PIN   = 34;  // Input-only ADC pin (0..4095)
const int LED_PIN   = 23;
const int THRESHOLD = 2000; // Higher value = brighter light

void setup() {
  Serial.begin(115200);
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  int lightVal = analogRead(LDR_PIN);
  Serial.print("Light reading: ");
  Serial.println(lightVal);

  // LED turns ON in bright light
  digitalWrite(LED_PIN, lightVal > THRESHOLD ? HIGH : LOW);
  delay(200);
}`,
    codeNotes: [
      "`analogRead(LDR_PIN)` returns a number between 0 (dark) and 4095 (very bright).",
      "Open Arduino Serial Monitor at 115200 baud to see live numbers as you shade or shine a torch on the LDR."
    ],
    resultImg: "ldr-bright-light",
    resultText: "Shine a flashlight on the LDR and watch the Serial Monitor numbers jump while the LED turns ON!",
    trouble: [
      ["Readings stuck at 0 or 4095", "Check that the 10 kΩ resistor goes to GND and the LDR goes to 3V3, with GPIO 34 at the middle junction."],
      ["Threshold doesn't trigger", "Watch your room's bright vs dark values in Serial Monitor and set `THRESHOLD` halfway between them."]
    ],
    challenge: "Print 'BRIGHT' or 'DARK' in the Serial Monitor whenever the state changes."
  },

  "automatic-night-light": {
    id: "automatic-night-light",
    name: "Automatic Night Light",
    cat: "Sensor",
    diff: "Medium",
    time: "30 min",
    img: "automatic-night-light",
    diagramSlug: "automatic-night-light",
    esp32: true,
    explain: "By flipping the comparison (`light < THRESHOLD`), your light detector becomes an automatic night light that turns ON whenever the room gets dark!",
    objective: "Use the LDR divider on GPIO 34 to automatically switch ON the LED on GPIO 23 in darkness.",
    safetyDiagrams: ["safety-led-polarity"],
    safetyWarning: "Power the LDR divider from 3V3 only. Always keep the 220 Ω resistor in series with the LED.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Decides when it is dark enough to turn on the light." },
      { img: "ldr-sensor", name: "LDR + 10 kΩ Resistor", qty: 1, purpose: "Senses room darkness." },
      { img: "led-colours", name: "Red/White LED + 220 Ω Resistor", qty: 1, purpose: "Automatically glows when dark." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Connects sensor and light." }
    ],
    pins: [
      ["LDR", "3V3 → GPIO 34"],
      ["10 kΩ Resistor", "GPIO 34 → GND"],
      ["LED + 220 Ω", "GPIO 23"],
      ["LED Cathode (−)", "GND"]
    ],
    steps: [
      ["Wire the LDR between 3V3 and GPIO 34, and 10 kΩ between GPIO 34 and GND.", "Same clean voltage divider as Light Detector.", "wiring-automatic-night-light"],
      ["Wire the LED + 220 Ω resistor to GPIO 23 and cathode (−) to GND.", "Verify with the schematic before plugging in USB.", "schematic-automatic-night-light"]
    ],
    code: `// Automatic Night Light — LDR on GPIO 34, LED on GPIO 23
const int LDR_PIN   = 34;
const int LED_PIN   = 23;
const int THRESHOLD = 1500; // Lower = darker

void setup() {
  Serial.begin(115200);
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  int light = analogRead(LDR_PIN);
  Serial.println(light);

  if (light < THRESHOLD) {
    digitalWrite(LED_PIN, HIGH); // Dark -> Night light ON
  } else {
    digitalWrite(LED_PIN, LOW);  // Bright -> Night light OFF
  }
  delay(200);
}`,
    codeNotes: [
      "`light < THRESHOLD` turns the LED ON when darkness falls.",
      "Adjust `THRESHOLD` using your room's readings in the Serial Monitor."
    ],
    resultImg: "ldr-darkness",
    resultText: "Cup your hand over the LDR to block the light — the night-light LED turns ON automatically!",
    trouble: [
      ["LED flickers on and off at dusk", "Add hysteresis: turn ON below 1400 and turn OFF only above 1700."]
    ],
    challenge: "Add hysteresis (`ON < 1400`, `OFF > 1700`) so the night light never flickers in dim lighting."
  },

  "temperature-monitor": {
    id: "temperature-monitor",
    name: "Temperature Monitor",
    cat: "Sensor",
    diff: "Medium",
    time: "40 min",
    img: "digital-temperature-monitor",
    diagramSlug: "temperature-monitor",
    esp32: true,
    explain: "The DHT11 measures both temperature (°C) and humidity (%) digitally, and the ESP32 displays live readings on a crisp 0.96\" I2C OLED screen.",
    objective: "Wire a DHT11 sensor (GPIO 32) and an I2C OLED display (SDA 21, SCL 22) to build a digital weather monitor.",
    safetyDiagrams: ["safety-battery-safety"],
    safetyWarning: "Power both the DHT11 and the 0.96\" OLED from 3V3 (not VIN). Install 'DHT sensor library' and 'Adafruit SSD1306' in Arduino IDE Library Manager.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Reads DHT11 and drives the OLED screen over I2C." },
      { img: "dht11-sensor", name: "DHT11 Sensor Module", qty: 1, purpose: "Measures temperature and relative humidity." },
      { img: "digital-temperature-monitor", name: "0.96\" I2C OLED Display", qty: 1, purpose: "Shows live temperature and humidity." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Connects sensor and display." }
    ],
    pins: [
      ["DHT11 VCC", "ESP32 3V3"],
      ["DHT11 DATA", "GPIO 32"],
      ["DHT11 GND", "ESP32 GND"],
      ["OLED VCC", "ESP32 3V3"],
      ["OLED GND", "ESP32 GND"],
      ["OLED SDA", "GPIO 21 (I2C SDA)"],
      ["OLED SCL", "GPIO 22 (I2C SCL)"]
    ],
    steps: [
      ["Connect 3V3 and GND to the breadboard power rails.", "Both the DHT11 and OLED run cleanly on 3.3 V.", "ref-breadboard-layout"],
      ["Wire the DHT11 sensor.", "VCC → 3V3, GND → GND, DATA → GPIO 32.", "dht11-sensor"],
      ["Wire the 0.96\" OLED display.", "VCC → 3V3, GND → GND, SDA → GPIO 21, SCL → GPIO 22.", "wiring-temperature-monitor"],
      ["Verify every pin against the schematic.", "Make sure SDA (21) and SCL (22) are not swapped.", "schematic-temperature-monitor"]
    ],
    code: `// Temperature & Humidity Monitor — DHT11 (GPIO 32) + OLED (SDA 21, SCL 22)
// Install in Arduino IDE Library Manager: "DHT sensor library" & "Adafruit SSD1306"
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
#include <DHT.h>

#define DHT_PIN  32
#define DHT_TYPE DHT11
DHT dht(DHT_PIN, DHT_TYPE);
Adafruit_SSD1306 display(128, 64, &Wire, -1);

void setup() {
  Serial.begin(115200);
  dht.begin();
  Wire.begin(21, 22); // SDA = 21, SCL = 22
  if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {
    Serial.println("OLED not found! Check SDA=21, SCL=22");
  }
  display.clearDisplay();
  display.setTextColor(SSD1306_WHITE);
}

void loop() {
  float h = dht.readHumidity();
  float t = dht.readTemperature();

  if (isnan(h) || isnan(t)) {
    Serial.println("DHT11 read failed — check GPIO 32 wiring");
    delay(2000);
    return;
  }

  Serial.printf("Temp: %.1f C | Humidity: %.1f %%\\n", t, h);
  display.clearDisplay();
  display.setTextSize(1); display.setCursor(0, 0);
  display.println("EDTECHRA WEATHER");
  display.setTextSize(2); display.setCursor(0, 18);
  display.print(t, 1); display.println(" C");
  display.setCursor(0, 42);
  display.print(h, 0); display.println(" % RH");
  display.display();
  delay(2000);
}`,
    codeNotes: [
      "`Wire.begin(21, 22)` starts I2C communication on ESP32's default SDA (21) and SCL (22) pins.",
      "DHT11 updates about once every 2 seconds, so `delay(2000)` prevents read errors."
    ],
    resultImg: "digital-temperature-monitor",
    resultText: "Your OLED screen displays live room temperature in °C and humidity in % — breathe gently near the sensor to see humidity rise!",
    trouble: [
      ["OLED stays blank", "Check SDA→21 and SCL→22, and confirm 3V3/GND. Some OLEDs use address `0x3D` instead of `0x3C`."],
      ["DHT11 prints 'read failed'", "Confirm DATA is on GPIO 32 and you selected a 3-pin DHT11 module (bare 4-pin DHT11s need a 10 kΩ pull-up resistor between DATA and 3V3)."]
    ],
    challenge: "Add a comfort message on the OLED: show 'HOT!' if temperature exceeds 30 °C."
  },

  "soil-moisture-detector": {
    id: "soil-moisture-detector",
    name: "Soil Moisture Detector",
    cat: "Sensor",
    diff: "Medium",
    time: "30 min",
    img: "soil-moisture-monitor",
    diagramSlug: "soil-moisture-detector",
    esp32: true,
    explain: "Wet soil conducts electricity much better than dry soil. The ESP32 reads the sensor's analog output (AO) on GPIO 35 and lights a warning LED when a plant needs water!",
    objective: "Wire a soil moisture sensor (AO on GPIO 35) and a status LED (GPIO 23) to detect dry soil.",
    safetyDiagrams: ["safety-led-polarity"],
    safetyWarning: "Power the soil sensor from 3V3 so AO stays safely within 0–3.3 V. Keep the top electronics board dry — only insert the fork probe into soil.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Reads soil moisture analog signal on GPIO 35." },
      { img: "soil-moisture-sensor", name: "Soil Moisture Sensor", qty: 1, purpose: "Measures how wet or dry the soil is." },
      { img: "led-colours", name: "Red LED + 220 Ω Resistor", qty: 1, purpose: "Turns ON when the soil is too dry." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Connects sensor and status LED." }
    ],
    pins: [
      ["Soil Sensor VCC", "ESP32 3V3"],
      ["Soil Sensor GND", "ESP32 GND"],
      ["Soil Sensor AO", "GPIO 35 (Input-Only ADC)"],
      ["Status LED + 220 Ω", "GPIO 23"],
      ["Status LED Cathode (−)", "ESP32 GND"]
    ],
    steps: [
      ["Place the Soil Moisture Sensor probe and module.", "Keep the top electronics board dry — only the fork tips go into soil.", "soil-moisture-sensor"],
      ["Connect Soil Sensor power: VCC → 3V3 and GND → GND.", "Always power from 3V3 so the signal stays safe for ESP32.", "ref-esp32-pinout-master"],
      ["Connect Soil Sensor AO to GPIO 35.", "GPIO 35 is an input-only analog pin.", "wiring-soil-moisture-detector"],
      ["Wire the Red Status LED + 220 Ω resistor to GPIO 23 and cathode (−) to GND.", "Verify the full circuit against the schematic.", "schematic-soil-moisture-detector"]
    ],
    code: `// Soil Moisture Detector — Soil AO on GPIO 35, Status LED on GPIO 23
const int SOIL_PIN      = 35;   // Input-only ADC pin
const int LED_PIN       = 23;
const int DRY_THRESHOLD = 2600; // Higher value = drier soil (calibrate in Serial Monitor)

void setup() {
  Serial.begin(115200);
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  int moisture = analogRead(SOIL_PIN);
  Serial.print("Soil reading: ");
  Serial.print(moisture);

  if (moisture > DRY_THRESHOLD) {
    Serial.println(" -> DRY! Water the plant.");
    digitalWrite(LED_PIN, HIGH);
  } else {
    Serial.println(" -> MOIST (OK)");
    digitalWrite(LED_PIN, LOW);
  }
  delay(500);
}`,
    codeNotes: [
      "Most resistive/capacitive soil sensors give a HIGHER analog number in dry air and a LOWER number in wet soil.",
      "Check Serial Monitor at 115200 baud in dry soil vs wet soil, then set `DRY_THRESHOLD` right between them."
    ],
    resultImg: "soil-wet",
    resultText: "In dry soil or air, the warning LED lights up. Insert the probe into damp soil and the LED turns OFF!",
    trouble: [
      ["LED works backwards", "Some sensor modules output low for dry and high for wet — check Serial Monitor values and flip `>` to `<` if needed."]
    ],
    challenge: "Add a Green LED on GPIO 25 (with 220 Ω resistor) that stays ON when soil is nicely moist."
  },

  "water-level-monitor": {
    id: "water-level-monitor",
    name: "Water Level Monitor",
    cat: "Sensor",
    diff: "Hard",
    time: "45 min",
    img: "water-tank-level-monitor",
    diagramSlug: "water-level-monitor",
    esp32: true,
    explain: "A water level sensor outputs a higher analog voltage as water rises up its parallel copper traces. Three colour-coded LEDs show Low (Red), Medium (Yellow), and Full (Green).",
    objective: "Connect a water level sensor (GPIO 33) and 3 indicator LEDs (GPIO 25, 26, 27) to display tank level.",
    safetyDiagrams: ["safety-led-polarity", "safety-resistor-colour-code-220"],
    safetyWarning: "Power the water sensor from 3V3. Never submerge the wire connector pins at the top of the sensor board.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Reads water height on GPIO 33 and drives 3 level LEDs." },
      { img: "water-level-sensor", name: "Water Level Sensor", qty: 1, purpose: "Senses how deep the probe sits in water." },
      { img: "led-colours", name: "Red, Yellow, Green LEDs", qty: 3, purpose: "Show Low, Medium, and Full tank levels." },
      { img: "resistor-colour-bands", name: "220 Ω Resistors", qty: 3, purpose: "One resistor per LED." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Connects sensor and LED bar." }
    ],
    pins: [
      ["Water Sensor VCC (+)", "ESP32 3V3"],
      ["Water Sensor GND (−)", "ESP32 GND"],
      ["Water Sensor AO (S)", "GPIO 33"],
      ["Red LED (Low) + 220 Ω", "GPIO 25"],
      ["Yellow LED (Medium) + 220 Ω", "GPIO 26"],
      ["Green LED (Full) + 220 Ω", "GPIO 27"],
      ["All 3 LED Cathodes (−)", "ESP32 GND"]
    ],
    steps: [
      ["Place the Red, Yellow, and Green LEDs with 220 Ω resistors.", "Connect Red → GPIO 25, Yellow → GPIO 26, Green → GPIO 27, and all cathodes (−) → GND.", "three-led-breadboard-circuit"],
      ["Connect Water Sensor power: VCC → 3V3 and GND → GND.", "Keep the top connector pins dry.", "water-level-sensor"],
      ["Connect Water Sensor Signal (AO) to GPIO 33.", "Check the complete layout in the wiring diagram.", "wiring-water-level-monitor"],
      ["Verify the completed circuit.", "Double-check all 3 resistors and GND before plugging in USB.", "schematic-water-level-monitor"]
    ],
    code: `// Water Level Monitor — Sensor GPIO 33, LEDs GPIO 25 (Red), 26 (Yellow), 27 (Green)
const int WATER_PIN = 33;
const int RED_PIN   = 25;
const int YEL_PIN   = 26;
const int GRN_PIN   = 27;

void setup() {
  Serial.begin(115200);
  pinMode(RED_PIN, OUTPUT);
  pinMode(YEL_PIN, OUTPUT);
  pinMode(GRN_PIN, OUTPUT);
}

void loop() {
  int level = analogRead(WATER_PIN);
  Serial.print("Water level: ");
  Serial.println(level);

  digitalWrite(RED_PIN, level < 900 ? HIGH : LOW);                  // Low
  digitalWrite(YEL_PIN, (level >= 900 && level < 1800) ? HIGH : LOW); // Medium
  digitalWrite(GRN_PIN, level >= 1800 ? HIGH : LOW);                 // Full
  delay(300);
}`,
    codeNotes: [
      "Only one of the 3 LEDs lights up at a time depending on the water level band.",
      "Dip only the striped copper area into a cup of water and watch Serial Monitor at 115200 to fine-tune 900 and 1800."
    ],
    resultImg: "water-tank-level-monitor",
    resultText: "Slowly dip the sensor into a cup of water: Red = Low, Yellow = Medium, Green = Full!",
    trouble: [
      ["Always reads 0", "Check VCC is on 3V3 and signal (S/AO) is on GPIO 33."],
      ["Readings stay high after removing from water", "Gently wipe water droplets off the copper traces with a dry tissue."]
    ],
    challenge: "Change the logic to a 'bar graph' where Medium lights Red+Yellow and Full lights all three LEDs!"
  },

  "soil-moisture-traffic-lights": {
    id: "soil-moisture-traffic-lights",
    name: "Soil Moisture Traffic Light System",
    subtitle: "Understand Soil Moisture Through Red, Yellow and Green Lights.",
    cat: "Sensor",
    diff: "Medium",
    time: "45 min",
    img: "soil-moisture-traffic-light",
    diagramSlug: "soil-moisture-traffic-lights",
    soilTrafficFlow: true,
    esp32: true,
    explain: "Build a smart soil monitoring system! A capacitive soil moisture sensor reads moisture on GPIO 34 (analogue output AO) and automatically lights Red (Dry Soil), Yellow (Average Moisture), or Green (Good Moisture).",
    objective: "Read analogue soil moisture on GPIO 34 and control Red (GPIO 25), Yellow (GPIO 26), and Green (GPIO 27) traffic light LEDs.",
    safetyDiagrams: ["safety-led-polarity"],
    safetyWarning: "Power the soil sensor from 3.3V (3V3) — NEVER 5V — so the analogue output (AO) stays safe for ESP32 GPIO 34. Give each LED its own 220 Ω resistor.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Reads analogue soil values on GPIO 34 and controls the 3 LEDs." },
      { img: "soil-moisture-sensor", name: "Capacitive Soil Moisture Sensor", qty: 1, purpose: "Outputs analogue moisture voltage on AO (safe at 3.3 V)." },
      { img: "led-colours", name: "Red, Yellow & Green LEDs", qty: 3, purpose: "Red = Dry, Yellow = Average, Green = Good moisture." },
      { img: "resistor-colour-bands", name: "220 Ω Resistors", qty: 3, purpose: "One current-limiting resistor per LED." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Builds the circuit cleanly." },
      { img: "esp32-laptop-usb", name: "Micro-USB Data Cable", qty: 1, purpose: "Uploads code and streams live readings to Serial Monitor / USB Monitor." }
    ],
    pins: [
      ["Soil Sensor VCC", "ESP32 3.3V (3V3)"],
      ["Soil Sensor GND", "ESP32 GND"],
      ["Soil Sensor AO (Analogue)", "ESP32 GPIO 34 (ADC Input)"],
      ["Red LED (+ 220 Ω resistor)", "ESP32 GPIO 25"],
      ["Yellow LED (+ 220 Ω resistor)", "ESP32 GPIO 26"],
      ["Green LED (+ 220 Ω resistor)", "ESP32 GPIO 27"],
      ["All 3 LED Cathodes (−)", "ESP32 GND"]
    ],
    steps: [
      ["Connect Soil Sensor power: VCC → 3.3V (3V3) and GND → GND.", "Using 3.3V keeps the sensor's analogue signal safe for ESP32 GPIO 34.", "soil-traffic-breadboard"],
      ["Connect Soil Sensor AO (Analogue Output) → GPIO 34.", "Use AO (not DO) so the ESP32 can measure gradual moisture levels from 0 to 4095.", "soil-traffic-circuit"],
      ["Place Red, Yellow, and Green LEDs with 220 Ω resistors.", "Connect Red → GPIO 25, Yellow → GPIO 26, Green → GPIO 27, and all three short legs (−) → GND.", "soil-traffic-breadboard"]
    ],
    codeFilename: "soil_moisture_traffic_lights",
    code: `// Soil Moisture Traffic Light System
// Soil Sensor AO -> GPIO 34 (3.3V power) | LEDs: Red=25, Yellow=26, Green=27

const int SOIL_PIN   = 34; // Analogue input-only ADC pin
const int RED_LED    = 25; // Dry soil
const int YELLOW_LED = 26; // Average moisture
const int GREEN_LED  = 27; // Good moisture

// --- CALIBRATION SETTINGS ---
// 1. Open Serial Monitor at 115200 baud.
// 2. Record the raw value in DRY air/soil and in MOIST soil.
// 3. For most capacitive sensors, HIGHER raw values = DRIER soil (HIGHER_IS_DRIER = true).
//    If your sensor gives HIGHER values in wet soil, set HIGHER_IS_DRIER = false.
const bool HIGHER_IS_DRIER = true;
const int DRY_THRESHOLD    = 2800; // Drier than this -> RED
const int WET_THRESHOLD    = 1800; // Wetter than this -> GREEN

void setTrafficLight(bool r, bool y, bool g) {
  digitalWrite(RED_LED,    r ? HIGH : LOW);
  digitalWrite(YELLOW_LED, y ? HIGH : LOW);
  digitalWrite(GREEN_LED,  g ? HIGH : LOW);
}

void setup() {
  Serial.begin(115200);
  pinMode(RED_LED, OUTPUT);
  pinMode(YELLOW_LED, OUTPUT);
  pinMode(GREEN_LED, OUTPUT);
  setTrafficLight(false, false, false);
}

void loop() {
  int raw = analogRead(SOIL_PIN);
  const char* state;

  bool isDry  = HIGHER_IS_DRIER ? (raw >= DRY_THRESHOLD) : (raw <= DRY_THRESHOLD);
  bool isGood = HIGHER_IS_DRIER ? (raw <= WET_THRESHOLD) : (raw >= WET_THRESHOLD);

  if (isDry) {
    state = "DRY SOIL";
    setTrafficLight(true, false, false);   // RED ON
  } else if (isGood) {
    state = "GOOD MOISTURE";
    setTrafficLight(false, false, true);   // GREEN ON
  } else {
    state = "AVERAGE MOISTURE";
    setTrafficLight(false, true, false);   // YELLOW ON
  }

  Serial.print("SOIL:");
  Serial.print(raw);
  Serial.print(",");
  Serial.println(state);
  delay(500);
}`,
    codeNotes: [
      "`SOIL_PIN = 34` reads the sensor's analogue voltage (`AO`, 0–4095) — never `DO`.",
      "`HIGHER_IS_DRIER` lets you adapt the sketch to either capacitive sensors (higher = drier) or resistive sensors (higher = wetter).",
      "Always calibrate `DRY_THRESHOLD` and `WET_THRESHOLD` using Serial Monitor at `115200` baud for your specific soil and sensor."
    ],
    resultImg: "soil-moisture-traffic-light",
    resultText: "Red glows in dry soil, Yellow glows in damp average soil, and Green glows in well-watered moist soil!",
    trouble: [
      ["Only one LED ever stays on", "Open Serial Monitor at 115200 baud, note your dry vs wet readings, and update `DRY_THRESHOLD` and `WET_THRESHOLD`."],
      ["Red and Green appear reversed", "Flip `HIGHER_IS_DRIER` from `true` to `false` (or vice versa) to match your sensor's direction."],
      ["One LED never lights up", "Check that LED's polarity (long leg + to 220 Ω resistor, short leg − to GND) and GPIO pin (25/26/27)."]
    ],
    challenge: "Calibrate the thresholds for your real plant pot, then add a gentle blink to the Red LED when soil becomes critically dry!"
  },

  // =========================================================================
  // SMART AUTOMATION PROJECTS (ESP32 + LOW-VOLTAGE RELAYS)
  // =========================================================================
  "automatic-plant-watering": {
    id: "automatic-plant-watering",
    name: "Automatic Plant Watering",
    cat: "Automation",
    diff: "Hard",
    time: "60 min",
    img: "automatic-plant-watering",
    diagramSlug: "automatic-plant-watering",
    esp32: true,
    explain: "A complete closed-loop smart system: the soil sensor measures dryness (GPIO 35), the ESP32 decides, and a 5 V relay (GPIO 26) safely switches a 5 V–6 V DC mini water pump powered by its own battery pack!",
    objective: "Build a safe, low-voltage automatic plant watering system with separate pump power, a flyback diode, and common GND.",
    safetyDiagrams: ["safety-relay-low-voltage-load", "safety-battery-safety"],
    safetyWarning: "CRITICAL SAFETY: NEVER power a water pump directly from an ESP32 GPIO pin, and NEVER connect mains electricity (110 V / 230 V) to the relay. Use ONLY a 5 V–6 V DC pump on its own 5 V–6 V battery pack through Relay COM/NO with a flyback diode (1N4007) across the pump terminals.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Reads soil moisture and controls the relay." },
      { img: "soil-moisture-sensor", name: "Soil Moisture Sensor", qty: 1, purpose: "Detects when soil is dry (AO → GPIO 35)." },
      { img: "relay-module", name: "5 V Relay Module", qty: 1, purpose: "Safely switches the separate pump battery circuit (IN → GPIO 26)." },
      { img: "water-pump", name: "5 V–6 V DC Mini Water Pump", qty: 1, purpose: "Pumps water when the relay closes COM to NO." },
      { img: "battery-holder-aa", name: "5 V–6 V Battery Pack (4×AA)", qty: 1, purpose: "Dedicated power supply for the pump ONLY." },
      { img: "breadboard", name: "1N4007 Flyback Diode & Wires", qty: 1, purpose: "Protects the relay contacts from motor voltage spikes." }
    ],
    pins: [
      ["Soil Sensor", "VCC → 3V3, AO → GPIO 35, GND → GND"],
      ["5 V Relay Control Side", "VCC → VIN (5 V), IN → GPIO 26, GND → GND"],
      ["Pump Power Loop (Low-Voltage DC Only)", "5–6 V Battery (+) → Relay COM; Relay NO → Pump (+)"],
      ["Pump Return & Common Ground", "Pump (−) → 5–6 V Battery (−) → Shared Breadboard GND"],
      ["Flyback Diode (1N4007)", "Across Pump terminals (silver stripe toward Pump +)"]
    ],
    steps: [
      ["Review the Low-Voltage Relay Safety Guide first.", "Understand how the relay separates ESP32 logic from the 5–6 V pump battery.", "safety-relay-low-voltage-load"],
      ["Wire the Soil Moisture Sensor.", "VCC → 3V3, GND → GND, AO → GPIO 35.", "soil-moisture-sensor"],
      ["Wire the 5 V Relay control pins.", "VCC → ESP32 VIN (5 V), GND → GND, IN → GPIO 26.", "relay-module"],
      ["Wire the separate 5 V–6 V DC Pump loop through COM & NO.", "Battery (+) → Relay COM; Relay NO → Pump (+); Pump (−) → Battery (−) & Common GND. Place the flyback diode across the pump (stripe to +).", "wiring-automatic-plant-watering"],
      ["Verify every wire against the schematic BEFORE inserting batteries.", "Confirm zero mains connections and a solid common GND.", "schematic-automatic-plant-watering"]
    ],
    code: `// Automatic Plant Watering — Soil AO GPIO 35, Relay IN GPIO 26
// LOW-VOLTAGE DC ONLY (5V-6V pump on separate battery pack via Relay COM/NO)
const int SOIL_PIN      = 35;
const int RELAY_PIN     = 26;
const int DRY_THRESHOLD = 2600; // Calibrate for your soil sensor

// Most 5V relay modules are ACTIVE-LOW (LOW = Relay ON).
// Change RELAY_ON to HIGH if your module is active-high.
const int RELAY_ON  = LOW;
const int RELAY_OFF = HIGH;

void setup() {
  Serial.begin(115200);
  pinMode(RELAY_PIN, OUTPUT);
  digitalWrite(RELAY_PIN, RELAY_OFF); // Start with pump OFF
}

void loop() {
  int moisture = analogRead(SOIL_PIN);
  Serial.print("Soil reading: ");
  Serial.println(moisture);

  if (moisture > DRY_THRESHOLD) {
    Serial.println("Soil is DRY -> Pumping water for 3 seconds...");
    digitalWrite(RELAY_PIN, RELAY_ON);
    delay(3000);
    digitalWrite(RELAY_PIN, RELAY_OFF);
    delay(5000); // Wait for water to soak in before reading again
  } else {
    digitalWrite(RELAY_PIN, RELAY_OFF);
    delay(1000);
  }
}`,
    codeNotes: [
      "The pump runs in short 3-second pulses followed by a 5-second soak delay so it never over-waters the plant.",
      "Always initialize `digitalWrite(RELAY_PIN, RELAY_OFF)` in `setup()` so the pump stays off on boot."
    ],
    resultImg: "automatic-plant-watering",
    resultText: "When the sensor detects dry soil, the relay clicks ON, pumping water for 3 seconds, then waits for the soil to absorb it!",
    trouble: [
      ["Relay clicks, but pump does not spin", "Check the separate 5–6 V battery pack, Relay COM/NO screw terminals, and pump wires."],
      ["Pump turns ON when soil is wet", "Your relay module may be Active-HIGH — swap `RELAY_ON` and `RELAY_OFF`."],
      ["ESP32 resets when pump starts", "Verify the pump uses its OWN 5–6 V battery pack (never ESP32 3V3 or VIN) and that the flyback diode is fitted."]
    ],
    challenge: "Add a daily safety limit so the pump can never run more than 5 times in a row if the water tank is empty."
  },

  "smart-irrigation": {
    id: "smart-irrigation",
    name: "Smart Irrigation",
    cat: "Automation",
    diff: "Hard",
    time: "90 min",
    img: "smart-irrigation",
    diagramSlug: "smart-irrigation",
    esp32: true,
    explain: "Smart Irrigation upgrades plant watering with dual hysteresis thresholds (DRY_START and WET_STOP) and multi-sample averaging for smooth, reliable garden control.",
    objective: "Build a hysteresis-controlled low-voltage irrigation controller using GPIO 35 (soil) and GPIO 26 (relay).",
    safetyDiagrams: ["safety-relay-low-voltage-load", "safety-battery-safety"],
    safetyWarning: "LOW-VOLTAGE DC ONLY (5 V–6 V DC pump on its own battery pack via Relay COM/NO + flyback diode). Never power pumps from ESP32 pins and never use mains voltage.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Averages soil readings and applies hysteresis control." },
      { img: "soil-moisture-sensor", name: "Soil Moisture Sensor", qty: 1, purpose: "Measures soil moisture (AO → GPIO 35)." },
      { img: "relay-module", name: "5 V Relay Module", qty: 1, purpose: "Switches the low-voltage pump (IN → GPIO 26)." },
      { img: "water-pump", name: "5 V–6 V DC Pump + Battery Pack", qty: 1, purpose: "Separate low-voltage irrigation pump + 1N4007 diode." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Clean wiring with common GND." }
    ],
    pins: [
      ["Soil Sensor", "VCC → 3V3, AO → GPIO 35, GND → GND"],
      ["5 V Relay", "VCC → VIN (5 V), IN → GPIO 26, GND → GND"],
      ["5–6 V Pump Loop", "5–6 V Battery (+) → COM; NO → Pump (+); Pump (−) → Battery (−) + Common GND + Flyback Diode"]
    ],
    steps: [
      ["Wire the Soil Sensor (3V3, AO→35, GND) and 5 V Relay (VIN, IN→26, GND).", "Same verified pinout as Automatic Plant Watering.", "wiring-smart-irrigation"],
      ["Connect the 5–6 V DC pump on its own battery pack via COM/NO with the flyback diode.", "Verify common GND and check the schematic carefully.", "schematic-smart-irrigation"]
    ],
    code: `// Smart Irrigation — Averaged Moisture + Hysteresis (Soil GPIO 35, Relay GPIO 26)
const int SOIL_PIN  = 35;
const int RELAY_PIN = 26;
const int DRY_START = 2700; // Start watering above this
const int WET_STOP  = 1900; // Stop watering below this
const int RELAY_ON  = LOW;
const int RELAY_OFF = HIGH;

bool watering = false;

int readAverageMoisture() {
  long sum = 0;
  for (int i = 0; i < 10; i++) {
    sum += analogRead(SOIL_PIN);
    delay(30);
  }
  return sum / 10;
}

void setup() {
  Serial.begin(115200);
  pinMode(RELAY_PIN, OUTPUT);
  digitalWrite(RELAY_PIN, RELAY_OFF);
}

void loop() {
  int avg = readAverageMoisture();
  Serial.printf("Avg soil: %d | Watering: %s\\n", avg, watering ? "ON" : "OFF");

  if (!watering && avg > DRY_START) {
    watering = true;
    digitalWrite(RELAY_PIN, RELAY_ON);
  } else if (watering && avg < WET_STOP) {
    watering = false;
    digitalWrite(RELAY_PIN, RELAY_OFF);
  }
  delay(1000);
}`,
    codeNotes: [
      "`readAverageMoisture()` takes 10 readings and averages them to ignore electrical noise.",
      "Hysteresis (`DRY_START` vs `WET_STOP`) prevents the relay from chattering ON and OFF."
    ],
    resultImg: "smart-irrigation",
    resultText: "The irrigation pump turns ON cleanly when soil dries past 2700 and stays ON smoothly until moisture reaches 1900.",
    trouble: [
      ["Relay chatters rapidly", "Increase the gap between `DRY_START` and `WET_STOP`."]
    ],
    challenge: "Add a maximum continuous watering timer (e.g. 15 seconds) for automatic overflow protection."
  },

  "automatic-fan": {
    id: "automatic-fan",
    name: "Automatic Fan",
    cat: "Automation",
    diff: "Hard",
    time: "60 min",
    img: "automatic-cooling-fan",
    diagramSlug: "automatic-fan",
    esp32: true,
    explain: "A thermostat-controlled cooling fan! The DHT11 measures room temperature on GPIO 32, and when it rises above 28 °C, the ESP32 switches a 5 V DC fan ON via the relay on GPIO 26.",
    objective: "Build an automatic low-voltage 5 V DC cooling fan controlled by DHT11 temperature readings.",
    safetyDiagrams: ["safety-relay-low-voltage-load", "safety-battery-safety"],
    safetyWarning: "LOW-VOLTAGE DC ONLY: Use a 5 V DC mini fan on its own 5 V–6 V battery pack via Relay COM/NO. NEVER wire a household AC fan to a beginner relay.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Reads temperature and switches the relay." },
      { img: "dht11-sensor", name: "DHT11 Sensor", qty: 1, purpose: "Measures temperature (DATA → GPIO 32)." },
      { img: "relay-module", name: "5 V Relay Module", qty: 1, purpose: "Switches the 5 V fan supply (IN → GPIO 26)." },
      { img: "dc-motor", name: "5 V DC Cooling Fan + 5–6 V Battery", qty: 1, purpose: "Low-voltage cooling fan with dedicated battery pack." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Circuit connections." }
    ],
    pins: [
      ["DHT11", "VCC → 3V3, DATA → GPIO 32, GND → GND"],
      ["5 V Relay", "VCC → VIN (5 V), IN → GPIO 26, GND → GND"],
      ["5 V DC Fan Loop", "5–6 V Battery (+) → COM; NO → Fan (+); Fan (−) → Battery (−) + Common GND"]
    ],
    steps: [
      ["Wire the DHT11 sensor.", "VCC → 3V3, DATA → GPIO 32, GND → GND.", "dht11-sensor"],
      ["Wire the 5 V Relay module.", "VCC → VIN (5 V), IN → GPIO 26, GND → GND.", "relay-module"],
      ["Wire the 5 V DC fan on its own 5–6 V battery via Relay COM and NO.", "Join battery (−) to Common GND. Match the Automatic Fan wiring diagram.", "wiring-automatic-fan"],
      ["Verify with the schematic.", "Confirm low-voltage DC battery power only.", "schematic-automatic-fan"]
    ],
    code: `// Automatic Cooling Fan — DHT11 (GPIO 32) + 5V Relay (GPIO 26)
// Install "DHT sensor library" in Arduino IDE Library Manager
#include <DHT.h>

const int DHT_PIN   = 32;
const int RELAY_PIN = 26;
const float FAN_ON_C  = 28.0; // Turn fan ON at 28 C
const float FAN_OFF_C = 26.5; // Turn fan OFF below 26.5 C
const int RELAY_ON  = LOW;
const int RELAY_OFF = HIGH;

DHT dht(DHT_PIN, DHT11);
bool fanRunning = false;

void setup() {
  Serial.begin(115200);
  dht.begin();
  pinMode(RELAY_PIN, OUTPUT);
  digitalWrite(RELAY_PIN, RELAY_OFF);
}

void loop() {
  float temp = dht.readTemperature();
  if (isnan(temp)) {
    Serial.println("DHT11 error — check GPIO 32");
    delay(2000);
    return;
  }

  Serial.printf("Temp: %.1f C | Fan: %s\\n", temp, fanRunning ? "ON" : "OFF");
  if (!fanRunning && temp >= FAN_ON_C) {
    fanRunning = true;
    digitalWrite(RELAY_PIN, RELAY_ON);
  } else if (fanRunning && temp <= FAN_OFF_C) {
    fanRunning = false;
    digitalWrite(RELAY_PIN, RELAY_OFF);
  }
  delay(2000);
}`,
    codeNotes: [
      "Hysteresis (ON at 28.0 °C, OFF at 26.5 °C) keeps the fan from clicking on and off rapidly.",
      "Lower `FAN_ON_C` slightly below your room temperature to test the fan immediately."
    ],
    resultImg: "automatic-cooling-fan",
    resultText: "Warm the DHT11 gently with your fingers — once temperature crosses 28 °C, the relay clicks and the 5 V fan spins up!",
    trouble: [
      ["Fan never turns on", "Check Serial Monitor to see your actual room temperature, and lower `FAN_ON_C` to 1 °C above room temp to test."]
    ],
    challenge: "Add a Red LED on GPIO 23 (with 220 Ω resistor) that glows whenever the fan is active."
  },

  "smart-street-light": {
    id: "smart-street-light",
    name: "Smart Street Light",
    cat: "Automation",
    diff: "Hard",
    time: "60 min",
    img: "automatic-street-light",
    diagramSlug: "smart-street-light",
    esp32: true,
    explain: "Real smart cities save energy by switching street lamps automatically at dusk. Here an LDR divider on GPIO 34 commands a 5 V relay on GPIO 26 to power a bright 5 V DC LED lamp.",
    objective: "Build a dusk-to-dawn low-voltage 5 V LED street lamp controlled by an LDR and relay.",
    safetyDiagrams: ["safety-relay-low-voltage-load", "safety-battery-safety"],
    safetyWarning: "LOW-VOLTAGE DC ONLY: Power a 5 V LED lamp from a separate 5 V–6 V battery pack via Relay COM/NO. Never connect mains lighting.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Reads ambient light and controls the street lamp relay." },
      { img: "ldr-sensor", name: "LDR + 10 kΩ Resistor", qty: 1, purpose: "Light-sensing divider on GPIO 34." },
      { img: "relay-module", name: "5 V Relay Module", qty: 1, purpose: "Switches the 5 V LED lamp (IN → GPIO 26)." },
      { img: "led-colours", name: "5 V DC LED Lamp + 5–6 V Battery", qty: 1, purpose: "Low-voltage street lamp load." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Holds the divider and connections." }
    ],
    pins: [
      ["LDR Divider", "3V3 → LDR → GPIO 34 → 10 kΩ → GND"],
      ["5 V Relay", "VCC → VIN (5 V), IN → GPIO 26, GND → GND"],
      ["5 V Lamp Loop", "5–6 V Battery (+) → COM; NO → 5 V Lamp (+); Lamp (−) → Battery (−) + Common GND"]
    ],
    steps: [
      ["Build the LDR + 10 kΩ voltage divider on GPIO 34.", "3V3 → LDR → GPIO 34, and 10 kΩ from GPIO 34 → GND.", "ldr-sensor"],
      ["Wire the 5 V Relay (VCC → VIN, IN → GPIO 26, GND → GND).", "Connect the 5 V LED lamp on its own 5–6 V battery via COM/NO.", "wiring-smart-street-light"],
      ["Verify against the schematic.", "Confirm common GND and low-voltage DC power only.", "schematic-smart-street-light"]
    ],
    code: `// Smart Street Light — LDR Divider (GPIO 34) + 5V Relay (GPIO 26)
const int LDR_PIN    = 34;
const int RELAY_PIN  = 26;
const int DARK_ON    = 1300; // Turn lamp ON below this
const int BRIGHT_OFF = 1700; // Turn lamp OFF above this
const int RELAY_ON   = LOW;
const int RELAY_OFF  = HIGH;

bool lampOn = false;

void setup() {
  Serial.begin(115200);
  pinMode(RELAY_PIN, OUTPUT);
  digitalWrite(RELAY_PIN, RELAY_OFF);
}

void loop() {
  int light = analogRead(LDR_PIN);
  Serial.printf("Light: %d | Street Lamp: %s\\n", light, lampOn ? "ON" : "OFF");

  if (!lampOn && light < DARK_ON) {
    lampOn = true;
    digitalWrite(RELAY_PIN, RELAY_ON);
  } else if (lampOn && light > BRIGHT_OFF) {
    lampOn = false;
    digitalWrite(RELAY_PIN, RELAY_OFF);
  }
  delay(300);
}`,
    codeNotes: [
      "Using two thresholds (`DARK_ON` and `BRIGHT_OFF`) prevents the street light from turning itself off when its own glow hits the LDR.",
      "Keep the LDR shaded from the lamp's direct beam."
    ],
    resultImg: "automatic-street-light",
    resultText: "Cover the LDR to simulate nightfall — the relay clicks and your 5 V LED street lamp illuminates!",
    trouble: [
      ["Lamp turns ON then immediately OFF", "The lamp is shining onto the LDR! Point the lamp away from the LDR or add a small paper shade."]
    ],
    challenge: "Add a 2-second confirmation delay so a passing shadow doesn't trigger the street light."
  },

  "water-tank-alarm": {
    id: "water-tank-alarm",
    name: "Water Tank Alarm",
    cat: "Automation",
    diff: "Hard",
    time: "60 min",
    img: "water-tank-level-monitor",
    diagramSlug: "water-tank-alarm",
    esp32: true,
    explain: "Protect tanks from running dry or overflowing! The water sensor on GPIO 33 monitors water height continuously and flashes urgent Red (Empty) or Green (Full Overflow) alerts on GPIO 25, 26, and 27.",
    objective: "Build a 3-LED water tank monitoring and overflow alert system on GPIO 33, 25, 26, and 27.",
    safetyDiagrams: ["safety-led-polarity"],
    safetyWarning: "Power the water sensor from 3V3 only. Keep the ESP32 and breadboard safely away from water splashes.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Monitors tank depth and flashes alerts." },
      { img: "water-level-sensor", name: "Water Level Sensor", qty: 1, purpose: "Reads water level on GPIO 33." },
      { img: "led-colours", name: "Red, Yellow, Green LEDs", qty: 3, purpose: "Low/Empty, Medium, and Full/Overflow indicators." },
      { img: "resistor-colour-bands", name: "220 Ω Resistors", qty: 3, purpose: "Protects each LED." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Holds the circuit." }
    ],
    pins: [
      ["Water Sensor", "VCC → 3V3, AO → GPIO 33, GND → GND"],
      ["Red LED (Low/Alert) + 220 Ω", "GPIO 25"],
      ["Yellow LED (Medium) + 220 Ω", "GPIO 26"],
      ["Green LED (Full/Overflow) + 220 Ω", "GPIO 27"],
      ["All 3 LED Cathodes (−)", "ESP32 GND"]
    ],
    steps: [
      ["Wire the Water Level Sensor to 3V3, GND, and GPIO 33.", "Keep the top connector pins dry.", "wiring-water-tank-alarm"],
      ["Wire Red (25), Yellow (26), and Green (27) LEDs each with a 220 Ω resistor.", "Connect all 3 cathodes (−) to GND and verify with the schematic.", "schematic-water-tank-alarm"]
    ],
    code: `// Water Tank Alarm — Sensor GPIO 33, LEDs GPIO 25 (Red), 26 (Yellow), 27 (Green)
const int WATER_PIN = 33;
const int RED_PIN   = 25;
const int YEL_PIN   = 26;
const int GRN_PIN   = 27;

void setup() {
  Serial.begin(115200);
  pinMode(RED_PIN, OUTPUT);
  pinMode(YEL_PIN, OUTPUT);
  pinMode(GRN_PIN, OUTPUT);
}

void loop() {
  int level = analogRead(WATER_PIN);
  Serial.printf("Tank Level: %d\\n", level);

  if (level < 600) {
    // CRITICAL LOW: Flash Red
    digitalWrite(YEL_PIN, LOW); digitalWrite(GRN_PIN, LOW);
    digitalWrite(RED_PIN, HIGH); delay(200);
    digitalWrite(RED_PIN, LOW);  delay(200);
  } else if (level < 1700) {
    // NORMAL: Steady Yellow
    digitalWrite(RED_PIN, LOW); digitalWrite(YEL_PIN, HIGH); digitalWrite(GRN_PIN, LOW);
    delay(300);
  } else {
    // FULL / OVERFLOW ALERT: Flash Green
    digitalWrite(RED_PIN, LOW); digitalWrite(YEL_PIN, LOW);
    digitalWrite(GRN_PIN, HIGH); delay(200);
    digitalWrite(GRN_PIN, LOW);  delay(200);
  }
}`,
    codeNotes: [
      "Flashing Red warns of an empty tank; steady Yellow means safe mid-level; flashing Green warns that the tank is full!",
      "Calibrate `600` and `1700` using Serial Monitor at 115200 baud."
    ],
    resultImg: "water-tank-level-monitor",
    resultText: "Watch the LEDs switch from flashing Red (empty) to steady Yellow (mid-level) to flashing Green (tank full)!",
    trouble: [
      ["Stuck in flashing Red", "Verify sensor VCC is on 3V3 and signal AO is on GPIO 33."]
    ],
    challenge: "Add an active buzzer on GPIO 22 that beeps whenever the tank reaches the Full Overflow level!"
  },

  // =========================================================================
  // ROBOTICS PROJECTS (ESP32 + L298N MOTOR DRIVER + SEPARATE BATTERY)
  // =========================================================================
  "mini-robot-car": {
    id: "mini-robot-car",
    name: "Mini Robot Car",
    cat: "Robotics",
    diff: "Hard",
    time: "2 hours",
    img: "chassis-2wd-assembled",
    diagramSlug: "mini-robot-car",
    esp32: true,
    explain: "DC motors draw far more current than an ESP32 pin can supply. An L298N dual H-bridge driver takes tiny 3.3 V logic signals from the ESP32 and switches high-current battery power to spin both wheels forward, backward, left, or right!",
    objective: "Wire an ESP32 to an L298N motor driver with separate motor battery + USB power bank + common GND, and drive a 2WD robot car.",
    safetyDiagrams: ["safety-motor-driver-power-and-common-ground", "safety-battery-safety"],
    safetyWarning: "MANDATORY ROBOTICS RULE: NEVER connect DC motors directly to ESP32 pins! Always power the L298N (+12V) from its own battery pack (2×18650 or 4×AA), power the ESP32 from a USB Power Bank, and connect a COMMON GND wire between L298N GND and ESP32 GND.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Sends direction & speed signals to the L298N." },
      { img: "l298n-motor-driver", name: "L298N Motor Driver", qty: 1, purpose: "Safely drives Left and Right TT DC motors." },
      { img: "chassis-2wd-assembled", name: "2WD Robot Chassis + 2× TT Motors", qty: 1, purpose: "Frame, wheels, and gear motors." },
      { img: "battery-holder-aa", name: "Motor Battery Pack (7.4 V–9 V)", qty: 1, purpose: "Dedicated power for L298N +12V / GND." },
      { img: "esp32-laptop-usb", name: "5 V USB Power Bank", qty: 1, purpose: "Powers the ESP32 cleanly via Micro-USB." }
    ],
    pins: [
      ["L298N ENA (Left Speed PWM)", "GPIO 14"],
      ["L298N IN1 (Left Dir A)", "GPIO 27"],
      ["L298N IN2 (Left Dir B)", "GPIO 26"],
      ["L298N IN3 (Right Dir A)", "GPIO 25"],
      ["L298N IN4 (Right Dir B)", "GPIO 33"],
      ["L298N ENB (Right Speed PWM)", "GPIO 32"],
      ["Left & Right TT Motors", "L298N OUT1/OUT2 (Left), OUT3/OUT4 (Right)"],
      ["Power & Common GND", "Battery Pack → L298N +12V & GND; USB Power Bank → ESP32; Common GND wire between L298N GND & ESP32 GND"]
    ],
    steps: [
      ["Study the Motor Driver Power & Common Ground diagram first.", "Separate power prevents brownouts; common GND lets logic signals work.", "safety-motor-driver-power-and-common-ground"],
      ["Mount the 2× TT Motors onto the 2WD chassis.", "Connect Left Motor to L298N OUT1/OUT2 and Right Motor to OUT3/OUT4.", "robot-car-parts"],
      ["Remove the ENA and ENB jumper caps on the L298N.", "Connect ENA → GPIO 14, IN1 → 27, IN2 → 26, IN3 → 25, IN4 → 33, ENB → GPIO 32.", "wiring-mini-robot-car"],
      ["Connect power and COMMON GND.", "Motor Battery (+) → L298N +12V, Battery (−) → L298N GND, AND run a black jumper from L298N GND to ESP32 GND. Power ESP32 via USB.", "schematic-mini-robot-car"]
    ],
    code: `// Mini Robot Car — L298N (IN1=27, IN2=26, IN3=25, IN4=33, ENA=14, ENB=32)
const int ENA = 14, IN1 = 27, IN2 = 26; // Left motor
const int ENB = 32, IN3 = 25, IN4 = 33; // Right motor

void drive(int l1, int l2, int r1, int r2, int speed = 200) {
  analogWrite(ENA, speed);
  analogWrite(ENB, speed);
  digitalWrite(IN1, l1); digitalWrite(IN2, l2);
  digitalWrite(IN3, r1); digitalWrite(IN4, r2);
}

void forward()  { drive(HIGH, LOW,  HIGH, LOW); }
void backward() { drive(LOW,  HIGH, LOW,  HIGH); }
void turnLeft() { drive(LOW,  HIGH, HIGH, LOW, 180); }
void turnRight(){ drive(HIGH, LOW,  LOW,  HIGH, 180); }
void stopCar()  { drive(LOW,  LOW,  LOW,  LOW, 0); }

void setup() {
  int pins[] = {ENA, IN1, IN2, ENB, IN3, IN4};
  for (int p : pins) pinMode(p, OUTPUT);
  stopCar();
  delay(1500);
}

void loop() {
  forward();   delay(1500);
  stopCar();   delay(400);
  turnRight(); delay(550);
  stopCar();   delay(400);
  backward();  delay(1000);
  stopCar();   delay(1500);
}`,
    codeNotes: [
      "`analogWrite(ENA, speed)` controls motor speed (0 to 255) using PWM.",
      "If one wheel spins backwards during `forward()`, simply swap that motor's two wires in OUT1/OUT2 (or OUT3/OUT4)."
    ],
    resultImg: "chassis-2wd-assembled",
    resultText: "Place the robot on the floor — it drives forward, pauses, turns right, reverses, and repeats!",
    trouble: [
      ["Motors do not move at all", "Check the COMMON GND wire between L298N GND and ESP32 GND, and check that the motor battery is charged."],
      ["One wheel spins the wrong way", "Swap that motor's two wires in its L298N OUT screw terminal."]
    ],
    challenge: "Program the robot to drive in a complete square (4 forward legs + four 90° right turns) and stop."
  },

  "obstacle-avoiding-robot": {
    id: "obstacle-avoiding-robot",
    name: "Obstacle Avoiding Robot",
    cat: "Robotics",
    diff: "Hard",
    time: "3 hours",
    img: "obstacle-avoiding-robot",
    diagramSlug: "obstacle-avoiding-robot",
    esp32: true,
    explain: "Combine your Mini Robot Car with an HC-SR04 ultrasonic sensor! The robot drives forward autonomously, measures distance ahead, and automatically backs up and turns away from obstacles.",
    objective: "Build a self-driving obstacle-avoiding robot using L298N + HC-SR04 (with 1 kΩ/2 kΩ ECHO voltage divider).",
    safetyDiagrams: ["safety-motor-driver-power-and-common-ground", "safety-echo-voltage-divider"],
    safetyWarning: "TWO MANDATORY SAFETY RULES: (1) Always use the 1 kΩ / 2 kΩ voltage divider on HC-SR04 ECHO → GPIO 18. (2) Power motors ONLY via L298N + separate battery pack with COMMON GND.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Brain of the autonomous robot." },
      { img: "l298n-motor-driver", name: "L298N Motor Driver + 2WD Chassis", qty: 1, purpose: "Drives both TT gear motors safely." },
      { img: "hc-sr04-ultrasonic", name: "HC-SR04 Ultrasonic Sensor", qty: 1, purpose: "Detects obstacles ahead (TRIG 5, ECHO 18)." },
      { img: "resistor-colour-bands", name: "1 kΩ + 2 kΩ Resistors", qty: 2, purpose: "Mandatory ECHO 5 V → 3.33 V voltage divider." },
      { img: "battery-holder-aa", name: "Motor Battery + USB Power Bank", qty: 2, purpose: "Separate power supplies with Common GND." }
    ],
    pins: [
      ["L298N Motor Driver", "ENA 14, IN1 27, IN2 26, IN3 25, IN4 33, ENB 32"],
      ["HC-SR04 VCC & GND", "VIN (5 V) & Common GND"],
      ["HC-SR04 TRIG", "GPIO 5"],
      ["HC-SR04 ECHO", "1 kΩ → GPIO 18 → 2 kΩ → GND (Voltage Divider)"],
      ["Power", "Motor Battery → L298N +12V/GND; USB Power Bank → ESP32; Common GND"]
    ],
    steps: [
      ["Complete the Mini Robot Car L298N wiring first.", "Test that forward/reverse/turns work properly before adding the sensor.", "safety-motor-driver-power-and-common-ground"],
      ["Build the 1 kΩ / 2 kΩ voltage divider for HC-SR04 ECHO → GPIO 18.", "Never connect 5 V ECHO directly to ESP32 GPIO 18.", "safety-echo-voltage-divider"],
      ["Mount the HC-SR04 at the front of the chassis.", "Connect VCC → VIN (5 V), TRIG → GPIO 5, ECHO (via divider) → GPIO 18, GND → Common GND.", "wiring-obstacle-avoiding-robot"],
      ["Verify the complete system schematic before powering ON.", "Double-check Common GND across ESP32, L298N, Battery, and HC-SR04.", "schematic-obstacle-avoiding-robot"]
    ],
    code: `// Obstacle-Avoiding Robot — L298N + HC-SR04 (TRIG 5, ECHO 18 via 1k/2k)
const int ENA = 14, IN1 = 27, IN2 = 26;
const int ENB = 32, IN3 = 25, IN4 = 33;
const int TRIG_PIN = 5, ECHO_PIN = 18;
const int SAFE_CM  = 22;

void drive(int l1, int l2, int r1, int r2, int spd = 190) {
  analogWrite(ENA, spd); analogWrite(ENB, spd);
  digitalWrite(IN1, l1); digitalWrite(IN2, l2);
  digitalWrite(IN3, r1); digitalWrite(IN4, r2);
}
void forward()  { drive(HIGH, LOW, HIGH, LOW); }
void backward() { drive(LOW, HIGH, LOW, HIGH, 170); }
void turnRight(){ drive(HIGH, LOW, LOW, HIGH, 180); }
void stopCar()  { drive(LOW, LOW, LOW, LOW, 0); }

long getDistanceCm() {
  digitalWrite(TRIG_PIN, LOW); delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  long d = pulseIn(ECHO_PIN, HIGH, 30000);
  return d == 0 ? 999 : d * 0.034 / 2;
}

void setup() {
  Serial.begin(115200);
  int pins[] = {ENA, IN1, IN2, ENB, IN3, IN4, TRIG_PIN};
  for (int p : pins) pinMode(p, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  stopCar();
}

void loop() {
  long cm = getDistanceCm();
  Serial.printf("Ahead: %ld cm\\n", cm);
  if (cm < SAFE_CM) {
    stopCar();   delay(200);
    backward();  delay(350);
    turnRight(); delay(450);
    stopCar();   delay(150);
  } else {
    forward();
  }
  delay(60);
}`,
    codeNotes: [
      "Every 60 ms the robot checks `getDistanceCm()`. If anything is closer than 22 cm, it stops, backs up, turns right, and continues!",
      "Test first with the robot lifted off the desk so you can wave your hand in front of the sensor."
    ],
    resultImg: "ultrasonic-echo-robot",
    resultText: "Your robot cruises around the room and smoothly steers away before bumping into walls or furniture!",
    trouble: [
      ["Robot keeps spinning in circles", "Check Serial Monitor — if distance is stuck at 0, verify the HC-SR04 VCC (VIN) and 1k/2k divider."],
      ["Robot crashes into walls", "Increase `SAFE_CM` from 22 to 30 or lower motor `spd` to 150."]
    ],
    challenge: "Alternate between turning LEFT and turning RIGHT on consecutive obstacles so the robot doesn't get stuck in corners."
  },

  "line-following-robot": {
    id: "line-following-robot",
    name: "Line Following Robot",
    cat: "Robotics",
    diff: "Hard",
    time: "3 hours",
    img: "line-following-robot",
    diagramSlug: "line-following-robot",
    esp32: true,
    explain: "Two infrared (IR) line sensors mounted under the nose detect black electrical tape on a white floor. When the left sensor sees black, the robot steers left; when the right sees black, it steers right!",
    objective: "Add 2× IR line sensors (GPIO 34 & GPIO 35) to your L298N robot car to follow a black track automatically.",
    safetyDiagrams: ["safety-motor-driver-power-and-common-ground"],
    safetyWarning: "Power the 2× IR sensors from 3V3 (so OUT stays at 3.3 V on input-only GPIO 34 and 35). Keep separate battery power + Common GND for the L298N.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Reads Left/Right IR sensors and steers the motors." },
      { img: "l298n-motor-driver", name: "L298N + 2WD Robot Chassis", qty: 1, purpose: "Drives both wheels safely." },
      { img: "line-following-robot", name: "IR Line Tracking Sensors", qty: 2, purpose: "Left sensor → GPIO 34, Right sensor → GPIO 35." },
      { img: "battery-holder-aa", name: "Motor Battery + USB Power Bank", qty: 2, purpose: "Separate power supplies with Common GND." }
    ],
    pins: [
      ["L298N Motor Driver", "ENA 14, IN1 27, IN2 26, IN3 25, IN4 33, ENB 32"],
      ["Left IR Sensor", "VCC → 3V3, GND → GND, OUT → GPIO 34"],
      ["Right IR Sensor", "VCC → 3V3, GND → GND, OUT → GPIO 35"],
      ["Power", "Motor Battery → L298N +12V/GND; USB Power Bank → ESP32; Common GND"]
    ],
    steps: [
      ["Mount Left and Right IR sensors at the front underside of the chassis.", "Position them ~1–2 cm above the floor, spaced slightly wider than your black tape.", "line-following-robot"],
      ["Wire both IR sensors to 3V3 and GND, with Left OUT → GPIO 34 and Right OUT → GPIO 35.", "GPIO 34 and 35 are input-only pins — perfect for sensor inputs.", "wiring-line-following-robot"],
      ["Verify the L298N, separate battery, and Common GND against the schematic.", "Adjust each IR sensor's tiny blue potentiometer until its indicator LED turns OFF on black tape and ON on white paper.", "schematic-line-following-robot"]
    ],
    code: `// Line-Following Robot — L298N + 2x IR Sensors (Left GPIO 34, Right GPIO 35)
const int ENA = 14, IN1 = 27, IN2 = 26;
const int ENB = 32, IN3 = 25, IN4 = 33;
const int LEFT_IR  = 34;
const int RIGHT_IR = 35;

// Most IR modules output HIGH (1) on black line, LOW (0) on white floor.
const int LINE_DETECTED = HIGH;

void setMotors(int leftSpd, int rightSpd) {
  analogWrite(ENA, leftSpd);
  analogWrite(ENB, rightSpd);
  digitalWrite(IN1, leftSpd > 0 ? HIGH : LOW); digitalWrite(IN2, LOW);
  digitalWrite(IN3, rightSpd > 0 ? HIGH : LOW); digitalWrite(IN4, LOW);
}

void setup() {
  int outPins[] = {ENA, IN1, IN2, ENB, IN3, IN4};
  for (int p : outPins) pinMode(p, OUTPUT);
  pinMode(LEFT_IR, INPUT);
  pinMode(RIGHT_IR, INPUT);
  setMotors(0, 0);
}

void loop() {
  bool leftOnLine  = (digitalRead(LEFT_IR)  == LINE_DETECTED);
  bool rightOnLine = (digitalRead(RIGHT_IR) == LINE_DETECTED);

  if (!leftOnLine && !rightOnLine) {
    setMotors(170, 170); // Centered over line -> straight
  } else if (leftOnLine && !rightOnLine) {
    setMotors(60, 180);  // Drift right -> steer left
  } else if (!leftOnLine && rightOnLine) {
    setMotors(180, 60);  // Drift left -> steer right
  } else {
    setMotors(0, 0);     // Both on black (stop line)
  }
  delay(20);
}`,
    codeNotes: [
      "Slowing one wheel while keeping the other moving creates smooth, gentle steering along curves.",
      "If your IR sensors output LOW on black tape, simply change `LINE_DETECTED` to `LOW`."
    ],
    resultImg: "line-following-robot",
    resultText: "Lay down a loop of black electrical tape on a light floor — your robot tracks every curve automatically!",
    trouble: [
      ["Robot steers away from the line", "Swap Left/Right sensor pins (34 and 35) or flip `LINE_DETECTED` to `LOW`."],
      ["Overshoots sharp turns", "Reduce cruising speed from 170 to 135 so the sensors have more time to react."]
    ],
    challenge: "Add a 'search mode' so if the robot completely loses the line, it gently sweeps left and right to find it again."
  },

  "bluetooth-controlled-robot": {
    id: "bluetooth-controlled-robot",
    name: "Bluetooth Controlled Robot",
    cat: "Robotics",
    diff: "Hard",
    time: "3 hours",
    img: "bluetooth-robot",
    diagramSlug: "bluetooth-robot",
    esp32: true,
    explain: "The ESP32 has Bluetooth built right into the chip — no extra HC-05 module needed! Pair your phone with 'EdTechra-Robot' and send single-letter drive commands (F, B, L, R, S).",
    objective: "Drive your L298N robot car wirelessly from a smartphone using the ESP32's built-in Bluetooth Classic.",
    safetyDiagrams: ["safety-motor-driver-power-and-common-ground"],
    safetyWarning: "Power the L298N from its separate motor battery pack and the ESP32 from a USB Power Bank, with a mandatory COMMON GND wire.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1 (Built-in Bluetooth)", qty: 1, purpose: "Receives wireless commands from your phone." },
      { img: "l298n-motor-driver", name: "L298N + 2WD Robot Chassis", qty: 1, purpose: "Drives both motors safely." },
      { img: "battery-holder-aa", name: "Motor Battery + USB Power Bank", qty: 2, purpose: "Separate power supplies + Common GND." },
      { img: "smartphone-smart-bulb", name: "Android Phone + Serial Bluetooth Terminal App", qty: 1, purpose: "Sends F, B, L, R, S commands over Bluetooth." }
    ],
    pins: [
      ["L298N Motor Driver", "ENA 14, IN1 27, IN2 26, IN3 25, IN4 33, ENB 32"],
      ["Bluetooth Module", "Built into ESP32 — zero extra wires needed!"],
      ["Power", "Motor Battery → L298N +12V/GND; USB Power Bank → ESP32; Common GND"]
    ],
    steps: [
      ["Use the verified Mini Robot Car L298N wiring.", "ENA 14, IN1 27, IN2 26, IN3 25, IN4 33, ENB 32 + Separate Battery + Common GND.", "wiring-bluetooth-robot"],
      ["Confirm zero extra Bluetooth wiring is needed.", "ESP32 DevKit V1 includes built-in Bluetooth Classic.", "schematic-bluetooth-robot"],
      ["Upload the code, then pair your phone to 'EdTechra-Robot'.", "Open any Serial Bluetooth Terminal app and send F (Forward), B (Back), L (Left), R (Right), or S (Stop).", "bluetooth-robot"]
    ],
    code: `// Bluetooth Controlled Robot — Built-in ESP32 Bluetooth + L298N
#include "BluetoothSerial.h"
BluetoothSerial SerialBT;

const int ENA = 14, IN1 = 27, IN2 = 26;
const int ENB = 32, IN3 = 25, IN4 = 33;

void drive(int l1, int l2, int r1, int r2, int spd = 200) {
  analogWrite(ENA, spd); analogWrite(ENB, spd);
  digitalWrite(IN1, l1); digitalWrite(IN2, l2);
  digitalWrite(IN3, r1); digitalWrite(IN4, r2);
}

void setup() {
  Serial.begin(115200);
  int pins[] = {ENA, IN1, IN2, ENB, IN3, IN4};
  for (int p : pins) pinMode(p, OUTPUT);
  drive(LOW, LOW, LOW, LOW, 0);

  SerialBT.begin("EdTechra-Robot"); // Bluetooth device name
  Serial.println("Pair with 'EdTechra-Robot' and send F, B, L, R, S");
}

void loop() {
  if (SerialBT.available()) {
    char cmd = toupper(SerialBT.read());
    if      (cmd == 'F') drive(HIGH, LOW,  HIGH, LOW);      // Forward
    else if (cmd == 'B') drive(LOW,  HIGH, LOW,  HIGH);     // Backward
    else if (cmd == 'L') drive(LOW,  HIGH, HIGH, LOW, 180); // Left
    else if (cmd == 'R') drive(HIGH, LOW,  LOW,  HIGH, 180);// Right
    else if (cmd == 'S') drive(LOW,  LOW,  LOW,  LOW, 0);   // Stop
  }
}`,
    codeNotes: [
      "`BluetoothSerial.h` is built into the ESP32 Arduino core — no extra library installation needed!",
      "`toupper(...)` ensures both lowercase `f` and uppercase `F` work."
    ],
    resultImg: "bluetooth-robot",
    resultText: "Pair your phone with 'EdTechra-Robot' and steer your car wirelessly around the room!",
    trouble: [
      ["'EdTechra-Robot' not visible in phone Bluetooth", "Press the EN (reset) button on the ESP32 and make sure your board is an ESP32 DevKit V1 (ESP32-WROOM-32)."],
      ["Robot keeps moving after I stop tapping", "Send 'S' to stop, or add a timeout that stops the motors if no command arrives for 500 ms."]
    ],
    challenge: "Add speed gears! Make '1' set slow speed (130), '2' medium (190), and '3' turbo (255)."
  },

  "soilsense-monitor": {
    id: "soilsense-monitor",
    name: "SoilSense – Smart Soil Moisture Monitor",
    cat: "Sensor",
    diff: "Medium",
    time: "40 min",
    img: "proj-soilsense-monitor",
    diagramSlug: "soilsense-monitor",
    esp32: true,
    explain: "Soil moisture monitoring measures how much water is stored in plant soil so roots stay healthy without overwatering or drying out. A capacitive soil moisture sensor detects changes in electrical capacitance around its probe and outputs an analogue voltage that the ESP32 converts into a digital 12-bit ADC value (0–4095) and streams live to the SoilSense dashboard.",
    objective: "Build a real-time smart soil moisture monitoring station with an ESP32, a capacitive soil moisture sensor on GPIO 34, and the interactive SoilSense live telemetry dashboard.",
    objectivesList: [
      "Understand how capacitive soil moisture sensors detect water content without corroding.",
      "Connect a 3-pin soil moisture sensor safely to the ESP32 3.3V power and ADC pins.",
      "Read analogue sensor voltages using `analogRead(34)` at 12-bit ADC resolution (0–4095).",
      "Calibrate dry-air (`DRY_ADC`) and submerged-water (`WET_ADC`) endpoints.",
      "Convert raw ADC readings into a clear 0–100% moisture percentage with `map()` and `constrain()`.",
      "Stream JSON telemetry over USB Serial at 115200 baud and monitor real-time charts, alerts, and CSV logs."
    ],
    safetyDiagrams: ["safety-battery-safety"],
    safetyWarning: "Always power the capacitive soil moisture sensor from ESP32 3V3 (never 5V VIN) so AOUT stays within the safe 0–3.3V range of GPIO 34. Keep the electronics on the top edge of the probe dry.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Reads analogue voltage on ADC1 GPIO 34 and streams JSON telemetry over USB." },
      { img: "soil-moisture-sensor", name: "Capacitive Soil Moisture Sensor", qty: 1, purpose: "Measures soil capacitance and outputs an analogue voltage on AOUT." },
      { img: "breadboard", name: "Breadboard", qty: 1, purpose: "Holds the ESP32 securely for clean, solderless wiring." },
      { img: "jumper-wires", name: "Jumper Wires", qty: 3, purpose: "Connects VCC, GND, and AOUT between the sensor and ESP32." },
      { img: "usb-cable", name: "USB Data Cable", qty: 1, purpose: "Powers the ESP32 and carries 115200 baud Web Serial data." },
      { img: "esp32-devkit-v1", name: "Desktop / Laptop Computer", qty: 1, purpose: "Runs Arduino IDE and the SoilSense Web Serial dashboard (Chrome or Edge)." }
    ],
    pins: [
      ["Sensor VCC", "ESP32 3V3 (Safe 3.3V power)"],
      ["Sensor GND", "ESP32 GND (Common ground)"],
      ["Sensor AOUT", "ESP32 GPIO 34 (ADC1_CH6 analogue input)"]
    ],
    steps: [
      ["Mount the ESP32 DevKit V1 on your breadboard.", "Straddle the centre channel so each pin row has open tie points.", "esp32-devkit-v1"],
      ["Connect Sensor VCC to ESP32 3V3.", "Use a red jumper wire from the sensor `VCC` pin to `3V3` so the analogue signal stays safe at 3.3 V.", "wiring-soilsense-monitor"],
      ["Connect Sensor GND to ESP32 GND.", "Use a black/grey jumper wire to give the sensor and ESP32 a shared ground reference.", "wiring-soilsense-monitor"],
      ["Connect Sensor AOUT to ESP32 GPIO 34.", "GPIO 34 is an input-only ADC1 pin, ideal for reading analogue sensors cleanly.", "wiring-soilsense-monitor"]
    ],
    code: `// SoilSense — ESP32 Soil Moisture Sensor Sketch
// Wiring: Sensor VCC -> 3V3 | GND -> GND | AOUT -> GPIO 34

const int MOISTURE_PIN = 34;     // ADC1_CH6 (input-only, Wi-Fi safe)
const int DRY_ADC      = 3200;   // Sensor reading in dry air (0%)
const int WET_ADC      = 1350;   // Sensor reading in water (100%)
const int SAMPLES      = 10;     // Averaging samples to smooth noise

void setup() {
  Serial.begin(115200);
  analogReadResolution(12);      // 0 - 4095 range
  analogSetAttenuation(ADC_11db);// Full 0 - 3.3V input range
  delay(300);
}

void loop() {
  long sum = 0;
  for (int i = 0; i < SAMPLES; i++) {
    sum += analogRead(MOISTURE_PIN);
    delay(15);
  }
  int raw = sum / SAMPLES;

  int moisture = map(raw, DRY_ADC, WET_ADC, 0, 100);
  moisture = constrain(moisture, 0, 100);

  // Send JSON payload over USB Serial for SoilSense UI
  Serial.print("{\\"raw\\":");
  Serial.print(raw);
  Serial.print(",\\"moisture\\":");
  Serial.print(moisture);
  Serial.println("}");

  delay(850); // ~1 reading per second
}`,
    codeNotes: [
      "**Pin Configuration:** `MOISTURE_PIN = 34` uses ESP32 ADC1 Channel 6 (input-only and never conflicts with Wi-Fi).",
      "**Serial Communication:** `Serial.begin(115200)` opens the USB link at 115200 baud so SoilSense can read live JSON lines.",
      "**Analogue Reading & Averaging:** A 10-sample loop calls `analogRead(MOISTURE_PIN)` and averages the readings to filter electrical noise.",
      "**ADC Resolution:** `analogReadResolution(12)` + `ADC_11db` maps 0–3.3 V across `0–4095` steps.",
      "**Sensor Calibration:** `DRY_ADC` (3200 in dry air) and `WET_ADC` (1350 in water) define your sensor's 0% and 100% bounds.",
      "**Moisture Percentage:** `map(raw, DRY_ADC, WET_ADC, 0, 100)` converts raw ADC into a percentage, and `constrain(..., 0, 100)` keeps it within 0–100%.",
      "**USB Serial Output:** Prints `{\"raw\":2150,\"moisture\":57}` once per second so the live gauge, chart, and CSV logger update automatically."
    ],
    interactiveApp: {
      src: "apps/soilsense-monitor.html",
      title: "🌱 Launch SoilSense Live Monitoring Environment",
      subtitle: "Connect your ESP32 via USB (Chrome/Edge) for real sensor data, or click Simulate ESP32 to test the gauge, chart, calibration, dry-soil alerts, and CSV export.",
      height: 880
    },
    resultImg: "proj-soilsense-monitor",
    resultText: "Connect your ESP32 (or start the Virtual ESP32 Simulator) inside the SoilSense environment below to watch the live moisture gauge, 60-sample trend chart, raw ADC & voltage cards, and dry-soil alerts update in real time.",
    experiments: {
      list: [
        "Experiment 1 — Test Dry Soil: Hold the probe in dry air or dry potting mix, wait 5 seconds for the average to settle, and record Raw ADC and Moisture %.",
        "Experiment 2 — Test Moderately Moist Soil: Insert the probe into damp garden soil (to the probe line) and record how Raw ADC drops while Moisture % rises.",
        "Experiment 3 — Test Wet Soil: Water the soil thoroughly or dip the sensor blade carefully into water (keep top electronics dry) and record the saturated reading.",
        "Experiment 4 — Compare Readings & Calibrate: Open the Calibration & Alerts tab in SoilSense, compare your three conditions, and tune Dry/Wet endpoints if needed."
      ],
      rows: [
        { key: "dry", label: "Dry", placeholder: "e.g. Dry alert banner triggered; soil feels dusty" },
        { key: "moderate", label: "Moderate", placeholder: "e.g. Optimal green zone (30%–75%)" },
        { key: "wet", label: "Wet", placeholder: "e.g. Saturated blue zone (>75%); low ADC value" }
      ]
    },
    quiz: [
      {
        q: "Which ESP32 pin reads the soil moisture sensor's analogue output (AOUT)?",
        options: ["GPIO 34 (ADC1)", "GND", "TX0", "5V VIN"],
        answer: 0
      },
      {
        q: "Why should the soil moisture sensor VCC be connected to 3V3 instead of 5V?",
        options: [
          "To keep AOUT within the ESP32's safe 0–3.3V ADC input range",
          "Because 3V3 makes the LED blink faster",
          "Because GPIO 34 only outputs 5V",
          "To disable USB Serial communication"
        ],
        answer: 0
      },
      {
        q: "With 12-bit ADC resolution (`analogReadResolution(12)`), what is the full raw ADC range on the ESP32?",
        options: ["0 to 255", "0 to 1023", "0 to 4095", "0 to 100"],
        answer: 2
      },
      {
        q: "With a capacitive soil moisture sensor, what typically happens to the raw ADC value as soil gets wetter?",
        options: [
          "Raw ADC decreases (lower number in wet soil, higher in dry air)",
          "Raw ADC always increases to 4095",
          "Raw ADC stays fixed at 115200",
          "Raw ADC becomes negative"
        ],
        answer: 0
      },
      {
        q: "What baud rate must match between the ESP32 `Serial.begin(...)` and the SoilSense monitor?",
        options: ["9600 only", "115200 baud", "3300 baud", "12 baud"],
        answer: 1
      }
    ],
    trouble: [
      ["Moisture % is backwards (0% in water, 100% in dry air)", "Open the Calibration & Alerts tab in SoilSense and use 'Set as Dry (0%)' in air and 'Set as Wet (100%)' in water."],
      ["Connect ESP32 fails or says port is busy", "Close Arduino IDE Serial Monitor before connecting, use desktop Chrome or Edge, or use Simulate ESP32 to test without hardware."]
    ],
    challenge: "Calibrate your sensor in SoilSense, export a 30-second CSV log while watering a dry plant pot, and find the exact ADC threshold where your plant needs water!"
  },

  "finger-light-controller": {
    id: "finger-light-controller",
    name: "Finger Light Controller",
    cat: "AI & Vision",
    diff: "Medium",
    time: "45 min",
    img: "proj-finger-light-controller",
    diagramSlug: "finger-light-controller",
    esp32: true,
    explain: "Combine AI computer vision with real ESP32 hardware! Your computer's webcam tracks 21 hand landmarks in real time using MediaPipe Hands, counts how many fingers (0 to 5) you hold up, and streams that number over USB Serial at 115200 baud to light up the matching number of physical LEDs on your breadboard.",
    objective: "Wire 5 LEDs with 220 Ω resistors to ESP32 GPIO 16, 17, 18, 19, and 21, upload the serial receiver sketch, and control real lights with hand gestures using the interactive Finger Light Controller app.",
    objectivesList: [
      "Wire 5 independent LEDs safely to an ESP32 using 220 Ω current-limiting resistors and a common GND rail.",
      "Understand how AI hand-landmark detection counts raised fingers from a live webcam feed.",
      "Stream real-time commands (`0`–`5`) from the browser to the ESP32 using the Web Serial API at 115200 baud.",
      "Implement a serial heartbeat timeout so the ESP32 safely switches LEDs off if the app disconnects.",
      "Test hardware both with manual buttons (0–5) and live webcam hand gestures, including the 5-finger light show."
    ],
    safetyDiagrams: ["safety-led-polarity"],
    safetyWarning: "Every LED MUST have its own 220 Ω series resistor. Long leg (+) goes toward the resistor/GPIO pin; short leg (−) goes to the common GND rail. Close Arduino Serial Monitor before connecting the app.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Receives finger counts (0–5) over USB Serial and drives the 5 LEDs." },
      { img: "led-colours", name: "5 mm LEDs (Any Colour)", qty: 5, purpose: "Physical light bar that lights up 1 to 5 LEDs based on your fingers." },
      { img: "resistor-colour-bands", name: "220 Ω Resistors", qty: 5, purpose: "Protects each LED and ESP32 GPIO pin from excess current." },
      { img: "breadboard", name: "Breadboard", qty: 1, purpose: "Holds the ESP32, 5 LEDs, and resistors neatly in a row." },
      { img: "jumper-wires", name: "Jumper Wires", qty: 7, purpose: "Connects GPIO 16, 17, 18, 19, 21 and common GND." },
      { img: "usb-cable", name: "USB Data Cable & Webcam Computer", qty: 1, purpose: "Runs AI hand tracking in Chrome/Edge and sends Web Serial data." }
    ],
    pins: [
      ["LED 1 (+ via 220 Ω)", "ESP32 GPIO 16"],
      ["LED 2 (+ via 220 Ω)", "ESP32 GPIO 17"],
      ["LED 3 (+ via 220 Ω)", "ESP32 GPIO 18"],
      ["LED 4 (+ via 220 Ω)", "ESP32 GPIO 19"],
      ["LED 5 (+ via 220 Ω)", "ESP32 GPIO 21"],
      ["All 5 LED Cathodes (−)", "ESP32 GND (Common Rail)"]
    ],
    steps: [
      ["Place the 5 LEDs in a neat row on the breadboard.", "Keep every LED's long leg (+) on the left and short leg (−) connected to the blue (−) ground rail.", "breadboard-led-placement"],
      ["Add a 220 Ω resistor to each LED's long leg (+).", "Never share one resistor across all 5 LEDs — each LED gets its own 220 Ω resistor.", "wiring-finger-light-controller"],
      ["Connect the 5 resistors to ESP32 GPIO 16, 17, 18, 19, and 21.", "Wire LED 1 → GPIO 16, LED 2 → GPIO 17, LED 3 → GPIO 18, LED 4 → GPIO 19, LED 5 → GPIO 21.", "wiring-finger-light-controller"],
      ["Connect the breadboard ground rail (−) to ESP32 GND.", "Double-check all 6 wires before plugging in your USB cable.", "wiring-finger-light-controller"]
    ],
    code: `// Finger Light Controller — ESP32 5-LED AI Hand Tracking Receiver
// LEDs (+ via 220 Ohm): GPIO 16, 17, 18, 19, 21 | All LED (−) -> GND

const int LED_PINS[5] = { 16, 17, 18, 19, 21 };
const unsigned long HEARTBEAT_TIMEOUT_MS = 2500;

int currentCount = 0;
unsigned long lastHeardMs = 0;
unsigned long lastAnimMs = 0;
int animStep = 0;

void showCount(int n) {
  for (int i = 0; i < 5; i++) {
    digitalWrite(LED_PINS[i], (i < n) ? HIGH : LOW);
  }
}

void setup() {
  for (int i = 0; i < 5; i++) {
    pinMode(LED_PINS[i], OUTPUT);
    digitalWrite(LED_PINS[i], LOW);
  }
  Serial.begin(115200);
  Serial.println("READY:FINGER_LIGHT_CONTROLLER");
}

void loop() {
  // Read newline-terminated numbers 0..5 from the browser app
  while (Serial.available() > 0) {
    char c = (char)Serial.read();
    if (c >= '0' && c <= '5') {
      int nextCount = c - '0';
      lastHeardMs = millis();
      if (nextCount != currentCount) {
        currentCount = nextCount;
        if (currentCount < 5) showCount(currentCount);
        Serial.print("LEDs: ");
        Serial.println(currentCount);
      }
    }
  }

  // Safety auto-off if the app stops sending heartbeat updates
  if (currentCount > 0 && (millis() - lastHeardMs > HEARTBEAT_TIMEOUT_MS)) {
    currentCount = 0;
    showCount(0);
    Serial.println("TIMEOUT:OFF");
  }

  // Celebratory light show when all 5 fingers are raised!
  if (currentCount == 5 && millis() - lastAnimMs >= 140) {
    lastAnimMs = millis();
    for (int i = 0; i < 5; i++) {
      digitalWrite(LED_PINS[i], (i == animStep) ? LOW : HIGH);
    }
    animStep = (animStep + 1) % 5;
  }
}`,
    codeNotes: [
      "**Array of 5 Pins:** `LED_PINS[5] = { 16, 17, 18, 19, 21 }` lets a short `for` loop configure and update all 5 LEDs cleanly.",
      "**Web Serial Protocol:** The browser app sends `0\\n` through `5\\n` at `115200` baud whenever your finger count changes and resends it every `500 ms`.",
      "**Heartbeat Safety:** If you close the tab or unplug the app, `HEARTBEAT_TIMEOUT_MS` automatically turns all LEDs off after 2.5 seconds.",
      "**5-Finger Light Show:** Holding up all 5 fingers triggers a lively chasing LED animation on both the screen and your real breadboard!"
    ],
    interactiveApp: {
      src: "apps/finger-light-controller.html",
      title: "✋ Launch Finger Light Controller (AI Hand Tracking + ESP32)",
      subtitle: "Allow webcam access, click Connect ESP32 (Chrome/Edge), and hold up 0–5 fingers — or use the 0–5 test buttons without a camera.",
      height: 760
    },
    resultImg: "proj-finger-light-controller",
    resultText: "Allow camera access in the app below, click Connect ESP32, and hold your palm up to the camera — 1 to 4 fingers light up 1 to 4 physical LEDs, 5 fingers starts the light show, and a closed fist turns all LEDs off!",
    trouble: [
      ["Camera says access denied or blocked", "Click the camera icon in Chrome/Edge's address bar to allow camera access, or click 'Open in Full Tab ↗' to run it at top level."],
      ["Connect ESP32 cannot open port", "Close Arduino IDE Serial Monitor first, make sure you are using desktop Chrome or Edge, and check that your USB cable supports data."],
      ["One LED does not light up", "Flip that LED around (long leg + toward the 220 Ω resistor) and verify its jumper wire is in the right GPIO pin (16, 17, 18, 19, or 21)."]
    ],
    challenge: "Modify the `currentCount == 5` animation in the Arduino code to create a Knight Rider back-and-forth sweep or a binary counter!"
  },

  "water-tank-buzzer-alert": {
    id: "water-tank-buzzer-alert",
    name: "Smart Water Tank Buzzer Alert",
    cat: "Automation",
    diff: "Beginner",
    time: "45-60 min",
    img: "proj-water-tank-buzzer-alert",
    diagramSlug: "water-tank-buzzer-alert",
    esp32: true,
    explain: "Running out of water unexpectedly can damage pumps or interrupt daily chores. In this project, an analogue water level sensor continuously checks whether water is present inside a tank: when water is present the buzzer stays OFF, when the tank runs dry the buzzer turns ON to alert you, and as soon as water returns the buzzer automatically turns OFF.",
    objective: "Build an automatic water-absence warning system using an ESP32, an analogue water level sensor on GPIO 34, an active buzzer module on GPIO 25, and calibrated `if / else` logic.",
    objectivesList: [
      "Understand how an analogue water level sensor detects water presence.",
      "Read and interpret 12-bit ESP32 ADC values (`0–4095`) on `GPIO 34`.",
      "Calibrate sensor thresholds instead of assuming every sensor outputs the same numbers.",
      "Connect an active buzzer module safely to `GPIO 25` with a shared `GND` rail.",
      "Use `if / else` conditional statements to automate a real-world warning alarm."
    ],
    safetyDiagrams: ["safety-battery-safety"],
    safetyWarning: "Power the water sensor from 3.3V (`3V3`) only and keep the ESP32 and breadboard dry. Use an Active Buzzer Module that supports 3.3V on `GPIO 25` — bare buzzers without a driver board may require a transistor driver.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Reads the analogue water sensor on GPIO 34 and controls the buzzer on GPIO 25." },
      { img: "water-level-sensor", name: "Water Level Sensor (Analogue)", qty: 1, purpose: "Detects water contact and outputs an analogue voltage on its Signal pin." },
      { img: "active-buzzer", name: "Active Buzzer Module", qty: 1, purpose: "Sounds an audible alert when the tank is empty (bare buzzers may need a transistor driver)." },
      { img: "breadboard", name: "Breadboard", qty: 1, purpose: "Holds the ESP32 and provides clean power/ground distribution." },
      { img: "jumper-wires", name: "Jumper Wires", qty: 6, purpose: "Connects VCC, GND, Signal (GPIO 34), and Buzzer IN (GPIO 25)." },
      { img: "water-tank-level-monitor", name: "Water Container", qty: 1, purpose: "Holds water for Experiment A (wet) and Experiment B (dry) testing." }
    ],
    pins: [
      ["Water Level Sensor VCC", "ESP32 3.3V (3V3)"],
      ["Water Level Sensor GND", "ESP32 GND"],
      ["Water Level Sensor Signal (S)", "ESP32 GPIO 34 (ADC1)"],
      ["Active Buzzer Module VCC", "ESP32 3.3V (if supported by module)"],
      ["Active Buzzer Module GND", "ESP32 GND (Common Ground)"],
      ["Active Buzzer Module IN", "ESP32 GPIO 25"]
    ],
    steps: [
      ["Connect the Water Level Sensor to the ESP32.", "Wire `VCC` → `3V3`, `GND` → `GND`, and `Signal (S)` → `GPIO 34`.", "wiring-water-tank-buzzer-alert"],
      ["Connect the Active Buzzer Module.", "Wire `VCC` → `3V3` (check your module supports 3.3V), `GND` → `GND`, and `IN` → `GPIO 25`. Bare buzzers without a driver board may require a transistor driver.", "wiring-water-tank-buzzer-alert"],
      ["Verify the Common Ground (GND) connection.", "Make sure the ESP32, water sensor, and buzzer module all share the exact same `GND` rail on the breadboard.", "wiring-water-tank-buzzer-alert"]
    ],
    code: `// Smart Water Tank Buzzer Alert — ESP32 (GPIO 34 & GPIO 25)
// Water Sensor: VCC -> 3.3V | GND -> GND | Signal -> GPIO 34
// Active Buzzer Module: VCC -> 3.3V | GND -> GND | IN -> GPIO 25

const int WATER_SENSOR_PIN = 34;   // Analogue input (ADC1)
const int BUZZER_PIN       = 25;   // Digital output to Active Buzzer IN

// CALIBRATION: Test your sensor in Serial Monitor (115200 baud)
// 1. Record value in dry air (e.g. ~0-300) and in water (e.g. ~1500-2800).
// 2. Set WATER_THRESHOLD midway between your dry and wet readings.
// 3. Set HIGHER_MEANS_WET to false if your module outputs a LOWER value in water.
const int  WATER_THRESHOLD  = 800;
const bool HIGHER_MEANS_WET = true;

// Set BUZZER_ACTIVE_HIGH to false if your buzzer module is active-LOW
const bool BUZZER_ACTIVE_HIGH = true;

void setBuzzer(bool turnOn) {
  if (turnOn) digitalWrite(BUZZER_PIN, BUZZER_ACTIVE_HIGH ? HIGH : LOW);
  else        digitalWrite(BUZZER_PIN, BUZZER_ACTIVE_HIGH ? LOW  : HIGH);
}

void setup() {
  Serial.begin(115200);
  pinMode(BUZZER_PIN, OUTPUT);
  setBuzzer(false);                // Start with buzzer OFF
  analogReadResolution(12);        // 0 - 4095 ADC range
  delay(300);
  Serial.println("Smart Water Tank Buzzer Alert Ready");
}

void loop() {
  int sensorValue = analogRead(WATER_SENSOR_PIN);

  bool waterPresent = HIGHER_MEANS_WET
    ? (sensorValue >= WATER_THRESHOLD)
    : (sensorValue <= WATER_THRESHOLD);

  Serial.print("Raw ADC: ");
  Serial.print(sensorValue);

  if (waterPresent) {
    setBuzzer(false);              // Water detected -> Buzzer OFF
    Serial.println(" | Status: WATER PRESENT -> Buzzer OFF");
  } else {
    setBuzzer(true);               // Tank empty -> Buzzer ON
    Serial.println(" | Status: NO WATER -> Buzzer ON");
  }

  delay(400);
}`,
    codeNotes: [
      "**Calibration Exercise (Important):** Not all water sensors produce the same raw ADC numbers or direction! Before relying on the alarm, open Serial Monitor at `115200` baud, read `Raw ADC` in dry air and in water, and set `WATER_THRESHOLD` halfway between them (and flip `HIGHER_MEANS_WET` if your sensor drops in water).",
      "**IF / ELSE Automation:** When `waterPresent` is `true`, `setBuzzer(false)` keeps the buzzer OFF. As soon as water disappears, `else` calls `setBuzzer(true)` to sound the alert; when water returns, it silences automatically.",
      "**Active-LOW Modules:** Some 3-pin buzzer modules turn ON on `LOW` instead of `HIGH`. If your buzzer behaves backwards, change `BUZZER_ACTIVE_HIGH` to `false`."
    ],
    resultImg: "proj-water-tank-buzzer-alert",
    resultText: "Submerge the sensor blade in your water container: Serial Monitor shows WATER PRESENT and the buzzer stays OFF. Lift the sensor out of the water: the buzzer turns ON immediately, then turns OFF again as soon as you dip it back in!",
    experiments: {
      list: [
        "Calibration Step: Open Arduino Serial Monitor at 115200 baud and record the Raw ADC value in dry air vs. dipped in water, then update `WATER_THRESHOLD` if needed.",
        "Experiment A — Sensor in Water: Place the water sensor blade into the water container. Expected result: Buzzer OFF.",
        "Experiment B — Sensor Removed from Water: Lift the sensor out of the water and shake off droplets. Expected result: Buzzer ON (and automatically OFF again when returned to water)."
      ],
      rows: [
        { key: "expA", label: "Experiment A (In Water)", placeholder: "Expected: Buzzer OFF · Status: WATER PRESENT" },
        { key: "expB", label: "Experiment B (Dry / Out of Water)", placeholder: "Expected: Buzzer ON · Status: NO WATER" }
      ]
    },
    quiz: [
      {
        q: "Which ESP32 pin reads the analogue water level sensor signal?",
        options: ["GPIO 34", "GPIO 25", "5V VIN", "TX0"],
        answer: 0
      },
      {
        q: "Which ESP32 pin controls the Active Buzzer Module IN pin?",
        options: ["GPIO 34", "GPIO 25", "3V3", "GND"],
        answer: 1
      },
      {
        q: "Why should you calibrate `WATER_THRESHOLD` using Serial Monitor?",
        options: [
          "Different water sensors and water mineral levels produce different analogue readings",
          "Because ESP32 cannot read numbers without Wi-Fi",
          "To make the buzzer louder",
          "To change the baud rate from 115200 to 12"
        ],
        answer: 0
      },
      {
        q: "What happens in the `if / else` block when water returns to the tank?",
        options: [
          "`waterPresent` becomes true and the buzzer turns OFF automatically",
          "The ESP32 must be manually reset",
          "The buzzer stays ON permanently",
          "GPIO 34 switches to output mode"
        ],
        answer: 0
      }
    ],
    trouble: [
      ["Buzzer continuously ON (even in water)", "Check Serial Monitor at 115200 baud: your `WATER_THRESHOLD` may be too high, `HIGHER_MEANS_WET` may need to be `false`, or your buzzer module is active-LOW (`BUZZER_ACTIVE_HIGH = false`)."],
      ["Buzzer not producing sound", "Verify `IN` is on `GPIO 25`, `VCC` is on `3V3`, and `GND` is shared. If you are using a bare buzzer (no driver board), it may require a transistor driver."],
      ["Incorrect sensor readings (always 0 or 4095)", "Confirm the water sensor `Signal` wire is on `GPIO 34` (not `GPIO 25`), `VCC` is on `3V3`, and `GND` is firmly connected."],
      ["Incorrect GPIO connections or power supply problems", "Double-check that the sensor and buzzer share a common `GND` with the ESP32 and use a reliable USB data cable."]
    ],
    challenge: "Upgrade your system by adding a Green LED (with a 220 Ω resistor) that turns ON when water is available, and a Red LED (with a 220 Ω resistor) that turns ON alongside the buzzer when the tank is empty!"
  },

  "automatic-water-tank-filling": {
    id: "automatic-water-tank-filling",
    name: "Automatic Water Tank Filling System",
    cat: "Automation",
    diff: "Beginner",
    time: "60-90 min",
    img: "proj-automatic-water-tank-filling",
    diagramSlug: "automatic-water-tank-filling",
    esp32: true,
    explain: "Automatic water tank filling systems keep rooftop and garden tanks topped up without overflowing or manual switching. Using two containers — Container A (water source) and Container B (receiving tank with a water-level sensor mounted at the target maximum height) — the ESP32 switches a relay ON to pump water whenever the sensor is dry, and switches the relay OFF the moment water reaches the sensor.",
    objective: "Build a closed-loop automatic water transfer system with an ESP32, analogue water-level sensor (GPIO 34), single-channel relay module (GPIO 26), and a DC water pump powered from an external supply via COM and NO.",
    objectivesList: [
      "Understand how Container A (source), Container B (receiving tank), sensor, relay, and DC pump work together.",
      "Learn how relay COM, NO (Normally Open), and NC (Normally Closed) terminals safely isolate external pump power.",
      "Calibrate dry (~0) vs. wet (~1900) sensor readings with an initial threshold of 1000 and support both sensor directions.",
      "Write ESP32 code with configurable active-HIGH / active-LOW relay logic, safe startup OFF state, and a maximum pump-run timeout.",
      "Apply motor suppression (1N4007 flyback diode), dry-run protection, and splash-switching awareness."
    ],
    safetyDiagrams: ["safety-relay-low-voltage-load", "safety-battery-safety"],
    safetyWarning: "CRITICAL SAFETY: NEVER power the DC pump directly from an ESP32 GPIO pin, and NEVER connect mains AC power. Check your relay module's rated coil voltage (3.3V vs 5V) and 3.3V input compatibility. Add a 1N4007 flyback diode across the pump terminals for motor suppression, keep all electronics dry, and never run the pump dry without water in Container A.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Reads the water-level sensor on GPIO 34 and controls the relay on GPIO 26." },
      { img: "water-level-sensor", name: "Analogue Water-Level Sensor", qty: 1, purpose: "Mounted inside Container B at the target max level to detect dry vs. full." },
      { img: "relay-module", name: "Single-Channel Relay Module", qty: 1, purpose: "Electrically isolates and switches the external DC pump circuit via COM and NO." },
      { img: "water-pump", name: "DC Water Pump", qty: 1, purpose: "Transfers water from Container A (source) into Container B (receiving tank)." },
      { img: "water-tank-level-monitor", name: "Two Water Containers (A & B)", qty: 2, purpose: "Container A holds source water; Container B is the receiving tank." },
      { img: "automatic-plant-watering", name: "Water Pipe / Silicone Tube", qty: 1, purpose: "Carries pumped water safely from Container A to Container B." },
      { img: "battery-holder-aa", name: "External Pump Power Supply", qty: 1, purpose: "Dedicated battery pack or DC supply matching the pump's rated voltage." },
      { img: "breadboard", name: "Breadboard", qty: 1, purpose: "Holds the ESP32 and organizes sensor/relay signal connections." },
      { img: "jumper-wires", name: "Jumper Wires", qty: 8, purpose: "Connects sensor, ESP32, relay module, and external pump power loop." }
    ],
    pins: [
      ["Water Sensor VCC", "ESP32 3.3V (3V3)"],
      ["Water Sensor GND", "ESP32 GND"],
      ["Water Sensor Signal", "ESP32 GPIO 34 (ADC1)"],
      ["Relay VCC", "Supply matching relay module's rated coil voltage (check 3.3V vs 5V)"],
      ["Relay GND", "ESP32 GND (where required by the module's input design)"],
      ["Relay IN", "ESP32 GPIO 26 (check 3.3V input compatibility)"],
      ["External Power Supply (+)", "Relay COM terminal"],
      ["Relay NO terminal", "DC Water Pump (+) with 1N4007 flyback diode across pump"],
      ["DC Water Pump (−)", "External Power Supply (−)"]
    ],
    steps: [
      ["Wire the Water-Level Sensor to Container B and ESP32.", "Connect Sensor `VCC` → `3V3`, `GND` → `GND`, and `Signal` → `GPIO 34`. Mount the sensor inside Container B at the desired maximum water level.", "wiring-automatic-water-tank-filling"],
      ["Connect the Single-Channel Relay Module.", "Verify your relay module's rated coil voltage and 3.3V input compatibility first! Connect `IN` → `GPIO 26`, `VCC` → rated relay supply, and `GND` → `ESP32 GND` (if required by the module).", "relay-com-no-nc"],
      ["Wire the DC Pump through Relay COM and NO.", "Connect External Supply `+` → Relay `COM`, Relay `NO` → Pump `+`, and Pump `−` → External Supply `−`. Place a `1N4007` flyback diode (stripe toward `+`) across the pump terminals for motor suppression.", "wiring-automatic-water-tank-filling"],
      ["Place Pump in Container A and Pipe to Container B.", "Submerge the pump in Container A (water source), route the water pipe into Container B, and keep the ESP32, relay, and battery supply completely away from water.", "proj-automatic-water-tank-filling"]
    ],
    code: `// Automatic Water Tank Filling System — ESP32 (GPIO 34 & GPIO 26)
// Water Sensor: VCC -> 3.3V | GND -> GND | Signal -> GPIO 34
// Relay Module: IN -> GPIO 26 (COM/NO switches external pump supply)

const int WATER_SENSOR_PIN = 34;   // Analogue water-level sensor in Container B
const int RELAY_PIN        = 26;   // Relay IN control pin

// CALIBRATION (Example values: Dry ~ 0, Wet ~ 1900, Threshold = 1000)
// Test your own sensor in Serial Monitor (115200 baud) and adjust:
const int  WATER_THRESHOLD  = 1000;
const bool HIGHER_MEANS_WET = true;  // Set false if your sensor drops when wet

// RELAY LOGIC: Most opto-isolated modules are active-LOW (LOW = ON, HIGH = OFF).
// Set RELAY_ACTIVE_LOW to false if your relay turns ON with HIGH.
const bool RELAY_ACTIVE_LOW = true;

// SAFETY: Maximum continuous pump run time (e.g. 20 seconds) to prevent dry-running/overflow
const unsigned long MAX_PUMP_RUN_MS = 20000UL;

bool pumpRunning = false;
bool safetyLocked = false;
unsigned long pumpStartMs = 0;

void setPump(bool turnOn) {
  pumpRunning = turnOn;
  if (RELAY_ACTIVE_LOW) digitalWrite(RELAY_PIN, turnOn ? LOW : HIGH);
  else                  digitalWrite(RELAY_PIN, turnOn ? HIGH : LOW);
}

void setup() {
  Serial.begin(115200);
  pinMode(RELAY_PIN, OUTPUT);
  setPump(false);                  // Keep pump OFF during initial startup
  analogReadResolution(12);        // 0 - 4095 ADC range
  delay(400);
  Serial.println("Automatic Water Tank Filling System Ready");
}

void loop() {
  int reading = analogRead(WATER_SENSOR_PIN);

  bool tankFull = HIGHER_MEANS_WET
    ? (reading >= WATER_THRESHOLD)
    : (reading <= WATER_THRESHOLD);

  if (tankFull) {
    safetyLocked = false;          // Tank reached sensor -> reset timeout & stop pump
    if (pumpRunning) setPump(false);
  } else if (!safetyLocked) {
    if (!pumpRunning) {
      pumpStartMs = millis();
      setPump(true);               // Sensor dry -> activate relay & start pump
    } else if (millis() - pumpStartMs >= MAX_PUMP_RUN_MS) {
      setPump(false);              // Timeout safety stop (prevents dry-running)
      safetyLocked = true;
      Serial.println("SAFETY TIMEOUT: Pump stopped! Check Container A source water.");
    }
  }

  Serial.print("Sensor ADC: ");
  Serial.print(reading);
  Serial.print(" | Tank: ");
  Serial.print(tankFull ? "FULL (Wet)" : "NEEDS WATER (Dry)");
  Serial.print(" | Pump: ");
  Serial.println(pumpRunning ? "ON" : "OFF");

  delay(350);
}`,
    codeNotes: [
      "**Calibration Exercise:** Example readings are Dry ≈ `0`, Wet ≈ `1900`, Initial Threshold = `1000`. Because every sensor and water sample differs, open Serial Monitor at `115200` baud to measure your own dry/wet values and set `HIGHER_MEANS_WET` accordingly.",
      "**Safe Startup & Relay Logic:** `setPump(false)` runs in `setup()` before anything else so the pump stays OFF on boot, and `RELAY_ACTIVE_LOW` lets you match either active-LOW or active-HIGH relay boards.",
      "**Single-Sensor Note & Timeout:** A single sensor provides ON/OFF control around one level and may switch frequently if water splashes on the probe. `MAX_PUMP_RUN_MS` (20 s) prevents running the pump dry if Container A runs out of water."
    ],
    resultImg: "proj-automatic-water-tank-filling",
    resultText: "When Container B's sensor is dry, the relay clicks ON and pumps water from Container A into Container B. The instant water reaches the sensor, the relay switches OFF and stops the pump — and restarts automatically if water drops below the sensor again!",
    experiments: {
      list: [
        "Calibration: Open Serial Monitor (115200 baud) and note your dry (~0) and wet (~1900) ADC readings around threshold 1000.",
        "Experiment A — Sensor Dry: Keep Container B empty below the sensor. Expected result: Relay activates and Pump turns ON.",
        "Experiment B — Sensor Immersed in Water: Let water reach the sensor (or dip it in water). Expected result: Relay deactivates and Pump turns OFF.",
        "Experiment C — Remove Sensor from Water: Lift the sensor or drain Container B below the sensor. Expected result: Pump turns ON again automatically."
      ],
      rows: [
        { key: "expA", label: "Experiment A (Sensor Dry)", placeholder: "Expected: Pump ON · Relay activated" },
        { key: "expB", label: "Experiment B (Sensor in Water)", placeholder: "Expected: Pump OFF · Relay deactivated" },
        { key: "expC", label: "Experiment C (Removed from Water)", placeholder: "Expected: Pump ON again automatically" }
      ]
    },
    quiz: [
      {
        q: "Which relay terminals should the external pump positive wire use so the pump stays OFF when the relay is idle?",
        options: ["COM and NO (Normally Open)", "COM and NC (Normally Closed)", "VCC and GND", "GPIO 34 and 3V3"],
        answer: 0
      },
      {
        q: "Why must you NEVER power the DC water pump directly from an ESP32 GPIO pin?",
        options: [
          "A pump draws far more current than a GPIO pin can supply and can permanently damage the ESP32",
          "ESP32 GPIO pins only output AC voltage",
          "The pump will spin backwards",
          "Serial Monitor stops working at 115200 baud"
        ],
        answer: 0
      },
      {
        q: "Why do we add a `MAX_PUMP_RUN_MS` timeout in the Arduino code?",
        options: [
          "To prevent the pump from running dry or overflowing if Container A empties or the sensor disconnects",
          "To increase the pump's water pressure",
          "To make the relay switch faster",
          "To disable ADC calibration"
        ],
        answer: 0
      },
      {
        q: "If your relay clicks ON when the tank is full and OFF when dry, what should you check?",
        options: [
          "Toggle `RELAY_ACTIVE_LOW` (or `HIGHER_MEANS_WET`) and verify your COM/NO wiring",
          "Connect the pump to NC instead of GND",
          "Power the water sensor from 12V",
          "Remove the breadboard"
        ],
        answer: 0
      }
    ],
    trouble: [
      ["Pump not starting", "Check that the external pump power supply is charged/switched ON, verify `Supply+ → COM` and `NO → Pump+`, and check `RELAY_ACTIVE_LOW`."],
      ["Pump not stopping when water reaches sensor", "Open Serial Monitor at 115200 baud: check if `reading` crosses `WATER_THRESHOLD` (1000) or if `RELAY_ACTIVE_LOW` / `HIGHER_MEANS_WET` needs flipping."],
      ["Relay not switching", "Confirm your relay module's rated coil voltage (3.3V vs 5V) and 3.3V `IN` compatibility on `GPIO 26`, and ensure `GND` is connected where required."],
      ["Incorrect sensor readings", "Verify `VCC → 3V3`, `GND → GND`, `Signal → GPIO 34`, and dry off any water bridged across the top connector pins."],
      ["Incorrect power supply or loose wiring", "Never power the pump from ESP32 `3V3`/`VIN`; use a dedicated external supply matching the pump and tighten all screw-terminal and breadboard connections."]
    ],
    challenge: "Upgrade your system by adding: (1) a buzzer warning, (2) a Red LED when the tank needs water, (3) a Green LED when the tank reaches the required level, and (4) a second water-level sensor in Container A for source-container low-water protection so the pump never runs dry!"
  },

  "water-pump-controller": {
    id: "water-pump-controller",
    name: "ESP32 Water Pump Controller",
    cat: "Automation",
    diff: "Beginner",
    time: "45 min",
    img: "proj-water-pump-controller",
    diagramSlug: "water-pump-controller",
    esp32: true,
    explain: "Turn your ESP32 into a standalone Wi-Fi Access Point (`WaterPump_Controller`) that hosts its own mobile-friendly Water Pump Controller web dashboard at `http://192.168.4.1`! Connect your phone or laptop directly to the ESP32's Wi-Fi network and tap TURN ON or TURN OFF to switch a DC water pump via a 1-channel relay on GPIO 26 — no router or extra libraries required.",
    objective: "Wire a 1-channel relay and external DC water pump to ESP32 GPIO 26, upload the built-in Wi-Fi WebServer sketch, and control the pump wirelessly from the Water Pump Controller app.",
    objectivesList: [
      "Create a standalone Wi-Fi Access Point (`WiFi.softAP`) on the ESP32 at `192.168.4.1`.",
      "Serve a responsive HTML/JS control dashboard and JSON REST API (`/on`, `/off`, `/status`) using `WebServer.h`.",
      "Drive a 1-channel relay module safely on `GPIO 26` with pre-boot OFF initialization (`RELAY_ACTIVE_LOW`).",
      "Isolate external DC pump power through Relay `COM` and `NO` terminals with optional `MAX_RUN_MS` dry-run protection."
    ],
    safetyDiagrams: ["safety-relay-low-voltage-load", "safety-battery-safety"],
    safetyWarning: "NEVER power a water pump directly from the ESP32. Route only the external DC supply through Relay COM and NO, add a 1N4007 flyback diode across the pump terminals, and remember the app shows the commanded relay state (not physical flow).",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Hosts the WaterPump_Controller Wi-Fi AP and web server, and controls GPIO 26." },
      { img: "relay-module", name: "1-Channel Relay Module", qty: 1, purpose: "Switches the external DC pump circuit via COM and NO terminals." },
      { img: "water-pump", name: "DC Water Pump", qty: 1, purpose: "Pumps water when the relay is commanded ON." },
      { img: "battery-holder-aa", name: "External DC Power Supply", qty: 1, purpose: "Dedicated battery pack or DC supply matching the pump's rated voltage." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Connects ESP32 GPIO 26, VCC, and GND to the relay module." }
    ],
    pins: [
      ["Relay IN", "ESP32 GPIO 26"],
      ["Relay VCC", "ESP32 3.3V (or VIN/5V if your relay module requires 5V)"],
      ["Relay GND", "ESP32 GND"],
      ["External DC Supply (+)", "Relay COM"],
      ["Relay NO", "DC Water Pump (+) with 1N4007 flyback diode across pump"],
      ["DC Water Pump (−)", "External DC Supply (−)"]
    ],
    steps: [
      ["Connect the 1-Channel Relay Module to the ESP32.", "Wire `IN` → `GPIO 26`, `GND` → `GND`, and `VCC` → `3.3V` (or `VIN/5V` if your module requires 5V).", "wiring-water-pump-controller"],
      ["Understand COM and NO before wiring the pump.", "Use `COM` and `NO` (Normally Open) so the pump stays OFF when the ESP32 is unpowered or rebooting.", "relay-com-no-nc"],
      ["Wire the external DC pump circuit.", "Connect External Supply `+` → Relay `COM`, Relay `NO` → Pump `+`, and Pump `−` → External Supply `−`.", "wiring-water-pump-controller"]
    ],
    code: `/*
 * ESP32 Water Pump Controller
 * Board : ESP32 DevKit V1  (Arduino IDE: "ESP32 Dev Module")
 * Relay : 1-channel module, IN -> GPIO 26, VCC -> 3.3V (or VIN/5V if your module needs it), GND -> GND
 * Pump  : external DC supply through relay COM and NO (never through the ESP32)
 *
 * Wi-Fi : SSID WaterPump_Controller / password pump1234 / http://192.168.4.1
 * API   : GET /  (dashboard)   GET /on   GET /off   GET /status   (JSON)
 *
 * Library: only the ESP32 Arduino core (WiFi.h, WebServer.h). Nothing else to install.
 */

#include <WiFi.h>
#include <WebServer.h>

// ---------------- Configuration ----------------
const char*   AP_SSID  = "WaterPump_Controller";
const char*   AP_PASS  = "pump1234";            // must be 8+ characters
const uint8_t RELAY_PIN = 26;
const bool    RELAY_ACTIVE_LOW = true;          // true: LOW = relay ON, HIGH = relay OFF. Set false for the opposite.
const unsigned long MAX_RUN_MS = 0;             // safety auto-OFF in ms (0 = disabled), e.g. 600000 = 10 min dry-run protection

IPAddress apIP(192, 168, 4, 1);
IPAddress apGW(192, 168, 4, 1);
IPAddress apMask(255, 255, 255, 0);

WebServer server(80);
bool          pumpOn = false;      // COMMANDED relay state (no feedback sensor exists)
unsigned long onSince = 0;
uint32_t      cmdCount = 0;
uint32_t      bootId;              // changes on every restart so the UI can detect reboots

// ---------------- Web interface ----------------
const char INDEX_HTML[] PROGMEM = R"rawliteral(<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Water Pump Controller</title>
<style>
:root{--bg:#eaf4fd;--card:#fff;--ink:#12324f;--mut:#6b869e;--blue:#2d8fe6;--lb:#d6eafc;--g:#1fb86a;--r:#e5484d;--a:#f2a516;--sh:0 8px 28px rgba(45,143,230,.14)}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:linear-gradient(180deg,#d9ecfc,var(--bg) 40%);color:var(--ink);min-height:100vh}
.wrap{max-width:560px;margin:0 auto;padding:max(16px,env(safe-area-inset-top)) 16px 32px}
header{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 2px 16px}
h1{font-size:1.25rem;margin:0}
.pill{display:flex;align-items:center;gap:8px;background:#fff;border-radius:99px;padding:8px 14px;box-shadow:var(--sh);font-size:.82rem;font-weight:600;white-space:nowrap}
.dot{width:10px;height:10px;border-radius:50%;background:var(--a);transition:.3s}
.dot.ok{background:var(--g);box-shadow:0 0 0 4px rgba(31,184,106,.2)}.dot.bad{background:var(--r);box-shadow:0 0 0 4px rgba(229,72,77,.2)}
.card{background:var(--card);border-radius:24px;box-shadow:var(--sh);padding:22px;margin-bottom:16px}
.main{text-align:center}
.pump{width:170px;height:170px;margin:4px auto 10px;border-radius:50%;background:var(--lb);display:grid;place-items:center;position:relative;transition:.4s}
.pump.run{background:#d4f5e4;animation:pulse 2s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(31,184,106,.35)}100%{box-shadow:0 0 0 28px rgba(31,184,106,0)}}
.pump svg{width:96px;height:96px}
.imp{transform-origin:50px 50px}.run .imp{animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.state{font-size:1.5rem;font-weight:800;letter-spacing:.04em;margin:6px 0 2px;transition:color .3s}
.state.run{color:var(--g)}.state.stop{color:var(--mut)}.state.unk{color:var(--a)}
.sub{font-size:.8rem;color:var(--mut);margin:0 0 18px;min-height:1.1em}
.btns{display:grid;grid-template-columns:1fr 1fr;gap:12px}
button{border:0;border-radius:18px;padding:22px 8px;font-size:1.05rem;font-weight:800;color:#fff;cursor:pointer;transition:transform .12s,box-shadow .2s,opacity .2s;letter-spacing:.03em}
button:active:not(:disabled){transform:scale(.95)}
.on{background:linear-gradient(135deg,#27c97a,#1a9f5c);box-shadow:0 8px 18px rgba(31,184,106,.35)}
.off{background:linear-gradient(135deg,#f06268,#d23a40);box-shadow:0 8px 18px rgba(229,72,77,.3)}
button:disabled{opacity:.45;cursor:not-allowed;box-shadow:none}
.spin{display:inline-block;width:14px;height:14px;border:2px solid #fff6;border-top-color:#fff;border-radius:50%;animation:spin .7s linear infinite;vertical-align:-2px;margin-right:6px}
h2{font-size:.78rem;text-transform:uppercase;letter-spacing:.09em;color:var(--mut);margin:0 0 12px}
.row{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #edf3f9;font-size:.92rem}.row:last-child{border:0}
.row b{font-weight:600}.row span{color:var(--mut)}
.banner{display:none;background:#fdecec;color:#a3262b;border-radius:14px;padding:12px 14px;font-size:.88rem;margin-bottom:14px;font-weight:600}
.banner.show{display:block}
.note{background:#fff7e3;color:#8a5d00;border-radius:14px;padding:10px 14px;font-size:.78rem;margin-top:16px;text-align:left}
ul{list-style:none;margin:0;padding:0;max-height:260px;overflow:auto}
li{display:flex;gap:10px;padding:9px 0;border-bottom:1px solid #edf3f9;font-size:.86rem}li:last-child{border:0}
li time{color:var(--mut);min-width:78px;font-variant-numeric:tabular-nums}
li.err{color:var(--r)}li.ok{color:var(--g)}li.info{color:var(--ink)}
.empty{color:var(--mut);font-size:.86rem}
</style></head><body><div class="wrap">
<header><h1>Water Pump Controller</h1>
<div class="pill"><i class="dot" id="dot"></i><span id="conn">Connecting…</span></div></header>

<div class="banner" id="banner"></div>

<section class="card main">
 <div class="pump" id="pump">
  <svg viewBox="0 0 100 100" fill="none" stroke="#2d8fe6" stroke-width="4" stroke-linejoin="round">
   <circle cx="50" cy="50" r="38" fill="#fff"/>
   <g class="imp" fill="#2d8fe6" stroke="none"><path d="M50 50 L50 18 A32 32 0 0 1 78 34 Z"/><path d="M50 50 L78 66 A32 32 0 0 1 50 82 Z"/><path d="M50 50 L22 66 A32 32 0 0 1 22 34 Z" opacity=".75"/></g>
   <circle cx="50" cy="50" r="6" fill="#fff" stroke="#2d8fe6"/>
  </svg>
 </div>
 <div class="state unk" id="state">CHECKING…</div>
 <p class="sub" id="sub">Waiting for ESP32</p>
 <div class="btns">
  <button class="on" id="bon">TURN ON</button>
  <button class="off" id="boff">TURN OFF</button>
 </div>
 <div class="note">Status shows the <b>relay command</b> the ESP32 is holding. There is no flow or current sensor, so the app cannot confirm the pump is physically running.</div>
</section>

<section class="card"><h2>Connection</h2>
 <div class="row"><b>ESP32</b><span id="c1">Checking…</span></div>
 <div class="row"><b>Wi-Fi network</b><span id="c2">WaterPump_Controller</span></div>
 <div class="row"><b>Device IP</b><span id="c3">192.168.4.1</span></div>
 <div class="row"><b>Last status update</b><span id="c4">—</span></div>
</section>

<section class="card"><h2>Activity</h2><div id="latest" class="empty">No activity yet.</div><ul id="log"></ul></section>
</div>
<script>
const BASE = location.protocol.startsWith('http') ? '' : 'http://192.168.4.1';
const $ = id => document.getElementById(id);
let busy = false, online = null, pump = null, fails = 0, boot = null, log = [];

const now = () => new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'});
function addLog(msg, type){ log.unshift({t:now(), msg, type}); log = log.slice(0,40); drawLog(); }
function drawLog(){
  $('latest').innerHTML = log.length ? '<b>Latest:</b> ' + log[0].t + ' – ' + log[0].msg : 'No activity yet.';
  $('log').innerHTML = log.map(e => '<li class="'+e.type+'"><time>'+e.t+'</time><span>'+e.msg+'</span></li>').join('');
}
async function api(path){
  const c = new AbortController(), to = setTimeout(() => c.abort(), 3000);
  try{
    const r = await fetch(BASE + path, {cache:'no-store', signal:c.signal});
    if(!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(to); }
}
function draw(){
  const known = pump !== null && online;
  $('pump').className = 'pump' + (known && pump ? ' run' : '');
  $('state').className = 'state ' + (!known ? 'unk' : pump ? 'run' : 'stop');
  $('state').textContent = !known ? (online === null ? 'CHECKING…' : 'NO CONNECTION') : pump ? 'PUMP RUNNING' : 'PUMP STOPPED';
  $('sub').textContent = !known ? 'Last known state may be outdated' : pump ? 'Relay commanded ON' : 'Relay commanded OFF';
  $('dot').className = 'dot ' + (online === null ? '' : online ? 'ok' : 'bad');
  $('conn').textContent = online === null ? 'Connecting…' : online ? 'ESP32 connected' : 'ESP32 offline';
  $('c1').textContent = online === null ? 'Checking…' : online ? 'Connected' : 'Unreachable';
  $('banner').className = 'banner' + (online === false ? ' show' : '');
  $('banner').textContent = 'Cannot reach the ESP32. Make sure this device is on the "WaterPump_Controller" Wi-Fi (password pump1234). The pump state is unknown.';
  $('bon').disabled = $('boff').disabled = busy;
  if(!busy){ $('bon').textContent = 'TURN ON'; $('boff').textContent = 'TURN OFF'; }
}
function applyState(s){
  if(boot !== null && s.boot !== boot) addLog('ESP32 restarted – pump forced OFF', 'info');
  boot = s.boot;
  pump = s.pump === 'on';
  $('c2').textContent = s.ssid; $('c3').textContent = s.ip;
  $('c4').textContent = now();
}
function setOnline(ok){
  if(ok){ fails = 0; if(online === false) addLog('Connection restored', 'ok'); online = true; }
  else { fails++; if(fails >= 2 && online !== false){ online = false; addLog('Connection lost – ESP32 unreachable', 'err'); } }
}
async function poll(){
  if(!busy){
    try{ applyState(await api('/status')); setOnline(true); }
    catch(e){ setOnline(false); }
    draw();
  }
  setTimeout(poll, 2000);
}
async function send(cmd){
  if(busy) return;
  busy = true;
  const b = cmd === 'on' ? $('bon') : $('boff');
  draw(); b.innerHTML = '<i class="spin"></i>Sending';
  try{
    const s = await api('/' + cmd);
    applyState(s); setOnline(true);
    addLog('Pump ' + cmd.toUpperCase() + ' command sent – relay now ' + (pump ? 'ON' : 'OFF'), 'ok');
  }catch(e){
    online = false; fails = 2;
    addLog('FAILED: ' + cmd.toUpperCase() + ' command (' + (e.name === 'AbortError' ? 'timeout' : e.message) + ')', 'err');
  }
  busy = false; draw();
}
$('bon').onclick = () => send('on');
$('boff').onclick = () => send('off');
draw(); drawLog(); poll();
</script></body></html>)rawliteral";

// ---------------- Relay control ----------------
void applyRelay(bool on) {
  // ACTIVE_LOW: ON = LOW, OFF = HIGH.  ACTIVE_HIGH: ON = HIGH, OFF = LOW.
  digitalWrite(RELAY_PIN, (on != RELAY_ACTIVE_LOW) ? HIGH : LOW);
  if (on && !pumpOn) onSince = millis();
  pumpOn = on;
}

void sendState() {
  String j = "{\"ok\":true,\"pump\":\"";
  j += pumpOn ? "on" : "off";
  j += "\",\"relay_gpio\":" + String(RELAY_PIN);
  j += ",\"active_low\":" + String(RELAY_ACTIVE_LOW ? "true" : "false");
  j += ",\"verified\":false";                        // commanded state only; no feedback sensor
  j += ",\"max_run_ms\":" + String(MAX_RUN_MS);
  j += ",\"commands\":" + String(cmdCount);
  j += ",\"boot\":" + String(bootId);
  j += ",\"uptime_ms\":" + String(millis());
  j += ",\"ssid\":\"" + String(AP_SSID) + "\"";
  j += ",\"ip\":\"" + WiFi.softAPIP().toString() + "\"}";
  server.sendHeader("Cache-Control", "no-store");
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.send(200, "application/json", j);
}

void handleOn()     { applyRelay(true);  cmdCount++; sendState(); }
void handleOff()    { applyRelay(false); cmdCount++; sendState(); }
void handleStatus() { sendState(); }
void handleRoot()   { server.sendHeader("Cache-Control", "no-store"); server.send_P(200, "text/html", INDEX_HTML); }
void handleNotFound() {
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.send(404, "application/json", "{\"ok\":false,\"error\":\"not found\"}");
}

// ---------------- Setup / loop ----------------
void setup() {
  // Relay OFF *before* the pin becomes an output, so it never pulses on at boot.
  digitalWrite(RELAY_PIN, RELAY_ACTIVE_LOW ? HIGH : LOW);
  pinMode(RELAY_PIN, OUTPUT);
  applyRelay(false);

  Serial.begin(115200);
  bootId = esp_random();

  WiFi.mode(WIFI_AP);
  WiFi.softAPConfig(apIP, apGW, apMask);
  WiFi.softAP(AP_SSID, AP_PASS);

  server.on("/", HTTP_GET, handleRoot);
  server.on("/on", HTTP_GET, handleOn);
  server.on("/off", HTTP_GET, handleOff);
  server.on("/status", HTTP_GET, handleStatus);
  server.onNotFound(handleNotFound);
  server.begin();

  Serial.printf("AP \"%s\" ready at http://%s  (relay GPIO %u, active-%s)\n",
                AP_SSID, WiFi.softAPIP().toString().c_str(), RELAY_PIN, RELAY_ACTIVE_LOW ? "LOW" : "HIGH");
}

void loop() {
  server.handleClient();
  if (MAX_RUN_MS > 0 && pumpOn && millis() - onSince >= MAX_RUN_MS) {
    applyRelay(false);                               // safety auto-OFF
    Serial.println("Max run time reached - pump OFF");
  }
}`,
    codeNotes: [
      "**No Extra Libraries:** Uses only `WiFi.h` and `WebServer.h` built into the ESP32 Arduino core.",
      "**Safe Pre-Boot OFF:** `digitalWrite(RELAY_PIN, HIGH)` runs before `pinMode(RELAY_PIN, OUTPUT)` so the relay never pulses ON during power-up.",
      "**Wi-Fi Access Point:** Connect your phone or laptop to Wi-Fi `WaterPump_Controller` (password `pump1234`) and visit `http://192.168.4.1`.",
      "**Dry-Run Safety:** Set `MAX_RUN_MS` (e.g. `600000` for 10 minutes) if you want automatic safety shutoff."
    ],
    interactiveApp: {
      src: "apps/water-pump-controller.html",
      title: "💧 Water Pump Controller App (Wi-Fi AP: 192.168.4.1)",
      subtitle: "Connect to the 'WaterPump_Controller' Wi-Fi (password: pump1234), then use the app below or open http://192.168.4.1 directly.",
      height: 760
    },
    resultImg: "proj-water-pump-controller",
    resultText: "Upload the sketch, join the `WaterPump_Controller` Wi-Fi network (`pump1234`), open `http://192.168.4.1`, and tap TURN ON / TURN OFF to switch your physical DC water pump wirelessly!",
    trouble: [
      ["App shows 'ESP32 offline' or 'Cannot reach 192.168.4.1'", "Make sure your phone or computer is connected to the `WaterPump_Controller` Wi-Fi (`pump1234`), then open `http://192.168.4.1` directly in a browser tab (HTTPS pages block local HTTP fetch)."],
      ["Relay clicks backwards (ON when OFF)", "Change `RELAY_ACTIVE_LOW` from `true` to `false` and re-upload."],
      ["Pump does not spin", "Verify your external DC supply matches the pump voltage and is wired through `COM` and `NO`."]
    ],
    challenge: "Set `MAX_RUN_MS = 15000` (15 seconds) so the pump automatically turns OFF after 15 seconds as dry-run protection, and test it in the Activity log!"
  }
});

// Ordered list of all Project Library entries
window.PROJECT_LIST = [
  "first-led-circuit", "switch-controlled-led", "two-led-circuit", "series-led-circuit", "parallel-led-circuit",
  "one-second-blink", "fast-blink", "sos-signal", "traffic-lights", "police-lights", "dj-lights", "running-lights", "knight-rider", "random-lights",
  "first-buzzer", "electronic-doorbell", "security-alarm", "sos-sound", "mini-piano", "police-siren",
  "virtual-buzzer-wire", "virtual-locker",
  "light-detector", "automatic-night-light", "temperature-monitor", "soilsense-monitor", "soil-moisture-detector",
  "soil-moisture-traffic-lights",
  "automatic-plant-watering", "smart-irrigation", "automatic-fan", "smart-street-light", "water-tank-alarm", "water-tank-buzzer-alert", "water-pump-controller", "automatic-water-tank-filling", "finger-light-controller",
  "mini-robot-car", "obstacle-avoiding-robot", "line-following-robot", "bluetooth-controlled-robot"
].map(id => window.PROJECTS_DATA[id]);
