// EdTechra Electronics Academy — Complete 10-Stage Curriculum, Components, Reference & Help Data
// Zero placeholder strings. All 75 supplied diagrams and 100 existing illustrations integrated.

window.ARDUINO_IDE_STEPS = [
  {
    title: "Connect the ESP32 using a data USB cable",
    desc: "Plug a Micro-USB data cable between your ESP32 DevKit V1 and your computer. A small red power LED on the board should light up.",
    img: "esp32-laptop-usb"
  },
  {
    title: "Open Arduino IDE on your computer",
    desc: "Launch Arduino IDE (version 2.x recommended). Remember: this learning website does not upload code directly to the ESP32 — you always upload using Arduino IDE.",
    img: "arduino-ide"
  },
  {
    title: "Select the correct board: ESP32 Dev Module",
    desc: "Click Tools → Board → esp32 → ESP32 Dev Module. (First time only: install 'esp32 by Espressif Systems' in Boards Manager.)",
    img: "ref-esp32-devkit-top-view"
  },
  {
    title: "Select the correct COM / USB Port",
    desc: "Click Tools → Port and pick the port that appears when your ESP32 is plugged in (e.g. COM3/COM4 on Windows, /dev/cu.usbserial on macOS).",
    img: "arduino-ide"
  },
  {
    title: "Paste the verified code (or open the downloaded .ino file)",
    desc: "Click 'Copy Code' above, delete any starter text in Arduino IDE, and paste the complete sketch — or double-click the downloaded .ino file.",
    img: "arduino-ide"
  },
  {
    title: "Click the Upload (→) button",
    desc: "Arduino IDE compiles the sketch and flashes it to the ESP32. If the console stalls on 'Connecting...', hold the BOOT button for 1–2 seconds, then release.",
    img: "esp32-uploading"
  },
  {
    title: "Observe the result (and Serial Monitor if used)",
    desc: "Once you see 'Hard resetting via RTS pin...', your code is running! For sensor projects, open Tools → Serial Monitor and set baud rate to 115200.",
    img: "serial-monitor"
  }
];

