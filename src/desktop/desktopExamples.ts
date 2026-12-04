export interface BuiltinExample {
  id: string;
  level: number;
  name: string;
  summary: string;
  instructions: string;
  code: string;
}

export const DESKTOP_EXAMPLES: BuiltinExample[] = [
  {
    id: 'blink-builtin',
    level: 3,
    name: 'Blink Built-in LED',
    summary: 'Blinks the blue onboard LED on GPIO 2 every 1 second.',
    instructions:
      'No extra wires needed! Plug in your ESP32 DevKit via USB, click Verify, then click Upload to ESP32. Watch the blue LED on GPIO 2 blink.',
    code: `// Level 3: Blink Your ESP32 (Built-in LED on GPIO 2)
int ledPin = 2;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  digitalWrite(ledPin, HIGH);
  delay(1000);
  digitalWrite(ledPin, LOW);
  delay(1000);
}
`,
  },
  {
    id: 'serial-hello',
    level: 2,
    name: 'Serial Monitor Hello',
    summary: 'Sends friendly messages from ESP32 to the Serial Monitor.',
    instructions:
      'Upload this sketch, then open the Serial Monitor tab below (115200 baud) to see live messages printed by your ESP32.',
    code: `// Serial Monitor Hello World
int count = 0;

void setup() {
  Serial.begin(115200);
  pinMode(2, OUTPUT);
  delay(500);
  Serial.println("ESP32 Ready! Starting counter...");
}

void loop() {
  count++;
  Serial.print("Hello from ESP32! Count = ");
  Serial.println(count);
  digitalWrite(2, HIGH);
  delay(500);
  digitalWrite(2, LOW);
  delay(500);
}
`,
  },
  {
    id: 'external-led',
    level: 4,
    name: 'External Breadboard LED',
    summary: 'Controls an external LED + 330 ohm resistor on GPIO 23.',
    instructions:
      'Connect GPIO 23 -> 330 ohm resistor -> LED long leg (+). Connect LED short leg (-) -> GND.',
    code: `// Level 4: External LED on GPIO 23
int ledPin = 23;

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  digitalWrite(ledPin, HIGH);
  delay(800);
  digitalWrite(ledPin, LOW);
  delay(800);
}
`,
  },
  {
    id: 'sos-morse',
    level: 5,
    name: 'S-O-S Morse Beacon',
    summary: 'Flashes S-O-S (... --- ...) using an LED on GPIO 23.',
    instructions:
      'Connect an LED + 330 ohm resistor to GPIO 23 and GND (or change ledPin to 2 for the onboard LED).',
    code: `// Level 5: S-O-S Morse Code Signal
int ledPin = 23;

void flash(int durationMs) {
  digitalWrite(ledPin, HIGH);
  delay(durationMs);
  digitalWrite(ledPin, LOW);
  delay(200);
}

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  // S (3 short)
  for (int i = 0; i < 3; i++) flash(200);
  delay(400);
  // O (3 long)
  for (int i = 0; i < 3; i++) flash(600);
  delay(400);
  // S (3 short)
  for (int i = 0; i < 3; i++) flash(200);
  delay(1500);
}
`,
  },
  {
    id: 'traffic-light',
    level: 6,
    name: 'Smart Traffic Light Simulator',
    summary: 'Cycles Red (GPIO 23), Yellow (GPIO 22), and Green (GPIO 21).',
    instructions:
      'Wire 3 LEDs with 330 ohm resistors: Red -> GPIO 23, Yellow -> GPIO 22, Green -> GPIO 21, and all short legs to GND.',
    code: `// Level 6: Smart Traffic Light Simulator
int redLed = 23;
int yellowLed = 22;
int greenLed = 21;

void setup() {
  pinMode(redLed, OUTPUT);
  pinMode(yellowLed, OUTPUT);
  pinMode(greenLed, OUTPUT);
}

void loop() {
  // Green ON
  digitalWrite(greenLed, HIGH);
  digitalWrite(yellowLed, LOW);
  digitalWrite(redLed, LOW);
  delay(4000);

  // Yellow ON
  digitalWrite(greenLed, LOW);
  digitalWrite(yellowLed, HIGH);
  delay(1500);

  // Red ON
  digitalWrite(yellowLed, LOW);
  digitalWrite(redLed, HIGH);
  delay(4000);
}
`,
  },
  {
    id: 'button-led',
    level: 7,
    name: 'Push Button LED Control',
    summary: 'Turns ON an LED on GPIO 23 when button on GPIO 18 is pressed.',
    instructions:
      'Connect Push Button between GPIO 18 and GND (uses internal INPUT_PULLUP). Connect LED + 330 ohm resistor to GPIO 23 and GND.',
    code: `// Level 7: Push Button LED Control
int buttonPin = 18;
int ledPin = 23;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(ledPin, OUTPUT);
}

void loop() {
  int pressed = (digitalRead(buttonPin) == LOW);
  digitalWrite(ledPin, pressed ? HIGH : LOW);
  delay(20);
}
`,
  },
  {
    id: 'buzzer-melody',
    level: 10,
    name: 'Musical Buzzer Notes',
    summary: 'Plays a cheerful C-D-E-G melody on a passive buzzer (GPIO 19).',
    instructions:
      'Connect Passive Buzzer (+) to GPIO 19 and (-) to GND. Upload and listen!',
    code: `// Level 10: Musical Notes on ESP32 Buzzer
int buzzerPin = 19;
int notes[] = { 262, 294, 330, 392, 523 };

void setup() {
  pinMode(buzzerPin, OUTPUT);
}

void loop() {
  for (int i = 0; i < 5; i++) {
    tone(buzzerPin, notes[i], 250);
    delay(320);
  }
  noTone(buzzerPin);
  delay(1500);
}
`,
  },
  {
    id: 'dj-light-show',
    level: 12,
    name: 'Mini DJ Light Show (4 LEDs)',
    summary: 'Animated Knight Rider & wave patterns across 4 LEDs.',
    instructions:
      'Connect 4 LEDs with 330 ohm resistors to GPIO 23, 22, 21, and 19, and all short legs to GND.',
    code: `// Level 12: Mini DJ Light Show
int leds[] = { 23, 22, 21, 19 };

void setup() {
  for (int i = 0; i < 4; i++) {
    pinMode(leds[i], OUTPUT);
  }
}

void loop() {
  // Forward sweep
  for (int i = 0; i < 4; i++) {
    digitalWrite(leds[i], HIGH);
    delay(120);
    digitalWrite(leds[i], LOW);
  }
  // Reverse sweep
  for (int i = 2; i >= 1; i--) {
    digitalWrite(leds[i], HIGH);
    delay(120);
    digitalWrite(leds[i], LOW);
  }
}
`,
  },
];
