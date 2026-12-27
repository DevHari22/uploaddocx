import type { ExerciseSection } from "@/lib/types";

/** The exercise on pages 55 to 57, in the words of the book. */
export const exercise: ExerciseSection[] = [
  {
    id: "I", title: "I. Choose the best answer", instruction: "Pages 55 and 56 of your book.",
    questions: [
      { id: "matter-I-1", type: "choice", prompt: "1. Matter is composed of", options: ["atoms", "molecules", "ions", "all of the above"], answer: 3, hint: "Page 46 names three kinds of particles.", explain: "Matter is made of atoms, molecules or ions." },
      { id: "matter-I-2", type: "choice", prompt: "2. The liquid metal used in thermometers is", options: ["Copper", "Mercury", "Silver", "Gold"], answer: 1, hint: "Which one is a liquid?", explain: "Mercury is a liquid at room temperature and expands evenly." },
      { id: "matter-I-3", type: "choice", prompt: "3. The pictorial symbol for water given by the alchemists was", options: ["a) triangle pointing up", "b) triangle pointing down, with a line", "c) triangle pointing down", "d) triangle pointing up, with a line"], answer: 2, hint: "Look at the four yellow circles on page 47.", explain: "Water is a plain triangle that points down.", image: { page: 55, box: [13, 85.4, 34, 5.6], alt: "The four triangles printed as options a, b, c and d" } },
      { id: "matter-I-4", type: "choice", prompt: "4. Which one of the element name not derived from planet?", options: ["Plutonium", "Neptunium", "Uranium", "Mercury"], answer: 3, hint: "Look at the table for rule 5 on page 48.", explain: "The book says mercury is named after the god Mercury. The other three come from Pluto, Neptune and Uranus.", bookNote: "There is also a planet Mercury, so the question can confuse you. The planet and the metal share the name of the same god. Answer as in the table." },
      { id: "matter-I-5", type: "choice", prompt: "5. Symbol of Mercury is", options: ["Ag", "Hg", "Au", "Pb"], answer: 1, hint: "Its old name was hydrargyrum.", explain: "Hg comes from hydrargyrum. Ag is silver, Au is gold and Pb is lead." },
      { id: "matter-I-6", type: "choice", prompt: "6. A form of non-metal which has high ductility is", options: ["nitrogen", "oxygen", "chlorine", "carbon"], answer: 3, hint: "The other three are gases.", explain: "The book gives carbon fibre, a form of carbon.", bookNote: "Carbon fibre is very strong, but it is not really ductile like copper. Only solids can be ductile, so carbon is still the only possible choice." },
      { id: "matter-I-7", type: "choice", prompt: "7. Which one of metal possess low tensile strength?", options: ["Silver", "Copper", "Zinc", "Aluminium"], answer: 2, hint: "Page 50 lists zinc, arsenic and … as exceptions.", explain: "Zinc is an exception. It does not bear a strong pull." },
      { id: "matter-I-8", type: "choice", prompt: "8. The property which allows metals to be hammered into their sheets is", options: ["ductility", "malleability", "conductivity", "tensile strength"], answer: 1, hint: "Ductility is for wires.", explain: "Malleability lets a metal become a thin sheet." },
      { id: "matter-I-9", type: "choice", prompt: "9. The non-metal which conduct current is", options: ["carbon", "oxygen", "aluminium", "sulphur"], answer: 0, hint: "Think of the pencil in activity 3.", explain: "Carbon in the form of graphite conducts current. Aluminium conducts too, but it is a metal." },
      { id: "matter-I-10", type: "choice", prompt: "10. Pencil lead contains", options: ["graphite", "diamond", "aluminium", "sulphur"], answer: 0, hint: "It is soft and dark.", explain: "Pencil lead is graphite, a form of carbon." },
    ],
  },
  {
    id: "II", title: "II. Fill in the blanks", instruction: "Type the missing word.",
    questions: [
      { id: "matter-II-1", type: "blank", prompt: "1. The element which possess character of both metals and non metals are called ______.", accept: ["metalloids", "metalloid", "semi-metals", "semi metals", "semimetals", "semi-metal", "semi metal"], show: "metalloids", hint: "Boron and silicon belong here.", explain: "They are called metalloids or semi-metals." },
      { id: "matter-II-2", type: "blank", prompt: "2. The symbol of Tungsten ______.", accept: ["w"], show: "W", hint: "Its old name is wolfram.", explain: "W comes from wolfram." },
      { id: "matter-II-3", type: "blank", prompt: "3. Melting point of most metal is ______ than non-metal.", accept: ["higher", "high", "more", "greater"], show: "higher", hint: "Look at the table on page 51.", explain: "Metals usually have a higher melting point than non-metals." },
      { id: "matter-II-4", type: "blank", prompt: "4. Water contains ______ and ______ element. (Type both.)", accept: ["hydrogen and oxygen", "oxygen and hydrogen", "hydrogen oxygen", "oxygen hydrogen", "hydrogen, oxygen", "oxygen, hydrogen", "h and o", "o and h"], show: "hydrogen and oxygen", hint: "H₂O.", explain: "Water contains hydrogen and oxygen." },
      { id: "matter-II-5", type: "blank", prompt: "5. ______ is the used in semiconductor industry.", accept: ["silicon", "si", "germanium", "silicon and germanium", "silicon, germanium", "germanium and silicon"], show: "silicon", hint: "It is a metalloid found in sand.", explain: "Silicon is used most. Germanium is also a semiconductor." },
    ],
  },
  {
    id: "III", title: "III. True or false", instruction: "If the statement is false, say the correct one before you check.",
    questions: [
      { id: "matter-III-1", type: "choice", prompt: "1. Metals are generally good conductors of electricity, but not good conductors of heat.", options: ["True", "False"], answer: 1, explain: "False. Metals are good conductors of both heat and electricity." },
      { id: "matter-III-2", type: "choice", prompt: "2. Gallium metal is in solid state at or just above room temperature.", options: ["True", "False"], answer: 1, explain: "False. Page 50 says that gallium becomes liquid at or just above room temperature.", bookNote: "Gallium melts at about 30°C. In a cool room it is still a solid, and on a hot day in Tamil Nadu it is a liquid." },
      { id: "matter-III-3", type: "choice", prompt: "3. Compounds can be made up of one atom.", options: ["True", "False"], answer: 1, explain: "False. A compound is made of two or more atoms of different elements." },
      { id: "matter-III-4", type: "choice", prompt: "4. Coal can be drawn into wires.", options: ["True", "False"], answer: 1, explain: "False. Coal is brittle and breaks. Metals, like copper, can be drawn into wires." },
      { id: "matter-III-5", type: "choice", prompt: "5. Zinc is highly ductile in nature.", options: ["True", "False"], answer: 1, explain: "False. Zinc is not highly ductile. It is brittle at room temperature. Copper is highly ductile." },
    ],
  },
  {
    id: "IV", title: "IV. Match the following", instruction: "Join each item with its partner.",
    questions: [
      { id: "matter-IV-1", type: "match", prompt: "1. Match the substance in column A with its use in column B.", left: ["Iron", "Copper", "Tungsten", "Boron"], right: ["For making wires", "Sewing needle", "As a fuel for ignition in rocket", "Making the filament of a bulb"], answer: [1, 0, 3, 2], explain: "Iron makes strong needles, copper makes wires, tungsten can glow white hot in a bulb, and boron helps to light a rocket." },
      { id: "matter-IV-2", type: "match", prompt: "2. Match the following:", left: ["Atom", "Element", "Compound", "Molecule"], right: ["A. building block of matter", "B. atoms of different kinds", "C. atoms of the same kind", "D. smallest unit of a substance"], answer: [0, 2, 1, 3], explain: "1 – A, 2 – C, 3 – B, 4 – D. This is choice A in your book.", bookNote: "The fourth pair, Molecule, is printed below the picture by mistake." },
      { id: "matter-IV-3", type: "choice", prompt: "3. Identify the state of matter based on the arrangement of the molecules.", options: ["A – gas, B – solid, C – liquid", "A – liquid, B – solid, C – gas", "A – liquid, B – gas, C – solid"], answer: 0, hint: "Which box has neat rows? In which box are they farthest apart?", explain: "A has particles far apart: gas. B has neat rows: solid. C has them close but not in order: liquid.", image: { page: 56, box: [52, 41.4, 35.6, 10.4], alt: "Three groups of particles, marked A, B and C" }, bookNote: "Choices A and C in your book say the same thing, and both are right. We show it only once." },
    ],
  },
  {
    id: "V", title: "V. Very short answer questions", instruction: "Write one or two sentences in your own words.",
    questions: [
      { id: "matter-V-1", type: "written", prompt: "1. What is ductility?", explain: "Ductility is the property of metals by which they can be drawn into thin wires. Example: copper wires." },
      { id: "matter-V-2", type: "written", prompt: "2. Write the constituent elements and their symbols for the following compounds: a) Carbon monoxide b) Washing soda", explain: "a) Carbon monoxide: carbon (C) and oxygen (O).\nb) Washing soda: sodium (Na), carbon (C) and oxygen (O)." },
      { id: "matter-V-3", type: "written", prompt: "3. Write the symbols for these elements: a) Oxygen b) Gold c) Calcium d) Cadmium e) Iron", explain: "a) Oxygen: O\nb) Gold: Au\nc) Calcium: Ca\nd) Cadmium: Cd\ne) Iron: Fe" },
      { id: "matter-V-4", type: "written", prompt: "4. Name two soft metals that can be cut with a knife.", explain: "Sodium and potassium." },
      { id: "matter-V-5", type: "blank", prompt: "5. Which non-metal is essential for our life and all living beings inhale it during breathing?", accept: ["oxygen", "o", "o2", "o₂", "oxygen gas"], show: "oxygen", hint: "Its symbol is O.", explain: "We breathe in oxygen. Without it we cannot live." },
      { id: "matter-V-6", type: "written", prompt: "6. Why are bells made of metals?", explain: "Metals are sonorous. They produce a ringing sound when they are hit, so bells are made of metals." },
      { id: "matter-V-7", type: "written", prompt: "7. What does a chemical symbol represent?", explain: "A chemical symbol represents:\n1. the name of the element\n2. one atom of that element" },
      { id: "matter-V-8", type: "written", prompt: "8. Give two examples for metalloids.", explain: "Silicon and boron. (Arsenic, germanium, antimony, tellurium and polonium are also correct.)" },
      { id: "matter-V-9", type: "written", prompt: "9. Mention any three compounds that exist in liquid state.", explain: "Water, nitric acid and sulphuric acid. (Hydrochloric acid and acetic acid are also in the table.)" },
      { id: "matter-V-10", type: "written", prompt: "10. Write three properties of metalloids.", explain: "1. They are all solids at room temperature.\n2. They can form alloys with metals.\n3. Some of them, like silicon and germanium, conduct electricity only under specific conditions. They are semiconductors." },
    ],
  },
  {
    id: "VI", title: "VI. Short answer questions", instruction: "Write your answer, then compare it with the model answer.",
    questions: [
      { id: "matter-VI-1", type: "written", prompt: "1. Can you store pickle in an aluminium utensil? Explain.", explain: "No. Pickle contains acids, from lemon, tamarind or vinegar. The acid reacts with aluminium and makes substances that are harmful to us. So pickle is stored in glass or ceramic jars." },
      { id: "matter-VI-2", type: "written", prompt: "2. Tabulate four points of difference between metals and non-metals.", explain: "1. State: metals are usually solids; non-metals are solids, liquids or gases.\n2. Sheets and wires: metals are malleable and ductile; solid non-metals are brittle.\n3. Melting and boiling point: usually high in metals; usually low in non-metals.\n4. Conductivity: metals are good conductors; non-metals are very poor conductors (graphite is an exception)." },
      { id: "matter-VI-3", type: "written", prompt: "3. Define tensile strength.", explain: "Tensile strength is the capacity of a metal to withstand strain without breaking. Because of it, iron is used for railway tracks." },
      { id: "matter-VI-4", type: "written", prompt: "4. Why are utensils made up of aluminium and brass?", explain: "Both are good conductors of heat, so the food cooks fast. Both are malleable, so they can be shaped into vessels. They are also strong and do not rust like iron. (Sour food should not be kept in them, because acids react with them.)" },
      { id: "matter-VI-5", type: "written", prompt: "5. Define alchemy.", explain: "Alchemy was the old process of trying to change less valuable metals into gold. The people who did this work were called alchemists." },
      { id: "matter-VI-6", type: "match", prompt: "6. Name the elements for following symbols.", left: ["Na", "W", "Ba", "Al", "U"], right: ["Barium", "Uranium", "Sodium", "Aluminium", "Tungsten"], answer: [2, 4, 0, 3, 1], explain: "Na is sodium, W is tungsten, Ba is barium, Al is aluminium and U is uranium." },
      { id: "matter-VI-7", type: "written", prompt: "7. Name six common non-metals and write their symbols.", explain: "Hydrogen (H), oxygen (O), nitrogen (N), carbon (C), sulphur (S) and chlorine (Cl). Phosphorus (P) is also correct." },
      { id: "matter-VI-8", type: "written", prompt: "8. Mention any four compounds and their uses.", explain: "1. Water: for drinking and as a solvent.\n2. Table salt: in our food and as a preservative.\n3. Washing soda: for cleaning and to soften hard water.\n4. Quick lime: to make cement and glass." },
      { id: "matter-VI-9", type: "written", prompt: "9. Mention the metals that are used in jewellery.", explain: "Gold and silver. (Platinum is also used, and a little copper is mixed with gold to make it harder.)" },
      { id: "matter-VI-10", type: "written", prompt: "10. Mention the uses for the following compounds: a) Baking soda b) Bleaching powder c) Quick lime", explain: "a) Baking soda: in fire extinguishers, in baking powder, and in cakes and bread.\nb) Bleaching powder: as a bleaching agent and disinfectant, and to sterilise drinking water.\nc) Quick lime: to manufacture cement and glass." },
    ],
  },
  {
    id: "VII", title: "VII. Reason out", instruction: "Say why. Then compare your reason with the model answer.",
    questions: [
      { id: "matter-VII-1a", type: "written", prompt: "1. (a) Aluminium foils are used to wrap food items. Why?", explain: "Aluminium is very malleable, so it can be made into very thin foils. The foil is light, folds easily, and keeps out air, moisture and germs." },
      { id: "matter-VII-1b", type: "written", prompt: "1. (b) Immersion rods for heating liquids are made up of metallic substances. Why?", explain: "Metals are good conductors of heat and electricity. The rod gets hot quickly and passes its heat to the liquid. Metals also have high melting points, so the rod does not melt." },
      { id: "matter-VII-1c", type: "written", prompt: "1. (c) A doctor prescribed a tablet to a patient suffering from iron deficiency. The tablet does not look like iron. Why?", explain: "The tablet does not have iron metal. It has a compound of iron, like ferrous sulphate. The properties of a compound are different from those of its elements, so it does not look like iron." },
      { id: "matter-VII-1d", type: "written", prompt: "1. (d) Sodium and potassium are stored in kerosene. Why?", explain: "Sodium and potassium react very quickly with the oxygen and the moisture in air, and they can catch fire. Kerosene does not react with them and keeps air and water away." },
      { id: "matter-VII-1e", type: "written", prompt: "1. (e) Mercury is used in thermometers. Why?", explain: "Mercury is a liquid metal with a high density. It expands evenly when it is heated. It is also shiny and does not stick to glass, so it is easy to read." },
      { id: "matter-VII-2", type: "written", prompt: "2. Why wires cannot be drawn from materials such as stone or wood?", explain: "Only ductile materials, like metals, can be drawn into wires. Stone and wood are not ductile. Stone is brittle and breaks, and the fibres of wood tear when we pull them." },
    ],
  },
];
