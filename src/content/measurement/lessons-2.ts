import type { Lesson } from "@/lib/types";
import { learn } from "./learn";
import { scenes } from "./scenes";

export const lessons2: Lesson[] = [
  {
    id: "measurement-angles", title: "Plane angle and solid angle", pages: "6–7", minutes: 8,
    learn: learn.angles,
    another: {
      scenes: scenes.angles,
      activity: { type: "angle", title: "Make one radian", prompt: "Open the angle until the red arc is as long as the radius." },
    },
    practice: [
      { id: "angle-p1", type: "number", prompt: "π/2 radian is how many degrees?", answer: 90, unit: "°", hint: "π radian is 180°. Now take half.", explain: "180° ÷ 2 = 90°, a right angle." },
      { id: "angle-p2", type: "choice", prompt: "Convert 30° into radian.", options: ["π/3", "π/6", "π/2", "6π"], answer: 1, hint: "30 × π ÷ 180. Simplify 30/180.", explain: "30/180 = 1/6, so 30° = π/6 radian." },
      { id: "angle-p3", type: "choice", prompt: "Which one has a solid angle?", options: ["Two hands of a clock", "Two lines crossing on paper", "The tip of a cone"], answer: 2, hint: "A solid angle is three-dimensional.", explain: "The tip of a cone is three-dimensional. The other two are flat, so they are plane angles." },
      { id: "angle-p4", type: "choice", prompt: "An arc is exactly as long as the radius of its circle. What angle does it make at the centre?", options: ["1 radian", "1 degree", "1 steradian"], answer: 0, hint: "This is the definition from page 6.", explain: "That is exactly the definition of one radian, about 57.3°." },
    ],
  },
  {
    id: "measurement-clocks", title: "Clocks and time zones", pages: "7–9", minutes: 9,
    learn: learn.clocks,
    another: {
      scenes: scenes.clocks,
      activity: { type: "time-zone", title: "London and Chennai", prompt: "Change the time in Greenwich. Watch the clock in Chennai." },
    },
    practice: [
      { id: "clock-p1", type: "choice", prompt: "It is 6:00 a.m. GMT. What time is it in India?", options: ["12:30 a.m.", "11:30 a.m.", "11:00 a.m.", "6:30 p.m."], answer: 1, hint: "India is ahead. Add 5 hours, then 30 minutes.", explain: "6:00 + 5:30 = 11:30 a.m. IST." },
      { id: "clock-p2", type: "choice", prompt: "A satellite for GPS needs the most accurate clock. Which one is used?", options: ["Quartz clock", "Atomic clock", "Mechanical clock"], answer: 1, hint: "Compare one second in 10⁹ with one second in 10¹³.", explain: "GPS uses atomic clocks, the most accurate of the three." },
      { id: "clock-p3", type: "choice", prompt: "Analog and digital: what is this grouping based on?", options: ["How the clock shows the time", "How the clock works inside", "How old the clock is"], answer: 0, hint: "One has hands and one has numbers.", explain: "Analog and digital are types based on display. Quartz and atomic are types based on the working mechanism." },
      { id: "clock-p4", type: "number", prompt: "Two places are 45° of longitude apart. Using 15° for each time zone, what is their time difference?", answer: 3, unit: "hours", hint: "How many 15s are there in 45?", explain: "45 ÷ 15 = 3 time zones, so 3 hours." },
    ],
  },
  {
    id: "measurement-accuracy", title: "Errors, accuracy and precision", pages: "9", minutes: 7,
    learn: learn.accuracy,
    another: {
      scenes: scenes.accuracy,
      activity: { type: "darts", title: "Throw five darts", prompt: "Tap the board to place five darts, or choose an example. Then see if your throws are accurate, precise, both or neither." },
    },
    practice: [
      { id: "acc-p1", type: "choice", prompt: "A stone really weighs 50 g. Ravi’s readings are 44 g, 44 g and 45 g. His readings are…", options: ["precise but not accurate", "accurate but not precise", "both accurate and precise"], answer: 0, hint: "Are they close to each other? Are they close to 50 g?", explain: "They are close to each other, so they are precise. They are far from 50 g, so they are not accurate." },
      { id: "acc-p2", type: "number", prompt: "The real length of a table is 100 cm. Meena measures 98 cm. How big is the error?", answer: 2, unit: "cm", hint: "Error is the difference between the real value and the observed value.", explain: "100 − 98 = 2 cm." },
      { id: "acc-p3", type: "choice", prompt: "What does good accuracy mean?", options: ["Readings are close to each other", "Readings are close to the true value", "Readings have many decimal places"], answer: 1, hint: "Think of the centre of the dartboard.", explain: "Accuracy is closeness to the true value. Closeness to each other is precision." },
    ],
  },
  {
    id: "measurement-rounding", title: "Approximation, rounding off and solved problems", pages: "9–11", minutes: 8,
    learn: learn.rounding,
    another: {
      scenes: scenes.rounding,
      activity: { type: "rounding", title: "Rounding machine", prompt: "Type any number, choose the decimal places, and follow each step." },
    },
    practice: [
      { id: "round-p1", type: "number", prompt: "Round off 3.472 to two decimal places.", answer: 3.47, unit: "", hint: "Keep 3.47. The next digit is 2. Is it 5 or more?", explain: "The next digit, 2, is less than 5, so 3.47 stays the same." },
      { id: "round-p2", type: "number", prompt: "Round off 7.86 to one decimal place.", answer: 7.9, unit: "", hint: "The digit to keep is 8. Look at the digit after it.", explain: "The next digit is 6, which is more than 5, so 8 becomes 9: 7.9." },
      { id: "round-p3", type: "choice", prompt: "You want to round 2.345 to two decimal places. Which digit do you look at to decide?", options: ["3", "4", "5"], answer: 2, hint: "You are keeping 2.34. Which digit comes next?", explain: "You keep 2.34 and look at the next digit, 5. It is 5 or more, so the answer is 2.35." },
      { id: "round-p4", type: "number", prompt: "A heart beats about 75 times a minute. About how many times does it beat in a day? (Activity on page 10)", answer: 108000, unit: "beats", hint: "One day has 24 × 60 minutes.", explain: "75 × 60 × 24 = 108,000 beats. It is an approximation because the heart does not beat at exactly 75 all day." },
    ],
  },
];
