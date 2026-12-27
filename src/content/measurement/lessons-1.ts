import type { Lesson } from "@/lib/types";
import { learn } from "./learn";
import { scenes } from "./scenes";

export const lessons1: Lesson[] = [
  {
    id: "measurement-units", title: "Measuring and SI units", pages: "1–2", minutes: 8,
    learn: learn.units,
    another: {
      scenes: scenes.units,
      activity: { type: "unit-mix", title: "Same number, different unit", prompt: "Move the slider. Both teams say the same number, but one means feet and the other means metres." },
    },
    practice: [
      { id: "units-p1", type: "choice", prompt: "A pencil is 12 cm long. In this measurement, what is “cm”?", options: ["The magnitude", "The unit", "The instrument", "The quantity"], answer: 1, hint: "12 is the number. What does “cm” tell you about that number?", explain: "cm is the unit. 12 is the magnitude, length is the quantity and the ruler is the instrument." },
      { id: "units-p2", type: "choice", prompt: "Which system uses the centimetre, gram and second?", options: ["FPS", "MKS", "CGS"], answer: 2, hint: "Look at the first letters of centimetre, gram and second.", explain: "C, G and S stand for centimetre, gram and second." },
      { id: "units-p3", type: "choice", prompt: "Which of these is not a base quantity in SI?", options: ["Mass", "Time", "Area", "Temperature"], answer: 2, hint: "One of these is found by multiplying two lengths.", explain: "Area is length × breadth, so it is derived from length. Mass, time and temperature are base quantities." },
      { id: "units-p4", type: "blank", prompt: "The SI base unit of mass is the ______.", accept: ["kilogram", "kg", "kilograms", "kilogramme"], show: "kilogram (kg)", hint: "It is not the gram. Look at Table 1.1 on page 2.", explain: "The kilogram (kg) is the SI base unit of mass." },
    ],
  },
  {
    id: "measurement-temperature", title: "Temperature", pages: "3–4", minutes: 9,
    learn: learn.temperature,
    another: {
      scenes: scenes.temperature,
      activity: { type: "thermometer", title: "One temperature, three scales", prompt: "Move the slider and watch all three thermometers. Try to find normal body temperature." },
    },
    practice: [
      { id: "temp-p1", type: "number", prompt: "Convert 27°C into kelvin.", answer: 300, unit: "K", hint: "Use K = C + 273.", explain: "K = 27 + 273 = 300 K." },
      { id: "temp-p2", type: "number", prompt: "Convert 373 K into celsius.", answer: 100, unit: "°C", hint: "This time go backwards: C = K − 273.", explain: "C = 373 − 273 = 100°C, the boiling point of water." },
      { id: "temp-p3", type: "choice", prompt: "Which scale do doctors’ clinical thermometers use, according to your book?", options: ["Kelvin", "Fahrenheit", "Celsius"], answer: 1, hint: "Normal body temperature is written as 98.6 on this scale.", explain: "Your book says clinical thermometers are marked in the Fahrenheit scale. Many digital ones can also show Celsius." },
      { id: "temp-p4", type: "choice", prompt: "Water in a pot gets hotter. What happens to its particles?", options: ["They move with more energy on average", "They stop moving", "Their number increases"], answer: 0, hint: "Temperature measures average kinetic energy. “Kinetic” is about moving.", explain: "A higher temperature means a higher average kinetic energy, so the particles move faster." },
      { id: "temp-p5", type: "number", prompt: "Convert 50°C into fahrenheit.", answer: 122, unit: "°F", hint: "50 ÷ 100 = (F − 32) ÷ 180. First find F − 32.", explain: "(F − 32) = 180 × 50 ÷ 100 = 90, so F = 90 + 32 = 122°F." },
    ],
  },
  {
    id: "measurement-current", title: "Electric current", pages: "4–5", minutes: 7,
    learn: learn.current,
    another: {
      scenes: scenes.current,
      activity: { type: "current", title: "Light the lamp", prompt: "Change the charge and the time. Watch the ammeter and the lamp." },
    },
    practice: [
      { id: "current-p1", type: "number", prompt: "10 coulomb of charge flows through a wire in 5 seconds. What is the current?", answer: 2, unit: "A", hint: "Use I = Q ÷ t.", explain: "I = 10 ÷ 5 = 2 A." },
      { id: "current-p2", type: "choice", prompt: "The same charge now flows in half the time. What happens to the current?", options: ["It becomes half", "It stays the same", "It doubles"], answer: 2, hint: "Try numbers: 10 C in 5 s, then 10 C in 2.5 s.", explain: "I = Q ÷ t. When t is halved, I doubles: 10 ÷ 5 = 2 A, but 10 ÷ 2.5 = 4 A." },
      { id: "current-p3", type: "number", prompt: "A current of 3 A flows for 4 seconds. How much charge has passed?", answer: 12, unit: "C", hint: "3 A means 3 coulomb every second.", explain: "Q = I × t = 3 × 4 = 12 C." },
      { id: "current-p4", type: "choice", prompt: "How should an ammeter be connected to measure the current through a lamp?", options: ["In series with the lamp", "Not touching the circuit", "Only to the battery"], answer: 0, hint: "Look at the circuit in Activity 4 on page 5.", explain: "In series, the current through the lamp also goes through the ammeter, so it can be measured." },
    ],
  },
  {
    id: "measurement-mole-light", title: "Amount of substance and luminous intensity", pages: "5–6", minutes: 8,
    learn: learn.moleLight,
    another: {
      scenes: scenes.moleLight,
      activity: { type: "moles", title: "Dozens and moles", prompt: "Choose how many groups you want. Compare counting in dozens with counting in moles." },
    },
    practice: [
      { id: "mole-p1", type: "choice", prompt: "Why do scientists count atoms in moles and not one by one?", options: ["Atoms keep changing into other atoms", "Atoms are too small to see and there are far too many", "A mole makes atoms heavier"], answer: 1, hint: "Think of the copper coin. Could you count its atoms?", explain: "Atoms cannot be seen or counted one by one, so they are counted in very large groups called moles." },
      { id: "mole-p2", type: "choice", prompt: "How many particles are there in 2 moles of a substance?", options: ["6.023 × 10²³", "12.046 × 10²³", "2"], answer: 1, hint: "One mole has 6.023 × 10²³ particles. Take two of them.", explain: "2 × 6.023 × 10²³ = 12.046 × 10²³ particles." },
      { id: "mole-p3", type: "blank", prompt: "The SI unit of luminous intensity is the ______.", accept: ["candela", "cd", "candelas"], show: "candela (cd)", hint: "Its name sounds like “candle”.", explain: "The candela (cd). A common wax candle gives about one candela." },
      { id: "mole-p4", type: "choice", prompt: "One mole of copper atoms and one mole of water molecules have the same…", options: ["mass", "number of particles", "size"], answer: 1, hint: "A dozen eggs and a dozen bananas: what is the same?", explain: "A mole is a number of particles. The mass and size can be different, like a dozen eggs and a dozen bananas." },
    ],
  },
];
