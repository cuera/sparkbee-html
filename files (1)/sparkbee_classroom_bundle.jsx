import { useState, useCallback } from "react";

const ACTIVITIES = [
  {
    id: 30, name: "Blinking an LED", grade: "4–5", duration: "45 min", level: "Beginner",
    concept: "Arduino from scratch: IDE setup, first blink on breadboard",
    ib: "PYP: How World Works — Knowing", ngss: "ETS1.A Define Problem — Cause-Effect", nep: "NEP-Comp1: Code — First Build",
    outcomes: [
      { fw: "IB PYP", text: "Understand that a microcontroller can be programmed to control an LED using digital output signals." },
      { fw: "NGSS — ETS1", text: "Define a simple engineering problem and design a circuit that produces a blinking light output." },
      { fw: "NEP 2020", text: "Write and upload your first Arduino program; develop foundational computational thinking skills." }
    ],
    context: "Every electronic device you own — your phone, TV, washing machine — runs on a microcontroller executing code. The blinking LED is the 'Hello World' of electronics: the simplest possible program that proves your hardware and software are working together. In India alone, over 500 million microcontroller chips are sold every year. Today you write your first program to control one.",
    vocabulary: [
      { term: "Arduino IDE", def: "Integrated Development Environment — the software on your computer where you write, verify, and upload code to the Arduino board." },
      { term: "setup()", def: "A function that runs once when the Arduino powers on. Used to configure pins and initialize settings." },
      { term: "loop()", def: "A function that runs repeatedly forever after setup(). This is where your main program logic lives." },
      { term: "pinMode()", def: "Tells the Arduino whether a pin is an INPUT or OUTPUT. Must be called in setup() before using the pin." },
      { term: "HIGH / LOW", def: "HIGH = 5V (on), LOW = 0V (off). These are the two states of a digital pin." },
      { term: "Breadboard", def: "A reusable platform for building circuits without soldering. Holes are connected in rows internally." }
    ],
    components: [
      { name: "Arduino Uno/Nano", spec: "ATmega328P, 5V", qty: 1 },
      { name: "LED — Red", spec: "5mm diffused, 2V", qty: 1 },
      { name: "Resistor", spec: "220Ω, 1/4W", qty: 1 },
      { name: "Breadboard", spec: "Half-size, 400 tie points", qty: 1 },
      { name: "Jumper Wires", spec: "Male-to-male", qty: 3 },
      { name: "USB Cable", spec: "Type-A to Type-B/Mini", qty: 1 },
      { name: "PC / Laptop", spec: "Arduino IDE installed", qty: 1 }
    ],
    preInquiry: [
      "When you turn on a light switch at home, what do you think happens inside the wall to make the light glow?",
      "If you wanted to make a light blink on and off automatically, what instructions would you give to a robot?"
    ],
    hypothesisPrompt: "If I change the delay() value in the Arduino code, then the LED will ___",
    pinMapping: [
      { pin: "D13", connect: "LED Anode (long leg) via 220Ω resistor" },
      { pin: "GND", connect: "LED Cathode (short leg)" },
      { pin: "5V / USB", connect: "Board power supply" }
    ],
    procedure: [
      { step: "Hardware Setup", detail: "Place the Arduino on your breadboard. Connect the 220Ω resistor from pin D13 to a row on the breadboard. Connect the LED anode (long leg) to the other end of the resistor. Connect the LED cathode (short leg) to GND." },
      { step: "Connect USB", detail: "Connect the Arduino to your computer using the USB cable. The power LED on the board should light up." },
      { step: "Open Arduino IDE", detail: "Launch Arduino IDE. Go to Tools → Board → Arduino Uno (or Nano). Select the correct processor if needed." },
      { step: "Select Port", detail: "Go to Tools → Port and select the COM port that appears (e.g., COM3 on Windows, /dev/usbserial on Mac)." },
      { step: "Enter the Code", detail: "Open a new sketch. Delete any existing code. Type in the code from the CODE BLOCK section EXACTLY as written. Capitalization matters!" },
      { step: "Verify the Code", detail: "Click the Verify button (✓). If there are no errors, you will see 'Done compiling'. If errors appear, re-check your typing." },
      { step: "Upload to Arduino", detail: "Click the Upload button (→ arrow). Wait for 'Done uploading'. Your LED should start blinking!" },
      { step: "Observe & Record", detail: "Watch the LED blink. Use the Observation Sheet to record what you see. Time the on/off intervals with a stopwatch." }
    ],
    code: `// ═══════════════════════════════════════════
// SPARKBEE — Blinking an LED
// Kit: Arduino Based Makers KIT  │  Activity 30
// ═══════════════════════════════════════════

int ledPin = 13;    // LED on digital pin 13

void setup() {
  pinMode(ledPin, OUTPUT);  // Set pin as output
}

void loop() {
  digitalWrite(ledPin, HIGH);  // LED ON
  delay(1000);                 // Wait 1 second
  digitalWrite(ledPin, LOW);   // LED OFF
  delay(1000);                 // Wait 1 second
}`,
    observationTable: {
      headers: ["Trial", "LED State", "Expected Time (s)", "Measured Time (s)", "Notes"],
      rows: [
        ["1", "ON", "1.0", "", ""], ["2", "OFF", "1.0", "", ""],
        ["3", "ON", "1.0", "", ""], ["4", "OFF", "1.0", "", ""],
        ["5", "ON", "1.0", "", ""], ["6", "OFF", "1.0", "", ""]
      ]
    },
    modChallenge: { variable: "delay() for ON", before: "1000 ms (1 second)", after: "", totalBefore: "2 seconds", totalAfter: "" },
    analysisQs: [
      { label: "Cause and Effect (NGSS)", q: "Why does the LED turn ON when digitalWrite(ledPin, HIGH) is called? Explain what happens electrically." },
      { label: "Pattern Recognition", q: "Look at your observation table. Is the blink pattern perfectly consistent? Why?" },
      { label: "Mathematical Thinking", q: "If ON = 1000ms and OFF = 1000ms, calculate the total time for ONE complete blink cycle. How many cycles occur in 10 seconds?" },
      { label: "Systems Thinking (NEP)", q: "Name three real-world devices that use a blinking LED as a status indicator. What does the blink pattern communicate?" },
      { label: "Scientific Reasoning", q: "When you changed the delay value, did your results match your hypothesis? Why or why not?" }
    ],
    conclusionTemplate: "In this activity, I learned that an Arduino can control an LED by sending _______ signals through digital pin _______. The delay() function controls the _______ of each blink. My hypothesis was _______ (correct / incorrect) because _______.",
    selfAssessment: [
      "I can identify the LED, resistor, and Arduino pins on the breadboard",
      "I understand what setup() and loop() do",
      "I successfully uploaded code to the Arduino",
      "I can read and record data in the observation table",
      "I can explain what changes when the delay() value is modified",
      "I can connect this activity to a real-world application"
    ],
    extensions: [
      { level: "⭐", text: "Change the blink speed to 250ms ON and 250ms OFF. How does it look different?" },
      { level: "⭐⭐", text: "Create an SOS pattern in Morse code: 3 short blinks, 3 long blinks, 3 short blinks." },
      { level: "⭐⭐⭐", text: "Add a second LED on pin 12 and make them alternate — when one is ON, the other is OFF." },
      { level: "🌏", text: "Research how traffic light controllers use microcontrollers. How is this blink code similar?" },
      { level: "🇮🇳", text: "Indian railways use blinking lights at level crossings. Design a pattern for approaching train warning." }
    ],
    teacherAnswers: {
      q1: "HIGH sends 5V to pin 13 → current flows through the resistor → through the LED anode to cathode → to GND, causing the LED to emit light. When LOW is sent, 0V means no potential difference, so no current flows and the LED turns off.",
      q2: "Yes — microcontrollers are deterministic. They execute the exact same instructions in the same order every loop() cycle. The timing is controlled by a crystal oscillator, so delay(1000) is precisely 1 second each time.",
      q3: "1000ms ON + 1000ms OFF = 2000ms = 2 seconds per cycle. In 10 seconds: 10 ÷ 2 = 5 complete cycles.",
      q4: "Accept: WiFi router (connectivity status), phone charging indicator, car dashboard warning lights, server rack status LEDs, washing machine cycle indicator, etc.",
      q5: "Open-ended — guide students to compare their recorded timing data with their prediction objectively."
    },
    teacherNotes: "Common Issues: 1. LED not lighting: Check polarity — long leg to resistor, short leg to GND. 2. Upload error: Check board and port selection in Tools menu. 3. LED always on: Verify code has both HIGH and LOW with delays. 4. Dim LED: Resistor value too high, or LED inserted in wrong breadboard row.",
    rubric: [
      { criterion: "Circuit Understanding", e: "Cannot identify components", d: "Identifies LED and resistor with help", p: "Correctly identifies all components and connections", a: "Explains current path and Ohm's Law" },
      { criterion: "Code Comprehension", e: "Copies code without understanding", d: "Knows setup() vs loop() difference", p: "Explains pinMode, digitalWrite, delay", a: "Modifies and extends code independently" },
      { criterion: "Data Recording", e: "No observations recorded", d: "Records data with prompting", p: "Accurate data in all table cells", a: "Adds notes, spots anomalies, calculates derived values" },
      { criterion: "Scientific Reasoning", e: "One-word answers", d: "Describes what happened", p: "Links cause to effect with evidence", a: "Connects to real-world systems, proposes improvements" },
      { criterion: "Reflection", e: "Not completed", d: "Completed without detail", p: "Accurate self-assessment, identifies growth area", a: "Honest, detailed, proposes next steps independently" }
    ]
  },
  {
    id: 33, name: "Driving RGB LED", grade: "5–8", duration: "60 min", level: "Intermediate",
    concept: "PWM colour mixing, RGB colour space, analogWrite()",
    ib: "MYP: Criterion B&C — Create", ngss: "PS4.B Radiation — Patterns", nep: "NEP-STEAM: Colour — STEAM",
    outcomes: [
      { fw: "IB MYP — B&C", text: "Design and create custom colour outputs by controlling PWM duty cycle across three LED channels." },
      { fw: "NGSS — PS4.B", text: "Understand how mixing three primary light colours produces a wide spectrum; connect to electromagnetic radiation." },
      { fw: "NEP 2020", text: "Apply STEAM integration — combine art (colour theory) with technology (PWM) and mathematics (0–255 range mapping)." }
    ],
    context: "Every pixel on your phone screen is made of three tiny LEDs — red, green, and blue. By adjusting the brightness of each, your screen creates 16.7 million colours. Stage lighting, LED strips in homes, and even the LED traffic signals in smart cities use the same RGB principle. India's ₹20,000 crore LED market is one of the fastest growing in the world. Today you learn the exact science behind every colour you see on screen.",
    vocabulary: [
      { term: "RGB", def: "Red-Green-Blue — a colour model where any colour is created by mixing these three primaries at different intensities." },
      { term: "PWM", def: "Pulse Width Modulation — a technique that simulates analog output by rapidly switching a pin ON/OFF. The ratio of ON time to total time = duty cycle." },
      { term: "analogWrite()", def: "Arduino function that outputs a PWM signal. Values range from 0 (always OFF) to 255 (always ON)." },
      { term: "Duty Cycle", def: "The percentage of time the signal is HIGH in one PWM cycle. 50% duty = half brightness." },
      { term: "Common Cathode", def: "RGB LED type where all three LEDs share the same ground (cathode) pin. Brightness controlled via anode pins." },
      { term: "Colour Mixing", def: "Additive mixing: Red + Green = Yellow, Red + Blue = Magenta, Green + Blue = Cyan, All = White." }
    ],
    components: [
      { name: "Arduino Uno/Nano", spec: "ATmega328P, 5V", qty: 1 },
      { name: "RGB LED", spec: "Common cathode, 5mm", qty: 1 },
      { name: "Resistor", spec: "220Ω, 1/4W", qty: 3 },
      { name: "Breadboard", spec: "Half-size", qty: 1 },
      { name: "Jumper Wires", spec: "Male-to-male", qty: 6 },
      { name: "USB Cable", spec: "Type-A to Type-B/Mini", qty: 1 },
      { name: "PC / Laptop", spec: "Arduino IDE installed", qty: 1 }
    ],
    preInquiry: [
      "How does your phone screen create millions of different colours using only tiny LEDs?",
      "If you mix red paint and green paint, you get brown. But if you mix red light and green light, what colour do you think you get?"
    ],
    hypothesisPrompt: "If I change the analogWrite() values for Red, Green, and Blue, then the LED colour will ___",
    pinMapping: [
      { pin: "D9 (PWM)", connect: "RED leg of RGB LED (via 220Ω)" },
      { pin: "D10 (PWM)", connect: "GREEN leg of RGB LED (via 220Ω)" },
      { pin: "D11 (PWM)", connect: "BLUE leg of RGB LED (via 220Ω)" },
      { pin: "GND", connect: "Common Cathode (longest leg)" }
    ],
    procedure: [
      { step: "Identify RGB LED Pins", detail: "The RGB LED has 4 legs. The longest leg is the common cathode (GND). The other three are Red, Green, Blue — identify using the datasheet or by testing." },
      { step: "Build Circuit", detail: "Connect each colour leg through a 220Ω resistor to PWM pins D9, D10, D11. Connect the cathode to GND." },
      { step: "Connect USB & Open IDE", detail: "Connect Arduino to computer. Open Arduino IDE. Select correct board and port." },
      { step: "Enter the Code", detail: "Type the code from the CODE BLOCK exactly. Note: analogWrite() is used instead of digitalWrite()." },
      { step: "Upload & Observe", detail: "Upload the code. Watch the RGB LED cycle through colours: Red → Green → Blue → Purple → Yellow → Cyan → White." },
      { step: "Experiment", detail: "Modify the RGB values in the code to create your own custom colours. Record each combination in the observation table." }
    ],
    code: `// ═══════════════════════════════════════════
// SPARKBEE — Driving RGB LED
// Kit: Arduino Based Makers KIT  │  Activity 33
// ═══════════════════════════════════════════

int redPin   = 9;    // RED on PWM pin 9
int greenPin = 10;   // GREEN on PWM pin 10
int bluePin  = 11;   // BLUE on PWM pin 11

void setup() {
  pinMode(redPin, OUTPUT);
  pinMode(greenPin, OUTPUT);
  pinMode(bluePin, OUTPUT);
}

void setColour(int r, int g, int b) {
  analogWrite(redPin, r);
  analogWrite(greenPin, g);
  analogWrite(bluePin, b);
}

void loop() {
  setColour(255, 0, 0);     // Red
  delay(1000);
  setColour(0, 255, 0);     // Green
  delay(1000);
  setColour(0, 0, 255);     // Blue
  delay(1000);
  setColour(255, 255, 0);   // Yellow
  delay(1000);
  setColour(0, 255, 255);   // Cyan
  delay(1000);
  setColour(255, 0, 255);   // Magenta
  delay(1000);
  setColour(255, 255, 255); // White
  delay(1000);
  setColour(0, 0, 0);       // OFF
  delay(1000);
}`,
    observationTable: {
      headers: ["Trial", "R Value", "G Value", "B Value", "Observed Colour", "Notes"],
      rows: [
        ["1", "255", "0", "0", "", ""], ["2", "0", "255", "0", "", ""],
        ["3", "0", "0", "255", "", ""], ["4", "255", "255", "0", "", ""],
        ["5", "0", "255", "255", "", ""], ["6", "255", "0", "255", "", ""],
        ["7", "255", "255", "255", "", ""], ["8", "128", "0", "128", "", ""]
      ]
    },
    modChallenge: { variable: "Red value in setColour()", before: "255 (full brightness)", after: "", totalBefore: "8 colour cycle", totalAfter: "" },
    analysisQs: [
      { label: "Cause and Effect", q: "Why does analogWrite(pin, 128) produce dimmer light than analogWrite(pin, 255)? Explain in terms of PWM duty cycle." },
      { label: "Pattern Recognition", q: "What pattern do you notice when two colour channels are set to 255 and one to 0? What colours result?" },
      { label: "Mathematical Thinking", q: "If each colour channel has 256 possible values (0–255), how many unique colours can this RGB LED display? Show your working." },
      { label: "STEAM Connection", q: "Artists use colour wheels. How does the additive colour mixing in LEDs differ from subtractive mixing in paint? Why does Red + Green = Yellow in light but Brown in paint?" },
      { label: "Scientific Reasoning", q: "When you changed the RGB values, did the colours match what you predicted? What surprised you?" }
    ],
    conclusionTemplate: "In this activity, I learned that an RGB LED contains _______ separate LEDs controlled by _______ signals. The analogWrite() function accepts values from _______ to _______, controlling brightness via _______. My hypothesis was _______ because _______.",
    selfAssessment: [
      "I can identify the four legs of an RGB LED and their functions",
      "I understand the difference between digitalWrite() and analogWrite()",
      "I can predict what colour will result from a given R, G, B combination",
      "I successfully created at least 3 custom colours",
      "I can explain what PWM duty cycle means",
      "I can connect RGB LEDs to real-world applications (screens, lighting)"
    ],
    extensions: [
      { level: "⭐", text: "Create a slow colour fade from Red to Blue using a for-loop to increment/decrement values." },
      { level: "⭐⭐", text: "Use a potentiometer on A0 to control the Red channel brightness in real-time." },
      { level: "⭐⭐⭐", text: "Program a mood lamp that cycles through the rainbow smoothly using sine wave functions." },
      { level: "🌏", text: "Research how Philips Hue smart bulbs use RGB mixing. How many LEDs are inside one bulb?" },
      { level: "🇮🇳", text: "India's Diwali lighting industry is worth ₹6,000 crore. Design an RGB pattern that represents the Indian tricolour." }
    ],
    teacherAnswers: {
      q1: "analogWrite(128) produces a 50% duty cycle — the pin is HIGH for half the time and LOW for half. The LED flickers so fast (490Hz) that our eyes perceive it as half brightness. 255 = 100% duty = full brightness.",
      q2: "When two channels are at 255 and one at 0: R+G = Yellow, R+B = Magenta, G+B = Cyan. This follows additive colour mixing rules.",
      q3: "256 × 256 × 256 = 16,777,216 possible colours (including black/off at 0,0,0).",
      q4: "Additive mixing (light): primaries are R,G,B; mixing adds light energy, so all three = white. Subtractive mixing (paint): primaries are C,M,Y; mixing absorbs more wavelengths, so all three = near-black.",
      q5: "Open-ended. Common surprise: students expect R+G to make brown (paint experience), but get yellow."
    },
    teacherNotes: "Common Issues: 1. Wrong LED type — common anode RGB LEDs need inverted logic (255=OFF, 0=ON). 2. Colours look wrong — check resistor on each leg, one may be missing. 3. Only one colour works — verify all three PWM pins are correctly connected. 4. LED very dim — ensure using PWM-capable pins (marked with ~).",
    rubric: [
      { criterion: "Circuit Understanding", e: "Cannot identify RGB legs", d: "Identifies legs with help", p: "Connects all pins correctly, explains cathode/anode", a: "Explains PWM frequency, duty cycle, and current limiting" },
      { criterion: "Code Comprehension", e: "Copies without understanding", d: "Knows analogWrite range", p: "Explains setColour function and PWM", a: "Writes custom colour sequences independently" },
      { criterion: "Data Recording", e: "Incomplete table", d: "Records with prompting", p: "All colours recorded accurately", a: "Adds custom colours, notes unexpected results" },
      { criterion: "Scientific Reasoning", e: "One-word answers", d: "Describes colours seen", p: "Explains additive mixing with evidence", a: "Compares additive vs subtractive, proposes applications" },
      { criterion: "Reflection", e: "Not completed", d: "Basic completion", p: "Accurate, identifies STEAM connection", a: "Proposes creative extensions, connects to industry" }
    ]
  },
  {
    id: 36, name: "Building Automatic Night Lamp", grade: "6–8", duration: "75 min", level: "Intermediate",
    concept: "LDR + transistor/relay + LED: full autonomous sensor-driven system",
    ib: "MYP: Criterion D — Evaluate", ngss: "ETS1.B&C Design — Systems", nep: "NEP-CT4: Build — Autonomy",
    outcomes: [
      { fw: "IB MYP — D", text: "Evaluate an autonomous system that responds to environmental input without human intervention; test and optimize threshold values." },
      { fw: "NGSS — ETS1", text: "Design a system that senses light levels and automatically controls an output; optimize the threshold for real conditions." },
      { fw: "NEP 2020", text: "Build a sensor-driven automation system relevant to Indian daily life; develop practical electronics skills for smart home applications." }
    ],
    context: "India experiences frequent power fluctuations and many rural areas lack reliable street lighting. An automatic night lamp that turns on at dusk and off at dawn requires no human intervention and saves energy. This is the exact principle behind solar-powered street lights being deployed across Smart Cities Mission projects in India. Countries like Japan and South Korea have had automatic street lighting since the 1990s. Today you build the brain of a smart lamp.",
    vocabulary: [
      { term: "LDR", def: "Light Dependent Resistor — resistance decreases when light intensity increases. In darkness, resistance can be >1MΩ; in bright light, <1kΩ." },
      { term: "Threshold", def: "A boundary value that triggers a decision. If sensor reading < threshold → do action A; else → do action B." },
      { term: "analogRead()", def: "Reads voltage on an analog pin and converts it to a value between 0 (0V) and 1023 (5V)." },
      { term: "Conditional", def: "An if/else statement that makes the program choose between two paths based on a condition." },
      { term: "Serial Monitor", def: "A tool in Arduino IDE that displays data sent from the Arduino via Serial.println(). Used for debugging and data logging." },
      { term: "Autonomous System", def: "A system that operates independently based on sensor input, without requiring human commands." }
    ],
    components: [
      { name: "Arduino Uno/Nano", spec: "ATmega328P, 5V", qty: 1 },
      { name: "LDR", spec: "5mm, GL5528", qty: 1 },
      { name: "LED — White", spec: "5mm diffused, high brightness", qty: 1 },
      { name: "Resistor", spec: "10kΩ (for LDR divider)", qty: 1 },
      { name: "Resistor", spec: "220Ω (for LED)", qty: 1 },
      { name: "Breadboard", spec: "Half-size", qty: 1 },
      { name: "Jumper Wires", spec: "Male-to-male", qty: 6 },
      { name: "USB Cable", spec: "Type-A to Type-B", qty: 1 },
      { name: "PC / Laptop", spec: "Arduino IDE installed", qty: 1 }
    ],
    preInquiry: [
      "Street lights turn on automatically at night. How do you think they 'know' it's dark outside?",
      "If you covered a solar panel with your hand, what do you think would happen to the voltage it produces?"
    ],
    hypothesisPrompt: "If I change the threshold value in the code, then the lamp will turn on at a _______ level of darkness because ___",
    pinMapping: [
      { pin: "A0", connect: "LDR voltage divider (LDR + 10kΩ to GND)" },
      { pin: "D7", connect: "White LED (via 220Ω resistor)" },
      { pin: "5V", connect: "LDR top connection" },
      { pin: "GND", connect: "10kΩ resistor bottom + LED cathode" }
    ],
    procedure: [
      { step: "Build LDR Voltage Divider", detail: "Connect LDR between 5V and A0. Connect 10kΩ resistor between A0 and GND. This creates a voltage divider where A0 voltage changes with light." },
      { step: "Connect LED Output", detail: "Connect LED through 220Ω resistor from pin D7 to GND. This is your 'night lamp'." },
      { step: "Upload Initial Code", detail: "First upload the code WITHOUT the if/else — just Serial.println(analogRead(A0)). Open Serial Monitor. Note the reading in light and dark." },
      { step: "Determine Threshold", detail: "Cover the LDR with your hand. Note the analog reading. Uncover it. The threshold should be between these two values." },
      { step: "Upload Full Code", detail: "Now upload the complete code with if/else logic and your chosen threshold value." },
      { step: "Test Autonomous Operation", detail: "Cover and uncover the LDR. The LED should turn ON in darkness and OFF in light — automatically, without pressing anything." },
      { step: "Optimize", detail: "Adjust the threshold value to find the 'sweet spot' where the lamp responds at realistic dusk/dawn light levels." },
      { step: "Record Data", detail: "Fill in the observation table with LDR values at different light conditions and whether the LED responds correctly." }
    ],
    code: `// ═══════════════════════════════════════════
// SPARKBEE — Automatic Night Lamp
// Kit: Arduino Based Makers KIT  │  Activity 36
// ═══════════════════════════════════════════

int ldrPin = A0;       // LDR on analog pin A0
int ledPin = 7;        // LED on digital pin 7
int threshold = 300;   // Light threshold value

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(9600);   // Start Serial Monitor
}

void loop() {
  int lightValue = analogRead(ldrPin);
  Serial.print("Light: ");
  Serial.println(lightValue);

  if (lightValue < threshold) {
    // Dark — turn lamp ON
    digitalWrite(ledPin, HIGH);
    Serial.println(">> LAMP ON");
  } else {
    // Bright — turn lamp OFF
    digitalWrite(ledPin, LOW);
    Serial.println(">> LAMP OFF");
  }
  delay(200);  // Read every 200ms
}`,
    observationTable: {
      headers: ["Condition", "LDR Reading", "Expected LED", "Actual LED", "Notes"],
      rows: [
        ["Bright room light", "", "OFF", "", ""],
        ["Hand covering LDR", "", "ON", "", ""],
        ["Dim light (partial cover)", "", "", "", ""],
        ["Phone flashlight on LDR", "", "OFF", "", ""],
        ["Under desk (shadow)", "", "", "", ""],
        ["Threshold = 300 test", "", "", "", ""]
      ]
    },
    modChallenge: { variable: "threshold value", before: "300", after: "", totalBefore: "Turns on in moderate dark", totalAfter: "" },
    analysisQs: [
      { label: "Cause and Effect", q: "Explain the complete chain: light hits LDR → resistance changes → voltage at A0 changes → analogRead() returns value → if/else decides → LED responds. Trace each step." },
      { label: "Pattern Recognition", q: "Plot your LDR readings for each condition. Is there a clear boundary between 'dark enough for lamp ON' and 'bright enough for lamp OFF'?" },
      { label: "Mathematical Thinking", q: "If the LDR reads 150 in darkness and 800 in bright light, and your threshold is 300, what percentage of the total range triggers the lamp ON?" },
      { label: "Engineering Design (NEP)", q: "This night lamp has a problem: if light flickers near the threshold, the LED will rapidly switch on/off. How would you solve this? (Hint: research 'hysteresis')." },
      { label: "Scientific Reasoning", q: "Compare your chosen threshold with a classmate's. Why might different thresholds work better in different rooms or cities?" }
    ],
    conclusionTemplate: "In this activity, I built an autonomous system where a _______ sensor detects _______ levels and an if/else statement controls the _______. The threshold of _______ means the lamp turns on when the reading is _______ than this value. My hypothesis was _______ because _______.",
    selfAssessment: [
      "I can build a voltage divider circuit with an LDR",
      "I understand how analogRead() converts voltage to a 0–1023 value",
      "I can use Serial Monitor to read sensor data",
      "I can write an if/else conditional statement",
      "I can choose and optimize a threshold value",
      "I can explain how automatic street lights work"
    ],
    extensions: [
      { level: "⭐", text: "Add a second LED that turns on at a different (darker) threshold — a two-stage brightness system." },
      { level: "⭐⭐", text: "Add a 3-second delay before turning OFF so brief shadows don't trigger rapid switching." },
      { level: "⭐⭐⭐", text: "Add a potentiometer to adjust the threshold in real-time without changing code." },
      { level: "🌏", text: "Research how solar-powered street lights work in rural Africa. What sensor do they use?" },
      { level: "🇮🇳", text: "India's Smart Cities Mission deploys thousands of automatic street lights. Calculate energy saved if 1000 lights turn off 1 hour earlier each day." }
    ],
    teacherAnswers: {
      q1: "Light ↓ → LDR resistance ↑ → voltage at A0 ↓ (more voltage drops across LDR) → analogRead returns lower value → value < threshold → if condition TRUE → digitalWrite HIGH → LED ON.",
      q2: "Students should see a clear gap between 'covered' readings (100–300) and 'uncovered' readings (600–900). The threshold sits in this gap.",
      q3: "Range = 800 - 150 = 650. Lamp ON range = 300 - 150 = 150. Percentage = 150/650 × 100 = 23.1%.",
      q4: "Hysteresis: use two thresholds — turn ON below 280, turn OFF above 320. This creates a dead zone that prevents flickering.",
      q5: "Different rooms have different ambient light levels. A threshold of 300 might work in a well-lit classroom but be too sensitive in a dim corridor."
    },
    teacherNotes: "Common Issues: 1. LDR reads 0 or 1023 constantly — voltage divider wired wrong, check LDR/resistor positions. 2. LED always ON — threshold too high, check Serial Monitor values. 3. Readings unstable — add delay(200), ensure firm connections. 4. Opposite behaviour — swap LDR and resistor positions in voltage divider.",
    rubric: [
      { criterion: "Circuit Understanding", e: "Cannot build voltage divider", d: "Builds with help", p: "Builds independently, explains LDR behaviour", a: "Explains voltage divider math and hysteresis" },
      { criterion: "Code Comprehension", e: "Cannot modify threshold", d: "Changes threshold with guidance", p: "Explains if/else and analogRead fully", a: "Adds hysteresis or multi-threshold logic" },
      { criterion: "Data Recording", e: "Incomplete data", d: "Basic readings recorded", p: "All conditions tested and recorded", a: "Plots data, identifies boundary zone" },
      { criterion: "Scientific Reasoning", e: "Cannot explain chain", d: "Explains partially", p: "Traces full sensor→decision→output chain", a: "Identifies flicker problem and proposes solution" },
      { criterion: "Reflection", e: "Not completed", d: "Basic completion", p: "Connects to street lighting", a: "Calculates energy savings, proposes improvements" }
    ]
  },
  {
    id: 38, name: "Controlling a Motor with Motor Driver", grade: "7–9", duration: "75 min", level: "Advanced",
    concept: "L298N H-bridge, PWM speed control, direction reversal",
    ib: "MYP: Criterion C — Create", ngss: "ETS1.B Develop — Systems", nep: "NEP-CT4: Drive — Robotics Base",
    outcomes: [
      { fw: "IB MYP — C", text: "Create a motor control system using an H-bridge driver; demonstrate forward, reverse, and variable speed control." },
      { fw: "NGSS — ETS1.B", text: "Develop a solution that converts electrical energy to mechanical motion with controllable direction and speed." },
      { fw: "NEP 2020", text: "Build the foundational robotics skill of motor control; understand how every wheeled robot, conveyor belt, and automated gate works." }
    ],
    context: "Every robot, electric vehicle, conveyor belt, and automated factory machine uses motor drivers. India's robotics market is projected to reach $1.6 billion by 2028. The L298N is the most widely used motor driver IC in education and prototyping worldwide. Understanding H-bridge motor control is the gateway to all of robotics. Tesla, Tata Motors, and Mahindra Electric all use H-bridge controllers in their electric vehicles — just at much higher power levels.",
    vocabulary: [
      { term: "DC Motor", def: "Direct Current motor — converts electrical energy to rotational mechanical energy. Speed proportional to voltage, direction depends on polarity." },
      { term: "H-Bridge", def: "A circuit arrangement of 4 switches (transistors) that can reverse the direction of current flow through a motor. Shaped like the letter H." },
      { term: "L298N", def: "A dual H-bridge motor driver IC. Can control two DC motors independently. Handles up to 2A per channel at 5–35V." },
      { term: "Enable Pin (EN)", def: "Controls motor speed via PWM. HIGH = motor runs at IN1/IN2 direction. PWM value controls speed (0–255)." },
      { term: "IN1 / IN2", def: "Direction control pins. IN1=HIGH, IN2=LOW = Forward. IN1=LOW, IN2=HIGH = Reverse. Both LOW = Stop." },
      { term: "Back-EMF", def: "When a motor spins, it generates voltage in the opposite direction. The L298N has built-in protection diodes for this." }
    ],
    components: [
      { name: "Arduino Uno/Nano", spec: "ATmega328P, 5V", qty: 1 },
      { name: "L298N Motor Driver", spec: "Dual H-bridge, 5–35V", qty: 1 },
      { name: "DC Motor", spec: "3–6V, with wheel", qty: 1 },
      { name: "Battery Pack", spec: "4×AA (6V) or 9V", qty: 1 },
      { name: "Jumper Wires", spec: "Male-to-female", qty: 8 },
      { name: "USB Cable", spec: "Type-A to Type-B", qty: 1 },
      { name: "PC / Laptop", spec: "Arduino IDE installed", qty: 1 }
    ],
    preInquiry: [
      "Why can't you just connect a motor directly to an Arduino pin? What might happen?",
      "How does an electric car reverse? The motor must spin the other way — how?"
    ],
    hypothesisPrompt: "If I change the analogWrite() value on the enable pin, then the motor speed will ___",
    pinMapping: [
      { pin: "D9 (PWM)", connect: "L298N ENA (Enable A — speed control)" },
      { pin: "D8", connect: "L298N IN1 (direction control)" },
      { pin: "D7", connect: "L298N IN2 (direction control)" },
      { pin: "GND", connect: "L298N GND + Battery GND" },
      { pin: "5V", connect: "L298N 5V logic supply" }
    ],
    procedure: [
      { step: "Understand L298N Pins", detail: "Identify: Motor A terminals (OUT1, OUT2), Enable A (ENA), Input 1 (IN1), Input 2 (IN2), 12V power input, GND, and 5V output." },
      { step: "Connect Motor", detail: "Connect DC motor wires to OUT1 and OUT2 on the L298N." },
      { step: "Connect Power", detail: "Connect battery pack: positive to L298N 12V input, negative to GND. Connect L298N GND to Arduino GND." },
      { step: "Connect Control Wires", detail: "Connect Arduino D9→ENA, D8→IN1, D7→IN2. These three wires give full speed + direction control." },
      { step: "Upload Code", detail: "Type and upload the code. The motor should run forward for 2 seconds, stop, reverse for 2 seconds, stop, and repeat." },
      { step: "Test Speed Control", detail: "Modify the analogWrite(enA, value) — try 100, 150, 200, 255. Observe speed changes." },
      { step: "Record Observations", detail: "Measure motor behaviour at each speed setting. Note direction, approximate speed, and any vibration or noise." }
    ],
    code: `// ═══════════════════════════════════════════
// SPARKBEE — Motor with Motor Driver
// Kit: Arduino Based Makers KIT  │  Activity 38
// ═══════════════════════════════════════════

int enA = 9;    // Enable pin (PWM speed)
int in1 = 8;    // Direction pin 1
int in2 = 7;    // Direction pin 2

void setup() {
  pinMode(enA, OUTPUT);
  pinMode(in1, OUTPUT);
  pinMode(in2, OUTPUT);
  Serial.begin(9600);
}

void forward(int speed) {
  digitalWrite(in1, HIGH);
  digitalWrite(in2, LOW);
  analogWrite(enA, speed);
  Serial.print("Forward at speed: ");
  Serial.println(speed);
}

void reverse(int speed) {
  digitalWrite(in1, LOW);
  digitalWrite(in2, HIGH);
  analogWrite(enA, speed);
  Serial.print("Reverse at speed: ");
  Serial.println(speed);
}

void stopMotor() {
  digitalWrite(in1, LOW);
  digitalWrite(in2, LOW);
  analogWrite(enA, 0);
  Serial.println("Stopped");
}

void loop() {
  forward(200);     // Forward at ~78% speed
  delay(2000);
  stopMotor();
  delay(1000);
  reverse(200);     // Reverse at ~78% speed
  delay(2000);
  stopMotor();
  delay(1000);
}`,
    observationTable: {
      headers: ["Speed Value", "Direction", "Motor Behaviour", "Noise Level", "Notes"],
      rows: [
        ["100", "Forward", "", "", ""], ["150", "Forward", "", "", ""],
        ["200", "Forward", "", "", ""], ["255", "Forward", "", "", ""],
        ["200", "Reverse", "", "", ""], ["0", "Stop", "", "", ""]
      ]
    },
    modChallenge: { variable: "Speed value in forward()", before: "200 (~78% speed)", after: "", totalBefore: "Moderate speed", totalAfter: "" },
    analysisQs: [
      { label: "Cause and Effect", q: "Explain why you cannot connect a motor directly to an Arduino digital pin. What is the role of the L298N as an intermediary?" },
      { label: "Pattern Recognition", q: "At what minimum speed value does the motor actually start spinning? Why doesn't it spin at very low values like 50?" },
      { label: "Mathematical Thinking", q: "If analogWrite(enA, 200) gives 78% duty cycle, calculate: what voltage is effectively reaching the motor from a 6V battery?" },
      { label: "Engineering Design", q: "A conveyor belt needs to speed up when boxes are detected and slow down when empty. How would you modify this code with a sensor?" },
      { label: "Scientific Reasoning", q: "Why does the motor continue spinning briefly after stopMotor() is called? What physical principle explains this?" }
    ],
    conclusionTemplate: "In this activity, I learned that a motor driver like the L298N acts as a _______ between the Arduino and the motor. Direction is controlled by _______ pins, and speed is controlled by _______ on the enable pin. My hypothesis was _______ because _______.",
    selfAssessment: [
      "I can identify all pins on the L298N motor driver",
      "I understand how IN1/IN2 control motor direction",
      "I can use analogWrite on the enable pin to control speed",
      "I can wire a motor circuit with separate power supply",
      "I can explain why a motor driver is needed",
      "I can connect this to real-world robotics applications"
    ],
    extensions: [
      { level: "⭐", text: "Add a button that toggles between forward and reverse each time it's pressed." },
      { level: "⭐⭐", text: "Use a potentiometer to control motor speed in real-time." },
      { level: "⭐⭐⭐", text: "Connect TWO motors (using both channels) and program differential steering (turn left/right)." },
      { level: "🌏", text: "Research how Tesla's motor controller works. How is it similar to the L298N concept?" },
      { level: "🇮🇳", text: "Indian Railways is electrifying 100% of its network by 2030. How do electric locomotives control motor speed and direction?" }
    ],
    teacherAnswers: {
      q1: "Arduino pins output max 40mA. DC motors draw 200mA–1A. Connecting directly would burn the Arduino pin. The L298N amplifies the signal — Arduino sends small control signals, L298N switches high-current battery power to the motor.",
      q2: "Typically around 80–120. Below this, the PWM duty cycle is too low to overcome the motor's starting friction and back-EMF. This is called the 'dead zone'.",
      q3: "200/255 × 100 = 78.4% duty cycle. Effective voltage = 78.4% × 6V = 4.7V reaching the motor.",
      q4: "Add an IR/ultrasonic sensor. if (boxDetected) forward(255); else forward(100); — sensor input drives speed decision.",
      q5: "Inertia — the spinning motor has rotational kinetic energy (½Iω²) that takes time to dissipate through friction. This is Newton's First Law applied to rotation."
    },
    teacherNotes: "Common Issues: 1. Motor doesn't spin — check ENA jumper is removed (use PWM instead of onboard jumper). 2. Motor spins one direction only — verify both IN1 and IN2 connections. 3. Arduino resets when motor starts — need separate power supply for motor, NOT from Arduino 5V. 4. Motor vibrates but doesn't spin — speed value too low, increase above 100.",
    rubric: [
      { criterion: "Circuit Understanding", e: "Cannot identify L298N pins", d: "Connects with guidance", p: "Wires independently, explains H-bridge concept", a: "Explains back-EMF protection and power separation" },
      { criterion: "Code Comprehension", e: "Cannot modify speed", d: "Changes speed values", p: "Explains functions and PWM speed control", a: "Adds sensor-based speed control independently" },
      { criterion: "Data Recording", e: "Incomplete", d: "Basic speed tests", p: "All speeds tested, dead zone identified", a: "Graphs speed vs PWM value, identifies non-linear region" },
      { criterion: "Scientific Reasoning", e: "Cannot explain driver need", d: "Knows driver amplifies signal", p: "Explains current limits and H-bridge switching", a: "Connects to EV motor control and industrial applications" },
      { criterion: "Reflection", e: "Not completed", d: "Basic completion", p: "Identifies real-world connection", a: "Proposes sensor-driven automation design" }
    ]
  },
  {
    id: 40, name: "Obstacle Avoider Robot", grade: "7–10", duration: "90 min", level: "Advanced",
    concept: "Ultrasonic HC-SR04, distance logic, autonomous navigation",
    ib: "MYP: Criterion D — Evaluate", ngss: "ETS1.C Optimize — Systems", nep: "NEP-CT5: Sense — Robotics",
    outcomes: [
      { fw: "IB MYP — D", text: "Evaluate an autonomous robot system against design criteria; test obstacle detection at various distances and optimize response logic." },
      { fw: "NGSS — ETS1.C", text: "Optimize a designed system through iterative testing; modify distance thresholds and turning behaviour for reliable navigation." },
      { fw: "NEP 2020", text: "Build a fully autonomous robot that senses and responds to its environment; integrate sensors, motors, and decision logic into a complete system." }
    ],
    context: "Autonomous navigation is the foundation of self-driving cars (Tesla, Waymo), warehouse robots (Amazon), Mars rovers (NASA), and drone delivery systems. India's Wipro and TCS are investing heavily in industrial autonomous robots. The ultrasonic sensor you'll use today works exactly like the parking sensors in your car — sending sound waves and measuring the echo. This is the same principle as SONAR used by submarines and bats.",
    vocabulary: [
      { term: "Ultrasonic Sensor", def: "HC-SR04 — emits 40kHz sound pulses and measures the time for the echo to return. Range: 2cm–400cm." },
      { term: "TRIG Pin", def: "Trigger — send a 10μs HIGH pulse to start an ultrasonic measurement." },
      { term: "ECHO Pin", def: "Returns a HIGH pulse whose duration equals the round-trip time of the sound wave." },
      { term: "pulseIn()", def: "Arduino function that measures the duration of a HIGH pulse on a pin, in microseconds." },
      { term: "Distance Formula", def: "Distance = (duration × 0.034) / 2. Sound speed ≈ 340m/s = 0.034cm/μs. Divide by 2 for one-way distance." },
      { term: "Differential Steering", def: "Turning a robot by spinning its two wheels at different speeds or directions — one forward, one backward = turn in place." }
    ],
    components: [
      { name: "Arduino Uno/Nano", spec: "ATmega328P, 5V", qty: 1 },
      { name: "HC-SR04 Ultrasonic Sensor", spec: "5V, 2–400cm range", qty: 1 },
      { name: "L298N Motor Driver", spec: "Dual H-bridge", qty: 1 },
      { name: "DC Motor", spec: "3–6V, with wheels", qty: 2 },
      { name: "Robot Chassis", spec: "2WD platform with caster", qty: 1 },
      { name: "Battery Pack", spec: "4×AA (6V)", qty: 1 },
      { name: "Jumper Wires", spec: "Male-to-female", qty: 12 },
      { name: "USB Cable", spec: "Type-A to Type-B", qty: 1 },
      { name: "PC / Laptop", spec: "Arduino IDE installed", qty: 1 }
    ],
    preInquiry: [
      "How does your car know there's an obstacle behind it when you're reversing? What sound does it make?",
      "If a bat flies in complete darkness, how does it avoid hitting walls?"
    ],
    hypothesisPrompt: "If I change the distance threshold from 20cm to 10cm, then the robot will ___",
    pinMapping: [
      { pin: "D10", connect: "HC-SR04 TRIG pin" },
      { pin: "D11", connect: "HC-SR04 ECHO pin" },
      { pin: "D5 (PWM)", connect: "L298N ENA (Motor A speed)" },
      { pin: "D6 (PWM)", connect: "L298N ENB (Motor B speed)" },
      { pin: "D2", connect: "L298N IN1 (Motor A direction)" },
      { pin: "D3", connect: "L298N IN2 (Motor A direction)" },
      { pin: "D4", connect: "L298N IN3 (Motor B direction)" },
      { pin: "D7", connect: "L298N IN4 (Motor B direction)" },
      { pin: "5V", connect: "HC-SR04 VCC" },
      { pin: "GND", connect: "HC-SR04 GND + L298N GND + Battery GND" }
    ],
    procedure: [
      { step: "Assemble Robot Chassis", detail: "Mount the two DC motors on the chassis. Attach wheels. Mount caster wheel at the front (or back)." },
      { step: "Mount Electronics", detail: "Secure Arduino, L298N, and battery pack on the chassis using double-sided tape or standoffs." },
      { step: "Wire Motors to L298N", detail: "Connect Motor A to OUT1/OUT2. Connect Motor B to OUT3/OUT4." },
      { step: "Wire L298N to Arduino", detail: "Connect ENA→D5, IN1→D2, IN2→D3, ENB→D6, IN3→D4, IN4→D7. Connect power and GND." },
      { step: "Mount & Wire Ultrasonic Sensor", detail: "Mount HC-SR04 at the front of the robot, facing forward. Connect TRIG→D10, ECHO→D11, VCC→5V, GND→GND." },
      { step: "Upload & Test Sensor First", detail: "Upload just the getDistance() function and Serial output. Verify sensor reads distances correctly before adding motor code." },
      { step: "Upload Full Code", detail: "Upload the complete obstacle avoidance code. Place robot on the floor and test." },
      { step: "Optimize & Record", detail: "Test with obstacles at various distances. Adjust threshold and turning duration for best performance." }
    ],
    code: `// ═══════════════════════════════════════════
// SPARKBEE — Obstacle Avoider Robot
// Kit: Arduino Based Makers KIT  │  Activity 40
// ═══════════════════════════════════════════

// Ultrasonic sensor pins
int trigPin = 10;
int echoPin = 11;

// Motor A pins
int enA = 5;
int in1 = 2;
int in2 = 3;

// Motor B pins
int enB = 6;
int in3 = 4;
int in4 = 7;

int threshold = 20;  // cm — stop if closer

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(enA, OUTPUT);
  pinMode(in1, OUTPUT);
  pinMode(in2, OUTPUT);
  pinMode(enB, OUTPUT);
  pinMode(in3, OUTPUT);
  pinMode(in4, OUTPUT);
  Serial.begin(9600);
}

long getDistance() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  long duration = pulseIn(echoPin, HIGH);
  return duration * 0.034 / 2;
}

void moveForward(int speed) {
  digitalWrite(in1, HIGH); digitalWrite(in2, LOW);
  digitalWrite(in3, HIGH); digitalWrite(in4, LOW);
  analogWrite(enA, speed);
  analogWrite(enB, speed);
}

void turnRight(int speed) {
  digitalWrite(in1, HIGH); digitalWrite(in2, LOW);
  digitalWrite(in3, LOW);  digitalWrite(in4, HIGH);
  analogWrite(enA, speed);
  analogWrite(enB, speed);
}

void stopMotors() {
  analogWrite(enA, 0);
  analogWrite(enB, 0);
}

void loop() {
  long distance = getDistance();
  Serial.print("Distance: ");
  Serial.print(distance);
  Serial.println(" cm");

  if (distance > threshold) {
    moveForward(180);
  } else {
    stopMotors();
    delay(300);
    turnRight(150);
    delay(500);
    stopMotors();
    delay(200);
  }
  delay(100);
}`,
    observationTable: {
      headers: ["Obstacle Distance", "Robot Action", "Response Time", "Success?", "Notes"],
      rows: [
        ["50 cm", "", "", "", ""], ["30 cm", "", "", "", ""],
        ["20 cm (threshold)", "", "", "", ""], ["10 cm", "", "", "", ""],
        ["5 cm (close)", "", "", "", ""], ["No obstacle", "", "", "", ""]
      ]
    },
    modChallenge: { variable: "threshold distance", before: "20 cm", after: "", totalBefore: "Turns at 20cm", totalAfter: "" },
    analysisQs: [
      { label: "Cause and Effect", q: "Trace the full sensing chain: TRIG pulse → sound wave → reflection → ECHO pulse → pulseIn() → distance calculation → motor decision." },
      { label: "Pattern Recognition", q: "At what distance does the robot first detect the obstacle reliably? Are there 'blind spots' where the sensor fails?" },
      { label: "Mathematical Thinking", q: "If sound speed is 340 m/s and the ECHO pulse duration is 1176 μs, calculate the obstacle distance. Show all working." },
      { label: "Systems Engineering", q: "This robot can only detect obstacles in front. Design (on paper) a system with 3 sensors that can detect obstacles to the left, right, and front. How would the code change?" },
      { label: "Scientific Reasoning", q: "The robot sometimes fails to detect soft objects like pillows. Why? What property of the obstacle affects ultrasonic reflection?" }
    ],
    conclusionTemplate: "In this activity, I built a robot that autonomously avoids obstacles using an _______ sensor. The sensor measures _______ by timing sound wave echoes. When distance is less than _______ cm, the robot _______. My hypothesis was _______ because _______.",
    selfAssessment: [
      "I can wire an ultrasonic sensor to the Arduino",
      "I understand how sound wave timing calculates distance",
      "I can control two motors for differential steering",
      "I can use a threshold to make autonomous decisions",
      "I can optimize the robot's behaviour through testing",
      "I can explain how this relates to self-driving car sensors"
    ],
    extensions: [
      { level: "⭐", text: "Add an LED that turns red when an obstacle is detected and green when the path is clear." },
      { level: "⭐⭐", text: "Program the robot to try turning left first, then right if left is also blocked." },
      { level: "⭐⭐⭐", text: "Add a servo to sweep the sensor left and right before deciding which direction to turn." },
      { level: "🌏", text: "Research how Amazon warehouse robots navigate. What sensors do they use beyond ultrasonic?" },
      { level: "🇮🇳", text: "Flipkart and Reliance are testing delivery robots in Indian cities. Design a robot that follows a path AND avoids obstacles." }
    ],
    teacherAnswers: {
      q1: "TRIG HIGH 10μs → HC-SR04 emits 8 cycles of 40kHz → sound travels, hits obstacle, reflects → sensor detects echo on ECHO pin → pulseIn measures echo duration → duration × 0.034/2 = distance → if distance < 20 → turnRight() else moveForward().",
      q2: "Reliable detection starts around 3–4 cm minimum. Blind spots: objects thinner than 3cm, objects at extreme angles (>30° from sensor axis), soft/absorbent materials.",
      q3: "Distance = (1176 × 0.034) / 2 = 39.984 / 2 = 19.99 ≈ 20 cm.",
      q4: "Three sensors on left (45°), front (0°), right (45°). Code: read all three distances → if front blocked AND right clear → turn right; if front blocked AND left clear → turn left; if all blocked → reverse.",
      q5: "Ultrasonic waves reflect best off hard, flat surfaces. Soft objects like pillows absorb sound energy rather than reflecting it. Angled surfaces deflect the wave away from the sensor."
    },
    teacherNotes: "Common Issues: 1. Sensor reads 0 — TRIG/ECHO pins swapped or not connected. 2. Motor direction wrong — swap Motor A wires at L298N output terminals. 3. Robot spins in circles — one motor wired in reverse, swap its OUT1/OUT2 connections. 4. Robot doesn't stop in time — increase threshold or decrease forward speed. 5. Erratic readings — add a 10μF capacitor across HC-SR04 VCC/GND.",
    rubric: [
      { criterion: "Circuit Understanding", e: "Cannot connect sensor", d: "Connects with significant help", p: "Wires complete robot independently", a: "Explains ultrasonic physics and H-bridge operation" },
      { criterion: "Code Comprehension", e: "Cannot modify threshold", d: "Changes basic values", p: "Explains all functions and logic flow", a: "Adds multi-sensor logic independently" },
      { criterion: "Data Recording", e: "No testing data", d: "Tests 2–3 distances", p: "Systematic testing at all distances", a: "Maps sensor reliability zone, identifies failure cases" },
      { criterion: "Scientific Reasoning", e: "Cannot explain sensing", d: "Basic echo concept", p: "Full TRIG→ECHO→distance chain explained", a: "Discusses sensor limitations, proposes improvements" },
      { criterion: "Reflection", e: "Not completed", d: "Basic", p: "Connects to autonomous vehicles", a: "Designs multi-sensor system on paper" }
    ]
  },
  {
    id: 43, name: "Soil Moisture Monitoring System", grade: "7–10", duration: "75 min", level: "Advanced",
    concept: "Analog soil sensing, threshold logic, agricultural IoT indicator",
    ib: "MYP: Criterion D — Evaluate", ngss: "ETS1.C Optimize — Systems", nep: "NEP-Agri+STEM — AgriTech",
    outcomes: [
      { fw: "IB MYP — D", text: "Evaluate a sensor-based monitoring system for agricultural application; test threshold values against real soil conditions." },
      { fw: "NGSS — ETS1.C", text: "Optimize a designed system that monitors an environmental variable and provides multi-level output indicators." },
      { fw: "NEP 2020", text: "Apply STEM skills to solve an agricultural problem relevant to India; build an IoT-ready sensor system with real-world impact." }
    ],
    context: "India is home to 150 million farmers. Over 60% of India's agriculture depends on rainfall, making soil moisture the most critical variable for crop survival. Precision agriculture using IoT sensors can increase crop yield by 20–30% while reducing water waste by 40%. Israel's drip irrigation revolution was built on exactly this kind of sensor technology. Today you build the sensor brain of a smart irrigation system — the same technology that companies like CropIn and Fasal are deploying across Indian farms.",
    vocabulary: [
      { term: "Soil Moisture Sensor", def: "Two probes that measure electrical conductivity between them. Wet soil conducts better → lower resistance → higher reading (or lower, depending on module)." },
      { term: "Analog Signal", def: "A continuously variable voltage (0–5V) that the Arduino reads as a value from 0 to 1023 via analogRead()." },
      { term: "Multi-Level Threshold", def: "Using multiple if/else conditions to create 3+ output states from a continuous input (e.g., dry/medium/wet)." },
      { term: "Indicator System", def: "Using multiple LEDs (Red/Yellow/Green) to visually communicate sensor status — like a traffic light for soil health." },
      { term: "Calibration", def: "The process of mapping raw sensor values to real-world conditions. Essential for every sensor system." },
      { term: "IoT", def: "Internet of Things — connecting physical sensors to networks for remote monitoring and automated control." }
    ],
    components: [
      { name: "Arduino Uno/Nano", spec: "ATmega328P, 5V", qty: 1 },
      { name: "Soil Moisture Sensor", spec: "Resistive/capacitive probe", qty: 1 },
      { name: "LED — Red", spec: "5mm diffused", qty: 1 },
      { name: "LED — Yellow", spec: "5mm diffused", qty: 1 },
      { name: "LED — Green", spec: "5mm diffused", qty: 1 },
      { name: "Buzzer", spec: "Active, 5V", qty: 1 },
      { name: "Resistor", spec: "220Ω, 1/4W", qty: 3 },
      { name: "Breadboard", spec: "Half-size", qty: 1 },
      { name: "Jumper Wires", spec: "Male-to-male", qty: 10 },
      { name: "Small cup with soil", spec: "For testing", qty: 1 },
      { name: "Water", spec: "Small amount for testing", qty: 1 },
      { name: "USB Cable", spec: "Type-A to Type-B", qty: 1 },
      { name: "PC / Laptop", spec: "Arduino IDE installed", qty: 1 }
    ],
    preInquiry: [
      "How does a farmer know when their crops need water? What signs do they look for?",
      "If you stick two wires into wet soil and dry soil, which do you think conducts electricity better? Why?"
    ],
    hypothesisPrompt: "If I increase the moisture in the soil, then the sensor reading will _______ because ___",
    pinMapping: [
      { pin: "A0", connect: "Soil moisture sensor analog output" },
      { pin: "D7", connect: "Green LED (wet — good)" },
      { pin: "D8", connect: "Yellow LED (medium — attention)" },
      { pin: "D9", connect: "Red LED (dry — alert)" },
      { pin: "D10", connect: "Buzzer (dry alert)" },
      { pin: "5V", connect: "Sensor VCC" },
      { pin: "GND", connect: "Sensor GND + all LED cathodes + buzzer GND" }
    ],
    procedure: [
      { step: "Connect Soil Sensor", detail: "Connect sensor VCC→5V, GND→GND, Analog Out→A0. Insert probes into dry soil in the cup." },
      { step: "Connect LEDs", detail: "Connect Green LED to D7, Yellow to D8, Red to D9 — each through a 220Ω resistor to GND." },
      { step: "Connect Buzzer", detail: "Connect active buzzer positive pin to D10, negative to GND." },
      { step: "Calibrate First", detail: "Upload a simple analogRead + Serial.println sketch. Record values for: dry soil, slightly damp soil, and wet soil." },
      { step: "Set Thresholds", detail: "Based on calibration, set two threshold values to divide readings into dry/medium/wet zones." },
      { step: "Upload Full Code", detail: "Upload the complete code with LED indicators and buzzer alert." },
      { step: "Test with Water", detail: "Slowly add water to the soil. Watch the LEDs transition from Red→Yellow→Green as moisture increases." },
      { step: "Record & Analyse", detail: "Document sensor readings at each moisture level. Test response time and accuracy." }
    ],
    code: `// ═══════════════════════════════════════════
// SPARKBEE — Soil Moisture Monitor
// Kit: Classroom Bundle Extended  │  Activity 43
// ═══════════════════════════════════════════

int sensorPin = A0;     // Soil sensor on A0
int greenLED  = 7;      // Wet — good
int yellowLED = 8;      // Medium — attention
int redLED    = 9;      // Dry — alert!
int buzzer    = 10;     // Buzzer for dry alert

// Thresholds (calibrate for YOUR sensor)
int dryThreshold = 700;    // Above = DRY
int wetThreshold = 400;    // Below = WET
// Between 400–700 = MEDIUM

void setup() {
  pinMode(greenLED, OUTPUT);
  pinMode(yellowLED, OUTPUT);
  pinMode(redLED, OUTPUT);
  pinMode(buzzer, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int moisture = analogRead(sensorPin);
  Serial.print("Moisture: ");
  Serial.println(moisture);

  if (moisture > dryThreshold) {
    // DRY — Red LED + Buzzer alert
    digitalWrite(redLED, HIGH);
    digitalWrite(yellowLED, LOW);
    digitalWrite(greenLED, LOW);
    tone(buzzer, 1000, 200);
  }
  else if (moisture > wetThreshold) {
    // MEDIUM — Yellow LED only
    digitalWrite(redLED, LOW);
    digitalWrite(yellowLED, HIGH);
    digitalWrite(greenLED, LOW);
    noTone(buzzer);
  }
  else {
    // WET — Green LED only
    digitalWrite(redLED, LOW);
    digitalWrite(yellowLED, LOW);
    digitalWrite(greenLED, HIGH);
    noTone(buzzer);
  }
  delay(500);
}`,
    observationTable: {
      headers: ["Soil Condition", "Sensor Reading", "LED Colour", "Buzzer?", "Notes"],
      rows: [
        ["Completely dry", "", "", "", ""],
        ["Slightly damp", "", "", "", ""],
        ["Moderately wet", "", "", "", ""],
        ["Very wet (just watered)", "", "", "", ""],
        ["Sensor in air (no soil)", "", "", "", ""],
        ["Sensor in water (max wet)", "", "", "", ""]
      ]
    },
    modChallenge: { variable: "dryThreshold", before: "700", after: "", totalBefore: "Alerts at moderate dryness", totalAfter: "" },
    analysisQs: [
      { label: "Cause and Effect", q: "Why does wet soil give a different reading than dry soil? Explain in terms of water's effect on electrical conductivity." },
      { label: "Pattern Recognition", q: "Plot your readings from dry to wet. Is the relationship linear or does it curve? At what point does adding more water stop changing the reading?" },
      { label: "Mathematical Thinking", q: "Your sensor reads 250 in wet soil and 850 in dry soil. If you want the Yellow zone to cover exactly the middle third of this range, what should your two threshold values be?" },
      { label: "Agricultural Engineering (NEP)", q: "A farmer has 10 acres of wheat. Design a system using 4 of these sensors to monitor the entire field. Where would you place them and why?" },
      { label: "Scientific Reasoning", q: "Why did the same sensor give slightly different readings when you tested the same soil twice? What variables could affect consistency?" }
    ],
    conclusionTemplate: "In this activity, I built a soil moisture monitoring system using an analog _______ sensor. The sensor reads values from _______ (wet) to _______ (dry). I used _______ threshold values to create three zones indicated by _______ LEDs. My hypothesis was _______ because _______.",
    selfAssessment: [
      "I can connect and calibrate a soil moisture sensor",
      "I understand how soil conductivity relates to moisture",
      "I can use multiple if/else statements for multi-level output",
      "I can calibrate thresholds for real-world conditions",
      "I can explain the agricultural application of this system",
      "I can identify how this connects to IoT and precision farming"
    ],
    extensions: [
      { level: "⭐", text: "Add Serial output that prints 'DRY', 'MEDIUM', or 'WET' alongside the numeric value." },
      { level: "⭐⭐", text: "Add an LCD display to show the moisture percentage instead of raw values." },
      { level: "⭐⭐⭐", text: "Connect a relay and water pump to automatically water the soil when it's dry (Activity 44: Auto Plant Watering)." },
      { level: "🌏", text: "Research Israel's precision agriculture technology. How do they use soil sensors across entire farms?" },
      { level: "🇮🇳", text: "India loses 40% of irrigation water to over-watering. Calculate: if this system saves 30% water on a 5-acre farm using 50,000 litres/month, how many litres are saved per year?" }
    ],
    teacherAnswers: {
      q1: "Water contains dissolved minerals (ions) that carry electrical charge. Wet soil has lower electrical resistance because these ions create conductive paths between the sensor probes. Dry soil has high resistance — fewer ions to carry current.",
      q2: "The relationship is typically non-linear — it curves. Beyond a saturation point (~90% moisture), adding more water barely changes the reading because the soil is already maximally conductive.",
      q3: "Range = 850 - 250 = 600. One-third = 200. Wet zone: 250–450 (wetThreshold = 450). Yellow zone: 450–650. Dry zone: 650–850 (dryThreshold = 650).",
      q4: "Place sensors at 4 strategic points: two near irrigation source (upstream), two at the far edge (downstream) where water reaches last. This captures the moisture gradient across the field.",
      q5: "Variables: probe insertion depth, soil compaction around probes, temperature (affects ion mobility), probe corrosion over time, uneven water distribution in the cup."
    },
    teacherNotes: "Common Issues: 1. Readings don't change — probe not fully inserted in soil, or sensor module is damaged. 2. Values reversed (wet shows high) — some modules output inversely; swap threshold logic or use map() function. 3. Readings drift — resistive probes corrode over time; capacitive probes are more stable. 4. Buzzer won't stop — check noTone() is in the else branches.",
    rubric: [
      { criterion: "Circuit Understanding", e: "Cannot connect sensor", d: "Connects with help", p: "Full circuit including LEDs and buzzer", a: "Explains conductivity physics and voltage divider" },
      { criterion: "Code Comprehension", e: "Cannot change thresholds", d: "Adjusts with guidance", p: "Explains multi-level if/else logic", a: "Adds calibration routine or LCD display" },
      { criterion: "Data Recording", e: "No calibration data", d: "Basic readings", p: "Complete calibration across all conditions", a: "Plots data, identifies saturation point" },
      { criterion: "Scientific Reasoning", e: "Cannot explain sensing", d: "Basic conductivity concept", p: "Full sensor→code→output chain explained", a: "Discusses sensor limitations, proposes improvements" },
      { criterion: "Reflection", e: "Not completed", d: "Basic", p: "Connects to Indian agriculture", a: "Calculates water savings, designs farm-scale deployment" }
    ]
  }
];