window.CURRICULUM_STAGES = [
  {
    n: 1,
    title: "Discover Electronics",
    desc: "What electronics is, how electricity flows safely, and how smart systems think.",
    img: "devices-around-us",
    lessons: [
      {
        id: "s1-what-is-electronics-",
        title: "What is electronics?",
        img: "devices-around-us",
        type: "concept",
        explain: "Electronics is the science of using small, safe electric currents to sense the world, make decisions, and create light, sound, or motion.",
        objective: "Recognize everyday electronic devices and learn the golden rules of low-voltage lab safety.",
        glossary: [
          ["Electricity", "Tiny moving charges (electrons) that carry energy through wires."],
          ["Circuit", "A complete closed path that electricity flows around."],
          ["Low-Voltage DC", "Safe battery or USB power (3.3 V to 12 V) used in beginner electronics."]
        ],
        visuals: [
          { img: "devices-around-us", title: "Electronics all around us", caption: "Phones, traffic lights, smart lamps, and robots all run on tiny electronic circuits." },
          { img: "smart-home", title: "Smart connected devices", caption: "Sensors and microcontrollers automate lights, fans, and home comfort." },
          { img: "safety-battery-safety", title: "Safety First: Low-Voltage DC Only", caption: "In this academy, every single project runs safely on 3.3 V–12 V DC. Never touch wall mains power." }
        ],
        steps: [
          ["Look around your room for 3 electronic devices.", "Notice which ones produce light, sound, or movement.", "devices-around-us"],
          ["Learn the #1 safety rule before touching any wires.", "Only use batteries or USB power (3.3 V–12 V DC). Never connect beginner parts to wall outlets.", "safety-battery-safety"]
        ],
        trouble: [
          ["Is 3.3 V or 5 V safe to touch?", "Yes! Low-voltage USB and AA batteries cannot shock you, though short-circuiting a battery can still make wires hot — always check your wiring before connecting power."]
        ],
        challenge: "Find 3 electronic devices in your home. Write down what each one senses (input) and what it produces (output)."
      },
      {
        id: "s1-voltage-and-current",
        title: "Voltage and current",
        img: "voltage-battery",
        type: "concept",
        explain: "Voltage is the electrical push (measured in Volts, V) that moves electricity. Current is the flow of electricity through a wire (measured in Amps, A).",
        objective: "Understand voltage, current, conductors, and insulators using simple visual models.",
        glossary: [
          ["Voltage (V)", "The electrical 'push' from a battery or USB port (e.g., 3.3 V, 5 V, 9 V)."],
          ["Current (A / mA)", "How much electricity flows through a wire every second."],
          ["Conductor vs Insulator", "Metals like copper let current flow easily; plastic insulation blocks it safely."]
        ],
        visuals: [
          { img: "voltage-battery", title: "Voltage is the push", caption: "A 9 V battery pushes harder than a 1.5 V AA cell. Red is positive (+), black is negative (−)." },
          { img: "electric-current-wire", title: "Current is the flow", caption: "Current flows through copper wires when a complete loop connects (+) to (−)." },
          { img: "conductors-insulators", title: "Conductors and insulators", caption: "Copper carries electricity inside jumper wires; the coloured plastic jacket keeps your fingers safe." }
        ],
        steps: [
          ["Compare positive (+) and negative (−) terminals on a battery.", "Voltage always pushes from the higher potential (+) toward the lower potential (− / GND).", "voltage-battery"],
          ["Trace a complete current loop.", "Notice how current leaves (+), passes through the bulb, and returns to (−).", "current-loop-bulb"]
        ],
        trouble: [
          ["Why do wires get warm if (+) touches (−) directly?", "That is a short circuit! With no resistor or load to slow it down, huge current flows. Always put a load (like resistor + LED) in the loop."]
        ],
        challenge: "Look at a phone charger or AA battery at home and find its Voltage (V) rating printed on the label."
      },
      {
        id: "s1-input-process-output",
        title: "Input, process, output",
        img: "input-process-output",
        type: "concept",
        explain: "Every smart electronic system follows three simple steps: INPUT (a sensor or button), PROCESS (a brain like the ESP32), and OUTPUT (an LED, buzzer, or motor).",
        objective: "Break down any smart gadget into its Input, Process, and Output stages.",
        glossary: [
          ["Input", "A part that senses something (button, light sensor, temperature sensor, distance sensor)."],
          ["Process", "The microcontroller (ESP32) that runs your code and makes decisions."],
          ["Output", "A part that acts on the world (LED, buzzer, OLED screen, water pump, robot motors)."]
        ],
        visuals: [
          { img: "input-process-output", title: "The 3-Stage System Model", caption: "Input → Process → Output is the blueprint behind every project in this academy." },
          { img: "microcontroller-vs-computer", title: "Why we use a microcontroller", caption: "Unlike a laptop, an ESP32 is tiny, inexpensive, and talks directly to sensors and LEDs." }
        ],
        steps: [
          ["Trace an Automatic Night Light.", "Input = Light Sensor (LDR) → Process = ESP32 checks if dark → Output = LED turns ON.", "automatic-night-light"],
          ["Trace an Obstacle-Avoiding Robot.", "Input = Ultrasonic Sensor → Process = ESP32 decides to turn → Output = Motors steer away.", "obstacle-avoiding-robot"]
        ],
        trouble: [
          ["Can a system have more than one input or output?", "Yes! For example, our Security Alarm has 1 input (HC-SR04) and 2 outputs (Red LED + Buzzer)."]
        ],
        challenge: "Describe the Input, Process, and Output of an automatic sliding door at a supermarket."
      }
    ]
  },

  {
    n: 2,
    title: "Electronic Components",
    desc: "Meet every essential electronic part, its pins, and how to use it safely.",
    img: "led-structure",
    lessons: [
      {
        id: "s2-the-led",
        title: "The LED",
        img: "led-structure",
        type: "concept",
        explain: "An LED (Light Emitting Diode) is a one-way electronic light. Current must enter the long leg (Anode, +) and leave the short leg (Cathode, −).",
        objective: "Identify LED polarity every time and understand why every LED needs a series resistor.",
        glossary: [
          ["Anode (+)", "The longer leg of an LED — connects toward positive voltage / GPIO (via resistor)."],
          ["Cathode (−)", "The shorter leg next to the flat edge of the plastic rim — connects to GND."],
          ["Polarity", "Direction matters! Reversing an LED stops current from flowing."]
        ],
        visuals: [
          { img: "led-structure", title: "Parts of an LED", caption: "Long leg = Anode (+). Short leg + flat rim edge = Cathode (−)." },
          { img: "safety-led-polarity", title: "LED Polarity & Resistor Protection", caption: "Always place a 220 Ω (for 3.3 V ESP32) or 330 Ω (for 9 V battery) resistor in series." },
          { img: "led-colours", title: "LED Colours", caption: "Red, yellow, green, blue, and white LEDs all follow the same long-leg (+) / short-leg (−) rule." }
        ],
        steps: [
          ["Hold a real LED and compare the two metal legs.", "Find the longer leg (Anode +) and feel the tiny flat edge on the plastic base above the short leg (Cathode −).", "safety-led-polarity"],
          ["Remember the resistor rule.", "Without a resistor, too much current flows and destroys the LED in a fraction of a second.", "led-structure"]
        ],
        trouble: [
          ["What if both LED legs were trimmed to the same length?", "Look for the flat edge on the plastic rim OR look inside the clear dome: the larger triangular metal anvil is the Cathode (−)."]
        ],
        challenge: "Pick 3 LEDs from your kit and line them all up so every Anode (+) points left and every Cathode (−) points right."
      },
      {
        id: "s2-the-resistor",
        title: "The resistor",
        img: "resistor-colour-bands",
        type: "concept",
        explain: "A resistor slows down electric current to protect delicate parts like LEDs. Coloured bands printed around its body tell you its value in Ohms (Ω).",
        objective: "Read the 4-band colour code for a 220 Ω resistor and know where resistors are used.",
        glossary: [
          ["Resistance (Ω)", "How strongly a component opposes current flow. Higher Ohms = less current."],
          ["220 Ω Resistor", "Red–Red–Brown–Gold. Used with every LED connected to a 3.3 V ESP32 GPIO pin."],
          ["10 kΩ Resistor", "Brown–Black–Orange–Gold. Used in LDR light-sensor voltage dividers."]
        ],
        visuals: [
          { img: "safety-resistor-colour-code-220", title: "220 Ω Resistor Colour Code", caption: "Red (2) – Red (2) – Brown (×10) – Gold (±5%) = 220 Ω. Resistors have NO polarity!" },
          { img: "electrical-resistance", title: "How resistance limits current", caption: "Think of a resistor like a narrow section of a water pipe that keeps the flow gentle and safe." },
          { img: "resistor-types", title: "Common resistor types", caption: "Fixed resistors (220 Ω, 330 Ω, 1 kΩ, 2 kΩ, 10 kΩ) and variable potentiometers." }
        ],
        steps: [
          ["Find a 220 Ω resistor in your kit.", "Look for the bands: Red, Red, Brown, Gold.", "safety-resistor-colour-code-220"],
          ["Check polarity: resistors work in EITHER direction!", "Unlike LEDs, you can plug a resistor in either way round.", "resistor-colour-bands"]
        ],
        trouble: [
          ["My 220 Ω resistor has 5 bands (blue body) instead of 4 bands (tan body).", "A 5-band 220 Ω metal-film resistor reads: Red – Red – Black – Black – Brown!"]
        ],
        challenge: "Sort the resistors in your kit into two piles: 220 Ω (Red-Red-Brown) for LEDs, and 10 kΩ (Brown-Black-Orange) for sensors."
      },
      {
        id: "s2-switches",
        title: "Switches",
        img: "push-button-toggle-switch",
        type: "concept",
        explain: "A switch opens or closes a circuit on demand. A push button connects only while held down; a toggle switch stays ON or OFF until flipped again.",
        objective: "Understand push buttons, toggle switches, and how to wire a 4-leg tactile button across a breadboard trench.",
        glossary: [
          ["Momentary Push Button", "Closes the circuit only while your finger presses it (used in doorbells and mini pianos)."],
          ["Toggle Switch", "Latches ON or OFF until you flip it again (like a wall light switch)."],
          ["INPUT_PULLUP", "An ESP32 pin mode that lets you wire a push button straight to GND with no extra resistor."]
        ],
        visuals: [
          { img: "push-button-toggle-switch", title: "Push Button vs Toggle Switch", caption: "Both control current flow, but push buttons spring back when released." },
          { img: "schematic-switch-controlled-led", title: "Switch-Controlled LED Schematic", caption: "When the switch closes, current completes the loop from 9 V (+) through 330 Ω and the LED to (−)." }
        ],
        steps: [
          ["Place a 4-leg push button straddling the breadboard center trench.", "Legs on opposite sides of the button only connect when pressed.", "push-button-toggle-switch"],
          ["Trace the Switch-Controlled LED schematic.", "Notice the switch sits right in series with the 330 Ω resistor and LED.", "schematic-switch-controlled-led"]
        ],
        trouble: [
          ["Why does my LED stay ON even before I press the 4-leg button?", "Two pairs of legs on a tactile button are permanently joined internally. Rotate the button 90 degrees or wire diagonally opposite corners!"]
        ],
        challenge: "Name 2 gadgets that use momentary push buttons and 2 gadgets that use latching toggle switches."
      },
      {
        id: "s2-the-breadboard",
        title: "The breadboard",
        img: "breadboard-structure",
        type: "concept",
        explain: "A solderless breadboard lets you build and modify real circuits in seconds. Hidden metal clips underneath connect specific groups of holes together.",
        objective: "Master breadboard power rails, 5-hole terminal columns, and the central trench so you never misplace a wire.",
        glossary: [
          ["Power Rails (+ and −)", "Long horizontal rows along the top and bottom edges — red for positive (+), blue for ground (−)."],
          ["Terminal Strips", "Vertical columns of 5 connected holes (a–e and f–j). Putting two wires in the same 5-hole column connects them!"],
          ["Central Trench", "The middle divider gap — it separates the top 5-hole columns from the bottom 5-hole columns."]
        ],
        visuals: [
          { img: "ref-breadboard-layout", title: "Breadboard Internal Connectivity Master Reference", caption: "Study this diagram! Green lines show which holes are metal-connected underneath the plastic." },
          { img: "breadboard-power-rails", title: "Power Rails (+ and −)", caption: "Use the red rail for 3V3 / + and the blue rail for GND (−)." },
          { img: "breadboard-led-placement", title: "Correct LED Placement", caption: "Always put the two legs of an LED in DIFFERENT columns — never in the same 5-hole column!" }
        ],
        steps: [
          ["Locate the red (+) and blue (−) power rails on your breadboard.", "Everything plugged into the blue (−) rail shares one common Ground.", "ref-breadboard-layout"],
          ["Practice placing an LED across two neighbouring columns.", "Verify that the long leg (+) and short leg (−) are NOT in the same vertical column.", "breadboard-led-placement"]
        ],
        trouble: [
          ["My component legs are in the same 5-hole column — why won't it work?", "Because the hidden metal clip shorts both legs together! Always span components across two DIFFERENT columns (or across the center trench)."]
        ],
        challenge: "Point to two holes on your breadboard that ARE connected underneath, and two holes that are NOT connected."
      }
    ]
  },

  {
    n: 3,
    title: "Circuit Building Fundamentals",
    desc: "Build real battery-powered circuits: open, closed, series, parallel, and switched LEDs.",
    img: "closed-circuit",
    lessons: [
      {
        id: "s3-open-and-closed-circuits",
        title: "Open and closed circuits",
        img: "closed-circuit",
        type: "concept",
        explain: "Electricity only flows around a complete, unbroken CLOSED loop. Even a tiny gap creates an OPEN circuit and stops current instantly.",
        objective: "Compare open and closed circuits visually and trace how a switch controls current flow.",
        glossary: [
          ["Closed Circuit", "An unbroken path from (+) through the load back to (−) — current flows and the LED glows."],
          ["Open Circuit", "A break or open switch anywhere in the loop — current drops to zero."]
        ],
        visuals: [
          { img: "closed-circuit", title: "Closed Circuit (LED ON)", caption: "Complete loop: current flows smoothly through the resistor and LED." },
          { img: "open-circuit", title: "Open Circuit (LED OFF)", caption: "A gap anywhere in the path stops electricity immediately." },
          { img: "schematic-first-led-battery-only", title: "Battery-Only LED Schematic", caption: "9 V Battery → 330 Ω Resistor → Red LED → back to Battery (−)." }
        ],
        steps: [
          ["Trace the closed loop from 9 V (+) to (−).", "Every component connects end-to-end with no breaks.", "schematic-first-led-battery-only"],
          ["Imagine lifting one wire out of the breadboard.", "That gap turns the closed circuit into an open circuit, and the LED turns OFF immediately.", "open-circuit"]
        ],
        trouble: [
          ["My circuit looks closed, but the LED is still OFF.", "A loose jumper wire or a reversed LED acts just like an open gap! Press all wires firmly into the breadboard."]
        ],
        challenge: "Build the First LED Circuit on your breadboard, then lift one jumper wire to open and close the loop."
      },
      {
        id: "s3-series-and-parallel",
        title: "Series and parallel circuits",
        img: "series-circuit-flow",
        type: "concept",
        explain: "In a SERIES circuit, parts share one single path (if one breaks, all go dark). In a PARALLEL circuit, each LED has its own independent branch with its own resistor.",
        objective: "Compare series and parallel LED schematics and know why parallel branches each need their own resistor.",
        glossary: [
          ["Series Circuit", "End-to-end single path. Same current flows through every part; voltage splits between LEDs."],
          ["Parallel Circuit", "Multiple side-by-side branches. Each branch gets full supply voltage and needs its own resistor."]
        ],
        visuals: [
          { img: "schematic-two-led-series", title: "Two LEDs in Series (9 V + 330 Ω)", caption: "Wired anode-to-cathode in one chain. Removing one LED turns both OFF." },
          { img: "schematic-series-led", title: "Three LEDs in Series (9 V + 330 Ω)", caption: "Three red LEDs share the 9 V battery along one single path." },
          { img: "schematic-parallel-led", title: "Two LEDs in Parallel (9 V + 2× 330 Ω)", caption: "Each parallel LED branch has its own dedicated 330 Ω resistor." }
        ],
        steps: [
          ["Compare the Series schematic vs the Parallel schematic above.", "Count how many paths electricity can take in each diagram.", "series-circuit-flow"],
          ["Notice the 2× 330 Ω resistors in the Parallel schematic.", "Never share a single resistor across two parallel LEDs — give each branch its own resistor.", "parallel-circuit-flow"]
        ],
        trouble: [
          ["Why are house lights wired in parallel instead of series?", "So turning off (or burning out) one bedroom light doesn't turn off every other light in the house!"]
        ],
        challenge: "Try building both the Two LED Circuit (series) and Parallel LED Circuit from the Project Library and compare their brightness!"
      },
      {
        id: "s3-wiring-on-a-breadboard",
        title: "Wiring on a breadboard",
        img: "first-led-circuit-breadboard",
        type: "project",
        projectId: "first-led-circuit"
      },
      {
        id: "s3-switch-controlled-led",
        title: "Switch-controlled LED circuit",
        img: "push-button-led-circuit",
        type: "project",
        projectId: "switch-controlled-led"
      }
    ]
  },

  {
    n: 4,
    title: "LED Creative Laboratory",
    desc: "Control real LEDs with the ESP32 — from your first blink to traffic lights and light chases.",
    img: "wiring-first-led",
    lessons: [
      { id: "led-first", title: "First ESP32 LED", img: "wiring-first-led", type: "project", projectId: "first-led" },
      { id: "s4-blinking-led", title: "Blinking LED", img: "single-blinking-led", type: "project", projectId: "one-second-blink" },
      { id: "s4-traffic-lights", title: "Traffic Lights", img: "traffic-light-system", type: "project", projectId: "traffic-lights" },
      { id: "s4-running-lights", title: "Running Lights", img: "running-led-sequence", type: "project", projectId: "running-lights" }
    ]
  },

  {
    n: 5,
    title: "Buzzer & Sound Laboratory",
    desc: "Generate beeps, alarms, doorbells, and musical melodies with active and passive buzzers.",
    img: "active-buzzer",
    lessons: [
      {
        id: "s5-active-and-passive-buzzers",
        title: "Active and passive buzzers",
        img: "active-passive-buzzer-pair",
        type: "concept",
        explain: "An ACTIVE buzzer beeps at one fixed pitch as soon as you send it HIGH (3.3 V). A PASSIVE buzzer needs fast pulses (`tone()`) from your ESP32 so it can play sirens and musical notes!",
        objective: "Tell active and passive buzzers apart and choose the right one for alarms vs music.",
        glossary: [
          ["Active Buzzer", "Has a built-in oscillator. Just send `digitalWrite(pin, HIGH)` to beep. Usually has a sealed bottom or '+' sticker."],
          ["Passive Buzzer", "Like a tiny speaker. Use `tone(pin, freq)` to play any musical frequency (Hz). Usually shows a green circuit board underneath."],
          ["Frequency (Hz)", "Vibrations per second — higher Hz = higher musical pitch (e.g. C4 = 262 Hz, A4 = 440 Hz)."]
        ],
        visuals: [
          { img: "active-passive-buzzer-pair", title: "Active vs Passive Buzzer", caption: "They look nearly identical from above — flip them over or check for the '+' sticker!" },
          { img: "sound-waves", title: "How pulses create musical pitch", caption: "Fast electrical pulses make the buzzer disc vibrate faster, producing higher notes." }
        ],
        steps: [
          ["Inspect the bottom of both buzzers in your kit.", "Active buzzers are usually sealed in black epoxy; passive buzzers often show a green PCB.", "active-passive-buzzer-pair"],
          ["Check polarity before wiring.", "Connect '+' (long leg) to GPIO 22 and '−' (short leg) to GND.", "wiring-first-buzzer"]
        ],
        trouble: [
          ["My buzzer only makes a quiet tick-tick sound instead of a beep.", "That is a passive buzzer! Use `tone(22, 1000)` instead of `digitalWrite(22, HIGH)`."]
        ],
        challenge: "Look at the Project Library under Buzzer: which projects use an Active Buzzer and which use a Passive Buzzer?"
      },
      { id: "s5-esp32-buzzer-circuit", title: "ESP32 buzzer circuit", img: "esp32-buzzer-circuit", type: "project", projectId: "first-buzzer" },
      { id: "s5-electronic-doorbell", title: "Electronic Doorbell", img: "electronic-doorbell", type: "project", projectId: "electronic-doorbell" },
      { id: "s5-interactive-mini-piano", title: "ESP32 Interactive Mini Piano", img: "mini-electronic-piano", type: "project", projectId: "mini-piano" }
    ]
  },

  {
    n: 6,
    title: "Introduction to Microcontrollers",
    desc: "Master the 30-pin ESP32 DevKit V1 hardware, safe GPIO pinouts, and Arduino IDE uploading.",
    img: "esp32-devkit-v1",
    lessons: [
      {
        id: "s6-meet-the-esp32",
        title: "Meet the ESP32",
        img: "esp32-devkit-v1",
        type: "concept",
        explain: "The ESP32 DevKit V1 is a powerful, beginner-friendly 3.3 V microcontroller with 30 pins, built-in Wi-Fi, and built-in Bluetooth — all on one pocket-sized board.",
        objective: "Locate the ESP-WROOM-32 chip, Micro-USB port, EN (reset) button, BOOT button, 3V3, VIN, and GND pins.",
        glossary: [
          ["GPIO", "General Purpose Input/Output — pins your code can read from or switch ON/OFF at 3.3 V."],
          ["3V3 vs VIN", "3V3 outputs regulated 3.3 V for sensors. VIN provides 5 V from USB (used for HC-SR04 and 5 V relay coils)."],
          ["EN & BOOT Buttons", "EN restarts your program. Hold BOOT if Arduino IDE waits on 'Connecting...' during upload."]
        ],
        visuals: [
          { img: "ref-esp32-devkit-top-view", title: "ESP32 DevKit V1 (30-Pin) Top View", caption: "Official top-view layout of every pin, antenna, USB port, EN, and BOOT button." },
          { img: "esp32-devkit-labelled", title: "Board Anatomy", caption: "Know where the Wi-Fi antenna, USB-to-serial chip, and power LED sit." }
        ],
        steps: [
          ["Hold your ESP32 with the Micro-USB port facing down.", "The gold zig-zag Wi-Fi antenna sits at the top.", "ref-esp32-devkit-top-view"],
          ["Find both GND pins, 3V3, and VIN near the bottom corners.", "Always double-check 3V3 vs VIN before powering any sensor!", "esp32-devkit-labelled"]
        ],
        trouble: [
          ["Why must I never feed 5 V directly into an ESP32 GPIO pin?", "ESP32 GPIO pins are 3.3 V ONLY. Feeding 5 V into a GPIO can permanently damage the chip — that is why HC-SR04 ECHO uses a 1 kΩ / 2 kΩ voltage divider!"]
        ],
        challenge: "Find GPIO 23, GPIO 22, GPIO 34, 3V3, VIN, and GND on your physical ESP32 board."
      },
      {
        id: "s6-esp32-pinout",
        title: "ESP32 pinout",
        img: "ref-esp32-pinout-master",
        type: "concept",
        explain: "Not all ESP32 pins behave the same! Knowing which pins are Input-Only (34, 35, 36, 39) and which Boot-Strapping pins to avoid (0, 2, 12, 15) prevents 90% of beginner wiring headaches.",
        objective: "Read the Master ESP32 Pinout and the 30-Project Pin Map Table with confidence.",
        glossary: [
          ["Input-Only Pins (34, 35, 36, 39)", "Great for analog/digital sensors (LDR, Soil, IR), but CANNOT drive LEDs or buzzers and have no internal pull-up."],
          ["Avoid Pins (0, 2, 12, 15)", "Boot-strapping pins checked at startup. Avoiding them prevents mysterious upload failures."],
          ["I2C Pins (SDA 21, SCL 22)", "Standard two-wire bus used to drive our 0.96\" OLED display."]
        ],
        visuals: [
          { img: "ref-esp32-pinout-master", title: "ESP32 DevKit V1 — Master Pinout Reference", caption: "Keep this chart open whenever you wire a new project. Tap to zoom in!" },
          { img: "ref-project-pin-map-table", title: "Master Project Pin Map (All 30 ESP32 Projects)", caption: "Every single project in EdTechra Academy uses zero-conflict, verified safe GPIO pins." }
        ],
        steps: [
          ["Tap the Master Pinout diagram above to zoom in.", "Notice the yellow INPUT ONLY pins (34, 35, 36, 39) and red AVOID pins (0, 2, 12, 15).", "ref-esp32-pinout-master"],
          ["Check the Master Project Pin Map table.", "Every LED, buzzer, sensor, relay, and L298N pin across all 30 projects is standardized and verified.", "ref-project-pin-map-table"]
        ],
        trouble: [
          ["Why won't my LED turn on when wired to GPIO 34?", "GPIO 34 is INPUT ONLY! Move your LED to a full output GPIO like GPIO 23."]
        ],
        challenge: "Using the Master Pinout chart, list 3 safe output pins and 2 input-only analog pins."
      },
      {
        id: "s6-uploading-code",
        title: "Uploading code with Arduino IDE",
        img: "esp32-uploading",
        type: "concept",
        explain: "You write or paste Arduino C++ code in the free Arduino IDE on your computer, pick 'ESP32 Dev Module' and your USB COM port, and click Upload.",
        objective: "Successfully configure Arduino IDE and upload a sketch to your ESP32 via USB.",
        glossary: [
          ["Arduino IDE", "The free desktop software that compiles your code and sends it over USB to the ESP32."],
          ["COM Port", "The numbered USB channel your computer assigns to the ESP32."],
          ["Serial Monitor (115200)", "A live text window in Arduino IDE where the ESP32 prints sensor values and status messages."]
        ],
        visuals: [
          { img: "esp32-laptop-usb", title: "Step 1: Connect with a Data USB Cable", caption: "Avoid charge-only phone cables — use a cable that transfers data." },
          { img: "arduino-ide", title: "Step 2: Select Board & COM Port", caption: "Tools → Board → ESP32 Dev Module, then Tools → Port → your ESP32 COM port." },
          { img: "esp32-uploading", title: "Step 3: Click Upload", caption: "If you see 'Connecting......', hold the BOOT button for 1–2 seconds." }
        ],
        steps: window.ARDUINO_IDE_STEPS.map(s => [s.title, s.desc, s.img]),
        trouble: [
          ["No COM port appears when I plug in the ESP32", "Try a different Micro-USB data cable, and install the CP2102 or CH340 USB-to-Serial driver for your board."],
          ["Serial Monitor shows scrambled symbols", "Set the baud rate dropdown at the bottom-right of Serial Monitor to 115200 baud."]
        ],
        challenge: "Upload the 'First ESP32 LED' sketch and open Tools → Serial Monitor at 115200 baud."
      }
    ]
  },

  {
    n: 7,
    title: "Sensors Laboratory",
    desc: "Measure light, temperature, humidity, soil moisture, and ultrasonic distance with real sensors.",
    img: "dht11-sensor",
    lessons: [
      { id: "s7-light-sensor-ldr-", title: "Light sensor (LDR)", img: "ldr-bright-light", type: "project", projectId: "light-detector" },
      { id: "s7-temperature-and-humidity", title: "Temperature and humidity", img: "dht11-sensor", type: "project", projectId: "temperature-monitor" },
      { id: "s7-soil-moisture", title: "Soil moisture", img: "soil-dry", type: "project", projectId: "soil-moisture-detector" },
      { id: "s7-soil-moisture-traffic-lights", title: "Soil Moisture Traffic Light System", img: "soil-moisture-traffic-light", type: "project", projectId: "soil-moisture-traffic-lights" },
      { id: "s7-distance-sensor", title: "Distance sensor (HC-SR04)", img: "ultrasonic-distance", type: "project", projectId: "security-alarm" }
    ]
  },

  {
    n: 8,
    title: "Output Devices & Control",
    desc: "Safely control DC motors, low-voltage relays, fans, pumps, and L298N motor drivers.",
    img: "relay-module",
    lessons: [
      {
        id: "s8-dc-motor",
        title: "DC motor basics & safety",
        img: "dc-motor",
        type: "concept",
        explain: "A DC motor turns electricity into spinning motion. Swapping its two wires reverses its direction — but NEVER connect a motor directly to an ESP32 GPIO pin!",
        objective: "Understand why DC motors need a driver + separate battery pack + common ground.",
        glossary: [
          ["Current Draw", "An ESP32 GPIO can only supply ~20–40 mA, while a small DC motor can pull 300–1000 mA!"],
          ["Motor Driver (L298N)", "An electronic power switch that lets tiny 3.3 V ESP32 signals safely control high-current motor batteries."],
          ["Common Ground (GND)", "Connecting battery (−), L298N GND, and ESP32 GND together so all signals share the same 0 V reference."]
        ],
        visuals: [
          { img: "dc-motor", title: "DC Motor", caption: "Two terminals: apply battery power to spin; reverse polarity to spin the opposite way." },
          { img: "safety-motor-driver-power-and-common-ground", title: "Mandatory Motor Power & Common Ground Architecture", caption: "Separate motor battery + USB power bank for ESP32 + shared Common GND wire." }
        ],
        steps: [
          ["Never connect a DC motor or water pump straight to an ESP32 pin.", "Doing so will immediately overload or permanently damage your ESP32.", "safety-motor-driver-power-and-common-ground"],
          ["Always include a Common GND wire between the driver and the ESP32.", "Without Common GND, the driver cannot read HIGH/LOW signals from the ESP32.", "safety-battery-safety"]
        ],
        trouble: [
          ["Why does my ESP32 keep restarting when a motor starts?", "Motor startup spikes pull battery voltage down! Always power the ESP32 from its own USB Power Bank and the motors from their own battery pack."]
        ],
        challenge: "Look at the Motor Driver Power diagram: trace where the Common GND wire connects."
      },
      { id: "s8-relay-module", title: "Relay module (Automatic Fan)", img: "relay-module", type: "project", projectId: "automatic-fan" },
      { id: "s8-motor-driver", title: "L298N motor driver (Robot Car)", img: "l298n-motor-driver", type: "project", projectId: "mini-robot-car" }
    ]
  },

  {
    n: 9,
    title: "Smart Automation",
    desc: "Build real self-acting systems: automatic plant watering, smart street lights, and ESP32 Wi-Fi.",
    img: "automatic-plant-watering",
    lessons: [
      { id: "s9-automatic-plant-watering", title: "Automatic plant watering", img: "automatic-plant-watering", type: "project", projectId: "automatic-plant-watering" },
      { id: "s9-smart-street-light", title: "Smart street light", img: "automatic-street-light", type: "project", projectId: "smart-street-light" },
      {
        id: "s9-wi-fi-and-the-esp32",
        title: "Wi-Fi and the ESP32",
        img: "esp32-wifi-router",
        type: "concept",
        explain: "The ESP32 includes a built-in 2.4 GHz Wi-Fi radio. With just a few lines of Arduino code, it can scan nearby networks, connect to your router, and power IoT dashboards!",
        objective: "Understand 2.4 GHz ESP32 Wi-Fi and run a verified Wi-Fi network scanner on your ESP32.",
        glossary: [
          ["2.4 GHz Wi-Fi", "ESP32 connects to 2.4 GHz Wi-Fi bands (not 5 GHz-only networks)."],
          ["SSID", "The public name of a Wi-Fi network."],
          ["IoT (Internet of Things)", "Physical sensors and devices sharing data over Wi-Fi to phones or web dashboards."]
        ],
        visuals: [
          { img: "esp32-wifi-router", title: "ESP32 Built-in 2.4 GHz Wi-Fi", caption: "No external Wi-Fi shield needed — the antenna is etched right on the ESP32 board." },
          { img: "iot-dashboard", title: "IoT Dashboards", caption: "Send live temperature, soil moisture, and tank levels straight to a phone or browser." }
        ],
        steps: [
          ["Connect your ESP32 to your computer via Micro-USB.", "No external breadboard components are required for this Wi-Fi scanner test!", "esp32-laptop-usb"],
          ["Upload the Wi-Fi Scanner sketch below in Arduino IDE.", "Open Tools → Serial Monitor at 115200 baud to see all nearby 2.4 GHz networks and their signal strength.", "serial-monitor"]
        ],
        code: `// ESP32 Built-in 2.4 GHz Wi-Fi Network Scanner
#include <WiFi.h>

void setup() {
  Serial.begin(115200);
  WiFi.mode(WIFI_STA);
  WiFi.disconnect();
  delay(200);
  Serial.println("ESP32 Wi-Fi Scanner Ready!");
}

void loop() {
  Serial.println("\\nScanning nearby 2.4 GHz Wi-Fi networks...");
  int n = WiFi.scanNetworks();
  if (n == 0) {
    Serial.println("No 2.4 GHz networks found.");
  } else {
    for (int i = 0; i < n; i++) {
      Serial.printf("%2d: %-24s | Signal: %d dBm\\n",
        i + 1, WiFi.SSID(i).c_str(), WiFi.RSSI(i));
    }
  }
  delay(5000);
}`,
        codeNotes: [
          "`WiFi.h` is built into the ESP32 Arduino core.",
          "`WiFi.RSSI(i)` shows signal strength in dBm (e.g. -50 dBm is very strong; -85 dBm is weak)."
        ],
        trouble: [
          ["My home Wi-Fi name does not appear in the scan", "Check that your router has 2.4 GHz Wi-Fi enabled — ESP32 DevKit V1 does not see 5 GHz-only networks."]
        ],
        challenge: "Move your ESP32 closer and farther from your router and watch how the RSSI signal strength (dBm) changes in Serial Monitor."
      }
    ]
  },

  {
    n: 10,
    title: "Electronics Innovation & Robotics",
    desc: "Assemble a 2WD robot chassis and build autonomous obstacle-avoiding and line-following robots.",
    img: "obstacle-avoiding-robot",
    lessons: [
      {
        id: "s10-robot-chassis",
        title: "Robot chassis & power architecture",
        img: "chassis-2wd-assembled",
        type: "concept",
        explain: "A 2WD robot chassis holds two geared TT DC motors, a front swivel caster wheel, the L298N driver, the ESP32, and two cleanly separated power sources.",
        objective: "Assemble a balanced 2WD robot platform and verify the safe dual-power + Common GND architecture.",
        glossary: [
          ["2WD Chassis", "Two driven rear wheels + one free-spinning caster wheel for tight zero-radius turns."],
          ["Dual Power Architecture", "Motor Battery Pack powers L298N +12V; USB Power Bank powers ESP32 — linked only by Common GND."],
          ["TT Gear Motor", "A yellow DC motor with a plastic gearbox that trades high speed for strong wheel torque."]
        ],
        visuals: [
          { img: "robot-car-parts", title: "2WD Robot Car Parts", caption: "Chassis plate, 2× TT motors + wheels, caster wheel, L298N, ESP32, and battery holders." },
          { img: "chassis-2wd-assembled", title: "Assembled 2WD Chassis", caption: "Keep heavy batteries centered over the driven wheels for smooth traction." },
          { img: "safety-motor-driver-power-and-common-ground", title: "Dual-Power & Common GND Safety", caption: "Always verify this power layout before switching the robot ON." }
        ],
        steps: [
          ["Mount both yellow TT gear motors to the underside of the chassis plate.", "Attach the two rubber wheels and the swivel caster wheel.", "robot-car-parts"],
          ["Mount the L298N driver, ESP32, battery pack, and USB power bank on top.", "Keep wires tidy so nothing catches in the spinning wheels!", "chassis-2wd-assembled"],
          ["Verify Common GND before powering ON.", "Connect L298N GND to ESP32 GND with a dedicated black jumper wire.", "safety-motor-driver-power-and-common-ground"]
        ],
        trouble: [
          ["Robot pulls to one side when driving straight", "Check that neither wheel rubs against the chassis, and fine-tune `ENA` vs `ENB` PWM speeds by ±15 in code."]
        ],
        challenge: "Test your assembled chassis with the Mini Robot Car project before adding ultrasonic or IR sensors."
      },
      { id: "s10-obstacle-avoiding-robot", title: "Obstacle-avoiding robot", img: "obstacle-avoiding-robot", type: "project", projectId: "obstacle-avoiding-robot" },
      { id: "s10-line-following-robot", title: "Line-following robot", img: "line-following-robot", type: "project", projectId: "line-following-robot" }
    ]
  }
];

