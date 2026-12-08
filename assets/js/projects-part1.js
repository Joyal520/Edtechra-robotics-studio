// EdTechra Electronics Academy — Verified Projects Data (Part 1: Basic Circuits, LED, Buzzer)
// Every pin assignment matches assets/diagrams/manifest.csv 100%.

window.PROJECTS_DATA = window.PROJECTS_DATA || {};

Object.assign(window.PROJECTS_DATA, {
  // =========================================================================
  // BASIC CIRCUITS (BATTERY ONLY — NO ESP32)
  // =========================================================================
  "first-led-circuit": {
    id: "first-led-circuit",
    name: "First LED Circuit",
    cat: "Basic Circuit",
    diff: "Easy",
    time: "10 min",
    img: "first-led-circuit-breadboard",
    diagramSlug: "first-led-battery-only",
    esp32: false,
    explain: "A complete closed loop lets electricity flow from a 9 V battery, through a protective resistor, and through an LED so it glows safely.",
    objective: "Light a single LED on a breadboard using a 9 V battery and a 330 Ω resistor.",
    safetyDiagrams: ["safety-led-polarity", "safety-battery-safety"],
    safetyWarning: "Always include the 330 Ω resistor in series with the LED. Connecting an LED straight to a 9 V battery will burn it out instantly.",
    components: [
      { img: "battery-holder-aa", name: "9 V Battery + Clip", qty: 1, purpose: "Provides 9 V DC power for the circuit." },
      { img: "led-colours", name: "Red LED (5 mm)", qty: 1, purpose: "Glows when current flows from anode (+) to cathode (−)." },
      { img: "resistor-colour-bands", name: "330 Ω Resistor", qty: 1, purpose: "Limits current so the LED does not burn out." },
      { img: "breadboard", name: "Breadboard", qty: 1, purpose: "Holds components and connects them without soldering." },
      { img: "jumper-wires-a", name: "Jumper Wires", qty: 2, purpose: "Connects power rails to the LED and resistor." }
    ],
    pins: [
      ["9 V Battery Red (+)", "Breadboard Red (+) Rail"],
      ["9 V Battery Black (−)", "Breadboard Blue (−) Rail"],
      ["Red (+) Rail → 330 Ω Resistor", "LED Anode (long leg, +)"],
      ["LED Cathode (short leg, −)", "Blue (−) Rail"]
    ],
    steps: [
      ["Place the breadboard flat on your desk.", "Keep the battery disconnected while building. Notice the red (+) and blue (−) power rails along the edges.", "ref-breadboard-layout"],
      ["Insert the Red LED into two separate columns.", "Push the long leg (anode, +) into one column and the short leg (cathode, −) into the next column.", "breadboard-led-placement"],
      ["Connect the 330 Ω resistor to the LED anode.", "Place one leg of the 330 Ω resistor in the same column as the LED's long leg (+), and the other leg in the red (+) power rail.", "resistor-colour-bands"],
      ["Connect the LED cathode to the negative rail.", "Use a black jumper wire from the LED's short leg (−) column to the blue (−) power rail.", "breadboard-jumper-wires"],
      ["Connect the 9 V battery clip.", "Attach the red wire to the red (+) rail and the black wire to the blue (−) rail. The LED lights up!", "first-led-circuit-breadboard"]
    ],
    resultImg: "closed-circuit",
    resultText: "Your LED should glow steadily with bright red light. Disconnect the battery when finished.",
    trouble: [
      ["LED does not glow", "Check LED polarity. The long leg (+) must face the resistor and battery positive (+)."],
      ["LED legs in same column", "Make sure the two LED legs are in different 5-hole terminal columns."],
      ["Weak or dead battery", "Test with a fresh 9 V battery and check that the clip wires sit firmly in the rails."]
    ],
    challenge: "Swap the red LED for a green or yellow LED. Does it still glow? Why must you check the long leg again?"
  },

  "switch-controlled-led": {
    id: "switch-controlled-led",
    name: "Switch-Controlled LED",
    cat: "Basic Circuit",
    diff: "Easy",
    time: "15 min",
    img: "push-button-led-circuit",
    diagramSlug: "switch-controlled-led",
    esp32: false,
    explain: "A switch breaks or closes the electrical path. When pressed, the loop closes and current flows to the LED.",
    objective: "Build a battery-powered LED circuit that turns ON only when you press a push-button switch.",
    safetyDiagrams: ["safety-led-polarity", "safety-battery-safety"],
    safetyWarning: "Disconnect the 9 V battery while wiring. Keep the 330 Ω resistor in series with the LED.",
    components: [
      { img: "battery-holder-aa", name: "9 V Battery + Clip", qty: 1, purpose: "Supplies 9 V DC power." },
      { img: "push-button-toggle-switch", name: "Push-Button Switch", qty: 1, purpose: "Opens and closes the circuit when pressed." },
      { img: "resistor-colour-bands", name: "330 Ω Resistor", qty: 1, purpose: "Protects the LED from excess current." },
      { img: "led-colours", name: "Red LED", qty: 1, purpose: "Lights up when the button is pressed." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Builds the circuit cleanly." }
    ],
    pins: [
      ["9 V Battery (+)", "Switch Input Leg"],
      ["Switch Output Leg", "330 Ω Resistor → LED Anode (+)"],
      ["LED Cathode (−)", "9 V Battery (−) / GND"]
    ],
    steps: [
      ["Place the push button across the central trench.", "Straddling the center gap keeps the two sides of the switch cleanly separated.", "push-button-toggle-switch"],
      ["Connect the red (+) rail to one side of the button.", "Use a red jumper wire from the (+) rail to a leg on the left side of the button.", "breadboard-jumper-wires"],
      ["Connect the 330 Ω resistor from the other side of the button.", "Place one leg in the button's output column and the other leg in a new empty column.", "resistor-colour-bands"],
      ["Insert the LED after the resistor.", "Put the long leg (+) in the resistor's column and the short leg (−) in the next column.", "breadboard-led-placement"],
      ["Complete the loop to the blue (−) rail and attach the battery.", "Connect the LED short leg (−) to the blue (−) rail, then connect the 9 V battery. Press the button!", "push-button-led-circuit"]
    ],
    resultImg: "push-button-led-circuit",
    resultText: "The LED stays OFF until you press the button. Release the button and the circuit opens, turning the LED OFF.",
    trouble: [
      ["LED stays ON all the time", "Rotate the 4-leg push button 90 degrees — you may have wired across two permanently joined legs."],
      ["Nothing happens when pressed", "Check LED polarity (long leg toward resistor) and verify the battery is connected to the rails."]
    ],
    challenge: "Replace the push button with a toggle switch so the LED stays ON after you let go."
  },

  "two-led-circuit": {
    id: "two-led-circuit",
    name: "Two LED Circuit",
    cat: "Basic Circuit",
    diff: "Easy",
    time: "15 min",
    img: "series-led-circuit",
    diagramSlug: "two-led-series",
    esp32: false,
    explain: "In a series chain, electricity flows through the first LED and then immediately through the second LED on one single path.",
    objective: "Connect two LEDs head-to-tail in series with a 330 Ω resistor and a 9 V battery.",
    safetyDiagrams: ["safety-led-polarity", "safety-battery-safety"],
    safetyWarning: "Never omit the 330 Ω resistor. Both LEDs must face the same electrical direction (anode to cathode).",
    components: [
      { img: "battery-holder-aa", name: "9 V Battery + Clip", qty: 1, purpose: "Provides enough voltage (9 V) for two LEDs in series." },
      { img: "led-colours", name: "Red LEDs", qty: 2, purpose: "Both glow together in one series chain." },
      { img: "resistor-colour-bands", name: "330 Ω Resistor", qty: 1, purpose: "Limits current through the chain." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Holds the circuit." }
    ],
    pins: [
      ["9 V Battery (+)", "330 Ω Resistor"],
      ["330 Ω Resistor", "LED 1 Anode (+)"],
      ["LED 1 Cathode (−)", "LED 2 Anode (+)"],
      ["LED 2 Cathode (−)", "9 V Battery (−)"]
    ],
    steps: [
      ["Connect the 330 Ω resistor from the red (+) rail to column A.", "This limits current for both LEDs.", "resistor-colour-bands"],
      ["Insert LED 1.", "Put LED 1's long leg (+) in the resistor's column, and its short leg (−) in the next column.", "breadboard-led-placement"],
      ["Insert LED 2 in series.", "Put LED 2's long leg (+) in the SAME column as LED 1's short leg (−). Put LED 2's short leg (−) in a new column.", "series-led-circuit"],
      ["Connect LED 2's short leg (−) to the blue (−) rail.", "Use a black jumper wire, then attach the 9 V battery.", "breadboard-jumper-wires"]
    ],
    resultImg: "series-led-circuit",
    resultText: "Both LEDs light up together! If you pull out one LED, the other turns OFF too because the single loop is broken.",
    trouble: [
      ["Neither LED lights up", "Check BOTH LEDs. If even one LED is backwards, no current can flow through the whole series chain."],
      ["Only one LED lights", "Check if a jumper wire is accidentally bypassing the second LED."]
    ],
    challenge: "Gently lift one leg of LED 1 out of the breadboard. Notice what happens to LED 2 — that is the key rule of series circuits!"
  },

  "series-led-circuit": {
    id: "series-led-circuit",
    name: "Series LED Circuit",
    cat: "Basic Circuit",
    diff: "Easy",
    time: "15 min",
    img: "series-circuit-flow",
    diagramSlug: "series-led",
    esp32: false,
    explain: "Adding three LEDs in series splits the 9 V battery voltage across all three LEDs along one continuous path.",
    objective: "Wire three LEDs in series with a 330 Ω resistor and observe how series voltage sharing works.",
    safetyDiagrams: ["safety-led-polarity", "safety-battery-safety"],
    safetyWarning: "Use a 9 V battery (each red LED needs ~2 V, so three LEDs need ~6 V total). Keep the 330 Ω resistor in series.",
    components: [
      { img: "battery-holder-aa", name: "9 V Battery + Clip", qty: 1, purpose: "Supplies 9 V to power three LEDs in series." },
      { img: "led-colours", name: "Red LEDs", qty: 3, purpose: "Form a three-LED series chain." },
      { img: "resistor-colour-bands", name: "330 Ω Resistor", qty: 1, purpose: "Limits chain current." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Holds the chain neatly." }
    ],
    pins: [
      ["9 V Battery (+)", "330 Ω Resistor → LED 1 Anode (+)"],
      ["LED 1 Cathode (−)", "LED 2 Anode (+)"],
      ["LED 2 Cathode (−)", "LED 3 Anode (+)"],
      ["LED 3 Cathode (−)", "9 V Battery (−)"]
    ],
    steps: [
      ["Place the 330 Ω resistor from the red (+) rail to an empty column.", "Always start with the current-limiting resistor.", "resistor-colour-bands"],
      ["Insert LED 1 (long leg + to resistor column).", "Short leg (−) goes to the next column to the right.", "breadboard-led-placement"],
      ["Chain LED 2 and LED 3 anode-to-cathode.", "Each LED's long leg (+) shares a column with the previous LED's short leg (−).", "series-circuit-flow"],
      ["Connect LED 3's short leg (−) to the blue (−) rail and attach power.", "All three LEDs should glow together.", "three-led-breadboard-circuit"]
    ],
    resultImg: "series-circuit-flow",
    resultText: "All three LEDs glow at the same brightness because the exact same current flows through every part in a series loop.",
    trouble: [
      ["All three LEDs are dark", "Check every single LED's polarity. One reversed LED blocks the entire chain."],
      ["Very dim glow", "Blue/white LEDs need ~3 V each (9 V total). Try three red LEDs (~2 V each) so there is headroom for the resistor."]
    ],
    challenge: "Compare the brightness of 3 LEDs in series with 1 LED in your First LED Circuit. Why is the 3-LED chain slightly dimmer?"
  },

  "parallel-led-circuit": {
    id: "parallel-led-circuit",
    name: "Parallel LED Circuit",
    cat: "Basic Circuit",
    diff: "Easy",
    time: "15 min",
    img: "parallel-led-circuit",
    diagramSlug: "parallel-led",
    esp32: false,
    explain: "In a parallel circuit, each LED has its own independent branch with its own 330 Ω resistor. Removing one LED does not turn off the other.",
    objective: "Build two independent parallel LED branches powered by one 9 V battery.",
    safetyDiagrams: ["safety-led-polarity", "safety-battery-safety"],
    safetyWarning: "Always give EACH parallel LED its own 330 Ω resistor. Sharing one resistor across parallel LEDs causes uneven current.",
    components: [
      { img: "battery-holder-aa", name: "9 V Battery + Clip", qty: 1, purpose: "Powers both parallel branches." },
      { img: "led-colours", name: "LEDs", qty: 2, purpose: "Each glows independently on its own branch." },
      { img: "resistor-colour-bands", name: "330 Ω Resistors", qty: 2, purpose: "One resistor per branch for balanced protection." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Connects both branches to the power rails." }
    ],
    pins: [
      ["Branch 1: Red (+) Rail → 330 Ω #1", "LED 1 Anode (+) → Cathode (−) → Blue (−) Rail"],
      ["Branch 2: Red (+) Rail → 330 Ω #2", "LED 2 Anode (+) → Cathode (−) → Blue (−) Rail"]
    ],
    steps: [
      ["Build Branch 1.", "Connect 330 Ω resistor #1 from the red (+) rail to LED 1's long leg (+), and LED 1's short leg (−) to the blue (−) rail.", "breadboard-led-placement"],
      ["Build Branch 2 next to it.", "Connect 330 Ω resistor #2 from the red (+) rail to LED 2's long leg (+), and LED 2's short leg (−) to the blue (−) rail.", "parallel-led-circuit"],
      ["Connect the 9 V battery to the rails.", "Both LEDs light up at full brightness.", "parallel-circuit-flow"],
      ["Test independence.", "Gently remove LED 1 — notice that LED 2 stays brightly lit!", "parallel-led-circuit"]
    ],
    resultImg: "parallel-circuit-flow",
    resultText: "Both LEDs glow at full brightness, and unplugging one branch leaves the other working normally — just like lights in your home!",
    trouble: [
      ["One LED glows, the other does not", "Check the dark LED's polarity — only that branch is reversed."],
      ["Neither LED glows", "Check that the 9 V battery wires are plugged into the same (+) and (−) rails your branches use."]
    ],
    challenge: "Add a third parallel branch with a 330 Ω resistor and a third LED."
  },

  // =========================================================================
  // LED PROJECTS (ESP32)
  // =========================================================================
  "first-led": {
    id: "first-led",
    name: "First ESP32 LED",
    cat: "LED",
    diff: "Easy",
    time: "15 min",
    img: "wiring-first-led",
    diagramSlug: "first-led",
    esp32: true,
    explain: "An LED is a small electronic light. The ESP32 can switch it ON and OFF by sending 3.3 V out of GPIO 23 through a 220 Ω resistor.",
    objective: "Wire one Red LED to GPIO 23 on the ESP32 and make it blink using your first Arduino program.",
    safetyDiagrams: ["safety-led-polarity", "safety-resistor-colour-code-220"],
    safetyWarning: "Unplug the USB cable while wiring. Always use a 220 Ω resistor (Red-Red-Brown-Gold) in series with the LED.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Microcontroller that switches GPIO 23 HIGH (3.3 V) and LOW (0 V)." },
      { img: "led-colours", name: "Red LED (5 mm)", qty: 1, purpose: "Lights up when GPIO 23 is HIGH." },
      { img: "resistor-colour-bands", name: "220 Ω Resistor", qty: 1, purpose: "Limits current to a safe level for both LED and ESP32 pin." },
      { img: "breadboard", name: "Breadboard", qty: 1, purpose: "Holds the LED and resistor without soldering." },
      { img: "jumper-wires-a", name: "Jumper Wires", qty: 2, purpose: "Connects ESP32 GPIO 23 and GND to the breadboard." }
    ],
    pins: [
      ["ESP32 GPIO 23", "220 Ω Resistor → Red LED Anode (long leg, +)"],
      ["Red LED Cathode (short leg, −)", "ESP32 GND"]
    ],
    steps: [
      ["Unplug the ESP32 USB cable first.", "Never move wires while the board is powered.", "ref-esp32-devkit-top-view"],
      ["Place the Red LED on the breadboard.", "Put the long leg (anode, +) and short leg (cathode, −) in two separate columns.", "breadboard-led-placement"],
      ["Connect the 220 Ω resistor to the LED anode (+).", "Put one resistor leg in the anode's column and the other leg across the trench in a free column.", "safety-resistor-colour-code-220"],
      ["Connect the resistor to ESP32 GPIO 23.", "Run an orange jumper wire from the free resistor leg to pin GPIO 23 on the ESP32.", "ref-esp32-pinout-master"],
      ["Connect the LED cathode (−) to ESP32 GND.", "Run a black jumper wire from the short leg (−) column to the breadboard (−) rail, then to any GND pin on the ESP32.", "wiring-first-led"],
      ["Double-check your circuit.", "Confirm: GPIO 23 → 220 Ω → LED long leg (+) → LED short leg (−) → GND.", "schematic-first-led"]
    ],
    code: `// First ESP32 LED — GPIO 23
const int LED_PIN = 23;  // Red LED + 220 ohm resistor on GPIO 23

void setup() {
  pinMode(LED_PIN, OUTPUT);    // Set GPIO 23 as an output pin
}

void loop() {
  digitalWrite(LED_PIN, HIGH); // Send 3.3 V -> LED turns ON
  delay(1000);                 // Wait 1000 ms (1 second)
  digitalWrite(LED_PIN, LOW);  // Send 0 V   -> LED turns OFF
  delay(1000);                 // Wait 1000 ms (1 second)
}`,
    codeNotes: [
      "`const int LED_PIN = 23;` names the pin so the code matches our wiring on GPIO 23.",
      "`pinMode(LED_PIN, OUTPUT);` prepares GPIO 23 to send voltage out.",
      "`digitalWrite(LED_PIN, HIGH);` outputs 3.3 V to light the LED; `LOW` turns it off.",
      "`delay(1000);` pauses for 1000 milliseconds (1 second)."
    ],
    resultImg: "single-blinking-led",
    resultText: "Your Red LED blinks steadily: 1 second ON, 1 second OFF!",
    trouble: [
      ["LED does not glow", "Swap the LED legs — the long leg (+) must connect to the 220 Ω resistor."],
      ["Wrong GPIO pin", "Verify the wire is on GPIO 23 (top-right pin on 30-pin DevKit V1), not GPIO 22."],
      ["Missing GND connection", "Make sure the black wire connects the LED short leg (−) all the way to an ESP32 GND pin."],
      ["ESP32 upload stalls", "Hold the BOOT button on the ESP32 for 1–2 seconds when Arduino IDE says Connecting..."]
    ],
    challenge: "Change both `delay(1000)` values to `250` and upload again. How fast does the LED blink now?"
  },

  "one-second-blink": {
    id: "one-second-blink",
    name: "One-Second Blink",
    cat: "LED",
    diff: "Easy",
    time: "15 min",
    img: "single-blinking-led",
    diagramSlug: "one-second-blink",
    esp32: true,
    explain: "Blinking an LED once per second is the classic 'Hello World' of hardware programming — it proves your wiring and ESP32 code both work.",
    objective: "Build the GPIO 23 LED circuit and program a steady 1-second heartbeat blink.",
    safetyDiagrams: ["safety-led-polarity", "safety-resistor-colour-code-220"],
    safetyWarning: "Unplug USB while wiring. Always place a 220 Ω resistor in series with the LED.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Controls the blink timing." },
      { img: "led-colours", name: "Red LED", qty: 1, purpose: "Blinks ON and OFF." },
      { img: "resistor-colour-bands", name: "220 Ω Resistor", qty: 1, purpose: "Limits LED current safely." },
      { img: "breadboard", name: "Breadboard", qty: 1, purpose: "Holds the circuit." },
      { img: "jumper-wires-a", name: "Jumper Wires", qty: 2, purpose: "Connects GPIO 23 and GND." }
    ],
    pins: [
      ["Red LED Anode (+) via 220 Ω", "GPIO 23"],
      ["Red LED Cathode (−)", "GND"]
    ],
    steps: [
      ["Place the Red LED on the breadboard.", "Keep the long leg (+) and short leg (−) in two different columns.", "breadboard-led-placement"],
      ["Add the 220 Ω resistor to the long leg (+).", "Bridge the resistor across the center trench to a free column.", "safety-resistor-colour-code-220"],
      ["Wire GPIO 23 to the resistor.", "Connect ESP32 GPIO 23 to the free end of the 220 Ω resistor.", "wiring-one-second-blink"],
      ["Wire the LED short leg (−) to GND.", "Connect the cathode column to an ESP32 GND pin.", "schematic-one-second-blink"]
    ],
    code: `// One-Second Blink — GPIO 23
const int LED_PIN = 23;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);
  delay(1000);
  digitalWrite(LED_PIN, LOW);
  delay(1000);
}`,
    codeNotes: [
      "`LED_PIN = 23` matches the orange wire on GPIO 23.",
      "Each `delay(1000)` waits 1 full second before switching state."
    ],
    resultImg: "single-blinking-led",
    resultText: "The Red LED turns ON for 1 second, OFF for 1 second, repeating forever.",
    trouble: [
      ["LED stays OFF", "Check LED polarity (long leg to resistor) and confirm the wire is on GPIO 23."],
      ["Upload failed", "Select 'ESP32 Dev Module' and the correct COM port in Arduino IDE."]
    ],
    challenge: "Make an asymmetric heartbeat: ON for 150 ms, OFF for 850 ms."
  },

  "fast-blink": {
    id: "fast-blink",
    name: "Fast Blink",
    cat: "LED",
    diff: "Easy",
    time: "10 min",
    img: "single-blinking-led",
    diagramSlug: "fast-blink",
    esp32: true,
    explain: "Changing the delay number in code changes how fast the real-world hardware responds — without moving a single wire!",
    objective: "Use the same GPIO 23 circuit to create a rapid 5-times-per-second strobe blink.",
    safetyDiagrams: ["safety-led-polarity"],
    safetyWarning: "Keep the 220 Ω resistor in series with the LED at all times.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Generates rapid 100 ms pulses." },
      { img: "led-colours", name: "Red LED", qty: 1, purpose: "Flashes rapidly." },
      { img: "resistor-colour-bands", name: "220 Ω Resistor", qty: 1, purpose: "Limits current." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Holds the circuit." }
    ],
    pins: [
      ["Red LED Anode (+) via 220 Ω", "GPIO 23"],
      ["Red LED Cathode (−)", "GND"]
    ],
    steps: [
      ["Keep or build the GPIO 23 LED circuit.", "LED long leg (+) to 220 Ω resistor to GPIO 23.", "wiring-fast-blink"],
      ["Check the ground wire.", "LED short leg (−) connects to ESP32 GND.", "schematic-fast-blink"]
    ],
    code: `// Fast Blink — GPIO 23
const int LED_PIN = 23;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);
  delay(100);
  digitalWrite(LED_PIN, LOW);
  delay(100);
}`,
    codeNotes: [
      "100 ms ON + 100 ms OFF = 200 ms per cycle (5 blinks per second).",
      "Same hardware as One-Second Blink — software controls the speed."
    ],
    resultImg: "single-blinking-led",
    resultText: "Your LED flashes rapidly 5 times every second.",
    trouble: [
      ["LED appears dimly solid ON", "If you set delay too small (like 5 ms), human eyes blend the flashes together. Use 100 ms to see clear flashes."]
    ],
    challenge: "Try `delay(50)` then `delay(20)` then `delay(10)`. At what speed does your eye stop seeing individual blinks?"
  },

  "sos-signal": {
    id: "sos-signal",
    name: "SOS Signal",
    cat: "LED",
    diff: "Easy",
    time: "20 min",
    img: "sos-morse-led",
    diagramSlug: "sos-signal",
    esp32: true,
    explain: "Morse code sends messages with short flashes (dots) and long flashes (dashes). SOS is three short, three long, three short.",
    objective: "Program the ESP32 to flash the international SOS distress signal using a reusable function.",
    safetyDiagrams: ["safety-led-polarity"],
    safetyWarning: "Unplug USB before wiring. Always use a 220 Ω resistor in series with the LED.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Runs the Morse code timing function." },
      { img: "led-colours", name: "Red LED", qty: 1, purpose: "Flashes dots and dashes." },
      { img: "resistor-colour-bands", name: "220 Ω Resistor", qty: 1, purpose: "Limits LED current." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Connects GPIO 23 and GND." }
    ],
    pins: [
      ["Red LED Anode (+) via 220 Ω", "GPIO 23"],
      ["Red LED Cathode (−)", "GND"]
    ],
    steps: [
      ["Place the Red LED and 220 Ω resistor on the breadboard.", "Connect the 220 Ω resistor to the LED's long leg (+).", "breadboard-led-placement"],
      ["Wire GPIO 23 to the resistor and cathode (−) to GND.", "Match the verified SOS wiring diagram below.", "wiring-sos-signal"]
    ],
    code: `// SOS Morse Signal — GPIO 23
const int LED_PIN = 23;

void flash(int ms) {
  digitalWrite(LED_PIN, HIGH);
  delay(ms);
  digitalWrite(LED_PIN, LOW);
  delay(200);
}

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  for (int i = 0; i < 3; i++) flash(200);  // S: 3 short dots
  delay(250);
  for (int i = 0; i < 3; i++) flash(600);  // O: 3 long dashes
  delay(250);
  for (int i = 0; i < 3; i++) flash(200);  // S: 3 short dots
  delay(2000);                             // Pause before repeating
}`,
    codeNotes: [
      "`void flash(int ms)` is a custom function that avoids repeating `digitalWrite` 9 times.",
      "`for (int i = 0; i < 3; i++)` repeats a dot or dash 3 times."
    ],
    resultImg: "sos-morse-led",
    resultText: "The LED flashes: dot-dot-dot, dash-dash-dash, dot-dot-dot, pauses 2 seconds, and repeats!",
    trouble: [
      ["Flashes look all the same length", "Check that the middle loop calls `flash(600)` while the first and third call `flash(200)`."]
    ],
    challenge: "Change the pause between letters or spell your own initials in Morse code."
  },

  "traffic-lights": {
    id: "traffic-lights",
    name: "Traffic Lights",
    cat: "LED",
    diff: "Medium",
    time: "30 min",
    img: "traffic-light-system",
    diagramSlug: "traffic-lights",
    esp32: true,
    explain: "Real traffic signals cycle through Red (stop), Green (go), and Yellow (caution) using timed outputs on separate channels.",
    objective: "Wire Red, Yellow, and Green LEDs to GPIO 25, 26, and 27 and program a realistic traffic light sequence.",
    safetyDiagrams: ["safety-led-polarity", "safety-resistor-colour-code-220"],
    safetyWarning: "Every LED MUST have its own 220 Ω resistor (3 resistors total). Unplug USB while wiring.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Controls all 3 traffic signal pins." },
      { img: "led-colours", name: "Red, Yellow, Green LEDs", qty: 3, purpose: "1 Red, 1 Yellow, 1 Green signal light." },
      { img: "resistor-colour-bands", name: "220 Ω Resistors", qty: 3, purpose: "One protective resistor for each LED." },
      { img: "breadboard", name: "Breadboard", qty: 1, purpose: "Holds the 3-LED row." },
      { img: "jumper-wires-a", name: "Jumper Wires", qty: 4, purpose: "3 signal wires + 1 shared GND wire." }
    ],
    pins: [
      ["Red LED + 220 Ω", "GPIO 25"],
      ["Yellow LED + 220 Ω", "GPIO 26"],
      ["Green LED + 220 Ω", "GPIO 27"],
      ["All 3 LED Cathodes (−)", "Breadboard (−) Rail → ESP32 GND"]
    ],
    steps: [
      ["Place Red, Yellow, and Green LEDs in a row.", "Keep all long legs (+) on the left and short legs (−) on the right.", "three-led-breadboard-circuit"],
      ["Add a 220 Ω resistor to each LED's long leg (+).", "Use 3 separate 220 Ω resistors, one per LED.", "safety-resistor-colour-code-220"],
      ["Connect all three short legs (−) to the blue (−) rail.", "Then run one black wire from the blue (−) rail to ESP32 GND.", "breadboard-jumper-wires"],
      ["Wire the three signal pins.", "Red resistor → GPIO 25, Yellow resistor → GPIO 26, Green resistor → GPIO 27.", "wiring-traffic-lights"],
      ["Verify against the schematic.", "Check every pin before plugging in USB.", "schematic-traffic-lights"]
    ],
    code: `// Traffic Lights — GPIO 25 (Red), 26 (Yellow), 27 (Green)
const int RED    = 25;
const int YELLOW = 26;
const int GREEN  = 27;

void setup() {
  pinMode(RED, OUTPUT);
  pinMode(YELLOW, OUTPUT);
  pinMode(GREEN, OUTPUT);
}

void showLight(int pin, int ms) {
  digitalWrite(pin, HIGH);
  delay(ms);
  digitalWrite(pin, LOW);
}

void loop() {
  showLight(RED, 4000);     // Stop: 4 seconds
  showLight(GREEN, 4000);   // Go: 4 seconds
  showLight(YELLOW, 1500);  // Caution: 1.5 seconds
}`,
    codeNotes: [
      "Three separate `const int` variables map Red=25, Yellow=26, Green=27.",
      "`showLight(pin, ms)` turns one LED ON, waits, and turns it OFF cleanly."
    ],
    resultImg: "traffic-light-system",
    resultText: "Red lights for 4 s, then Green for 4 s, then Yellow for 1.5 s, repeating continuously.",
    trouble: [
      ["Wrong colors light up", "Double-check GPIO 25=Red, GPIO 26=Yellow, GPIO 27=Green."],
      ["One LED never lights", "Check that LED's polarity and make sure its cathode (−) reaches the blue GND rail."]
    ],
    challenge: "Add a UK-style 'Red + Yellow together' phase for 1 second before Green turns ON."
  },

  "police-lights": {
    id: "police-lights",
    name: "Police Lights",
    cat: "LED",
    diff: "Medium",
    time: "25 min",
    img: "emergency-light-effect",
    diagramSlug: "police-lights",
    esp32: true,
    explain: "Emergency lightbars alternate rapidly between Red and Blue double-flashes to grab attention immediately.",
    objective: "Wire a Red LED on GPIO 25 and a Blue LED on GPIO 26 to create an alternating emergency flasher.",
    safetyDiagrams: ["safety-led-polarity"],
    safetyWarning: "Use a separate 220 Ω resistor for the Red LED and for the Blue LED.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Alternates Red and Blue flash bursts." },
      { img: "led-colours", name: "Red LED + Blue LED", qty: 2, purpose: "Emergency signal colours." },
      { img: "resistor-colour-bands", name: "220 Ω Resistors", qty: 2, purpose: "Current protection for each LED." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Circuit assembly." }
    ],
    pins: [
      ["Red LED + 220 Ω", "GPIO 25"],
      ["Blue LED + 220 Ω", "GPIO 26"],
      ["Both LED Cathodes (−)", "ESP32 GND"]
    ],
    steps: [
      ["Insert the Red LED and Blue LED on the breadboard.", "Keep long legs (+) and short legs (−) in separate columns.", "breadboard-led-placement"],
      ["Add two 220 Ω resistors.", "Connect one to the Red anode (+) and one to the Blue anode (+).", "safety-resistor-colour-code-220"],
      ["Connect Red → GPIO 25, Blue → GPIO 26, and both cathodes (−) → GND.", "Match the Police Lights wiring diagram.", "wiring-police-lights"]
    ],
    code: `// Police Emergency Lights — Red GPIO 25, Blue GPIO 26
const int RED_LED  = 25;
const int BLUE_LED = 26;

void burst(int pin) {
  for (int i = 0; i < 3; i++) {
    digitalWrite(pin, HIGH);
    delay(70);
    digitalWrite(pin, LOW);
    delay(70);
  }
}

void setup() {
  pinMode(RED_LED, OUTPUT);
  pinMode(BLUE_LED, OUTPUT);
}

void loop() {
  burst(RED_LED);
  delay(80);
  burst(BLUE_LED);
  delay(80);
}`,
    codeNotes: [
      "`burst(pin)` flashes one colour 3 times rapidly (70 ms ON, 70 ms OFF).",
      "`loop()` alternates Red bursts and Blue bursts."
    ],
    resultImg: "emergency-light-effect",
    resultText: "Red flashes three times rapidly, then Blue flashes three times rapidly, creating a realistic emergency strobe!",
    trouble: [
      ["Blue LED is dim or off", "Check Blue LED polarity — long leg (+) must connect to the 220 Ω resistor on GPIO 26."]
    ],
    challenge: "Change the burst count from 3 to 2 and speed up the flash to `50` ms."
  },

  "dj-lights": {
    id: "dj-lights",
    name: "DJ Lights",
    cat: "LED",
    diff: "Medium",
    time: "30 min",
    img: "four-led-dj-lighting",
    diagramSlug: "dj-lights",
    esp32: true,
    explain: "Party and stage lights cycle through rhythmic multi-LED patterns like alternate pairs, chases, and all-on strobes.",
    objective: "Wire 4 LEDs to GPIO 16, 17, 18, and 19 and program a multi-pattern DJ light show.",
    safetyDiagrams: ["safety-led-polarity"],
    safetyWarning: "Each of the 4 LEDs must have its own 220 Ω resistor.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Drives 4 independent LED channels." },
      { img: "led-colours", name: "Assorted LEDs", qty: 4, purpose: "Four colourful light-show channels." },
      { img: "resistor-colour-bands", name: "220 Ω Resistors", qty: 4, purpose: "One resistor per LED." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Connects all 4 channels and shared GND." }
    ],
    pins: [
      ["LED 1 + 220 Ω", "GPIO 16"],
      ["LED 2 + 220 Ω", "GPIO 17"],
      ["LED 3 + 220 Ω", "GPIO 18"],
      ["LED 4 + 220 Ω", "GPIO 19"],
      ["All 4 Cathodes (−)", "ESP32 GND"]
    ],
    steps: [
      ["Place 4 LEDs in a neat line on the breadboard.", "Align all long legs (+) the same way.", "esp32-four-leds"],
      ["Connect one 220 Ω resistor to each LED's long leg (+).", "Place 4 resistors total.", "safety-resistor-colour-code-220"],
      ["Connect all 4 short legs (−) to the blue (−) rail → ESP32 GND.", "One black wire links the blue rail to ESP32 GND.", "breadboard-jumper-wires"],
      ["Wire the 4 resistors to GPIO 16, 17, 18, and 19.", "Follow the DJ Lights wiring diagram.", "wiring-dj-lights"]
    ],
    code: `// DJ Lights — 4 LEDs on GPIO 16, 17, 18, 19
const int LEDS[] = {16, 17, 18, 19};
const int COUNT  = 4;

void setPattern(int a, int b, int c, int d, int ms) {
  int vals[] = {a, b, c, d};
  for (int i = 0; i < COUNT; i++) digitalWrite(LEDS[i], vals[i]);
  delay(ms);
}

void setup() {
  for (int i = 0; i < COUNT; i++) pinMode(LEDS[i], OUTPUT);
}

void loop() {
  // Pattern 1: Alternating pairs
  for (int k = 0; k < 4; k++) {
    setPattern(1, 0, 1, 0, 180);
    setPattern(0, 1, 0, 1, 180);
  }
  // Pattern 2: Outside-in bounce
  for (int k = 0; k < 4; k++) {
    setPattern(1, 0, 0, 1, 160);
    setPattern(0, 1, 1, 0, 160);
  }
  // Pattern 3: All-on strobe
  for (int k = 0; k < 3; k++) {
    setPattern(1, 1, 1, 1, 100);
    setPattern(0, 0, 0, 0, 100);
  }
}`,
    codeNotes: [
      "`LEDS[] = {16, 17, 18, 19}` stores all 4 pins in an array.",
      "`setPattern(a, b, c, d, ms)` lets you design custom beat frames easily."
    ],
    resultImg: "four-led-dj-lighting",
    resultText: "Your 4 LEDs dance through alternating pairs, outside-in bounces, and strobe flashes!",
    trouble: [
      ["One LED stays dark", "Check its polarity and make sure its jumper wire is seated firmly on GPIO 16, 17, 18, or 19."]
    ],
    challenge: "Invent a 4th DJ pattern using `setPattern(...)` and add it to `loop()`."
  },

  "running-lights": {
    id: "running-lights",
    name: "Running Lights",
    cat: "LED",
    diff: "Medium",
    time: "30 min",
    img: "running-led-sequence",
    diagramSlug: "running-lights",
    esp32: true,
    explain: "By storing 5 LED pins in an array and stepping through them with a `for` loop, a single light appears to run across the breadboard.",
    objective: "Wire 5 LEDs to GPIO 16, 17, 18, 19, and 21 and animate a smooth running light sequence.",
    safetyDiagrams: ["safety-led-polarity", "safety-resistor-colour-code-220"],
    safetyWarning: "Use 5 separate 220 Ω resistors (one for each LED). Wire with USB unplugged.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Steps through 5 GPIO outputs in order." },
      { img: "led-colours", name: "LEDs", qty: 5, purpose: "Form a 5-light display bar." },
      { img: "resistor-colour-bands", name: "220 Ω Resistors", qty: 5, purpose: "Protects each LED." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Connects all 5 channels and GND." }
    ],
    pins: [
      ["LED 1 + 220 Ω", "GPIO 16"],
      ["LED 2 + 220 Ω", "GPIO 17"],
      ["LED 3 + 220 Ω", "GPIO 18"],
      ["LED 4 + 220 Ω", "GPIO 19"],
      ["LED 5 + 220 Ω", "GPIO 21"],
      ["All 5 Cathodes (−)", "ESP32 GND"]
    ],
    steps: [
      ["Place 5 LEDs evenly spaced across the breadboard.", "Keep every long leg (+) on the left and short leg (−) on the right.", "breadboard-led-placement"],
      ["Add 5 × 220 Ω resistors.", "Connect one resistor to each LED's long leg (+).", "safety-resistor-colour-code-220"],
      ["Connect all 5 short legs (−) to the blue (−) rail → ESP32 GND.", "Check that every cathode reaches the shared ground rail.", "breadboard-jumper-wires"],
      ["Wire LEDs 1–5 to GPIO 16, 17, 18, 19, and 21.", "Notice all five pins sit neatly in order on the right side of the ESP32!", "wiring-running-lights"]
    ],
    code: `// Running Lights — 5 LEDs on GPIO 16, 17, 18, 19, 21
const int LEDS[] = {16, 17, 18, 19, 21};
const int COUNT  = 5;

void setup() {
  for (int i = 0; i < COUNT; i++) {
    pinMode(LEDS[i], OUTPUT);
  }
}

void loop() {
  for (int i = 0; i < COUNT; i++) {
    digitalWrite(LEDS[i], HIGH);
    delay(120);
    digitalWrite(LEDS[i], LOW);
  }
}`,
    codeNotes: [
      "An array `LEDS[]` lets one short `for` loop control all 5 LEDs.",
      "Changing `delay(120)` speeds up or slows down the chase."
    ],
    resultImg: "running-led-sequence",
    resultText: "A bright light chases smoothly from LED 1 to LED 5 and repeats.",
    trouble: [
      ["LEDs light out of order", "Check that LED 1→16, LED 2→17, LED 3→18, LED 4→19, LED 5→21."],
      ["One LED skipped", "Check its polarity and ground jumper."]
    ],
    challenge: "Reverse the direction so the light runs from LED 5 back to LED 1."
  },

  "knight-rider": {
    id: "knight-rider",
    name: "Knight Rider",
    cat: "LED",
    diff: "Medium",
    time: "30 min",
    img: "knight-rider-effect",
    diagramSlug: "knight-rider",
    esp32: true,
    explain: "Adding a reverse `for` loop makes the glowing dot sweep smoothly from left to right and bounce right back.",
    objective: "Use the 5-LED bar on GPIO 16–21 to build the iconic back-and-forth Knight Rider scanner.",
    safetyDiagrams: ["safety-led-polarity"],
    safetyWarning: "Keep one 220 Ω resistor per LED. Unplug USB while wiring.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Runs the forward and backward sweep loops." },
      { img: "led-colours", name: "Red LEDs", qty: 5, purpose: "5-LED scanner bar." },
      { img: "resistor-colour-bands", name: "220 Ω Resistors", qty: 5, purpose: "Protects each LED." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Holds the 5-LED bar." }
    ],
    pins: [
      ["LED 1 + 220 Ω", "GPIO 16"],
      ["LED 2 + 220 Ω", "GPIO 17"],
      ["LED 3 + 220 Ω", "GPIO 18"],
      ["LED 4 + 220 Ω", "GPIO 19"],
      ["LED 5 + 220 Ω", "GPIO 21"],
      ["All 5 Cathodes (−)", "ESP32 GND"]
    ],
    steps: [
      ["Wire the 5 LEDs with 220 Ω resistors to GPIO 16, 17, 18, 19, and 21.", "Same reliable circuit as Running Lights.", "wiring-knight-rider"],
      ["Check the shared GND rail.", "Connect all 5 cathodes (−) to ESP32 GND.", "schematic-knight-rider"]
    ],
    code: `// Knight Rider Scanner — GPIO 16, 17, 18, 19, 21
const int LEDS[] = {16, 17, 18, 19, 21};
const int COUNT  = 5;

void setup() {
  for (int i = 0; i < COUNT; i++) pinMode(LEDS[i], OUTPUT);
}

void loop() {
  for (int i = 0; i < COUNT; i++) {
    digitalWrite(LEDS[i], HIGH);
    delay(90);
    digitalWrite(LEDS[i], LOW);
  }
  for (int i = COUNT - 2; i > 0; i--) {
    digitalWrite(LEDS[i], HIGH);
    delay(90);
    digitalWrite(LEDS[i], LOW);
  }
}`,
    codeNotes: [
      "The second loop runs from `COUNT - 2` down to `1` so the end LEDs don't double-flash.",
      "Lower `delay(90)` to `55` for a faster scanner."
    ],
    resultImg: "knight-rider-effect",
    resultText: "The red light glides smoothly back and forth across all 5 LEDs without pausing at the ends.",
    trouble: [
      ["End LEDs flash twice", "Make sure the reverse loop starts at `COUNT - 2` and stops while `i > 0`."]
    ],
    challenge: "Keep TWO neighbouring LEDs lit at once to make a wider scanning beam."
  },

  "random-lights": {
    id: "random-lights",
    name: "Random Lights",
    cat: "LED",
    diff: "Medium",
    time: "30 min",
    img: "random-led-lighting",
    diagramSlug: "random-lights",
    esp32: true,
    explain: "The `random()` function picks unpredictable LEDs and timings, creating a sparkling firefly or arcade effect.",
    objective: "Program your 5-LED bar on GPIO 16–21 to sparkle randomly.",
    safetyDiagrams: ["safety-led-polarity"],
    safetyWarning: "Keep one 220 Ω resistor per LED.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Generates random numbers to pick LEDs." },
      { img: "led-colours", name: "Assorted LEDs", qty: 5, purpose: "Five sparkling lights." },
      { img: "resistor-colour-bands", name: "220 Ω Resistors", qty: 5, purpose: "Current limiting for each LED." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Holds the circuit." }
    ],
    pins: [
      ["LED 1–5 + 220 Ω each", "GPIO 16, 17, 18, 19, 21"],
      ["All 5 Cathodes (−)", "ESP32 GND"]
    ],
    steps: [
      ["Use the 5-LED breadboard layout.", "Wire LEDs 1–5 through 220 Ω resistors to GPIO 16, 17, 18, 19, and 21.", "wiring-random-lights"],
      ["Verify shared GND.", "All 5 LED cathodes (−) connect to ESP32 GND.", "schematic-random-lights"]
    ],
    code: `// Random Sparkle Lights — GPIO 16, 17, 18, 19, 21
const int LEDS[] = {16, 17, 18, 19, 21};
const int COUNT  = 5;

void setup() {
  for (int i = 0; i < COUNT; i++) pinMode(LEDS[i], OUTPUT);
  randomSeed(esp_random());
}

void loop() {
  int pick = random(0, COUNT);       // Pick LED 0..4
  int hold = random(60, 260);        // Random duration in ms
  digitalWrite(LEDS[pick], HIGH);
  delay(hold);
  digitalWrite(LEDS[pick], LOW);
  delay(40);
}`,
    codeNotes: [
      "`randomSeed(esp_random());` uses the ESP32's built-in hardware random generator.",
      "`random(0, COUNT)` returns 0, 1, 2, 3, or 4."
    ],
    resultImg: "random-led-lighting",
    resultText: "Random LEDs twinkle at unpredictable intervals like fireflies.",
    trouble: [
      ["Same pattern repeats every reset", "Make sure `randomSeed(esp_random());` is inside `setup()`."]
    ],
    challenge: "Modify the code so 2 random LEDs can be ON at the same time."
  },

  // =========================================================================
  // BUZZER & SOUND PROJECTS (ESP32)
  // =========================================================================
  "first-buzzer": {
    id: "first-buzzer",
    name: "First Buzzer",
    cat: "Buzzer",
    diff: "Easy",
    time: "15 min",
    img: "esp32-buzzer-circuit",
    diagramSlug: "first-buzzer",
    esp32: true,
    explain: "An active buzzer has a tiny oscillator built inside — simply send it HIGH (3.3 V) and it produces a clear beep!",
    objective: "Connect a 3.3 V active buzzer to GPIO 22 and program a steady alert beep.",
    safetyDiagrams: ["safety-battery-safety"],
    safetyWarning: "Use a 3.3 V active buzzer (check polarity: long leg or '+' mark goes to GPIO 22, '−' to GND).",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Switches the buzzer ON and OFF via GPIO 22." },
      { img: "active-buzzer", name: "Active Buzzer (3.3 V)", qty: 1, purpose: "Beeps automatically when powered." },
      { img: "breadboard", name: "Breadboard", qty: 1, purpose: "Holds the buzzer firmly." },
      { img: "jumper-wires-a", name: "Jumper Wires", qty: 2, purpose: "Connects GPIO 22 and GND." }
    ],
    pins: [
      ["Active Buzzer + (long leg)", "GPIO 22"],
      ["Active Buzzer − (short leg)", "ESP32 GND"]
    ],
    steps: [
      ["Place the active buzzer on the breadboard.", "Put the + (long leg) and − (short leg) in two separate columns.", "active-buzzer"],
      ["Connect the positive (+) buzzer leg to GPIO 22.", "Run an orange jumper wire from the + column to ESP32 GPIO 22.", "ref-esp32-pinout-master"],
      ["Connect the negative (−) buzzer leg to GND.", "Run a black jumper wire from the − column to ESP32 GND.", "wiring-first-buzzer"],
      ["Check the completed circuit.", "Confirm: GPIO 22 → Buzzer (+), Buzzer (−) → GND.", "schematic-first-buzzer"]
    ],
    code: `// First Buzzer — Active Buzzer on GPIO 22
const int BUZZER_PIN = 22;

void setup() {
  pinMode(BUZZER_PIN, OUTPUT);
}

void loop() {
  digitalWrite(BUZZER_PIN, HIGH); // Beep ON
  delay(200);
  digitalWrite(BUZZER_PIN, LOW);  // Beep OFF
  delay(800);
}`,
    codeNotes: [
      "An active buzzer works just like an LED: `HIGH` = sound ON, `LOW` = sound OFF.",
      "200 ms ON + 800 ms OFF gives one crisp beep per second."
    ],
    resultImg: "esp32-buzzer-circuit",
    resultText: "Your buzzer emits a clear short beep once every second.",
    trouble: [
      ["Only a quiet click, no beep", "You may have a passive buzzer instead of an active buzzer. Passive buzzers need `tone(22, 1000)`."],
      ["Completely silent", "Check that the '+' leg goes to GPIO 22 and '−' goes to GND."]
    ],
    challenge: "Make a double-beep alarm: two quick 100 ms beeps followed by a 1-second pause."
  },

  "sos-sound": {
    id: "sos-sound",
    name: "SOS Sound",
    cat: "Buzzer",
    diff: "Medium",
    time: "25 min",
    img: "sos-sound-signal",
    diagramSlug: "sos-sound",
    esp32: true,
    explain: "The same Morse code logic that flashed an LED can drive an active buzzer to send an audible SOS distress signal.",
    objective: "Program your GPIO 22 active buzzer to beep SOS (3 short, 3 long, 3 short).",
    safetyDiagrams: ["safety-battery-safety"],
    safetyWarning: "Use a 3.3 V active buzzer on GPIO 22 and GND.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Generates Morse code beep timings." },
      { img: "active-buzzer", name: "Active Buzzer (3.3 V)", qty: 1, purpose: "Produces audible dots and dashes." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Holds the circuit." }
    ],
    pins: [
      ["Active Buzzer +", "GPIO 22"],
      ["Active Buzzer −", "ESP32 GND"]
    ],
    steps: [
      ["Place the active buzzer on the breadboard.", "Put the + and − legs in two separate columns.", "active-buzzer"],
      ["Connect Buzzer (+) to GPIO 22.", "Use an orange jumper wire to ESP32 GPIO 22.", "ref-esp32-pinout-master"],
      ["Connect Buzzer (−) to GND.", "Use a black jumper wire to ESP32 GND.", "wiring-sos-sound"]
    ],
    code: `// SOS Sound Signal — Active Buzzer on GPIO 22
const int BUZZER_PIN = 22;

void beep(int ms) {
  digitalWrite(BUZZER_PIN, HIGH);
  delay(ms);
  digitalWrite(BUZZER_PIN, LOW);
  delay(150);
}

void setup() {
  pinMode(BUZZER_PIN, OUTPUT);
}

void loop() {
  for (int i = 0; i < 3; i++) beep(150);  // S
  delay(200);
  for (int i = 0; i < 3; i++) beep(450);  // O
  delay(200);
  for (int i = 0; i < 3; i++) beep(150);  // S
  delay(2000);
}`,
    codeNotes: [
      "`beep(150)` is a short dot; `beep(450)` is a long dash.",
      "Pause 2000 ms between full SOS cycles."
    ],
    resultImg: "sos-sound-signal",
    resultText: "You hear: beep-beep-beep, beeeep-beeeep-beeeep, beep-beep-beep!",
    trouble: [
      ["No sound", "Verify Buzzer (+) is on GPIO 22 and (−) is on GND."]
    ],
    challenge: "Add a Red LED on GPIO 23 (with 220 Ω resistor) that flashes in sync with every beep!"
  },

  "electronic-doorbell": {
    id: "electronic-doorbell",
    name: "Electronic Doorbell",
    cat: "Buzzer",
    diff: "Medium",
    time: "25 min",
    img: "electronic-doorbell",
    diagramSlug: "electronic-doorbell",
    esp32: true,
    explain: "Here you combine an INPUT (push button) with an OUTPUT (active buzzer). Using `INPUT_PULLUP` means the button needs no external resistor.",
    objective: "Build a working doorbell: press the button on GPIO 4 to ring the buzzer on GPIO 22.",
    safetyDiagrams: ["safety-battery-safety"],
    safetyWarning: "Wire with USB unplugged. Button connects between GPIO 4 and GND (never connect button to 5 V).",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Reads the button press and rings the buzzer." },
      { img: "push-button-toggle-switch", name: "Push Button", qty: 1, purpose: "Doorbell trigger switch." },
      { img: "active-buzzer", name: "Active Buzzer (3.3 V)", qty: 1, purpose: "Rings when the button is pressed." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Connects button and buzzer." }
    ],
    pins: [
      ["Push Button (Side A)", "GPIO 4 (INPUT_PULLUP)"],
      ["Push Button (Side B)", "ESP32 GND"],
      ["Active Buzzer +", "GPIO 22"],
      ["Active Buzzer −", "ESP32 GND"]
    ],
    steps: [
      ["Place the push button across the center trench.", "This keeps its two switch sides cleanly separated.", "push-button-toggle-switch"],
      ["Connect one side of the button to GPIO 4.", "The ESP32 uses INPUT_PULLUP, so no extra resistor is needed.", "ref-esp32-pinout-master"],
      ["Connect the other side of the button to GND.", "Pressing the button now pulls GPIO 4 LOW.", "breadboard-jumper-wires"],
      ["Connect Active Buzzer (+) to GPIO 22 and (−) to GND.", "Check the completed circuit against the wiring diagram.", "wiring-electronic-doorbell"]
    ],
    code: `// Electronic Doorbell — Button GPIO 4, Active Buzzer GPIO 22
const int BUTTON_PIN = 4;
const int BUZZER_PIN = 22;

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP); // Pressed == LOW
  pinMode(BUZZER_PIN, OUTPUT);
}

void loop() {
  if (digitalRead(BUTTON_PIN) == LOW) {
    // Ding-dong double chime
    digitalWrite(BUZZER_PIN, HIGH); delay(250);
    digitalWrite(BUZZER_PIN, LOW);  delay(120);
    digitalWrite(BUZZER_PIN, HIGH); delay(400);
    digitalWrite(BUZZER_PIN, LOW);  delay(400);
  }
}`,
    codeNotes: [
      "`INPUT_PULLUP` turns on an internal resistor inside the ESP32 so GPIO 4 reads `HIGH` when idle and `LOW` when pressed.",
      "Pressing the button triggers a two-part doorbell ring."
    ],
    resultImg: "electronic-doorbell",
    resultText: "Press the push button and the doorbell rings with a clear double chime!",
    trouble: [
      ["Buzzer rings nonstop without pressing", "Rotate the 4-leg push button 90 degrees so you wire across the switching legs."],
      ["Button does nothing", "Confirm one side is on GPIO 4 and the opposite side is connected to GND."]
    ],
    challenge: "Change the chime pattern to three quick rings when someone presses the button."
  },

  "police-siren": {
    id: "police-siren",
    name: "Police Siren",
    cat: "Buzzer",
    diff: "Medium",
    time: "25 min",
    img: "passive-buzzer",
    diagramSlug: "police-siren",
    esp32: true,
    explain: "A passive buzzer can play any musical pitch or siren sweep! Sweeping the frequency up and down creates a realistic wailing siren.",
    objective: "Connect a passive buzzer to GPIO 22 and generate a rising-and-falling police siren.",
    safetyDiagrams: ["safety-battery-safety"],
    safetyWarning: "Use a PASSIVE buzzer on GPIO 22 and GND. Active buzzers cannot change pitch.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Generates sweeping square-wave tones." },
      { img: "passive-buzzer", name: "Passive Buzzer", qty: 1, purpose: "Plays variable pitch frequencies." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Connects GPIO 22 and GND." }
    ],
    pins: [
      ["Passive Buzzer +", "GPIO 22"],
      ["Passive Buzzer −", "ESP32 GND"]
    ],
    steps: [
      ["Place the passive buzzer on the breadboard.", "Use the passive buzzer (usually green PCB visible underneath).", "active-passive-buzzer-pair"],
      ["Connect Buzzer (+) to GPIO 22.", "Run an orange jumper wire to ESP32 GPIO 22.", "ref-esp32-pinout-master"],
      ["Connect Buzzer (−) to GND.", "Run a black jumper wire to ESP32 GND.", "wiring-police-siren"]
    ],
    code: `// Police Siren — Passive Buzzer on GPIO 22
const int BUZZER_PIN = 22;

void setup() {
  pinMode(BUZZER_PIN, OUTPUT);
}

void loop() {
  // Sweep pitch UP (500 Hz -> 1400 Hz)
  for (int freq = 500; freq <= 1400; freq += 15) {
    tone(BUZZER_PIN, freq);
    delay(8);
  }
  // Sweep pitch DOWN (1400 Hz -> 500 Hz)
  for (int freq = 1400; freq >= 500; freq -= 15) {
    tone(BUZZER_PIN, freq);
    delay(8);
  }
}`,
    codeNotes: [
      "`tone(BUZZER_PIN, freq)` sends a square wave at `freq` Hertz (vibrations per second).",
      "Increasing `freq` smoothly raises the pitch; decreasing lowers it."
    ],
    resultImg: "sound-waves",
    resultText: "The passive buzzer produces a smooth rising-and-falling police siren!",
    trouble: [
      ["Tone stays flat and never changes pitch", "You have an active buzzer installed. Swap it for a passive buzzer."]
    ],
    challenge: "Make a European two-tone siren that alternates sharply between 650 Hz (400 ms) and 880 Hz (400 ms)."
  },

  "mini-piano": {
    id: "mini-piano",
    name: "ESP32 Interactive Mini Piano",
    tagline: "BUILD IT. CONNECT IT. PLAY MUSIC!",
    cat: "Buzzer",
    diff: "Medium",
    time: "30 min",
    img: "mini-electronic-piano",
    diagramSlug: "esp32-interactive-mini-piano",
    bonusDiagrams: ["wiring-mini-piano", "schematic-mini-piano"],
    interactivePiano: true,
    esp32: true,
    explain: "Connect a passive buzzer to ESP32 GPIO 18, plug your ESP32 into your computer via USB, and play real musical notes, octaves, and recorded melodies directly from your computer keyboard or virtual piano!",
    objective: "Wire a passive buzzer to GPIO 18 and GND, upload the serial tone controller sketch, connect over USB, and play music live.",
    safetyDiagrams: ["safety-battery-safety"],
    safetyWarning: "Use a PASSIVE buzzer on GPIO 18 (+) and GND (−). Active buzzers only beep at one fixed pitch and cannot play musical notes.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Receives live musical frequencies over USB Serial (115200 baud) and drives GPIO 18." },
      { img: "passive-buzzer", name: "Passive Buzzer", qty: 1, purpose: "Plays every musical note from Octave 3 to Octave 5." },
      { img: "breadboard", name: "Breadboard", qty: 1, purpose: "Holds the passive buzzer neatly (optional if using female-female wires)." },
      { img: "jumper-wires-a", name: "Jumper Wires", qty: 2, purpose: "Connects GPIO 18 → Buzzer (+) and GND → Buzzer (−)." },
      { img: "esp32-laptop-usb", name: "Micro-USB Data Cable", qty: 1, purpose: "Uploads the sketch and sends live piano notes from your browser." }
    ],
    pins: [
      ["ESP32 GPIO 18", "Passive Buzzer Positive (+)"],
      ["ESP32 GND", "Passive Buzzer Negative (−)"],
      ["ESP32 Micro-USB", "Computer USB Port (115200 baud Web Serial)"]
    ],
    steps: [
      ["Place the passive buzzer on the breadboard.", "Use a PASSIVE buzzer (often shows a green circuit board underneath). Put its + and − legs in two separate columns.", "active-passive-buzzer-pair"],
      ["Connect ESP32 GPIO 18 to Passive Buzzer (+).", "Run an orange jumper wire from GPIO 18 on the ESP32 to the buzzer's positive (+) leg.", "ref-esp32-pinout-master"],
      ["Connect ESP32 GND to Passive Buzzer (−).", "Run a black jumper wire from any ESP32 GND pin to the buzzer's negative (−) leg.", "wiring-esp32-interactive-mini-piano"],
      ["Plug the ESP32 into your computer with a Micro-USB data cable.", "Verify the ESP32 power LED lights up before opening Arduino IDE.", "esp32-laptop-usb"]
    ],
    codeFilename: "edtechra_mini_piano",
    code: `/*
 * EdTechra Mini Piano — ESP32 Buzzer Controller
 * Hardware Wiring (Passive Buzzer Recommended):
 *   ESP32 GPIO 18  --->  Buzzer Positive (+)
 *   ESP32 GND      --->  Buzzer Negative (-)
 * Serial Protocol (115200 baud, newline-terminated):
 *   "<frequency>\\n"  -> Plays tone at <frequency> Hz (31 - 8000 Hz)
 *   "STOP\\n"         -> Stops buzzer sound immediately
 */

#include <Arduino.h>

const int BUZZER_PIN = 18;
const unsigned long SERIAL_BAUD = 115200;
const int MIN_FREQ_HZ = 31;
const int MAX_FREQ_HZ = 8000;
const size_t MAX_CMD_LEN = 32;

char cmdBuffer[MAX_CMD_LEN];
size_t cmdIndex = 0;

void stopBuzzer() {
  noTone(BUZZER_PIN);
}

bool isValidInteger(const char* str) {
  if (str == nullptr || str[0] == '\\0') return false;
  for (size_t i = 0; str[i] != '\\0'; i++) {
    if (!isDigit(static_cast<unsigned char>(str[i]))) return false;
  }
  return true;
}

void processCommand(char* rawCmd) {
  while (*rawCmd == ' ' || *rawCmd == '\\t' || *rawCmd == '\\r') rawCmd++;
  size_t len = strlen(rawCmd);
  while (len > 0 && (rawCmd[len - 1] == ' ' || rawCmd[len - 1] == '\\t' || rawCmd[len - 1] == '\\r')) {
    rawCmd[--len] = '\\0';
  }
  if (len == 0) return;

  if (strcasecmp(rawCmd, "STOP") == 0) {
    stopBuzzer();
    Serial.println("OK:STOP");
    return;
  }

  if (!isValidInteger(rawCmd)) {
    Serial.println("ERR:INVALID");
    return;
  }

  long freq = atol(rawCmd);
  if (freq < MIN_FREQ_HZ || freq > MAX_FREQ_HZ) {
    Serial.println("ERR:RANGE");
    return;
  }

  tone(BUZZER_PIN, static_cast<unsigned int>(freq));
  Serial.print("OK:");
  Serial.println(freq);
}

void setup() {
  pinMode(BUZZER_PIN, OUTPUT);
  stopBuzzer();
  Serial.begin(SERIAL_BAUD);
  delay(100);
  Serial.println("READY:EDTECHRA_MINI_PIANO");
}

void loop() {
  while (Serial.available() > 0) {
    char incoming = static_cast<char>(Serial.read());
    if (incoming == '\\n') {
      cmdBuffer[cmdIndex] = '\\0';
      processCommand(cmdBuffer);
      cmdIndex = 0;
    } else if (incoming != '\\r') {
      if (cmdIndex < MAX_CMD_LEN - 1) {
        cmdBuffer[cmdIndex++] = incoming;
      } else {
        cmdIndex = 0;
        Serial.println("ERR:OVERFLOW");
      }
    }
  }
}`,
    codeNotes: [
      "`BUZZER_PIN = 18` drives the passive buzzer on GPIO 18 using `tone()` and `noTone()`.",
      "`SERIAL_BAUD = 115200` receives newline-terminated frequency commands (31–8000 Hz) or `STOP` from the Interactive Piano.",
      "Always close Arduino Serial Monitor after uploading so Chrome or Edge can connect to the USB port."
    ],
    resultImg: "mini-electronic-piano",
    resultText: "Click OPEN INTERACTIVE PIANO, connect your ESP32 over USB, and press A–K (white keys) or W E T Y U (black keys) to hear live musical notes from your physical buzzer!",
    trouble: [
      ["Could not open serial port", "Close Arduino IDE's Serial Monitor — only one program can use the ESP32 COM port at a time."],
      ["Web Serial not supported", "Open EdTechra Electronics Academy in desktop Google Chrome or Microsoft Edge over http://localhost or HTTPS (not file://)."],
      ["Buzzer plays only one flat beep", "Make sure you connected a PASSIVE buzzer on GPIO 18 (+), not an active buzzer."],
      ["I hear sound on my laptop, not the ESP32", "Check the top status pill: 'Laptop Preview' plays through your computer speakers, while physical buzzer playback requires 'ESP32 CONNECTED'."]
    ],
    challenge: "Compose and record an original 8-note melody in Octave 4 or Octave 5, play it back on your physical ESP32 buzzer, and share it with a friend!"
  },

  "security-alarm": {
    id: "security-alarm",
    name: "Security Alarm",
    cat: "Buzzer",
    diff: "Hard",
    time: "40 min",
    img: "security-alarm",
    diagramSlug: "security-alarm",
    esp32: true,
    explain: "An HC-SR04 ultrasonic sensor measures distance using sound echoes. If an intruder gets closer than 25 cm, the ESP32 triggers a Red LED and active buzzer alarm!",
    objective: "Build an ultrasonic intruder alarm with a mandatory 1 kΩ / 2 kΩ voltage divider protecting GPIO 18.",
    safetyDiagrams: ["safety-echo-voltage-divider", "safety-led-polarity"],
    safetyWarning: "MANDATORY: HC-SR04 runs on 5 V (VIN) and outputs 5 V on ECHO. NEVER connect ECHO directly to ESP32 GPIO 18 — always use the 1 kΩ + 2 kΩ voltage divider (reduces 5 V to a safe 3.33 V).",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Measures distance and triggers the alarm." },
      { img: "hc-sr04-ultrasonic", name: "HC-SR04 Ultrasonic Sensor", qty: 1, purpose: "Detects nearby objects using ultrasonic pulses." },
      { img: "resistor-colour-bands", name: "1 kΩ + 2 kΩ Resistors", qty: 2, purpose: "Voltage divider that steps 5 V ECHO down to 3.33 V." },
      { img: "led-colours", name: "Red LED + 220 Ω Resistor", qty: 1, purpose: "Flashing warning indicator." },
      { img: "active-buzzer", name: "Active Buzzer (3.3 V)", qty: 1, purpose: "Sounds the alarm when triggered." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Holds all components safely." }
    ],
    pins: [
      ["HC-SR04 VCC", "ESP32 VIN (5 V)"],
      ["HC-SR04 GND", "ESP32 GND"],
      ["HC-SR04 TRIG", "GPIO 5"],
      ["HC-SR04 ECHO → 1 kΩ → Node", "GPIO 18 (and 2 kΩ from Node → GND)"],
      ["Red LED + 220 Ω", "GPIO 23"],
      ["Active Buzzer +", "GPIO 22"],
      ["LED Cathode (−) & Buzzer (−)", "ESP32 GND"]
    ],
    steps: [
      ["Build the 1 kΩ / 2 kΩ ECHO voltage divider FIRST.", "Connect HC-SR04 ECHO → 1 kΩ resistor → middle column → 2 kΩ resistor → GND. Connect GPIO 18 to the middle column.", "safety-echo-voltage-divider"],
      ["Wire HC-SR04 power and trigger.", "Connect VCC to VIN (5 V), GND to GND, and TRIG to GPIO 5.", "hc-sr04-ultrasonic"],
      ["Wire the Red LED + 220 Ω resistor to GPIO 23.", "Connect the LED short leg (−) to GND.", "breadboard-led-placement"],
      ["Wire the Active Buzzer (+) to GPIO 22 and (−) to GND.", "Check every connection against the Security Alarm wiring diagram.", "wiring-security-alarm"]
    ],
    code: `// Security Alarm — HC-SR04 (TRIG 5, ECHO 18 via 1k/2k), LED 23, Buzzer 22
const int TRIG_PIN   = 5;
const int ECHO_PIN   = 18;
const int LED_PIN    = 23;
const int BUZZER_PIN = 22;
const int ALERT_CM   = 25;

long readDistanceCm() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  long duration = pulseIn(ECHO_PIN, HIGH, 30000);
  if (duration == 0) return 999;
  return duration * 0.034 / 2;
}

void setup() {
  Serial.begin(115200);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  pinMode(LED_PIN, OUTPUT);
  pinMode(BUZZER_PIN, OUTPUT);
}

void loop() {
  long cm = readDistanceCm();
  Serial.print("Distance: "); Serial.print(cm); Serial.println(" cm");

  if (cm < ALERT_CM) {
    digitalWrite(LED_PIN, HIGH);
    digitalWrite(BUZZER_PIN, HIGH);
    delay(150);
    digitalWrite(LED_PIN, LOW);
    digitalWrite(BUZZER_PIN, LOW);
    delay(100);
  } else {
    digitalWrite(LED_PIN, LOW);
    digitalWrite(BUZZER_PIN, LOW);
    delay(120);
  }
}`,
    codeNotes: [
      "`pulseIn(ECHO_PIN, HIGH, 30000)` measures how many microseconds the echo took.",
      "Sound travels 0.034 cm per microsecond; dividing by 2 gives one-way distance.",
      "Open Serial Monitor at 115200 baud to watch live centimetre readings."
    ],
    resultImg: "security-alarm",
    resultText: "Wave your hand within 25 cm of the sensor — the Red LED flashes and the buzzer sounds immediately!",
    trouble: [
      ["Always reads 999 cm", "Check that HC-SR04 VCC is on VIN (5 V), not 3V3, and verify the 1 kΩ / 2 kΩ divider wiring."],
      ["Alarm triggers nonstop", "Make sure nothing is sitting in front of the sensor within 25 cm."]
    ],
    challenge: "Change `ALERT_CM` to `40` and make the beep faster as an object gets closer!"
  },

  "virtual-buzzer-wire": {
    id: "virtual-buzzer-wire",
    name: "Virtual Buzzer Wire Game",
    cat: "Game",
    diff: "Intermediate",
    time: "30 min",
    img: "proj-virtual-buzzer-wire",
    diagramSlug: "virtual-buzzer-wire",
    esp32: true,
    safetyDiagrams: ["safety-battery-safety"],
    safetyWarning: "Wire Buzzer (+) to GPIO 25 and Buzzer (−) to GND. Close Arduino IDE Serial Monitor before clicking Connect ESP32 inside the game.",
    explain: "Guide your virtual wand along the live SVG wire track without touching the edges! Whenever your wand touches the wire, the browser sends `BUZZ_ON` over USB Web Serial at 115200 baud so your physical ESP32 buzzer sounds in real time.",
    objective: "Wire an ESP32 buzzer on GPIO 25, upload the Web Serial controller sketch, and complete the steady-hand wire challenge with zero browser-speaker noise — only your real ESP32 hardware buzzes!",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Receives `BUZZ_ON`, `BUZZ_OFF`, and `RESET` commands over USB Serial." },
      { img: "active-buzzer", name: "Active or Passive Buzzer", qty: 1, purpose: "Sounds the real physical alarm whenever the wand touches the wire." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Connects the buzzer cleanly to GPIO 25 and GND." },
      { img: "usb-cable", name: "USB Data Cable", qty: 1, purpose: "Links your ESP32 to Chrome/Edge via Web Serial." }
    ],
    pins: [
      ["Buzzer (+ / Positive)", "ESP32 GPIO 25"],
      ["Buzzer (− / Negative)", "ESP32 GND"],
      ["Onboard Status LED", "GPIO 2 (Built-in)"]
    ],
    steps: [
      ["Place the buzzer on your breadboard.", "Check the `+` mark on the top of the buzzer so you wire positive and negative correctly.", "active-buzzer"],
      ["Connect Buzzer (+) to ESP32 GPIO 25.", "Use a jumper wire from the buzzer positive leg to pin G25 on your ESP32 DevKit V1.", "wiring-virtual-buzzer-wire"],
      ["Connect Buzzer (−) to ESP32 GND.", "Complete the return path to any GND pin on the ESP32.", "wiring-virtual-buzzer-wire"]
    ],
    code: `// Virtual Buzzer Wire Game — ESP32 Web Serial Firmware (GPIO 25)
#include <Arduino.h>

#define BUZZER_PIN          25
#define STATUS_LED_PIN      2
#define SERIAL_BAUD_RATE    115200
#define BUZZER_ACTIVE_HIGH  true
#define USE_PASSIVE_BUZZER  false
#define PASSIVE_TONE_HZ     2000
#define MAX_BUZZ_DURATION_MS 5000UL

static const size_t CMD_BUFFER_SIZE = 32;
char cmdBuffer[CMD_BUFFER_SIZE];
size_t cmdIndex = 0;
bool buzzerState = false;
unsigned long buzzerOnTimestamp = 0;

void setBuzzer(bool active) {
  buzzerState = active;
  if (active) {
    buzzerOnTimestamp = millis();
    digitalWrite(STATUS_LED_PIN, HIGH);
    if (USE_PASSIVE_BUZZER) tone(BUZZER_PIN, PASSIVE_TONE_HZ);
    else digitalWrite(BUZZER_PIN, BUZZER_ACTIVE_HIGH ? HIGH : LOW);
  } else {
    digitalWrite(STATUS_LED_PIN, LOW);
    if (USE_PASSIVE_BUZZER) noTone(BUZZER_PIN);
    else digitalWrite(BUZZER_PIN, BUZZER_ACTIVE_HIGH ? LOW : HIGH);
  }
}

void processCommand(const char* rawCmd) {
  if (strcmp(rawCmd, "BUZZ_ON") == 0) { if (!buzzerState) setBuzzer(true); Serial.println("OK:BUZZ_ON"); }
  else if (strcmp(rawCmd, "BUZZ_OFF") == 0) { if (buzzerState) setBuzzer(false); Serial.println("OK:BUZZ_OFF"); }
  else if (strcmp(rawCmd, "RESET") == 0) { setBuzzer(false); Serial.println("OK:RESET"); }
  else if (strcmp(rawCmd, "PING") == 0) { Serial.println("PONG"); }
}

void setup() {
  digitalWrite(BUZZER_PIN, BUZZER_ACTIVE_HIGH ? LOW : HIGH);
  digitalWrite(STATUS_LED_PIN, LOW);
  pinMode(BUZZER_PIN, OUTPUT);
  pinMode(STATUS_LED_PIN, OUTPUT);
  setBuzzer(false);
  Serial.begin(SERIAL_BAUD_RATE);
  while (Serial.available() > 0) Serial.read();
  Serial.println("READY:VIRTUAL_BUZZER_WIRE");
}

void loop() {
  while (Serial.available() > 0) {
    char c = (char)Serial.read();
    if (c == '\\n' || c == '\\r') {
      if (cmdIndex > 0) { cmdBuffer[cmdIndex] = '\\0'; processCommand(cmdBuffer); cmdIndex = 0; }
    } else if (cmdIndex < CMD_BUFFER_SIZE - 1) {
      cmdBuffer[cmdIndex++] = c;
    } else { cmdIndex = 0; }
  }
  if (buzzerState && (millis() - buzzerOnTimestamp >= MAX_BUZZ_DURATION_MS)) {
    setBuzzer(false);
    Serial.println("SAFETY:AUTO_OFF");
  }
}`,
    codeNotes: [
      "Using an active buzzer works out of the box with `BUZZER_ACTIVE_HIGH true`. If you use a passive buzzer, set `USE_PASSIVE_BUZZER true` (or configure it inside the app's ESP32 Setup modal).",
      "A 5-second safety auto-off timer automatically silences the buzzer if the USB connection drops while touching the wire.",
      "Close Arduino Serial Monitor before clicking Connect ESP32 in the interactive game."
    ],
    interactiveApp: {
      src: "apps/virtual-buzzer-wire.html",
      title: "⚡ Launch Virtual Buzzer Wire Challenge",
      subtitle: "Connect your ESP32 via USB (Chrome/Edge), pick Easy / Medium / Hard track, and guide the wand without touching the wire.",
      height: 820
    },
    resultImg: "proj-virtual-buzzer-wire",
    resultText: "Connect your ESP32 inside the interactive arena below, grab the wand at START, and race to FINISH — every wire touch triggers your physical ESP32 buzzer instantly!",
    trouble: [
      ["Connect ESP32 button says port is busy", "Close Arduino IDE Serial Monitor or any other browser tab connected to the ESP32, then click Connect again."],
      ["Passive buzzer only clicks instead of buzzing", "Open ESP32 Setup inside the game and enable Passive Buzzer (`tone()`), then re-upload the generated sketch."]
    ],
    challenge: "Beat the Hard track with 0 touches and 100% score, or customize `MAX_BUZZ_DURATION_MS` and `PASSIVE_TONE_HZ` in your firmware!"
  },

  "virtual-locker": {
    id: "virtual-locker",
    name: "Unlock the Virtual Locker",
    cat: "Buzzer",
    diff: "Intermediate",
    time: "30 min",
    img: "proj-virtual-locker",
    diagramSlug: "virtual-locker",
    esp32: true,
    safetyDiagrams: ["safety-battery-safety"],
    safetyWarning: "Use a PASSIVE buzzer on GPIO 18 and GND (active buzzers cannot play Morse tones or unlock melodies). Close Arduino Serial Monitor before connecting.",
    explain: "Crack a secret 4-digit vault code transmitted solely as live Morse code dots and dashes on your physical ESP32 passive buzzer! Decode the beeps using the built-in ITU Morse reference table and unlock the animated vault.",
    objective: "Wire a passive buzzer to ESP32 GPIO 18, upload the Morse decoder firmware, and listen to your real hardware buzzer to crack Easy, Medium, and Hard vault codes.",
    components: [
      { img: "esp32-devkit-v1", name: "ESP32 DevKit V1", qty: 1, purpose: "Generates accurate Morse code dots, dashes, and unlock melodies." },
      { img: "passive-buzzer", name: "Passive Buzzer", qty: 1, purpose: "Plays crisp 800 Hz Morse tones plus unlock/error sound effects." },
      { img: "breadboard", name: "Breadboard & Jumper Wires", qty: 1, purpose: "Connects the passive buzzer to GPIO 18 and GND." },
      { img: "usb-cable", name: "USB Data Cable", qty: 1, purpose: "Streams Web Serial `PLAY:` and `UNLOCK` commands from the browser." }
    ],
    pins: [
      ["Passive Buzzer (+ / Signal)", "ESP32 GPIO 18"],
      ["Passive Buzzer (− / GND)", "ESP32 GND"]
    ],
    steps: [
      ["Check that you have a Passive Buzzer.", "A passive buzzer can play different musical frequencies (`tone()`), including the 800 Hz Morse tone and unlock melody.", "passive-buzzer"],
      ["Connect Passive Buzzer (+) to ESP32 GPIO 18.", "Run a jumper wire from the buzzer `+` pin to GPIO 18 on your ESP32.", "wiring-virtual-locker"],
      ["Connect Passive Buzzer (−) to ESP32 GND.", "Connect the negative leg to any ESP32 GND pin.", "wiring-virtual-locker"]
    ],
    code: `// Unlock the Virtual Locker — ESP32 Morse Code Firmware (GPIO 18)
#include <Arduino.h>

const int BUZZER_PIN = 18;
unsigned int dotMs = 120, dashMs = 360, elemGapMs = 120, digitGapMs = 700, toneFreqHz = 800;
String serialBuffer = "";
bool stopRequested = false;

void stopBuzzer() { noTone(BUZZER_PIN); digitalWrite(BUZZER_PIN, LOW); }

bool waitInterruptible(unsigned long durationMs) {
  unsigned long startTime = millis();
  while (millis() - startTime < durationMs) {
    while (Serial.available() > 0) {
      char c = (char)Serial.read();
      if (c == '\\r') continue;
      if (c == '\\n') {
        String cmd = serialBuffer; serialBuffer = ""; cmd.trim();
        if (cmd.equalsIgnoreCase("STOP")) { stopRequested = true; stopBuzzer(); Serial.println("OK:STOP"); return false; }
      } else if (serialBuffer.length() < 64) serialBuffer += c;
    }
    delay(2);
  }
  return true;
}

void playMorsePattern(const String& pattern) {
  stopRequested = false; Serial.println("ACK:PLAY");
  for (size_t i = 0; i < pattern.length(); i++) {
    if (stopRequested) break;
    char sym = pattern.charAt(i);
    if (sym == '.') { tone(BUZZER_PIN, toneFreqHz); if (!waitInterruptible(dotMs)) break; stopBuzzer(); }
    else if (sym == '-') { tone(BUZZER_PIN, toneFreqHz); if (!waitInterruptible(dashMs)) break; stopBuzzer(); }
    else if (sym == ' ') { if (!waitInterruptible(digitGapMs)) break; continue; }
    else continue;
    if (i + 1 < pattern.length() && pattern.charAt(i + 1) != ' ') { if (!waitInterruptible(elemGapMs)) break; }
  }
  stopBuzzer();
  if (!stopRequested) Serial.println("DONE:PLAY");
}

void playUnlockMelody() {
  const int notes[] = { 523, 659, 784, 1047 }, durs[] = { 110, 110, 110, 320 };
  for (int i = 0; i < 4; i++) { tone(BUZZER_PIN, notes[i]); delay(durs[i]); stopBuzzer(); delay(45); }
  Serial.println("DONE:UNLOCK");
}

void playErrorBuzz() {
  tone(BUZZER_PIN, 240); delay(150); stopBuzzer(); delay(60);
  tone(BUZZER_PIN, 185); delay(220); stopBuzzer();
  Serial.println("DONE:ERROR");
}

void handleConfig(const String& payload) {
  int c1 = payload.indexOf(','), c2 = payload.indexOf(',', c1 + 1), c3 = payload.indexOf(',', c2 + 1), c4 = payload.indexOf(',', c3 + 1);
  if (c1 < 0 || c2 < 0 || c3 < 0 || c4 < 0) { Serial.println("ERR:CONFIG_FORMAT"); return; }
  dotMs = constrain(payload.substring(0, c1).toInt(), 50, 400);
  dashMs = constrain(payload.substring(c1 + 1, c2).toInt(), 150, 1000);
  elemGapMs = constrain(payload.substring(c2 + 1, c3).toInt(), 50, 400);
  digitGapMs = constrain(payload.substring(c3 + 1, c4).toInt(), 250, 2000);
  toneFreqHz = constrain(payload.substring(c4 + 1).toInt(), 300, 3000);
  Serial.println("OK:CONFIG");
}

void processCommand(String cmd) {
  cmd.trim(); if (cmd.length() == 0) return;
  if (cmd.equalsIgnoreCase("PING")) Serial.println("PONG:EDTECHRA_MORSE_V1");
  else if (cmd.equalsIgnoreCase("STOP")) { stopRequested = true; stopBuzzer(); Serial.println("OK:STOP"); }
  else if (cmd.equalsIgnoreCase("UNLOCK")) playUnlockMelody();
  else if (cmd.equalsIgnoreCase("ERROR")) playErrorBuzz();
  else if (cmd.startsWith("CONFIG:")) handleConfig(cmd.substring(7));
  else if (cmd.startsWith("PLAY:")) { String p = cmd.substring(5); p.trim(); if (p.length() > 0 && p.length() <= 32) playMorsePattern(p); else Serial.println("ERR:INVALID_PATTERN"); }
  else Serial.println("ERR:UNKNOWN_CMD");
}

void setup() { pinMode(BUZZER_PIN, OUTPUT); stopBuzzer(); Serial.begin(115200); delay(250); Serial.println("READY:EDTECHRA_MORSE_V1"); }

void loop() {
  while (Serial.available() > 0) {
    char c = (char)Serial.read();
    if (c == '\\r') continue;
    if (c == '\\n') { String cmd = serialBuffer; serialBuffer = ""; processCommand(cmd); }
    else if (serialBuffer.length() < 64) serialBuffer += c;
  }
}`,
    codeNotes: [
      "Commands like `PLAY:...` and `CONFIG:dot,dash,gap,digitGap,freq` let the browser adjust Morse speed live without re-uploading code.",
      "Your browser speakers stay completely silent — every dot, dash, unlock fanfare, and error buzz comes straight from your ESP32 passive buzzer on GPIO 18.",
      "Close Arduino Serial Monitor before clicking Connect ESP32 in the locker challenge."
    ],
    interactiveApp: {
      src: "apps/virtual-locker.html",
      title: "🔐 Launch Secret Morse Locker Challenge",
      subtitle: "Connect your ESP32 via USB (Chrome/Edge), listen to the Morse code beeps on your buzzer, and crack the 4-digit vault.",
      height: 860
    },
    resultImg: "proj-virtual-locker",
    resultText: "Click Play Morse Code in the vault below, listen carefully to the dots (short) and dashes (long) on your ESP32 buzzer, enter the 4-digit PIN, and watch the vault swing open!",
    trouble: [
      ["Buzzer sounds flat or fails to play unlock melody", "Make sure you wired a Passive Buzzer to GPIO 18 (active buzzers can only play one fixed pitch)."],
      ["Web Serial cannot find the ESP32", "Use Chrome or Edge on desktop, close Arduino Serial Monitor, and use a USB data cable (not charge-only)."]
    ],
    challenge: "Switch to Hard speed (55 ms dots) and crack 3 secret locker codes in a row without using any hints!"
  }
});