const SB = {c1:"#1B2A4A",c2:"#F5A623",c3:"#E8EDF4",c4:"#FFF3E0"};

function Badge({children, color}) {
  const colors = {blue:"bg-blue-50 text-blue-700 border-blue-200", amber:"bg-amber-50 text-amber-700 border-amber-200", green:"bg-emerald-50 text-emerald-700 border-emerald-200", purple:"bg-purple-50 text-purple-700 border-purple-200", red:"bg-red-50 text-red-700 border-red-200", gray:"bg-gray-100 text-gray-600 border-gray-200"};
  return <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded border ${colors[color]||colors.gray}`}>{children}</span>;
}

function Section({icon, title, children, className=""}) {
  return <div className={`mb-6 ${className}`}>
    <div className="flex items-center gap-2 mb-3 pb-2 border-b-2" style={{borderColor:SB.c2}}>
      <span className="text-lg">{icon}</span>
      <h3 className="text-base font-semibold" style={{color:SB.c1}}>{title}</h3>
    </div>
    {children}
  </div>;
}

function InputField({label, multiline}) {
  return <div className="mb-2">
    {label && <label className="block text-xs text-gray-500 mb-1">{label}</label>}
    {multiline ? <textarea className="w-full border border-gray-200 rounded-lg p-2 text-sm min-h-[60px] focus:outline-none focus:ring-2 focus:ring-amber-300" placeholder="Write your answer here..." /> : <input type="text" className="w-full border border-gray-200 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300" placeholder="Write here..." />}
  </div>;
}

function ActivityPage({activity: a, isTeacher, onBack}) {
  return <div className="max-w-4xl mx-auto">
    <button onClick={onBack} className="mb-4 text-sm text-gray-500 hover:text-gray-800 flex items-center gap-1">&larr; Back to Dashboard</button>

    <div className="rounded-xl p-5 mb-6 text-white" style={{background:`linear-gradient(135deg, ${SB.c1} 0%, #2a3f6a 100%)`}}>
      <div className="flex items-center justify-between mb-2">
        <Badge color="amber">Activity {a.id}</Badge>
        <div className="flex gap-2">
          <Badge color="blue">{a.grade}</Badge>
          <Badge color="green">{a.duration}</Badge>
          <Badge color="purple">{a.level}</Badge>
        </div>
      </div>
      <h1 className="text-2xl font-bold mb-1">{a.name}</h1>
      <p className="text-sm opacity-80">{a.concept}</p>
      <div className="flex gap-2 mt-3 flex-wrap">
        <Badge color="blue">{a.ib.split("—")[0].trim()}</Badge>
        <Badge color="green">{a.ngss.split("—")[0].trim()}</Badge>
        <Badge color="amber">{a.nep.split("—")[0].trim()}</Badge>
      </div>
    </div>

    {isTeacher && <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 mb-4 text-sm text-purple-800">Teacher Edition — expected answers and rubric are shown in purple sections below.</div>}

    <Section icon="📋" title="Student Information">
      <div className="grid grid-cols-2 gap-3">
        <InputField label="Student Name" /><InputField label="School" />
        <InputField label="Class / Grade" /><InputField label="Date" />
        <InputField label="Teacher" /><InputField label="Section" />
      </div>
    </Section>

    <Section icon="🎯" title="Learning Outcomes">
      <div className="space-y-2">{a.outcomes.map((o,i) => <div key={i} className="flex gap-3 p-2 rounded-lg bg-gray-50"><Badge color={i===0?"blue":i===1?"green":"amber"}>{o.fw}</Badge><p className="text-sm flex-1">{o.text}</p></div>)}</div>
    </Section>

    <Section icon="🌍" title="Real World Context — Why Does This Matter?">
      <div className="p-3 rounded-lg text-sm leading-relaxed" style={{background:SB.c4}}>{a.context}</div>
    </Section>

    <Section icon="📖" title="Vocabulary — Key Terms">
      <div className="grid gap-2">{a.vocabulary.map((v,i) => <div key={i} className="flex gap-3 p-2 rounded bg-gray-50"><span className="font-semibold text-sm min-w-[140px]" style={{color:SB.c1}}>{v.term}</span><span className="text-sm text-gray-600">{v.def}</span></div>)}</div>
    </Section>

    <Section icon="🔧" title="Components Required">
      <table className="w-full text-sm"><thead><tr className="text-white text-left" style={{background:SB.c1}}><th className="p-2 rounded-tl-lg">#</th><th className="p-2">Component</th><th className="p-2">Specification</th><th className="p-2 rounded-tr-lg">Qty</th></tr></thead><tbody>{a.components.map((c,i) => <tr key={i} className={i%2?"bg-gray-50":""}><td className="p-2 font-medium">{i+1}</td><td className="p-2 font-medium">{c.name}</td><td className="p-2 text-gray-600">{c.spec}</td><td className="p-2 text-center">{c.qty}</td></tr>)}</tbody></table>
    </Section>

    <Section icon="🤔" title="Pre-Activity Inquiry">
      <p className="text-xs text-gray-500 mb-3 italic">Answer these questions BEFORE you start. There are no wrong answers!</p>
      {a.preInquiry.map((q,i) => <div key={i} className="mb-3"><p className="text-sm font-medium mb-1">Q{i+1}. {q}</p><InputField multiline /></div>)}
      <div className="mt-4 p-3 rounded-lg border-2 border-dashed" style={{borderColor:SB.c2}}>
        <p className="text-xs font-semibold mb-1" style={{color:SB.c1}}>My Hypothesis (IB Inquiry Format):</p>
        <p className="text-xs text-gray-500 mb-2 italic">"If I change [X], then [Y] will happen, because [reason]."</p>
        <p className="text-sm mb-1">{a.hypothesisPrompt}</p>
        <InputField multiline />
      </div>
    </Section>

    <Section icon="⚡" title="Circuit Diagram & Pin Mapping">
      <table className="w-full text-sm mb-4"><thead><tr className="text-white" style={{background:SB.c1}}><th className="p-2 rounded-tl-lg text-left">Arduino Pin</th><th className="p-2 rounded-tr-lg text-left">Connected To</th></tr></thead><tbody>{a.pinMapping.map((p,i) => <tr key={i} className={i%2?"bg-gray-50":""}><td className="p-2 font-mono font-bold">{p.pin}</td><td className="p-2">{p.connect}</td></tr>)}</tbody></table>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
        <p className="text-gray-400 text-sm">[ Circuit Diagram — Insert image or draw below ]</p>
        <div className="mt-4 border border-gray-200 rounded-lg p-6 bg-gray-50 min-h-[120px]"><p className="text-xs text-gray-400">Space for student circuit drawing</p></div>
      </div>
    </Section>

    <Section icon="🛠️" title="Step-by-Step Procedure">
      <div className="bg-red-50 border border-red-200 rounded-lg p-2 mb-3 text-xs text-red-700 font-medium">⚠️ Safety First! Always check with your teacher before powering the board. Never short 5V and GND directly.</div>
      <div className="space-y-2">{a.procedure.map((s,i) => <div key={i} className="flex gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"><div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{background:SB.c1}}>{i+1}</div><div><p className="font-semibold text-sm">{s.step}</p><p className="text-sm text-gray-600">{s.detail}</p></div></div>)}</div>
    </Section>

    <Section icon="💻" title="Code Block">
      <pre className="rounded-lg p-4 text-xs leading-relaxed overflow-x-auto font-mono" style={{background:SB.c1, color:"#e0e0e0"}}>{a.code}</pre>
    </Section>

    <Section icon="🔬" title="Observation Sheet — Record Your Data">
      <p className="text-xs text-gray-500 mb-3 italic">NGSS Science Practice 3: Record ALL observations — even unexpected ones are valuable data!</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse"><thead><tr>{a.observationTable.headers.map((h,i) => <th key={i} className="p-2 text-left text-white text-xs" style={{background:SB.c1}}>{h}</th>)}</tr></thead><tbody>{a.observationTable.rows.map((row,ri) => <tr key={ri} className={ri%2?"bg-gray-50":""}>{row.map((cell,ci) => <td key={ci} className="p-1 border border-gray-200">{cell ? <span className="text-sm">{cell}</span> : <input type="text" className="w-full border-none bg-transparent text-sm p-1 focus:outline-none focus:bg-amber-50" placeholder="—" />}</td>)}</tr>)}</tbody></table></div>
      <div className="mt-4 p-3 rounded-lg" style={{background:SB.c4}}>
        <p className="text-sm font-semibold mb-2">Extension Challenge: Modify the code and record changes</p>
        <div className="grid grid-cols-3 gap-2 text-sm"><div><p className="text-xs text-gray-500">Variable</p><p className="font-medium">{a.modChallenge.variable}</p></div><div><p className="text-xs text-gray-500">Before</p><p>{a.modChallenge.before}</p></div><div><p className="text-xs text-gray-500">After</p><InputField /></div></div>
      </div>
    </Section>

    <Section icon="🧠" title="Analysis — Think Deeper">
      <p className="text-xs text-gray-500 mb-3 italic">IB Criterion B: Answer in complete sentences. Use evidence from your observations.</p>
      {a.analysisQs.map((q,i) => <div key={i} className="mb-4"><div className="flex items-center gap-2 mb-1"><Badge color={["blue","green","amber","purple","red"][i%5]}>{q.label}</Badge></div><p className="text-sm font-medium mb-1">Q{i+1}. {q.q}</p><InputField multiline />{isTeacher && <div className="mt-1 p-2 rounded bg-purple-50 border border-purple-200 text-xs text-purple-800"><span className="font-bold">Expected: </span>{a.teacherAnswers["q"+(i+1)]}</div>}</div>)}
    </Section>

    <Section icon="✅" title="Conclusion & Reflection">
      <div className="p-3 rounded-lg bg-gray-50 mb-3"><p className="text-sm italic">{a.conclusionTemplate}</p></div>
      <p className="text-sm font-medium mb-2">Real World Connection: How could this system be improved?</p>
      <InputField multiline />
    </Section>

    <Section icon="📊" title="Self-Assessment">
      <div className="space-y-1">{a.selfAssessment.map((s,i) => <div key={i} className="flex items-center gap-3 p-2 rounded hover:bg-gray-50"><span className="text-sm flex-1">{s}</span><div className="flex gap-1">{["✅","🔄","🆘"].map((e,j) => <button key={j} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-100 text-sm transition-colors">{e}</button>)}</div></div>)}</div>
    </Section>

    <Section icon="🚀" title="Extension Challenges">{a.extensions.map((e,i) => <div key={i} className="flex gap-3 p-2 rounded-lg hover:bg-gray-50"><span className="text-lg">{e.level}</span><p className="text-sm">{e.text}</p></div>)}</Section>

    {isTeacher && <>
      <Section icon="📊" title="Teacher Rubric — Assessment Guide" className="border-2 border-purple-300 rounded-xl p-4 bg-purple-50">
        <div className="overflow-x-auto"><table className="w-full text-xs"><thead><tr className="bg-purple-800 text-white"><th className="p-2 text-left">Criterion</th><th className="p-2">Emerging (1–2)</th><th className="p-2">Developing (3–4)</th><th className="p-2">Proficient (5–6)</th><th className="p-2">Advanced (7–8)</th></tr></thead><tbody>{a.rubric.map((r,i) => <tr key={i} className={i%2?"bg-purple-100/50":""}><td className="p-2 font-bold">{r.criterion}</td><td className="p-2">{r.e}</td><td className="p-2">{r.d}</td><td className="p-2">{r.p}</td><td className="p-2">{r.a}</td></tr>)}</tbody></table></div>
      </Section>
      <Section icon="📝" title="Teacher Notes — Troubleshooting" className="border-2 border-purple-300 rounded-xl p-4 bg-purple-50">
        <p className="text-sm whitespace-pre-line">{a.teacherNotes}</p>
      </Section>
    </>}

    <div className="mt-8 pt-4 border-t border-gray-200 text-center text-xs text-gray-400">© Sparkbee / Springhive Labs | STEM Robotics Learning Programme | sparkbeefoundation.org | 7664-05-0707</div>
  </div>;
}

function Dashboard({activities, onSelect, isTeacher, onToggle, progress}) {
  return <div className="max-w-5xl mx-auto">
    <div className="flex items-center justify-between mb-6">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-2xl font-bold" style={{color:SB.c1}}>SPARKBEE</h1>
          <span className="text-xs px-2 py-0.5 rounded-full text-white font-medium" style={{background:SB.c2}}>Classroom Bundle</span>
        </div>
        <p className="text-sm text-gray-500">Arduino Based Makers KIT — 6 Pilot Activities</p>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={()=>window.print()} className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">🖨️ Print</button>
        <button onClick={onToggle} className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${isTeacher?"bg-purple-100 text-purple-700 border border-purple-300":"bg-gray-100 text-gray-600 border border-gray-200"}`}>{isTeacher?"👩‍🏫 Teacher":"👨‍🎓 Student"}</button>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {activities.map(a => <div key={a.id} onClick={()=>onSelect(a.id)} className="cursor-pointer rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:border-amber-300 transition-all group">
        <div className="p-4 text-white" style={{background:`linear-gradient(135deg, ${SB.c1} 0%, #2a3f6a 100%)`}}>
          <div className="flex justify-between items-start mb-2">
            <Badge color="amber">#{a.id}</Badge>
            <Badge color="blue">{a.grade}</Badge>
          </div>
          <h3 className="font-bold group-hover:text-amber-300 transition-colors">{a.name}</h3>
          <p className="text-xs opacity-70 mt-1">{a.concept}</p>
        </div>
        <div className="p-3 flex items-center justify-between">
          <div className="flex gap-1">
            <Badge color="green">{a.duration}</Badge>
            <Badge color="purple">{a.level}</Badge>
          </div>
          {progress[a.id] && <span className="text-green-500 text-sm">✓</span>}
        </div>
      </div>)}
    </div>

    <div className="mt-8 p-4 rounded-xl" style={{background:SB.c3}}>
      <h3 className="text-sm font-semibold mb-2" style={{color:SB.c1}}>Progression Arc</h3>
      <div className="flex items-center gap-1 text-xs flex-wrap">
        {activities.map((a,i) => <><div key={a.id} className="px-2 py-1 rounded-lg text-white text-center" style={{background:SB.c1,minWidth:80}}><span className="font-bold">#{a.id}</span><br/>{a.name.split(" ").slice(0,2).join(" ")}</div>{i<activities.length-1 && <span className="text-gray-400" style={{color:SB.c2}}>→</span>}</>)}
      </div>
      <p className="text-xs text-gray-500 mt-2">Basic Output → Analog Output (PWM) → Sensor Input → Motor Control → Full Robot → IoT Sensor System</p>
    </div>
  </div>;
}

export default function App() {
  const [view, setView] = useState("dashboard");
  const [selectedId, setSelectedId] = useState(null);
  const [isTeacher, setIsTeacher] = useState(false);
  const [progress, setProgress] = useState({});

  const handleSelect = useCallback(id => { setSelectedId(id); setView("activity"); }, []);
  const handleBack = useCallback(() => setView("dashboard"), []);
  const selected = ACTIVITIES.find(a => a.id === selectedId);

  return <div className="min-h-screen bg-white p-4 sm:p-6 print:p-0">
    <style>{`@media print { .no-print{display:none!important} input,textarea{border:1px solid #ccc!important;min-height:24px} button{display:none!important} }`}</style>
    {view === "dashboard" ? <Dashboard activities={ACTIVITIES} onSelect={handleSelect} isTeacher={isTeacher} onToggle={()=>setIsTeacher(!isTeacher)} progress={progress} /> : selected ? <ActivityPage activity={selected} isTeacher={isTeacher} onBack={handleBack} /> : null}
  </div>;
}