// =========================================================================
// COMPONENT EXPLORER (All 16 components — zero pending guides, linked projects!)
// =========================================================================
window.COMPONENTS_DATA = [
  {
    id: "led", name: "LED (Light Emitting Diode)", cat: "Basic Components", img: "led-structure", extraImg: "safety-led-polarity",
    does: "Emits bright light when electric current flows in the forward direction.",
    works: "Current flows only from Anode (long leg, +) to Cathode (short leg / flat edge, −). Reversing it blocks current.",
    pins: "Anode (long leg, +) and Cathode (short leg, flat rim edge, −).",
    connect: "Always place a 220 Ω resistor in series for 3.3 V ESP32 pins (or 330 Ω for a 9 V battery).",
    projects: ["first-led-circuit", "one-second-blink", "traffic-lights", "running-lights"]
  },
  {
    id: "resistor", name: "Resistor", cat: "Basic Components", img: "resistor-colour-bands", extraImg: "safety-resistor-colour-code-220",
    does: "Limits electric current and divides voltage safely.",
    works: "Opposes current flow by a precise amount measured in Ohms (Ω). Coloured bands show the value.",
    pins: "Two metal legs. No polarity — works in either direction.",
    connect: "220 Ω (Red-Red-Brown-Gold) in series with ESP32 LEDs; 10 kΩ for LDR dividers; 1 kΩ + 2 kΩ for HC-SR04 ECHO divider.",
    projects: ["first-led-circuit", "one-second-blink", "light-detector", "security-alarm"]
  },
  {
    id: "push-button", name: "Push Button & Toggle Switch", cat: "Basic Components", img: "push-button-toggle-switch", extraImg: "schematic-switch-controlled-led",
    does: "Opens or closes a circuit when pressed or flipped.",
    works: "Pressing bridges the internal contacts so current can flow (or pulls an ESP32 INPUT_PULLUP pin LOW).",
    pins: "4 legs arranged in two permanently joined pairs — straddle the breadboard center trench.",
    connect: "For ESP32: one side to GPIO (e.g. GPIO 4), opposite side to GND, and use `pinMode(pin, INPUT_PULLUP)`.",
    projects: ["switch-controlled-led", "electronic-doorbell", "mini-piano"]
  },
  {
    id: "breadboard", name: "Solderless Breadboard", cat: "Basic Components", img: "breadboard-structure", extraImg: "ref-breadboard-layout",
    does: "Holds and connects electronic components without soldering.",
    works: "Hidden metal strips join 5-hole vertical terminal columns and long horizontal (+ / −) power rails.",
    pins: "Red (+) rails, Blue (−) GND rails, 5-hole columns (a–e, f–j), and Central Trench.",
    connect: "Always place component legs in DIFFERENT columns so they are not shorted together.",
    projects: ["first-led-circuit", "traffic-lights", "automatic-night-light"]
  },
  {
    id: "jumper-wires", name: "Jumper Wires", cat: "Basic Components", img: "jumper-wires-a", extraImg: "breadboard-jumper-wires",
    does: "Connects breadboard columns, ESP32 pins, and sensor modules.",
    works: "Flexible insulated copper wires with rigid pins or sockets (Male-Male, Male-Female, Female-Female).",
    pins: "Two ends per wire. Colour convention: Red = +, Black = GND, Orange/Blue/Green = Signals.",
    connect: "Push firmly into breadboard holes until seated; keep wires flat and neat for easy debugging.",
    projects: ["first-led-circuit", "one-second-blink", "mini-robot-car"]
  },
  {
    id: "active-buzzer", name: "Active Buzzer (3.3 V)", cat: "Buzzers & Sound", img: "active-buzzer", extraImg: "wiring-first-buzzer",
    does: "Produces a loud, steady beep whenever powered.",
    works: "Contains an internal oscillator circuit, so sending HIGH (3.3 V) automatically generates a tone.",
    pins: "Positive (+ / long leg) and Negative (− / short leg).",
    connect: "Connect (+) to ESP32 GPIO 22 and (−) to GND. Use `digitalWrite(22, HIGH)`.",
    projects: ["first-buzzer", "sos-sound", "electronic-doorbell", "security-alarm"]
  },
  {
    id: "passive-buzzer", name: "Passive Buzzer", cat: "Buzzers & Sound", img: "passive-buzzer", extraImg: "wiring-police-siren",
    does: "Plays custom musical notes, melodies, and sweeping sirens.",
    works: "Acts like a mini speaker — the ESP32 sends rapid `tone(pin, freq)` pulses to control pitch.",
    pins: "Two pins (+ and −).",
    connect: "Connect (+) to GPIO 22 and (−) to GND. Drive with `tone(22, freq)` and `noTone(22)`.",
    projects: ["police-siren", "mini-piano"]
  },
  {
    id: "esp32", name: "ESP32 DevKit V1 (30-Pin)", cat: "Microcontrollers", img: "esp32-devkit-v1", extraImg: "ref-esp32-pinout-master",
    does: "Programmable 3.3 V microcontroller with built-in Wi-Fi and Bluetooth.",
    works: "Runs your Arduino C++ sketches to read sensors and control LEDs, buzzers, relays, and motor drivers.",
    pins: "30 pins including 3V3, VIN (5 V), GND, EN, BOOT, I2C (21/22), and Input-Only ADC pins (34, 35, 36, 39).",
    connect: "GPIO logic is strictly 3.3 V. Avoid boot pins (0, 2, 12, 15). Never power motors or pumps directly from GPIO pins.",
    projects: ["one-second-blink", "temperature-monitor", "automatic-plant-watering", "obstacle-avoiding-robot"]
  },
  {
    id: "ldr", name: "LDR (Light-Dependent Resistor)", cat: "Sensors", img: "ldr-sensor", extraImg: "wiring-light-detector",
    does: "Measures ambient brightness or darkness.",
    works: "Resistance drops in bright light and rises in darkness. Paired with a 10 kΩ resistor, it outputs a 0–3.3 V signal.",
    pins: "Two legs. No polarity.",
    connect: "3V3 → LDR → GPIO 34 (junction) → 10 kΩ resistor → GND.",
    projects: ["light-detector", "automatic-night-light", "smart-street-light"]
  },
  {
    id: "dht11", name: "DHT11 Temperature & Humidity Sensor", cat: "Sensors", img: "dht11-sensor", extraImg: "wiring-temperature-monitor",
    does: "Measures room temperature (°C) and relative humidity (%).",
    works: "Sends calibrated digital readings over a single DATA wire every ~2 seconds.",
    pins: "VCC (3V3), DATA (GPIO 32), GND.",
    connect: "Wire VCC → 3V3, DATA → GPIO 32, GND → GND. Install 'DHT sensor library' in Arduino IDE.",
    projects: ["temperature-monitor", "automatic-fan"]
  },
  {
    id: "soil-sensor", name: "Soil Moisture Sensor", cat: "Sensors", img: "soil-moisture-sensor", extraImg: "wiring-soil-moisture-detector",
    does: "Detects whether plant soil is dry or wet.",
    works: "Measures conductivity or capacitance between the fork probes and outputs an analog voltage on AO.",
    pins: "VCC (3V3), GND, AO (Analog Output → GPIO 35).",
    connect: "Power from 3V3 so AO stays within 0–3.3 V on GPIO 35. Keep the top electronics board dry!",
    projects: ["soil-moisture-detector", "automatic-plant-watering", "smart-irrigation"]
  },
  {
    id: "hc-sr04", name: "HC-SR04 Ultrasonic Distance Sensor", cat: "Sensors", img: "hc-sr04-ultrasonic", extraImg: "safety-echo-voltage-divider",
    does: "Measures distance to objects (2 cm – 400 cm) using ultrasonic sound echoes.",
    works: "Sends a 10 µs sound burst on TRIG and measures how long the echo takes to return on ECHO.",
    pins: "VCC (VIN 5 V), TRIG (GPIO 5), ECHO (5 V output!), GND.",
    connect: "MANDATORY: Step 5 V ECHO down to 3.33 V using a 1 kΩ + 2 kΩ voltage divider before connecting to GPIO 18!",
    projects: ["security-alarm", "obstacle-avoiding-robot"]
  },
  {
    id: "water-sensor", name: "Water Level Sensor", cat: "Sensors", img: "water-level-sensor", extraImg: "wiring-water-level-monitor",
    does: "Measures water depth in a cup or small tank.",
    works: "Exposed parallel copper traces conduct more as water rises higher up the board.",
    pins: "VCC (+ → 3V3), GND (− → GND), AO (S → GPIO 33).",
    connect: "Power from 3V3 and connect AO to GPIO 33. Keep the top wire pins dry.",
    projects: ["water-level-monitor", "water-tank-alarm"]
  },
  {
    id: "dc-motor", name: "DC Motor & Mini Water Pump", cat: "Motors & Actuators", img: "dc-motor", extraImg: "safety-motor-driver-power-and-common-ground",
    does: "Creates spinning motion (wheels, fans) or pumps water.",
    works: "Current through internal copper coils creates a magnetic force that spins the shaft.",
    pins: "Two terminals. Swapping the wires reverses spin direction.",
    connect: "NEVER connect directly to ESP32 GPIO pins! Always use an L298N driver or 5 V relay with a separate battery pack + Common GND.",
    projects: ["mini-robot-car", "automatic-fan", "automatic-plant-watering"]
  },
  {
    id: "relay", name: "5 V Relay Module (Low-Voltage DC)", cat: "Motors & Actuators", img: "relay-module", extraImg: "safety-relay-low-voltage-load",
    does: "An electrically controlled switch that lets the ESP32 turn separate 5 V–6 V DC loads ON and OFF.",
    works: "A signal on IN energizes an internal electromagnet that closes the COM-to-NO switch contacts.",
    pins: "Control side: VCC (VIN 5 V), IN (GPIO 26), GND. Load side: COM, NO (Normally Open), NC.",
    connect: "LOW-VOLTAGE DC ONLY (5–6 V battery + pump/fan/lamp). Add a 1N4007 flyback diode across inductive loads. Never use mains power.",
    projects: ["automatic-plant-watering", "smart-irrigation", "automatic-fan", "smart-street-light"]
  },
  {
    id: "l298n", name: "L298N Dual H-Bridge Motor Driver", cat: "Motors & Actuators", img: "l298n-motor-driver", extraImg: "wiring-mini-robot-car",
    does: "Drives two DC motors independently in forward, reverse, and variable PWM speed.",
    works: "Uses dual H-bridge power transistors to switch a separate motor battery based on 3.3 V ESP32 inputs.",
    pins: "ENA (14), IN1 (27), IN2 (26), IN3 (25), IN4 (33), ENB (32), OUT1–4, +12V, GND.",
    connect: "Power +12V/GND from a dedicated motor battery pack, ESP32 from USB Power Bank, and join L298N GND to ESP32 GND (Common GND).",
    projects: ["mini-robot-car", "obstacle-avoiding-robot", "line-following-robot", "bluetooth-controlled-robot"]
  },
  {
    id: "battery", name: "Battery Pack & Power Supply", cat: "Power Supplies", img: "battery-holder-aa", extraImg: "safety-battery-safety",
    does: "Provides safe, portable low-voltage DC power for circuits, pumps, and robot motors.",
    works: "Cells connected in series add their voltages (e.g. 4× 1.5 V AA = 6 V; 2× 3.7 V 18650 = 7.4 V).",
    pins: "Red wire = Positive (+), Black wire = Negative (− / GND).",
    connect: "Check polarity before connecting. Never short Red to Black. Always link battery (−) to Common GND when used with ESP32.",
    projects: ["first-led-circuit", "automatic-plant-watering", "mini-robot-car"]
  }
];

