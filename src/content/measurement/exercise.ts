import type { ExerciseSection } from "@/lib/types";

const TF = ["True", "False"];
const AR = [
  "Both are true, and the reason correctly explains the assertion",
  "Both are true, but the reason does not explain the assertion",
  "The assertion is true, but the reason is false",
  "The assertion is false, but the reason is true",
];

/** Textbook Exercises, pages 11–14. The book prints no answers: these are ours, based on the chapter text. */
export const exercise: ExerciseSection[] = [
  {
    id: "I", title: "I. Choose the best answer", instruction: "Pages 11 and 12 of your book.",
    questions: [
      { id: "meas-I-1", type: "choice", prompt: "1. Which one of the following systems of units is the British system of units?", options: ["CGS", "MKS", "FPS", "SI"], answer: 2, hint: "It uses the foot and the pound.", explain: "FPS (foot, pound, second) is the British system." },
      { id: "meas-I-2", type: "choice", prompt: "2. Electric current belongs to ______ quantities.", options: ["base", "supplementary", "derived", "professional"], answer: 0, hint: "Is it in Table 1.1 on page 2?", explain: "Electric current is one of the seven base quantities. Its unit is the ampere." },
      { id: "meas-I-3", type: "choice", prompt: "3. SI unit of temperature is", options: ["celsius", "fahrenheit", "kelvin", "ampere"], answer: 2, hint: "Scientists use this scale. Water boils at 373 on it.", explain: "The SI unit of temperature is the kelvin (K)." },
      { id: "meas-I-4", type: "choice", prompt: "4. Amount of substance is", options: ["directly proportional to the number of atoms", "inversely proportional to the number of atoms", "directly proportional to the square of the number of atoms", "inversely proportional to the square of the number of atoms"], answer: 0, hint: "If you double the atoms, what happens to the number of moles?", explain: "Twice the atoms means twice the moles, so it is directly proportional." },
      { id: "meas-I-5", type: "choice", prompt: "5. Luminous intensity is the intensity of", options: ["Laser light", "UV light", "visible light", "IR light"], answer: 2, hint: "It is about light as the human eye sees it.", explain: "Luminous intensity is about visible light, the light our eyes can see." },
      { id: "meas-I-6", type: "choice", prompt: "6. Which one of the following devices is used to measure electric current?", options: ["a", "b", "c", "d"], answer: 1, image: { page: 12, box: [13, 13, 36, 19], alt: "Four meters: a is marked G, galvanometer; b is marked A; c is marked V; d is marked with the ohm symbol" }, hint: "Look at the letter on each meter. Current is measured in ampere.", explain: "Meter b is marked A: it is an ammeter. a is a galvanometer, c is a voltmeter (V) and d is an ohmmeter (Ω)." },
      { id: "meas-I-7", type: "choice", prompt: "7. SI unit stands for", options: ["International system of units", "Integrated System of units", "International symbol of units", "Integrated symbol of units"], answer: 0, hint: "It is short for the French “Système International”.", explain: "SI is the International System of Units." },
      { id: "meas-I-8", type: "choice", prompt: "8. Closeness of two or more measured values is called", options: ["accuracy", "precision", "error", "approximation"], answer: 1, hint: "Close to each other, not to the true value.", explain: "Closeness of measurements to each other is precision." },
      { id: "meas-I-9", type: "choice", prompt: "9. Quantities other than base quantities are called", options: ["supplementary quantities", "derived quantities", "professional quantities", "energy quantities"], answer: 1, hint: "They are made, or derived, from the base quantities.", explain: "They are derived quantities. Area, for example, is derived from length." },
      { id: "meas-I-10", type: "choice", prompt: "10. Which of the following statements about approximation is wrong?", options: ["Approximation gives accurate value.", "Approximation simplifies the calculation.", "Approximation is very useful when little information is available.", "Approximation gives the nearest value only."], answer: 0, hint: "Find the statement that is not true.", explain: "Approximation gives a value close to the exact one, not the accurate value itself." },
    ],
  },
  {
    id: "II", title: "II. Fill in the blanks", instruction: "Type the missing word.",
    questions: [
      { id: "meas-II-1", type: "blank", prompt: "1. The solid angle is measured in ______.", accept: ["steradian", "steradians", "sr"], show: "steradian", hint: "Plane angle uses radian. Solid angle uses a longer word that ends the same way.", explain: "The unit of solid angle is the steradian (sr)." },
      { id: "meas-II-2", type: "blank", prompt: "2. ______ recognized the need of ‘Standard Units’ for physical quantities.", accept: ["general conference on weights and measures", "general conference of weights and measures", "scientists"], contains: true, show: "The 11th General Conference on Weights and Measures", hint: "It was a big meeting in Paris in 1960. See page 2.", explain: "Scientists at the 11th General Conference on Weights and Measures, Paris, 1960.", bookNote: "The summary on page 11 says the 14th Conference in 1971. The lesson on page 2 says the 11th, in 1960, which is when SI was named." },
      { id: "meas-II-3", type: "blank", prompt: "3. The coldness or hotness of a substance is expressed by ______.", accept: ["temperature"], show: "temperature", hint: "A thermometer measures it.", explain: "Temperature expresses the degree of hotness or coldness." },
      { id: "meas-II-4", type: "blank", prompt: "4. ______ is used to measure electric current.", accept: ["ammeter", "ampere meter", "ampmeter"], show: "Ammeter", hint: "Its name begins like “ampere”.", explain: "An ammeter measures electric current." },
      { id: "meas-II-5", type: "blank", prompt: "5. ______ of substance contains 6.023 × 10²³ atoms or molecules.", accept: ["one mole", "1 mole", "mole", "1 mol", "one mol", "mol"], show: "One mole", hint: "It is the SI unit of amount of substance.", explain: "One mole contains 6.023 × 10²³ particles." },
      { id: "meas-II-6", type: "blank", prompt: "6. Luminous intensity is the amount of visible light that is emitted in unit area per unit ______.", accept: ["solid angle", "time"], show: "solid angle", hint: "Look at the definition on page 6.", explain: "By the definition on page 6, it is per unit solid angle.", bookNote: "The summary on page 11 says “per unit time” instead, so we accept that too. Ask your teacher which one to write in the exam." },
      { id: "meas-II-7", type: "blank", prompt: "7. Quartz clock uses ______ oscillations.", accept: ["electronic"], show: "electronic", hint: "Page 8, first line about quartz clocks.", explain: "Quartz clocks use electronic oscillations controlled by a quartz crystal." },
      { id: "meas-II-8", type: "blank", prompt: "8. The uncertainty in measurement is called ______.", accept: ["error", "errors"], show: "error", hint: "It is the difference between the real value and the observed value.", explain: "Uncertainties in measurement are called errors." },
      { id: "meas-II-9", type: "blank", prompt: "9. ______ is the closeness of the measured value to the original value.", accept: ["accuracy"], show: "Accuracy", hint: "Darts in the centre of the board.", explain: "Accuracy is closeness to the actual value." },
      { id: "meas-II-10", type: "blank", prompt: "10. The intersection of two straight lines gives us ______.", accept: ["plane angle", "angle"], show: "a plane angle", hint: "It is measured in radian.", explain: "Two straight lines that meet make a plane angle." },
    ],
  },
  {
    id: "III", title: "III. True or false", instruction: "You get one try for each.",
    questions: [
      { id: "meas-III-1", type: "choice", prompt: "1. SI units are metric system of units.", options: TF, answer: 0, explain: "True. CGS, MKS and SI are all metric systems." },
      { id: "meas-III-2", type: "choice", prompt: "2. Temperature is a measure of total kinetic energy of the particles in a system.", options: TF, answer: 1, explain: "False. It is a measure of the average kinetic energy, not the total." },
      { id: "meas-III-3", type: "choice", prompt: "3. In thermometers, freezing point of water is taken as the Upper Fixed Point.", options: TF, answer: 1, explain: "False. The freezing point is the Lower Fixed Point. The boiling point is the Upper Fixed Point." },
      { id: "meas-III-4", type: "choice", prompt: "4. One coulomb of charge flowing per minute is called ‘ampere’.", options: TF, answer: 1, explain: "False. One ampere is one coulomb per second." },
      { id: "meas-III-5", type: "choice", prompt: "5. Amount of substance gives the number of particles present in the substance.", options: TF, answer: 0, explain: "True. It is a measure of the number of particles, counted in moles." },
      { id: "meas-III-6", type: "choice", prompt: "6. Intensity of light from a candle is approximately equal to one ‘candela’.", options: TF, answer: 0, explain: "True. A common wax candle gives about one candela." },
      { id: "meas-III-7", type: "choice", prompt: "7. Angle formed at the top of a cone is an example of ‘Plane Angle’.", options: TF, answer: 1, explain: "False. The top of a cone has a solid angle." },
      { id: "meas-III-8", type: "choice", prompt: "8. Quartz clocks are used in GPS Devices.", options: TF, answer: 1, explain: "False, by your book: it says atomic clocks are used in GPS.", bookNote: "The GPS system depends on atomic clocks in its satellites. A phone or car GPS receiver really does have a small quartz clock inside, but the answer expected here is False." },
      { id: "meas-III-9", type: "choice", prompt: "9. Candela is used to express electric field intensity.", options: TF, answer: 1, explain: "False. Candela is the unit of luminous intensity." },
      { id: "meas-III-10", type: "choice", prompt: "10. The number 4.582 can be rounded off as 4.58.", options: TF, answer: 0, explain: "True. The next digit, 2, is less than 5, so 4.58 stays the same." },
    ],
  },
  {
    id: "IV", title: "IV. Match the following", instruction: "Choose the correct meaning for each word.",
    questions: [
      { id: "meas-IV-1", type: "match", prompt: "Match Column A with Column B.", left: ["Temperature", "Plane Angle", "Solid Angle", "Accuracy", "Precision"], right: ["Closeness to the actual value", "Measure of hotness or coldness", "Closeness of two or more measurements", "Angle formed by the intersection of three or more planes", "Angle formed by the intersection of two planes"], answer: [1, 4, 3, 0, 2], explain: "Well matched. Remember: accuracy is about the true value, precision is about agreeing with each other." },
    ],
  },
  {
    id: "V", title: "V. Assertion and reason", instruction: "Read both sentences, then decide how they are connected.",
    questions: [
      { id: "meas-V-1", type: "choice", prompt: "1. Assertion: The SI system of units is the suitable system for measurements.\nReason: The SI unit of temperature is kelvin.", options: AR, answer: 1, hint: "Both can be true. But does the reason tell you why SI is suitable?", explain: "Both are true. SI is suitable because everyone uses the same standard units, not because the unit of temperature is the kelvin." },
      { id: "meas-V-2", type: "choice", prompt: "2. Assertion: Electric current, amount of substance, luminous intensity are the fundamental physical quantities.\nReason: They are independent of each other.", options: AR, answer: 0, hint: "Why is a quantity called fundamental?", explain: "Both are true. A quantity is fundamental because it does not depend on the others." },
      { id: "meas-V-3", type: "choice", prompt: "3. Assertion: The seconds hand of a clock is having least count of one second.\nReason: Least count is the maximum measurement that can be measured accurately by an instrument.", options: AR, answer: 2, hint: "Check the word “maximum”.", explain: "The assertion is true. The reason is false: least count is the smallest measurement, not the largest." },
      { id: "meas-V-4", type: "choice", prompt: "4. Assertion: Avogadro’s number is the number of atoms in one mole of substance.\nReason: Avogadro’s number is a constant.", options: AR, answer: 1, hint: "Does “it is a constant” explain what the number counts?", explain: "Both are true, but being a constant does not explain why it is the number of atoms in a mole." },
      { id: "meas-V-5", type: "choice", prompt: "5. Assertion: Radian is the unit of solid angle.\nReason: One radian is the angle subtended at the centre of a circle by an arc of length equal to its radius.", options: AR, answer: 3, hint: "What is the unit of solid angle?", explain: "The assertion is false: the unit of solid angle is the steradian. The reason is the correct definition of a radian." },
    ],
  },
  {
    id: "VI", title: "VI. Very short answer", instruction: "Answer in a word or two.",
    questions: [
      { id: "meas-VI-1", type: "blank", prompt: "1. What is the unit of mass in FPS system?", accept: ["pound", "pounds", "lb"], show: "Pound", hint: "F, P, S: what does P stand for?", explain: "The pound." },
      { id: "meas-VI-2", type: "blank", prompt: "2. How many base quantities are included in SI system?", accept: ["7", "seven", "7 base quantities", "seven base quantities"], show: "7", hint: "Count the rows in Table 1.1.", explain: "Seven: length, mass, time, temperature, electric current, amount of substance and luminous intensity." },
      { id: "meas-VI-3", type: "blank", prompt: "3. Give the name of the instrument used for the measurement of temperature.", accept: ["thermometer", "thermometers"], show: "Thermometer", hint: "Thermo means heat.", explain: "A thermometer." },
      { id: "meas-VI-4", type: "blank", prompt: "4. What is the ‘Lower Fixed Point’ of the Fahrenheit scale?", accept: ["32", "32f", "32 f", "32°f", "32° f", "32 °f", "32 degree fahrenheit", "32 degrees fahrenheit", "32 fahrenheit"], show: "32°F", hint: "It is where ice melts. See Table 1.2.", explain: "32°F, the melting point of pure ice." },
      { id: "meas-VI-5", type: "blank", prompt: "5. What is the SI unit of luminous intensity?", accept: ["candela", "cd"], show: "Candela (cd)", hint: "It sounds like “candle”.", explain: "The candela (cd)." },
      { id: "meas-VI-6", type: "written", prompt: "6. What is the value of Avogadro’s number?", explain: "6.023 × 10²³" },
      { id: "meas-VI-7", type: "written", prompt: "7. What type of oscillations are used in atomic clocks?", explain: "Periodic vibrations occurring within the atom." },
      { id: "meas-VI-8", type: "written", prompt: "8. Mention the types of clocks based on their display.", explain: "Analog clocks and digital clocks." },
      { id: "meas-VI-9", type: "blank", prompt: "9. How many times will the ‘minute hand’ rotate in one hour?", accept: ["1", "one", "once", "one time", "1 time", "one rotation", "1 rotation"], show: "Once", hint: "It moves from 12 all the way back to 12.", explain: "Once. The seconds hand is the one that makes 60 rotations in an hour." },
      { id: "meas-VI-10", type: "blank", prompt: "10. How many hours are there in a minute?", accept: ["1/60", "1/60 hour", "1/60 of an hour", "0.0167", "0.017", "0.0166", "one sixtieth", "1/60 hours", "1/60 hr"], show: "1/60 hour", hint: "One hour has 60 minutes. So one minute is what fraction of an hour?", explain: "1 minute = 1/60 hour (about 0.017 hour)." },
    ],
  },
  {
    id: "VII", title: "VII. Short answer", instruction: "Write your own answer first. Then compare it with the model answer.",
    questions: [
      { id: "meas-VII-1", type: "written", prompt: "1. What is measurement?", explain: "Measurement is the process of finding an unknown physical quantity by using a standard quantity." },
      { id: "meas-VII-2", type: "written", prompt: "2. Name some common systems of measurement.", explain: "FPS system: foot, pound, second.\nCGS system: centimetre, gram, second.\nMKS system: metre, kilogram, second.\nSI system: the International System of Units, used all over the world." },
      { id: "meas-VII-3", type: "written", prompt: "3. Define temperature.", explain: "Temperature is a measure of the average kinetic energy of the particles in a system. It expresses the degree of hotness or coldness of a substance. Its SI unit is the kelvin." },
      { id: "meas-VII-4", type: "written", prompt: "4. Define ampere.", explain: "One ampere is one coulomb of charge moving through a conductor in one second." },
      { id: "meas-VII-5", type: "written", prompt: "5. What is electric current?", explain: "The flow of electric charges in a particular direction is electric current. Its size is the amount of charge flowing through a conductor in one second: I = Q ÷ t. Its SI unit is the ampere." },
      { id: "meas-VII-6", type: "written", prompt: "6. What is luminous intensity?", explain: "Luminous intensity is the measure of the power of the light emitted by a source in a particular direction, per unit solid angle. Its SI unit is the candela (cd)." },
      { id: "meas-VII-7", type: "written", prompt: "7. Define mole.", explain: "A mole is the amount of substance that contains 6.023 × 10²³ entities, such as atoms or molecules." },
      { id: "meas-VII-8", type: "written", long: true, prompt: "8. What are the differences between plane angle and solid angle?", explain: "Plane angle: the angle between the intersection of two lines or planes. It is two dimensional. Its unit is the radian.\nSolid angle: the angle between the intersection of three or more planes at a common point. It is three dimensional. Its unit is the steradian." },
      { id: "meas-VII-9", type: "written", prompt: "9. What are errors?", explain: "Every measurement contains some uncertainty. These uncertainties are called errors. An error is the difference between the real value and the observed value." },
    ],
  },
  {
    id: "VIII", title: "VIII. Answer in detail", instruction: "Write your own answer first. Then compare it with the model answer.",
    questions: [
      { id: "meas-VIII-1", type: "written", long: true, prompt: "1. List out the base quantities with their units.", explain: "Length: metre (m)\nMass: kilogram (kg)\nTime: second (s)\nTemperature: kelvin (K)\nElectric current: ampere (A)\nAmount of substance: mole (mol)\nLuminous intensity: candela (cd)" },
      { id: "meas-VIII-2", type: "written", long: true, prompt: "2. Write a short note on different types of clocks.", explain: "Clocks measure time intervals. They are grouped in two ways.\n\nBased on display:\nAnalog clocks have hour, minute and seconds hands. They can be driven mechanically or electronically.\nDigital clocks show the time directly in numerals, in a 12-hour or 24-hour display.\n\nBased on working mechanism:\nQuartz clocks use electronic oscillations controlled by a quartz crystal. Their accuracy is one second in every 10⁹ seconds.\nAtomic clocks use periodic vibrations occurring within the atom. Their accuracy is one second in every 10¹³ seconds. They are used in GPS, GLONASS and international time distribution services." },
    ],
  },
  {
    id: "IX", title: "IX. Higher order thinking", instruction: "Think it through, write your answer, then compare.",
    questions: [
      { id: "meas-IX-1", type: "written", long: true, prompt: "1. Your friend was absent yesterday. You are enquiring about his absence. He told you he was affected by a fever of 100°C and went to a hospital for treatment. Is a fever of 100°C possible? If it is wrong, try to make him understand his mistake.", explain: "No, it is not possible. Water boils at 100°C. Nobody could live with a body that hot.\n\nNormal body temperature is about 37°C, which is 98.6°F. Clinical thermometers are marked in Fahrenheit, so the thermometer must have shown 100°F. That is about 37.8°C, a mild fever.\n\nHis number was right but his unit was wrong. This shows why we must always say the correct unit." },
    ],
  },
];
