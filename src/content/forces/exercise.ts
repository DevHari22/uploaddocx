import type { ExerciseSection } from "@/lib/types";

const TF = ["True", "False"];
const AR = [
  "Both are true, and the reason correctly explains the assertion",
  "Both are true, but the reason does not explain the assertion",
  "The assertion is true, but the reason is false",
  "The assertion is false, but the reason is true",
];
const WRITE = "Write your own answer first. Then compare it with the model answer.";

/** Textbook Exercises, pages 26–29. The book prints no answers: these are ours, based on the chapter text. */
export const exercise: ExerciseSection[] = [
  {
    id: "I", title: "I. Choose the correct answer", instruction: "Pages 26 and 27 of your book.",
    questions: [
      { id: "forc-I-1", type: "choice", prompt: "1. If we apply a force against the direction of motion of a body, then the body will", options: ["stop moving", "move with an increased speed", "move with a decreased speed", "move in a different direction"], answer: 2, hint: "Think of pressing the brake gently. What changes first?", explain: "A force against the motion slows the body down.", bookNote: "If the force acts for long enough, the body stops in the end. The first effect is always that the speed becomes less." },
      { id: "forc-I-2", type: "choice", prompt: "2. Pressure exerted by a liquid is increased by", options: ["the density of the liquid", "the height of the liquid column", "Both (a) & (b)", "None of the above"], answer: 2, hint: "Compare water and mercury of the same height. Then compare a short and a tall column of water.", explain: "A denser liquid and a taller column both give more pressure." },
      { id: "forc-I-3", type: "choice", prompt: "3. Unit of pressure is", options: ["pascal", "N m⁻²", "poise", "Both (a) & (b)"], answer: 3, hint: "1 pascal is the same as 1 newton on one square metre.", explain: "1 pascal = 1 N m⁻², so both are units of pressure. Poise is the unit of viscosity." },
      { id: "forc-I-4", type: "choice", prompt: "4. The value of the atmospheric pressure at sea level is", options: ["76 cm of mercury column", "760 cm of mercury column", "176 cm of mercury column", "7.6 cm of mercury column"], answer: 0, hint: "It is 760 millimetres. Look at the units in the options.", explain: "76 cm of mercury, which is the same as 760 mm." },
      { id: "forc-I-5", type: "choice", prompt: "5. Pascal’s law is used in", options: ["hydraulic lift", "brake system", "pressing heavy bundles", "All the above"], answer: 3, hint: "Look at the three examples on page 21.", explain: "All three use the pressure of a liquid in a closed system." },
      { id: "forc-I-6", type: "choice", prompt: "6. Which of the following liquids has more viscosity?", options: ["Grease", "Water", "Coconut oil", "Ghee"], answer: 0, hint: "Which one is the thickest and flows the slowest?", explain: "Grease is the thickest of these, so its viscosity is the highest." },
      { id: "forc-I-7", type: "choice", prompt: "7. The unit of viscosity is", options: ["N m²", "poise", "kg m s⁻¹", "no unit"], answer: 1, hint: "It is the CGS unit given at the top of page 23.", explain: "Viscosity is measured in poise in the CGS system." },
    ],
  },
  {
    id: "II", title: "II. Fill in the blanks", instruction: "Type the missing word.",
    questions: [
      { id: "forc-II-1", type: "blank", prompt: "1. The pressure of a liquid column ______ with the depth of the column.", accept: ["increases", "increase", "increased", "rises", "is increased", "varies"], show: "increases", hint: "Remember the three jets of water.", explain: "The deeper the point, the greater the pressure." },
      { id: "forc-II-2", type: "blank", prompt: "2. Hydraulic lift works under the principle of ______.", accept: ["pascals law", "pascal law", "pascal", "blaise pascals law"], show: "Pascal’s law", hint: "It is named after a French scientist.", explain: "It works by Pascal’s law." },
      { id: "forc-II-3", type: "blank", prompt: "3. The property of ______ of a liquid surface enables the water droplets to move upward in plants.", accept: ["surface tension", "tension"], show: "surface tension", hint: "It makes a liquid surface act like a stretched skin.", explain: "Surface tension causes capillary action in the narrow xylem tubes." },
      { id: "forc-II-4", type: "blank", prompt: "4. A simple barometer was first constructed by ______.", accept: ["torricelli", "toricelli", "torriceli", "toriceli", "torricelly", "evangelista torricelli"], show: "Torricelli", hint: "His name is on page 18. It begins with T.", explain: "Torricelli invented the barometer." },
    ],
  },
  {
    id: "III", title: "III. True or false", instruction: "You get one try for each.",
    questions: [
      { id: "forc-III-1", type: "choice", prompt: "1. Force acting on a given area is called pressure.", options: TF, answer: 0, explain: "True. Pressure is the force acting on an area.", bookNote: "To be exact, pressure is the force on each unit of area. The whole force on a surface is thrust. Write the exact definition when you are asked to define pressure, and check this one with your teacher." },
      { id: "forc-III-2", type: "choice", prompt: "2. A moving body comes to rest due to friction alone.", options: TF, answer: 1, explain: "False. Friction is a common reason, but any force against the motion can stop a body. A player’s hands stop a moving ball.", bookNote: "The word “alone” makes this statement wrong. Some answer keys may differ, so check with your teacher." },
      { id: "forc-III-3", type: "choice", prompt: "3. A body will sink if the weight of the body is greater than the buoyant force.", options: TF, answer: 0, explain: "True. The downward force is greater, so the body sinks." },
      { id: "forc-III-4", type: "choice", prompt: "4. One atmosphere is equivalent to 1,00,000 newton force acting on one square metre.", options: TF, answer: 0, explain: "True. 1 atm is about 1,00,000 pascal, which is 1,00,000 newton on one square metre." },
      { id: "forc-III-5", type: "choice", prompt: "5. Rolling friction is slightly greater than the sliding friction.", options: TF, answer: 1, explain: "False. Rolling friction is less than sliding friction. That is why we use wheels." },
      { id: "forc-III-6", type: "choice", prompt: "6. Friction is the only reason for the loss of energy.", options: TF, answer: 1, explain: "False. Friction is one reason. Energy is also lost as sound, light and heat in other ways." },
      { id: "forc-III-7", type: "choice", prompt: "7. Liquid pressure decreases with the decrease of depth.", options: TF, answer: 0, explain: "True. Less depth means less liquid above, so the pressure is less." },
      { id: "forc-III-8", type: "choice", prompt: "8. Using barometers, one can measure the height of a building.", options: TF, answer: 0, explain: "True. The pressure at the top is a little less than at the bottom. The height can be found from this difference." },
      { id: "forc-III-9", type: "choice", prompt: "9. Surface tension causes the spherical nature of a water drop.", options: TF, answer: 0, explain: "True. Surface tension makes the surface as small as possible, and that shape is a sphere." },
      { id: "forc-III-10", type: "choice", prompt: "10. Viscosity depends on the pressure of a liquid.", options: TF, answer: 1, explain: "False. Viscosity depends on the kind of liquid and on its temperature.", bookNote: "Very high pressure does change viscosity a little. For ordinary liquids in daily life the change is too small to notice." },
    ],
  },
  {
    id: "IV", title: "IV. Arrange in increasing order", instruction: "Put the smallest first.",
    questions: [
      { id: "forc-IV-1", type: "match", prompt: "1. Arrange rolling friction, static friction and sliding friction in increasing order.", left: ["First (least)", "Second", "Third (greatest)"], right: ["Static friction", "Rolling friction", "Sliding friction"], answer: [1, 2, 0], explain: "Rolling friction < sliding friction < static friction." },
      { id: "forc-IV-2", type: "written", prompt: "2. Let a marble roll on these surfaces: cotton cloth, glass plate, paper, card board, silver plate. Arrange them such that a marble moving over them covers a greater distance.", explain: "From the shortest distance to the greatest:\ncotton cloth, card board, paper, silver plate, glass plate.\n\nThe rougher the surface, the more friction, and the shorter the distance. Cloth is clearly first, and the smooth plates are last. Paper and card board are close to each other, and so are the two plates. Test them with a marble and check." },
    ],
  },
  {
    id: "V", title: "V. Match the following", instruction: "Choose the correct partner for each one.",
    questions: [
      { id: "forc-V-1", type: "match", prompt: "Match I", left: ["Static friction", "Kinetic friction", "Rolling friction", "Friction between the liquid layers", "Sliding friction"], right: ["viscosity", "least friction", "objects are in motion", "objects are sliding", "objects are at rest"], answer: [4, 2, 1, 0, 3], explain: "Static is at rest, kinetic is in motion, rolling is the least, and friction between liquid layers is viscosity." },
      { id: "forc-V-2", type: "match", prompt: "Match II", left: ["Barometer", "Increase friction", "Decrease friction", "Lubricants", "Irregular surface"], right: ["reduce friction", "atmospheric pressure", "cause of friction", "increasing area of contact", "decreasing area of contact"], answer: [1, 3, 4, 0, 2], explain: "Well matched. The two area pairs follow your book’s rule about area of contact." },
    ],
  },
  {
    id: "VI", title: "VI. Analogy", instruction: "Find the same kind of link.",
    questions: [
      { id: "forc-VI-1", type: "choice", prompt: "1. Knot in a thread : ______ friction; ball bearing : ______ friction", options: ["static, rolling", "rolling, static", "sliding, static", "rolling, sliding"], answer: 0, hint: "Is the knot moving? What do the balls do?", explain: "A knot stays at rest, so it is static friction. The balls in a bearing roll, so it is rolling friction." },
      { id: "forc-VI-2", type: "blank", prompt: "2. Downward force : weight ; Upward force offered by liquid : ______", accept: ["buoyant force", "buoyancy", "buoyant", "bouyant force", "upthrust", "buoyancy force", "force of buoyancy"], show: "buoyant force", hint: "It decides whether a body floats or sinks.", explain: "The upward force of a liquid is the buoyant force." },
    ],
  },
  {
    id: "VII", title: "VII. Problems", instruction: "Work it out on paper, then type the number.",
    questions: [
      { id: "forc-VII-1", type: "number", prompt: "1. A stone weighs 500 N. Calculate the pressure exerted by it if it makes a contact with a surface of area 25 cm². Give the answer in pascal.", answer: 200000, unit: "Pa", hint: "First change 25 cm² into square metres. 1 m² = 10,000 cm², so 25 cm² = 0.0025 m².", explain: "Area = 25 ÷ 10,000 = 0.0025 m²\nPressure = force ÷ area = 500 ÷ 0.0025 = 2,00,000 Pa (2 × 10⁵ N m⁻²).\nWithout changing the area it is 20 N on each cm²." },
      { id: "forc-VII-2", type: "number", prompt: "2. In a hydraulic lift, the surface area of the input piston is 10 cm². The surface area of the output piston is 3000 cm². A 100 N force applied to the input piston raises the output piston. Calculate the force required to raise the output piston.", answer: 30000, unit: "N", hint: "The pressure is the same on both pistons. First find 100 ÷ 10.", explain: "Pressure = 100 ÷ 10 = 10 N on each cm²\nForce on the output piston = 10 × 3000 = 30,000 N." },
    ],
  },
  {
    id: "VIII", title: "VIII. Assertion and reason", instruction: "Read both sentences, then decide how they are connected.",
    questions: [
      { id: "forc-VIII-1", type: "choice", prompt: "1. Assertion: Sharp knives are used to cut the vegetables.\nReason: Sharp edges exert more pressure.", options: AR, answer: 0, hint: "Why does a sharp edge cut better?", explain: "Both are true. A sharp edge has a small area, so it exerts more pressure and cuts easily." },
      { id: "forc-VIII-2", type: "choice", prompt: "2. Assertion: Broad straps are used in bags.\nReason: Broad straps last for long life.", options: AR, answer: 1, hint: "What is the real reason for broad straps? Look at page 18.", explain: "Broad straps are used because they reduce the pressure on the shoulder. Lasting long may be true, but it is not the reason.", bookNote: "Some teachers may call the reason false. The key point is the same: the correct reason is lower pressure." },
      { id: "forc-VIII-3", type: "choice", prompt: "3. Assertion: Water strider slides easily on the surface of water.\nReason: Water strider experiences less buoyant force.", options: AR, answer: 2, hint: "Which property of water holds the water strider up?", explain: "The assertion is true. It slides easily because of the surface tension of water, not because of the buoyant force.", bookNote: "The correct reason is surface tension. If your teacher’s key differs, write that reason in your answer." },
    ],
  },
  {
    id: "IX", title: "IX. Answer in one or two sentences", instruction: WRITE,
    questions: [
      { id: "forc-IX-1", type: "written", prompt: "1. Give two examples to verify that a force changes the shape of a body.", explain: "1. Pressing a ball of dough makes it flat.\n2. Stretching a rubber band makes it longer." },
      { id: "forc-IX-2", type: "written", prompt: "2. Give two examples to verify that a force tends to change the static condition of a body.", explain: "1. Kicking a football at rest makes it move.\n2. Striking a carrom coin at rest makes it slide.\nPushing a wall is also an example: the push tends to move it, although it does not move." },
      { id: "forc-IX-3", type: "written", prompt: "3. Taking out paste from a tooth paste tube is an example to highlight which physical property?", explain: "It shows Pascal’s law. When we press the tube at one place, the pressure passes through the paste to all parts, and the paste comes out of the opening." },
      { id: "forc-IX-4", type: "written", prompt: "4. What do you feel when you touch a nail immediately after it is hammered into a wooden plank? Why?", explain: "The nail feels hot. There is friction between the nail and the wood, and friction produces heat. The blows of the hammer add some heat too." },
      { id: "forc-IX-5", type: "written", prompt: "5. How does the friction arise between the surfaces of two bodies in relative motion?", explain: "All surfaces have small irregularities. When two bodies in contact move over each other, these irregularities lock into one another and oppose the motion. This is friction." },
      { id: "forc-IX-6", type: "written", prompt: "6. Name two instruments, which help to measure the pressure of a fluid.", explain: "1. Barometer, which measures atmospheric pressure.\n2. Manometer, which measures the pressure of a fluid in a container." },
      { id: "forc-IX-7", type: "written", prompt: "7. Define one atmosphere.", explain: "One atmosphere (1 atm) is the pressure exerted by a mercury column of height 76 cm in a barometer. It is equal to 1.01 × 10⁵ N m⁻²." },
      { id: "forc-IX-8", type: "written", prompt: "8. Why are heavy bags provided with broad straps?", explain: "Broad straps have a larger area of contact with the shoulder. The weight is spread over this area, so the pressure on the shoulder is less and the bag is easier to carry." },
      { id: "forc-IX-9", type: "written", prompt: "9. How does surface tension help a plant?", explain: "Plants have very narrow vessels called xylem. Because of surface tension, the water absorbed by the roots rises in these vessels by capillary action and reaches the upper parts." },
      { id: "forc-IX-10", type: "written", prompt: "10. Which has greater viscosity, oil or honey? Why?", explain: "Honey. The frictional force between its layers is greater than in oil, so honey flows more slowly." },
    ],
  },
  {
    id: "X", title: "X. Answer in a few sentences", instruction: WRITE,
    questions: [
      { id: "forc-X-1", type: "written", prompt: "1. Define friction. Give two examples of the utility of friction in day to day life.", explain: "Friction is the force that arises when two or more bodies in contact move, or tend to move, relative to each other. It opposes the motion.\nUses:\n1. We can walk without slipping.\n2. We can write with a pen on paper." },
      { id: "forc-X-2", type: "written", prompt: "2. Write down three ways of minimising friction.", explain: "1. Use lubricants, such as grease or oil.\n2. Use ball bearings, so that sliding is replaced by rolling.\n3. Make the surfaces smooth by polishing. By your book, reducing the area of contact also reduces friction." },
      { id: "forc-X-3", type: "written", prompt: "3. How do sailors protect their ship during a heavy storm?", explain: "They pour soap powder or oil into the sea near the ship. This decreases the surface tension of the sea water and reduces the impact of the violent water on the ship." },
      { id: "forc-X-4", type: "written", prompt: "4. Write down three applications of Pascal’s law.", explain: "1. The hydraulic lift that raises vehicles in a service station.\n2. The brake system of automobiles.\n3. The hydraulic press that makes compressed bundles of cotton or cloth." },
      { id: "forc-X-5", type: "written", prompt: "5. Why is a ball bearing used in a cycle hub?", explain: "Rolling friction is smaller than sliding friction. The balls in the bearing replace sliding by rolling, so friction is less and the wheel turns easily." },
    ],
  },
  {
    id: "XI", title: "XI. Answer in detail", instruction: WRITE,
    questions: [
      { id: "forc-XI-1", type: "written", long: true, prompt: "1. “Friction is a necessary evil”- explain.", explain: "Friction is necessary because:\n1. We can hold objects in our hand.\n2. We can walk without slipping.\n3. We can write on paper.\n4. Vehicles move safely and brakes work.\n5. We can light a matchstick, tie a knot or fix a nail.\n\nFriction is an evil because:\n1. It wears out screws, gears and the soles of shoes.\n2. Extra effort is needed to run machines, so energy is wasted.\n3. It produces heat, which damages machines.\n\nWe need friction although it does harm. So it is called a necessary evil." },
      { id: "forc-XI-2", type: "written", long: true, prompt: "2. Give the different types of friction and explain each with an example.", explain: "Friction has two basic types.\n\nStatic friction: the friction experienced by bodies at rest. Example: a knot in a thread.\n\nKinetic friction: the friction that exists during the motion of bodies. It has two kinds:\n1. Sliding friction acts when a body slides over the surface of another body. Example: pushing a book on a table.\n2. Rolling friction acts when a body rolls over another surface. Example: the wheels of a trolley.\n\nRolling friction is less than sliding friction." },
      { id: "forc-XI-3", type: "written", long: true, prompt: "3. Describe an experiment to prove that friction depends on the nature of a surface.", explain: "Things needed: notebooks, a wide scale, a glass marble, paper, a glass plate, cotton cloth and a wooden plank.\n\nMethod:\n1. Arrange some notebooks and rest one end of the scale on them to make a slope.\n2. Place the paper near the lower end of the scale.\n3. Release the marble from the top and let it roll over the paper until it stops.\n4. Measure the distance.\n5. Repeat with glass, cotton cloth and wood, from the same height.\n\nObservation: the marble covers the least distance on cotton cloth and the greatest on glass.\n\nConclusion: a rough surface gives more friction than a smooth one. So friction depends on the nature of the surface." },
      { id: "forc-XI-4", type: "written", long: true, prompt: "4. Explain how friction can be minimised.", explain: "1. Lubricants: grease, coconut oil, graphite or castor oil fill the gaps in the irregular surfaces. They form a smooth layer and prevent direct contact between the rough surfaces.\n2. Ball bearings: rolling friction is smaller than sliding friction. Ball bearings replace sliding by rolling, as in a cycle hub.\n3. Area of contact: by your book, a smaller area of contact gives less friction.\n4. Polishing: smoother surfaces have fewer irregularities." },
      { id: "forc-XI-5", type: "written", long: true, prompt: "5. Describe an experiment to prove that the pressure in a liquid increases with depth.", explain: "Things needed: a plastic bottle, a pin and water.\n\nMethod:\n1. Make three holes on one side of the bottle at different heights.\n2. Place the bottle on a raised block.\n3. Pour water into it and let it flow through the holes.\n\nObservation: the water from the lowest hole comes out with the greatest force and falls farthest. The water from the topmost hole comes out with the least force and falls nearest.\n\nConclusion: the lowest hole is the deepest. So the pressure in a liquid increases with depth." },
    ],
  },
  {
    id: "XII", title: "XII. Hot corner", instruction: "Think it through, write your answer, then compare.",
    questions: [
      { id: "forc-XII-1", type: "written", prompt: "1. Why is it not advisable to take a fountain pen while travelling in an aeroplane?", explain: "The air pressure in the cabin becomes lower when the aeroplane goes up. The air inside the pen still has a higher pressure. It pushes the ink out, so the pen leaks and spoils the clothes." },
      { id: "forc-XII-2", type: "written", prompt: "2. Is there any possibility of making a special device to measure the magnitude of friction directly?", explain: "Yes. A device called a tribometer measures friction. You can also make a simple one: tie a spring balance to a block and pull it slowly along the table at a steady speed. The reading of the balance is equal to the force of friction." },
      { id: "forc-XII-3", type: "written", long: true, prompt: "3. Vidhya posts a question: Mercury is costly. So, instead of mercury can we use water as a barometric liquid? Answer to Vidhya and explain the difficulty of constructing a water barometer.", explain: "In theory we can, but it is not practical.\n\nMercury is about 13.6 times denser than water. The atmosphere holds up 76 cm of mercury, so it holds up 13.6 times as much water:\n76 cm × 13.6 = about 1034 cm, which is a little more than 10 metres.\n\nThe tube would be as tall as a three-storey building. It would be hard to make, to carry and to read. Water also evaporates into the space at the top, which makes the reading wrong. So mercury is used." },
      { id: "forc-XII-4", type: "written", long: true, prompt: "4. A bubble rises from the bottom of a pond to its surface by increasing its radius by 3 times its value when it was at the bottom. Calculate the depth of the pond. (Hint: Pressure depends on the depth of the pond. Volume is inversely related to pressure.) [Science Olympiad]", explain: "Take the radius at the bottom as r and at the surface as 3r.\n\nVolume depends on r × r × r. So the volume becomes 3 × 3 × 3 = 27 times.\nVolume is inversely related to pressure. So the pressure at the bottom is 27 times the pressure at the surface.\n\nPressure at the surface = 1 atm. Pressure at the bottom = 27 atm.\nPressure due to the water alone = 27 − 1 = 26 atm.\n\nAbout 10 m of water gives 1 atm.\nDepth = 26 × 10 = about 260 m.", bookNote: "This is an Olympiad question, beyond Class 8. It takes “by 3 times” to mean 3 times the old radius. A real pond is not so deep." },
    ],
  },
];
