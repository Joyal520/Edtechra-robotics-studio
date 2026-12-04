import type { CompileErrorDetail } from '../src/desktop/desktopTypes';

const HEADER_TO_LIBRARY: Record<string, string> = {
  'ArduinoJson.h': 'ArduinoJson',
  'Adafruit_GFX.h': 'Adafruit GFX Library',
  'Adafruit_SSD1306.h': 'Adafruit SSD1306',
  'DHT.h': 'DHT sensor library',
  'ESP32Servo.h': 'ESP32Servo',
  'Servo.h': 'ESP32Servo',
  'LiquidCrystal_I2C.h': 'LiquidCrystal I2C',
  'PubSubClient.h': 'PubSubClient',
  'OneWire.h': 'OneWire',
  'DallasTemperature.h': 'DallasTemperature',
  'FastLED.h': 'FastLED',
  'Adafruit_NeoPixel.h': 'Adafruit NeoPixel',
  'NewPing.h': 'NewPing',
  'Keypad.h': 'Keypad',
  'IRremote.h': 'IRremote',
};

export function parseCompileDiagnostics(stderr: string, stdout: string): {
  summary: string;
  detail: CompileErrorDetail;
} {
  const combined = `${stderr}\n${stdout}`.trim();

  // Check missing library header first
  const missingMatch = combined.match(/fatal error:\s*([^\s:]+):\s*No such file or directory/i);
  if (missingMatch) {
    const header = missingMatch[1].trim();
    const baseHeader = header.split('/').pop() || header;
    const suggestedLibrary = HEADER_TO_LIBRARY[baseHeader] || baseHeader.replace(/\.h$/i, '');
    return {
      summary: `Missing library header: ${baseHeader}`,
      detail: {
        file: 'sketch.ino',
        line: extractLineNumber(combined),
        column: null,
        message: `fatal error: ${header}: No such file or directory`,
        explanation: `Your code uses #include <${header}>, which belongs to a library that is not installed yet.`,
        suggestion: `Click "Install Required Library (${suggestedLibrary})" below, then click Verify again.`,
        missingHeader: baseHeader,
        suggestedLibrary,
      },
    };
  }

  // Standard GCC error: path:line:col: error: message
  const gccMatch = combined.match(/(?:^|\n)([^\n:]+):(\d+):(\d+):\s*(?:fatal\s+)?error:\s*([^\n]+)/i);
  const line = gccMatch ? Number(gccMatch[2]) : extractLineNumber(combined);
  const column = gccMatch ? Number(gccMatch[3]) : null;
  const rawMsg = gccMatch ? gccMatch[4].trim() : firstMeaningfulLine(combined);

  const { explanation, suggestion } = explainCppError(rawMsg);

  return {
    summary: line ? `Line ${line}: ${rawMsg}` : rawMsg,
    detail: {
      file: 'sketch.ino',
      line,
      column,
      message: rawMsg,
      explanation,
      suggestion,
    },
  };
}

function extractLineNumber(text: string): number | null {
  const m = text.match(/\.ino:(\d+):/);
  return m ? Number(m[1]) : null;
}

function firstMeaningfulLine(text: string): string {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const errLine = lines.find((l) => /error:/i.test(l));
  return errLine || lines[0] || 'Compilation failed.';
}

function explainCppError(msg: string): { explanation: string; suggestion: string } {
  if (/expected\s*['"];['"]\s*before/i.test(msg) || /expected\s*['"];['"]/i.test(msg)) {
    return {
      explanation: 'A semicolon (;) is missing at the end of a line.',
      suggestion: 'Check the highlighted line and the line just above it, and add a ";" at the end.',
    };
  }
  if (/was not declared in this scope/i.test(msg)) {
    return {
      explanation: 'A variable, pin name, or function is being used before it was defined (or has a typo).',
      suggestion: 'Check spelling and uppercase/lowercase letters, or declare the variable at the top of your sketch.',
    };
  }
  if (/expected\s*['"]\}['"]/i.test(msg)) {
    return {
      explanation: 'A closing curly brace "}" is missing.',
      suggestion: 'Make sure every "{" in setup(), loop(), or if (...) has a matching "}" below it.',
    };
  }
  if (/too few arguments|too many arguments/i.test(msg)) {
    return {
      explanation: 'A function call has the wrong number of values inside its parentheses ().',
      suggestion: 'Check examples like digitalWrite(pin, HIGH) or pinMode(pin, OUTPUT) to make sure all arguments are included.',
    };
  }
  if (/redefinition of/i.test(msg)) {
    return {
      explanation: 'The same function or variable was defined twice.',
      suggestion: 'Make sure there is only one void setup() and one void loop(), and no duplicate variable names.',
    };
  }
  return {
    explanation: 'The C++ compiler found a syntax or code problem that prevented building the ESP32 firmware.',
    suggestion: 'Review the line number shown above, or click "Copy Error Report" and paste it into your AI assistant for help.',
  };
}

export function explainUploadFailure(rawText: string, port: string): {
  message: string;
  explanation: string;
  suggestion: string;
} {
  const lower = rawText.toLowerCase();
  if (lower.includes('access is denied') || lower.includes('permissionerror') || lower.includes('could not open')) {
    return {
      message: `Port ${port} is busy or unavailable.`,
      explanation: 'Another program (such as Arduino IDE or another Serial Monitor) is currently using this USB port.',
      suggestion: 'Close Arduino IDE or any other serial tool, unplug and replug the USB cable, and click Upload again.',
    };
  }
  if (lower.includes('failed to connect to esp32') || lower.includes('wrong boot mode') || lower.includes('timed out waiting for packet')) {
    return {
      message: 'ESP32 did not enter upload mode in time.',
      explanation: 'Some ESP32 DevKit boards need the BOOT button pressed during connection.',
      suggestion: 'Hold the BOOT button on your ESP32 board, click Upload to ESP32, and release BOOT once "Writing at..." appears.',
    };
  }
  if (lower.includes('no serial data received') || lower.includes('port does not exist') || lower.includes('not found')) {
    return {
      message: `Could not communicate with ESP32 on ${port}.`,
      explanation: 'The USB cable may be disconnected, charge-only (no data wires), or missing the CP210x/CH340 driver.',
      suggestion: 'Try a data-capable USB cable, check the selected COM port, or install the CP210x / CH340 USB driver.',
    };
  }
  return {
    message: 'Firmware upload failed.',
    explanation: 'The ESP32 board could not complete the USB upload.',
    suggestion: 'Check that the USB cable is firmly connected, hold the BOOT button if needed, and try again.',
  };
}