// =========================================================================
// REFERENCE & SAFETY DIAGRAMS GALLERY (All 10 supplied reference & safety PNGs)
// =========================================================================
window.REFERENCE_DIAGRAMS = [
  "ref-esp32-devkit-top-view",
  "ref-esp32-pinout-master",
  "ref-breadboard-layout",
  "ref-project-pin-map-table"
];

window.SAFETY_DIAGRAMS = [
  "safety-led-polarity",
  "safety-resistor-colour-code-220",
  "safety-echo-voltage-divider",
  "safety-battery-safety",
  "safety-motor-driver-power-and-common-ground",
  "safety-relay-low-voltage-load"
];

// =========================================================================
// TROUBLESHOOTING CENTRE (Zero pending items, verified diagrams)
// =========================================================================
window.TROUBLESHOOTING_DATA = [
  {
    q: "LED does not glow",
    img: "safety-led-polarity",
    steps: [
      "Check LED polarity: long leg (Anode +) must go to the 220 Ω resistor; short leg (Cathode −) must go to GND.",
      "Make sure the two LED legs are in DIFFERENT 5-hole breadboard columns.",
      "Check that your jumper wire is plugged into the exact GPIO pin defined in code (e.g. GPIO 23).",
      "Confirm the breadboard blue (−) rail is connected to an ESP32 GND pin."
    ]
  },
  {
    q: "ESP32 not detected by computer",
    img: "esp32-laptop-usb",
    steps: [
      "Replace the Micro-USB cable — many phone charging cables lack data wires.",
      "Install the CP2102 (Silicon Labs) or CH340 USB-to-Serial driver for your ESP32 board.",
      "Try a different USB port directly on your computer (avoid unpowered USB hubs)."
    ]
  },
  {
    q: "Arduino IDE upload fails or stalls on 'Connecting...'",
    img: "esp32-uploading",
    steps: [
      "Verify Tools → Board is set to 'ESP32 Dev Module'.",
      "Verify Tools → Port matches your ESP32 COM port (unplug/replug to see which port disappears and returns).",
      "Close the Serial Monitor window before clicking Upload.",
      "Hold the BOOT button on the ESP32 for 1–2 seconds right when Arduino IDE prints 'Connecting...'."
    ]
  },
  {
    q: "Buzzer makes no sound (or only clicks quietly)",
    img: "active-passive-buzzer-pair",
    steps: [
      "Active buzzer: check '+' goes to GPIO 22 and '−' goes to GND.",
      "If it only clicks quietly with digitalWrite(HIGH), it is a PASSIVE buzzer — use `tone(22, 1000)` instead.",
      "Confirm the buzzer is rated for 3.3 V / 5 V."
    ]
  },
  {
    q: "Ultrasonic HC-SR04 reads 0 or 999 cm",
    img: "safety-echo-voltage-divider",
    steps: [
      "Confirm HC-SR04 VCC is connected to VIN (5 V), NOT 3V3.",
      "Check the mandatory 1 kΩ / 2 kΩ voltage divider on ECHO: ECHO → 1 kΩ → GPIO 18, and 2 kΩ from GPIO 18 → GND.",
      "Confirm TRIG is on GPIO 5 and HC-SR04 GND connects to ESP32 GND."
    ]
  },
  {
    q: "Water pump, fan, or relay does not work",
    img: "safety-relay-low-voltage-load",
    steps: [
      "NEVER power a pump or fan directly from an ESP32 GPIO pin.",
      "Check that the 5 V Relay gets VCC from VIN (5 V), IN from GPIO 26, and GND from ESP32 GND.",
      "Check that the 5 V–6 V pump/fan has its OWN fresh 5–6 V battery pack wired through Relay COM and NO, with Common GND.",
      "If the relay works inverted (ON when it should be OFF), swap `RELAY_ON` and `RELAY_OFF` in the code."
    ]
  },
  {
    q: "Robot motors do not spin or ESP32 keeps resetting",
    img: "safety-motor-driver-power-and-common-ground",
    steps: [
      "Check the mandatory COMMON GND wire connecting L298N GND to ESP32 GND.",
      "Power the L298N (+12V) from its own motor battery pack, and power the ESP32 separately from a USB Power Bank.",
      "Remove the ENA and ENB jumper caps on the L298N so GPIO 14 and GPIO 32 can control PWM speed.",
      "If one wheel spins backwards, swap that motor's two wires in OUT1/OUT2 or OUT3/OUT4."
    ]
  },
  {
    q: "Sensor readings look wrong or Serial Monitor shows gibberish",
    img: "serial-monitor",
    steps: [
      "Set the Serial Monitor baud rate dropdown to 115200.",
      "Confirm analog sensors (LDR on 34, Soil on 35, Water on 33) are powered by 3V3 (not 5 V).",
      "For DHT11, make sure 'DHT sensor library' is installed and DATA is on GPIO 32."
    ]
  },
  {
    q: "ESP32 not finding Wi-Fi network",
    img: "esp32-wifi-router",
    steps: [
      "ESP32 DevKit V1 supports 2.4 GHz Wi-Fi only (not 5 GHz-only networks).",
      "Double-check the exact SSID name and password capitalization.",
      "Move closer to your Wi-Fi router and press EN (Reset)."
    ]
  }
];
