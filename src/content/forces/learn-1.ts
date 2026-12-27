import type { Box, LearnPart } from "@/lib/types";

/** Explains everything printed on pages 16 to 20, in the order of the book.
 *  scripts/check-content.ts fails if a line of the book is not inside one of these boxes. */
export const part = (page: number, box: Box, title: string, en: string[], ta: string[], bookNote?: string): LearnPart => ({ page, box, title, en, ta, bookNote });

export const force: LearnPart[] = [
  part(16, [13, 24, 75, 31], "What you will learn", [
    "This box lists what you can do after this unit. The big idea is force, which is a push or a pull. From force we go to pressure, first in air and then in liquids.",
    "After that come surface tension, viscosity and friction, and a few easy sums. Do not worry about new words. Each one is explained when we reach it.",
  ], [
    "இந்த அலகை முடித்த பிறகு உங்களால் என்ன செய்ய முடியும் என்பதை இந்தப் பெட்டி சொல்கிறது. முக்கியக் கருத்து விசை, அதாவது தள்ளுதல் அல்லது இழுத்தல். விசையிலிருந்து அழுத்தத்துக்குச் செல்வோம்: முதலில் காற்றில், பிறகு திரவங்களில்.",
    "அதன் பிறகு பரப்பு இழுவிசை, பாகுநிலை, உராய்வு, சில எளிய கணக்குகள் வரும். புதிய சொற்களைப் பற்றிக் கவலை வேண்டாம். அந்த இடம் வரும்போது ஒவ்வொன்றையும் விளக்குவோம்.",
  ]),
  part(16, [13, 56.5, 36, 20], "Introduction: one word for many questions", [
    "Look around on your way to school. A bus is moving, a stone is lying still, a ball rolls and then stops. Your book asks what makes things move, and what brings them to rest.",
    "One word answers all of these questions: force. The rest of this unit is about that word.",
  ], [
    "பள்ளிக்கு வரும் வழியில் சுற்றிப் பாருங்கள். ஒரு பேருந்து நகர்கிறது, ஒரு கல் அசையாமல் கிடக்கிறது, ஒரு பந்து உருண்டு நிற்கிறது. பொருள்களை நகர்த்துவது எது, அவற்றை நிறுத்துவது எது என்று புத்தகம் கேட்கிறது.",
    "இந்த எல்லாக் கேள்விகளுக்கும் ஒரே சொல்தான் விடை: விசை. இந்த அலகு முழுவதும் அந்தச் சொல்லைப் பற்றியதுதான்.",
  ]),
  part(16, [13, 77.4, 36, 13.6], "Force in everyday actions", [
    "You use force all day. You pull the cap off a pen. You push a door. You kick a football, strike a carrom coin, and press dough flat to make a chapatti.",
    "Try to sort them: which are pushes and which are pulls? Opening a door can be either one, depending on which side you stand.",
  ], [
    "நாள் முழுவதும் நீங்கள் விசையைப் பயன்படுத்துகிறீர்கள். பேனா மூடியை இழுக்கிறீர்கள். கதவைத் தள்ளுகிறீர்கள். கால்பந்தை உதைக்கிறீர்கள், கேரம் காயை அடிக்கிறீர்கள், சப்பாத்தி மாவை அழுத்தித் தட்டையாக்குகிறீர்கள்.",
    "இவற்றில் எது தள்ளுதல், எது இழுத்தல் என்று பிரித்துப் பாருங்கள். கதவைத் திறப்பது இரண்டில் எதுவாகவும் இருக்கலாம்; நீங்கள் எந்தப் பக்கம் நிற்கிறீர்கள் என்பதைப் பொறுத்தது.",
  ]),
  part(16, [52, 56, 36, 8.4], "Force is a push or a pull", [
    "Force is the action of a push or a pull. It can make a still object move, or bring a moving object to rest.",
    "It can also change shape and size. Press a sponge and it becomes flat. Pull a rubber band and it becomes long.",
  ], [
    "தள்ளுதல் அல்லது இழுத்தல் என்னும் செயலே விசை. அது அசையாத பொருளை நகர்த்தும்; நகரும் பொருளை நிறுத்தும்.",
    "அது வடிவத்தையும் அளவையும்கூட மாற்றும். பஞ்சை அழுத்தினால் தட்டையாகும். ரப்பர் பட்டையை இழுத்தால் நீளமாகும்.",
  ]),
  part(16, [52, 64.6, 36, 15.6], "Activity 1: tug of war", [
    "Make two groups. Each group stands in a line and holds one side of a rope. When the game starts, both groups pull. Watch which way the rope and the students move.",
    "Before you read on, decide who wins. Is it the group with more students, or the group that pulls harder?",
  ], [
    "இரண்டு குழுக்களாகப் பிரியுங்கள். ஒவ்வொரு குழுவும் வரிசையாக நின்று கயிற்றின் ஒரு பக்கத்தைப் பிடிக்க வேண்டும். விளையாட்டு தொடங்கியதும் இரண்டு குழுக்களும் இழுக்கும். கயிறும் மாணவர்களும் எந்தப் பக்கம் நகர்கிறார்கள் என்று பாருங்கள்.",
    "மேலே படிக்கும் முன் யார் வெல்வார்கள் என்று முடிவு செய்யுங்கள். அதிக மாணவர்கள் உள்ள குழுவா, அதிக விசையுடன் இழுக்கும் குழுவா?",
  ]),
  part(16, [52, 80.8, 36, 10.2], "Who wins the tug of war?", [
    "The group that pulls with the greater force wins. The rope moves in the direction of the greater force.",
    "Suppose the left team pulls with 300 newton and the right team with 250 newton. The rope moves to the left. If both pull with the same force, the rope stays where it is.",
  ], [
    "அதிக விசையுடன் இழுக்கும் குழு வெல்லும். அதிக விசை உள்ள திசையில் கயிறு நகரும்.",
    "இடது குழு 300 நியூட்டன், வலது குழு 250 நியூட்டன் விசையுடன் இழுப்பதாக வைத்துக்கொள்வோம். கயிறு இடது பக்கம் நகரும். இருவரும் ஒரே அளவு விசையுடன் இழுத்தால் கயிறு அதே இடத்தில் இருக்கும்.",
  ]),
  part(17, [13, 9, 36, 10.4], "Definition of force", [
    "Learn this definition well. Force is that which changes, or tends to change, four things: the state of rest, the state of uniform motion, the direction of motion, or the shape of a body.",
    "“Tends to change” matters. If you push a wall, it does not move, but you are still applying a force. Your push is trying to change its state.",
  ], [
    "இந்த வரையறையை நன்றாகக் கற்றுக்கொள்ளுங்கள். நான்கில் ஒன்றை மாற்றுவது அல்லது மாற்ற முயல்வதே விசை: ஓய்வு நிலை, சீரான இயக்க நிலை, இயங்கும் திசை, பொருளின் வடிவம்.",
    "“மாற்ற முயல்வது” என்பது முக்கியம். சுவரைத் தள்ளினால் அது நகராது; ஆனாலும் நீங்கள் விசையைச் செலுத்துகிறீர்கள். உங்கள் விசை அதன் நிலையை மாற்ற முயல்கிறது.",
  ]),
  part(17, [13, 19.4, 36, 9.6], "Force has a size and a direction", [
    "To describe a force you must say two things: how big it is and which way it acts. “10 newton to the right” is complete. “10 newton” alone is not.",
    "A quantity that needs both a magnitude and a direction is called a vector quantity. Force is measured in newton, written as N. Holding an average apple needs about 1 newton.",
  ], [
    "ஒரு விசையை விவரிக்க இரண்டைச் சொல்ல வேண்டும்: அதன் அளவு, அது செயல்படும் திசை. “வலது பக்கம் 10 நியூட்டன்” என்பது முழுமையானது. “10 நியூட்டன்” என்பது மட்டும் போதாது.",
    "எண்மதிப்பும் திசையும் தேவைப்படும் அளவு வெக்டார் அளவு எனப்படும். விசையின் அலகு நியூட்டன் (N). ஒரு சராசரி ஆப்பிளைக் கையில் தாங்க ஏறத்தாழ 1 நியூட்டன் விசை தேவை.",
  ]),
  part(17, [13, 29.4, 36, 21.8], "A greater force has a greater effect", [
    "Now the book asks what decides the effect of a force. The first answer is the size of the force. A batsman who wants the ball to reach the boundary must strike it with a greater force.",
    "Try it with a carrom coin. A soft touch moves it a little. A strong strike sends it across the board.",
  ], [
    "ஒரு விசையின் விளைவை எது தீர்மானிக்கிறது என்று புத்தகம் இப்போது கேட்கிறது. முதல் விடை விசையின் அளவு. பந்து எல்லைக் கோட்டை அடைய வேண்டுமென்றால் மட்டையாளர் அதை அதிக விசையுடன் அடிக்க வேண்டும்.",
    "கேரம் காயில் செய்து பாருங்கள். மெதுவாகத் தொட்டால் சிறிது நகரும். பலமாக அடித்தால் பலகையைக் கடந்து செல்லும்.",
  ]),
  part(17, [13, 51.2, 36, 30.2], "Activity 2: a balloon on many pins", [
    "Does the area also matter? This activity finds out. Fix many sharp pins close together on a board, in rows and columns. Rest a big blown up balloon gently on the pins, and place a small book on top of it.",
    "Say what you expect first. Most people think the balloon will burst at once. The picture shows a balloon sitting on the pins. Pins are sharp, so do this only with a teacher or an adult.",
  ], [
    "பரப்பும் முக்கியமா? இந்தச் செயல்பாடு அதைக் கண்டுபிடிக்கிறது. ஒரு பலகையில் பல கூர்மையான ஊசிகளை வரிசையாக, நெருக்கமாகப் பொருத்துங்கள். ஊதிய பெரிய பலூனை ஊசிகளின் மேல் மெதுவாக வையுங்கள்; அதன் மேல் ஒரு சிறிய புத்தகத்தை வையுங்கள்.",
    "என்ன நடக்கும் என்று முதலில் யோசியுங்கள். பலூன் உடனே வெடிக்கும் என்றுதான் பலர் நினைப்பார்கள். ஊசிகளின் மேல் பலூன் இருப்பதைப் படம் காட்டுகிறது. ஊசிகள் கூர்மையானவை; ஆசிரியர் அல்லது பெரியவருடன் மட்டும் செய்யுங்கள்.",
  ]),
  part(17, [13, 82, 36, 9], "The balloon does not burst", [
    "This is the surprise: the balloon stays whole. Yet a single pin would burst it straight away.",
    "So more pins are safer than one pin. That sounds strange. The reason starts here and continues at the top of the next column.",
  ], [
    "இதுதான் ஆச்சரியம்: பலூன் வெடிக்கவில்லை. ஆனால் ஒரே ஓர் ஊசி அதை உடனே வெடிக்கச் செய்யும்.",
    "ஒரு ஊசியைவிடப் பல ஊசிகள் பாதுகாப்பானவை. இது விசித்திரமாகத் தோன்றும். இதன் காரணம் இங்கே தொடங்கி அடுத்த பத்தியின் மேலே தொடர்கிறது.",
  ]),
  part(17, [52, 9, 36, 15.4], "Many pins share the force", [
    "With one pin, the whole force falls on one tiny point. The pressure there is very large, so the rubber breaks.",
    "With a hundred pins, the same force is shared. Each pin pushes with only one hundredth of it. That is too little to break the rubber.",
  ], [
    "ஒரே ஊசி என்றால் முழு விசையும் ஒரு சிறு புள்ளியில் விழுகிறது. அங்கே அழுத்தம் மிக அதிகம்; அதனால் ரப்பர் கிழிகிறது.",
    "நூறு ஊசிகள் என்றால் அதே விசை பகிரப்படுகிறது. ஒவ்வோர் ஊசியும் நூறில் ஒரு பங்கு விசையுடன்தான் தள்ளுகிறது. ரப்பரைக் கிழிக்க அது போதாது.",
  ]),
  part(17, [52, 24.4, 36, 6], "Conclusion: force and area", [
    "The effect of a force depends on two things: the magnitude of the force and the area over which it acts.",
    "Keep this sentence in mind. Pressure, the next lesson, is built from exactly these two things.",
  ], [
    "ஒரு விசையின் விளைவு இரண்டைப் பொறுத்தது: விசையின் எண்மதிப்பு, அது செயல்படும் பரப்பு.",
    "இந்த வாக்கியத்தை நினைவில் வையுங்கள். அடுத்த பாடமான அழுத்தம் இந்த இரண்டிலிருந்துதான் வருகிறது.",
  ]),
];

export const pressure: LearnPart[] = [
  part(17, [52, 30.6, 36, 8.8], "Thrust", [
    "Thrust is a force that acts perpendicularly on a surface. Perpendicular means at a right angle, straight into the surface and not sideways.",
    "When you press a drawing pin into a board, you push straight in. That is thrust. Thrust is a force, so its unit is also the newton.",
  ], [
    "ஒரு பரப்பின் மீது செங்குத்தாகச் செயல்படும் விசையே உந்து விசை. செங்குத்து என்றால் பக்கவாட்டில் அல்ல, பரப்புக்கு நேராக, 90° கோணத்தில்.",
    "வரைபட ஊசியைப் பலகையில் அழுத்தும்போது நேராக உள்ளே தள்ளுகிறீர்கள். அதுதான் உந்து விசை. உந்து விசையும் ஒரு விசைதான்; அதனால் அதன் அலகும் நியூட்டன்.",
  ]),
  part(17, [52, 40.4, 36, 14], "Pressure: force on one square metre", [
    "Pressure is the force or thrust acting perpendicularly on one square metre of a surface. It tells you how strongly the force is packed into an area.",
    "The unit of pressure is the pascal, written as Pa. One pascal is the same as one newton on one square metre.",
  ], [
    "ஒரு சதுர மீட்டர் பரப்பின் மீது செங்குத்தாகச் செயல்படும் விசை அல்லது உந்து விசையே அழுத்தம். விசை ஒரு பரப்பில் எவ்வளவு செறிவாக இருக்கிறது என்பதை அது சொல்கிறது.",
    "அழுத்தத்தின் அலகு பாஸ்கல் (Pa). ஒரு சதுர மீட்டரில் ஒரு நியூட்டன் விசை செயல்படுவதே ஒரு பாஸ்கல்.",
  ]),
  part(17, [52, 54.4, 36, 12.2], "The formula: P = F ÷ A", [
    "Pressure is force divided by area. P is pressure, F is force and A is area. More force gives more pressure. More area gives less pressure.",
    "Try easy numbers. 20 newton on 2 square metres gives 10 pascal. The same 20 newton on 4 square metres gives only 5 pascal. The unit is named after the French scientist Blaise Pascal.",
  ], [
    "அழுத்தம் என்பது விசையைப் பரப்பால் வகுத்தால் கிடைப்பது. P என்பது அழுத்தம், F என்பது விசை, A என்பது பரப்பு. விசை கூடினால் அழுத்தம் கூடும். பரப்பு கூடினால் அழுத்தம் குறையும்.",
    "எளிய எண்களில் பாருங்கள். 2 சதுர மீட்டரில் 20 நியூட்டன் செயல்பட்டால் 10 பாஸ்கல். அதே 20 நியூட்டன் 4 சதுர மீட்டரில் செயல்பட்டால் 5 பாஸ்கல் மட்டுமே. பிரெஞ்சு விஞ்ஞானி பிளெய்ஸ் பாஸ்கலின் பெயரே இந்த அலகுக்கு வைக்கப்பட்டது.",
  ]),
  part(17, [52, 67.6, 36, 22.8], "Solved problem 2.1: an elephant’s foot", [
    "The elephant weighs 4000 N and stands on four legs. So each leg carries 4000 ÷ 4 = 1000 N. This is the step many students forget.",
    "The sole of one foot has an area of 0.1 square metre. Now use the formula: pressure = force ÷ area = 1000 ÷ 0.1. The answer is on the next page.",
  ], [
    "யானையின் எடை 4000 N; அது நான்கு கால்களில் நிற்கிறது. எனவே ஒவ்வொரு காலும் 4000 ÷ 4 = 1000 N தாங்குகிறது. பல மாணவர்கள் மறக்கும் படி இதுதான்.",
    "ஒரு பாதத்தின் பரப்பு 0.1 சதுர மீட்டர். இப்போது சூத்திரத்தைப் பயன்படுத்துங்கள்: அழுத்தம் = விசை ÷ பரப்பு = 1000 ÷ 0.1. விடை அடுத்த பக்கத்தில் உள்ளது.",
  ], "Real elephants are much heavier than 4000 N. An adult weighs about 40,000 N or more. The method is the same, so use the numbers given in the question."),
  part(18, [13, 9, 36, 7.6], "The answer: 10,000 newton on each square metre", [
    "Dividing by 0.1 is the same as multiplying by 10. So 1000 ÷ 0.1 = 10,000. The pressure under one foot is 10,000 pascal.",
    "The book also writes it as ten to the power four newton per square metre. It is the same number in a short form.",
  ], [
    "0.1-ஆல் வகுப்பதும் 10-ஆல் பெருக்குவதும் ஒன்றுதான். எனவே 1000 ÷ 0.1 = 10,000. ஒரு காலுக்குக் கீழ் அழுத்தம் 10,000 பாஸ்கல்.",
    "புத்தகம் இதைப் பத்தின் நான்காம் அடுக்கு என்றும் எழுதுகிறது. அது அதே எண்ணின் சுருக்க வடிவம்தான்.",
  ]),
  part(18, [13, 16.7, 36, 8.6], "How to increase pressure", [
    "There are two ways to get more pressure: push harder, or push on a smaller area.",
    "Think of cutting a tomato. You can press the knife harder, or you can use a sharper knife. The sharper knife is easier because its edge has a tiny area.",
  ], [
    "அழுத்தத்தை அதிகரிக்க இரண்டு வழிகள்: அதிக விசையுடன் தள்ளலாம், அல்லது சிறிய பரப்பில் தள்ளலாம்.",
    "தக்காளியை வெட்டுவதை நினையுங்கள். கத்தியை இன்னும் அழுத்தலாம்; அல்லது கூர்மையான கத்தியைப் பயன்படுத்தலாம். கூர்மையான கத்தியின் விளிம்பு மிகச் சிறிய பரப்பு கொண்டது; அதனால் அது எளிது.",
  ]),
  part(18, [13, 25.3, 36, 11.2], "Sharp things need little force", [
    "An axe, a nail, a knife and an injection needle all have a very thin edge or point. The area is small, so even a small force gives a large pressure.",
    "That is why a needle goes through cloth easily, but your finger does not, even when you push with the same force.",
  ], [
    "கோடரி, ஆணி, கத்தி, ஊசி எல்லாவற்றுக்கும் மிக மெல்லிய விளிம்பு அல்லது முனை இருக்கும். பரப்பு சிறியது; அதனால் சிறிய விசையும் பெரிய அழுத்தத்தைத் தரும்.",
    "அதனால்தான் ஊசி துணியில் எளிதாக நுழைகிறது. அதே விசையுடன் விரலால் தள்ளினால் நுழையாது.",
  ]),
  part(18, [13, 36.5, 36, 11], "Why camels walk easily on sand", [
    "Here we want less pressure, so we need more area. A camel has large padded feet. Its weight is spread over a wide area, so the feet do not sink deep into the sand.",
    "Your own shoe has a smaller area. That is why walking on loose beach sand is tiring.",
  ], [
    "இங்கே அழுத்தம் குறைவாக இருக்க வேண்டும்; அதனால் பரப்பு அதிகமாக வேண்டும். ஒட்டகத்தின் பாதம் அகலமானது, மெத்தை போன்றது. எடை அதிகப் பரப்பில் பரவுவதால் கால்கள் மணலில் ஆழமாகப் புதைவதில்லை.",
    "உங்கள் காலணியின் பரப்பு சிறியது. அதனால்தான் கடற்கரை மணலில் நடப்பது களைப்பாக இருக்கிறது.",
  ]),
  part(18, [13, 47.8, 36, 41], "Wheels, straps and flat tyres", [
    "Three examples of area at work. A heavy lorry has many wheels, so its weight is shared over more road. A school bag has broad straps, so the weight is spread over more of your shoulder. The picture shows such bags.",
    "The third one is a car with a flat tyre. A flat tyre touches more of the road and bends as it rolls. It drags, so the car is hard to drive.",
  ], [
    "பரப்பு எப்படி உதவுகிறது என்பதற்கு மூன்று எடுத்துக்காட்டுகள். கனரக லாரிக்குப் பல சக்கரங்கள்; அதனால் எடை அதிகச் சாலைப் பரப்பில் பகிரப்படுகிறது. பள்ளிப் பைக்கு அகலமான பட்டைகள்; அதனால் எடை தோளில் அதிக இடத்தில் பரவுகிறது. அத்தகைய பைகளைப் படம் காட்டுகிறது.",
    "மூன்றாவது, காற்று இறங்கிய டயர் உள்ள கார். அந்த டயர் சாலையை அதிகமாகத் தொடுகிறது; உருளும்போது வளைகிறது. அது இழுப்பதால் காரை ஓட்டுவது கடினம்.",
  ]),
];

export const atmosphere: LearnPart[] = [
  part(18, [52, 9.4, 36, 18.4], "We live at the bottom of an ocean of air", [
    "Air is all around us. This cover of air around the Earth is called the atmosphere. It goes up for many kilometres.",
    "Air has weight, although you cannot see it. All that air above presses on everything on the Earth, and on you too.",
  ], [
    "நம்மைச் சுற்றிலும் காற்று உள்ளது. பூமியைச் சுற்றியுள்ள இந்தக் காற்று உறையே வளிமண்டலம். அது பல கிலோமீட்டர் உயரம் வரை உள்ளது.",
    "காற்றைப் பார்க்க முடியாவிட்டாலும் அதற்கு எடை உண்டு. மேலே உள்ள அந்தக் காற்று முழுவதும் பூமியில் உள்ள எல்லாவற்றையும், உங்களையும் அழுத்துகிறது.",
  ]),
  part(18, [52, 27.8, 36, 11.2], "What is atmospheric pressure?", [
    "Atmospheric pressure is the force, or weight, of the air acting on one unit area of the Earth’s surface. We measure it with a barometer, which was invented by Torricelli.",
    "Why are we not crushed? The fluids and air inside your body push outward with an equal pressure, so you do not feel it.",
  ], [
    "பூமியின் பரப்பில் ஓரலகுப் பரப்பின் மீது செயல்படும் காற்றின் விசை அல்லது எடையே வளிமண்டல அழுத்தம். இதைக் காற்றழுத்தமானியால் அளக்கிறோம்; அதைக் கண்டுபிடித்தவர் டாரிசெல்லி.",
    "அப்படியென்றால் நாம் ஏன் நசுங்குவதில்லை? உடலுக்குள் உள்ள திரவங்களும் காற்றும் அதே அளவு அழுத்தத்துடன் வெளியே தள்ளுகின்றன. அதனால் நாம் அதை உணர்வதில்லை.",
  ]),
  part(18, [52, 39.1, 36, 4], "Higher up, less pressure", [
    "As you go higher, there is less air above you, so the atmospheric pressure is lower.",
    "In Ooty the pressure is less than in Chennai. Your ears may pop on the hill road because of this change.",
  ], [
    "உயரே செல்லச் செல்ல உங்களுக்கு மேலே உள்ள காற்று குறைகிறது; அதனால் வளிமண்டல அழுத்தமும் குறைகிறது.",
    "ஊட்டியில் அழுத்தம் சென்னையைவிடக் குறைவு. மலைப் பாதையில் காது அடைப்பது போல் இருப்பது இந்த மாற்றத்தால்தான்.",
  ]),
  part(18, [52, 43.1, 36, 22.2], "Measuring air with mercury", [
    "A simple barometer is a long glass tube of mercury, standing upside down in a dish of mercury. The air presses on the mercury in the dish and holds up the column in the tube.",
    "At sea level the column is about 76 cm, or 760 mm, high. We call this pressure 1 atm. If you tilt the tube, more of the tube fills, but the vertical height of the mercury stays the same.",
  ], [
    "எளிய காற்றழுத்தமானி என்பது பாதரசம் நிறைந்த நீண்ட கண்ணாடிக் குழாய்; அது பாதரசக் கிண்ணத்தில் தலைகீழாக நிற்கும். காற்று கிண்ணத்தில் உள்ள பாதரசத்தை அழுத்தி, குழாயில் உள்ள பாதரசத் தூணைத் தாங்குகிறது.",
    "கடல் மட்டத்தில் அந்தத் தூணின் உயரம் ஏறத்தாழ 76 செ.மீ., அதாவது 760 மி.மீ. இந்த அழுத்தமே ஒரு வளிமண்டல அழுத்தம் (1 atm). குழாயைச் சாய்த்தால் குழாயில் அதிக நீளம் நிரம்பும்; ஆனால் பாதரசத்தின் செங்குத்து உயரம் மாறாது.",
  ]),
  part(18, [52, 67, 36, 21.4], "More to know: cooking on a mountain", [
    "Water boils when it can push against the air above it. High on a mountain the air presses less, so water boils earlier, at about 80°C in the book’s example.",
    "Boiling water there is not as hot as at home, so rice and dal cook slowly. A pressure cooker helps, because it keeps the steam in and raises the pressure.",
  ], [
    "மேலே உள்ள காற்றின் அழுத்தத்தை எதிர்க்க முடியும்போது நீர் கொதிக்கிறது. உயர்ந்த மலையில் காற்றின் அழுத்தம் குறைவு; அதனால் நீர் முன்னதாகவே கொதிக்கிறது. புத்தகத்தின் எடுத்துக்காட்டில் 80°C.",
    "அங்கே கொதிக்கும் நீர் வீட்டில் கொதிக்கும் நீரைப் போல் சூடாக இருக்காது; அதனால் அரிசியும் பருப்பும் மெதுவாக வேகும். பிரஷர் குக்கர் நீராவியை உள்ளே வைத்து அழுத்தத்தை உயர்த்துவதால் உதவுகிறது.",
  ]),
  part(19, [13, 9, 36, 17.4], "The value of 1 atm", [
    "One atmosphere is the pressure of a mercury column 76 cm high. In SI units it is about 1.01 × 10⁵ newton on each square metre. For easy sums we use 1,00,000 pascal.",
    "How big is that? It is like 1,00,000 newton, the weight of a loaded lorry, resting on a square one metre long and one metre wide. Remember the unit too: newton per square metre, or pascal.",
  ], [
    "76 செ.மீ. உயரப் பாதரசத் தூணின் அழுத்தமே ஒரு வளிமண்டல அழுத்தம். SI அலகில் அது ஒவ்வொரு சதுர மீட்டரிலும் ஏறத்தாழ 1.01 × 10⁵ நியூட்டன். எளிய கணக்குகளுக்கு 1,00,000 பாஸ்கல் என்று எடுத்துக்கொள்கிறோம்.",
    "அது எவ்வளவு பெரியது? ஒரு மீட்டர் நீளம், ஒரு மீட்டர் அகலம் உள்ள சதுரத்தின் மீது 1,00,000 நியூட்டன், அதாவது சரக்கேற்றிய ஒரு லாரியின் எடை இருப்பது போல. அலகையும் நினைவில் வையுங்கள்: சதுர மீட்டருக்கு நியூட்டன், அல்லது பாஸ்கல்.",
  ]),
  part(19, [13, 27.4, 36, 27.6], "Activity 3: the egg that will not go in", [
    "Remove the shell of a boiled egg and place the egg on the mouth of a conical flask. It is too wide, so it sits there, as in the picture. Take it off.",
    "Now burn a piece of paper and drop it inside. After a few seconds put the egg back on the mouth. Watch it for some time. Fire is used here, so do this only with your teacher.",
  ], [
    "வேகவைத்த முட்டையின் ஓட்டை நீக்கிவிட்டு, அதைக் கூம்புக் குடுவையின் வாயில் வையுங்கள். முட்டை அகலமானது; அதனால் படத்தில் உள்ளது போல் அங்கேயே நிற்கும். அதை எடுத்துவிடுங்கள்.",
    "இப்போது ஒரு காகிதத்தை எரித்து உள்ளே போடுங்கள். சில வினாடிகளுக்குப் பிறகு முட்டையை மீண்டும் வாயில் வையுங்கள். சிறிது நேரம் கவனியுங்கள். இதில் நெருப்பு உள்ளது; ஆசிரியருடன் மட்டும் செய்யுங்கள்.",
  ]),
  part(19, [13, 55, 36, 24.6], "Why the egg is pushed in", [
    "After the paper burns, the pressure of the air inside the flask becomes low. The air outside still has its full pressure. So the outside air pushes the egg in, and it drops to the bottom.",
    "Notice that nothing sucks the egg. It is pushed by the atmosphere. The same thing happens when you drink with a straw.",
  ], [
    "காகிதம் எரிந்த பிறகு குடுவைக்குள் இருக்கும் காற்றின் அழுத்தம் குறைகிறது. வெளிக்காற்றின் அழுத்தம் குறையவில்லை. எனவே வெளிக்காற்று முட்டையை உள்ளே தள்ளுகிறது; அது அடியில் விழுகிறது.",
    "முட்டையை எதுவும் உறிஞ்சவில்லை என்பதைக் கவனியுங்கள். வளிமண்டலம்தான் அதைத் தள்ளுகிறது. உறிஞ்சு குழாயில் குடிக்கும்போதும் இதுவே நடக்கிறது.",
  ], "The book says the pressure falls because the oxygen is used up. Write that in the exam. The main reason is a little different: the flame heats the air and some of it escapes. When the flame goes out, the air inside cools, so its pressure drops."),
];

export const liquids: LearnPart[] = [
  part(19, [13, 81, 36, 10], "Buoyant force: water pushes up", [
    "Push an empty bottle down into a bucket of water. You can feel the water pushing it back up. This upward force acts on anything that is in water.",
    "The sentence goes on at the top of the next column.",
  ], [
    "காலி பாட்டிலை வாளி நீரில் கீழே அழுத்துங்கள். நீர் அதை மேலே தள்ளுவதை உணர முடியும். நீரில் உள்ள எல்லாப் பொருள்களின் மீதும் இந்த மேல்நோக்கு விசை செயல்படுகிறது.",
    "இந்த வாக்கியம் அடுத்த பத்தியின் மேலே தொடர்கிறது.",
  ]),
  part(19, [52, 9, 36, 9.6], "Buoyancy and fluids", [
    "This upward force is called the buoyant force, and the effect is called buoyancy. Gases have it too: a helium balloon goes up because air pushes it up.",
    "Liquids and gases together are called fluids. The word fluid means something that can flow.",
  ], [
    "இந்த மேல்நோக்கிய விசையே மிதப்பு விசை; இந்த நிகழ்வே மிதப்புத் தன்மை. வாயுக்களுக்கும் இது உண்டு: ஹீலியம் பலூனைக் காற்று மேலே தள்ளுவதால் அது உயர்கிறது.",
    "திரவங்களும் வாயுக்களும் சேர்ந்து பாய்மங்கள் எனப்படும். பாயக்கூடியது என்பதே அதன் பொருள்.",
  ]),
  part(19, [52, 18.7, 36, 13.4], "Float or sink?", [
    "Two forces act on an object in water. Its weight pulls it down and the buoyant force pushes it up. If the buoyant force is greater, it floats. If the weight is greater, it sinks.",
    "A steel spoon sinks but a steel ship floats. The ship is hollow and wide, so it pushes aside much more water and gets a much larger upward force.",
  ], [
    "நீரில் உள்ள பொருளின் மீது இரண்டு விசைகள் செயல்படுகின்றன. எடை அதைக் கீழே இழுக்கிறது; மிதப்பு விசை மேலே தள்ளுகிறது. மிதப்பு விசை அதிகமானால் மிதக்கும். எடை அதிகமானால் மூழ்கும்.",
    "எஃகுக் கரண்டி மூழ்குகிறது; ஆனால் எஃகுக் கப்பல் மிதக்கிறது. கப்பல் உள்ளே வெற்றிடமாகவும் அகலமாகவும் இருப்பதால் அதிக நீரை விலக்குகிறது; அதனால் அதிக மேல்நோக்கு விசை கிடைக்கிறது.",
  ], "Buoyant force greater than weight means the object rises. When it floats still on the surface, the two forces are equal."),
  part(19, [52, 32.6, 36, 18], "Liquids press on the base and the sides", [
    "A liquid takes the shape of its vessel and presses on every part it touches. It presses on the base and on the side walls too. Make a hole in the side of a water bottle and the water shoots out.",
    "How strongly it presses depends on depth. The deeper the point, the greater the pressure.",
  ], [
    "திரவம் பாத்திரத்தின் வடிவத்தைப் பெற்று, தொடும் எல்லா இடங்களையும் அழுத்துகிறது. அடிப்பகுதியை மட்டுமல்ல, பக்கச் சுவர்களையும் அழுத்துகிறது. நீர் பாட்டிலின் பக்கவாட்டில் துளையிட்டால் நீர் வேகமாக வெளியே வரும்.",
    "அது எவ்வளவு அழுத்துகிறது என்பது ஆழத்தைப் பொறுத்தது. ஆழம் கூடக் கூட அழுத்தம் கூடும்.",
  ]),
  part(19, [52, 50.6, 36, 34], "The manometer", [
    "A manometer measures the difference in pressure. Look at figure 2.2. It is a U shaped tube with a liquid in it. The pressure P₁ pushes on one side and P₂ pushes on the other.",
    "In the figure the liquid is lower on the P₁ side, so P₁ is greater. The height difference h tells how much greater. If both pressures were equal, the two levels would be the same.",
  ], [
    "அழுத்த வேறுபாட்டை அளக்கும் கருவி மேனோமீட்டர். படம் 2.2-ஐப் பாருங்கள். திரவம் உள்ள U வடிவக் குழாய் அது. ஒரு பக்கம் P₁ அழுத்தமும், மறுபக்கம் P₂ அழுத்தமும் தள்ளுகின்றன.",
    "படத்தில் P₁ பக்கம் திரவம் கீழே உள்ளது; எனவே P₁ அதிகம். எவ்வளவு அதிகம் என்பதை உயர வேறுபாடு h சொல்கிறது. இரண்டு அழுத்தங்களும் சமமாக இருந்தால் இரண்டு மட்டங்களும் ஒன்றாக இருக்கும்.",
  ]),
  part(19, [52, 84.7, 36, 6.2], "Rule (a): height of the liquid column", [
    "The first rule about liquid pressure: the pressure on the base depends on the height of the liquid column.",
    "A tall narrow glass of water has more pressure at its base than a wide shallow plate, even if the plate holds more water. Activity 4 on the next page shows it.",
  ], [
    "திரவ அழுத்தத்தைப் பற்றிய முதல் விதி: அடிப்பகுதியில் உள்ள அழுத்தம் திரவத் தூணின் உயரத்தைப் பொறுத்தது.",
    "அகலமான ஆழமற்ற தட்டில் அதிக நீர் இருந்தாலும், உயரமான குறுகிய டம்ளரின் அடியில்தான் அழுத்தம் அதிகம். அடுத்த பக்கத்தில் உள்ள செயல்பாடு 4 இதைக் காட்டுகிறது.",
  ]),
  part(20, [13, 9.6, 36, 25.2], "Activity 4: a balloon under a tube", [
    "Tie a balloon to the lower end of an open glass tube and pour in some water. The balloon swells a little. Pour more water into the tube and it swells more.",
    "Taller water, greater pressure at the bottom. The balloon is simply showing you the pressure.",
  ], [
    "இருபுறமும் திறந்த கண்ணாடிக் குழாயின் கீழ் முனையில் பலூனைக் கட்டி, சிறிது நீரை ஊற்றுங்கள். பலூன் சிறிது உப்பும். குழாயில் இன்னும் நீர் ஊற்றினால் அது மேலும் உப்பும்.",
    "நீரின் உயரம் கூடினால் அடியில் அழுத்தம் கூடும். பலூன் அந்த அழுத்தத்தைக் கண்ணால் காட்டுகிறது.",
  ]),
  part(20, [13, 35, 36, 14.4], "Rules (b) and (c)", [
    "First the book reminds you that we measure air pressure by the height of mercury, which is the same idea. Then come two more rules.",
    "Rule (b): at the same depth, a liquid presses equally in all directions. Rule (c): the pressure changes with depth. Activity 5 proves the first one and Activity 6 proves the second.",
  ], [
    "காற்றழுத்தத்தையும் பாதரசத்தின் உயரத்தால்தான் அளக்கிறோம் என்று புத்தகம் முதலில் நினைவுபடுத்துகிறது; அதுவும் இதே கருத்துதான். பிறகு இன்னும் இரண்டு விதிகள்.",
    "விதி (b): ஒரே ஆழத்தில் திரவம் எல்லாத் திசைகளிலும் சமமாக அழுத்துகிறது. விதி (c): ஆழத்துக்கு ஏற்ப அழுத்தம் மாறுகிறது. முதல் விதியைச் செயல்பாடு 5, இரண்டாவதைச் செயல்பாடு 6 நிரூபிக்கின்றன.",
  ]),
  part(20, [13, 50.4, 36, 39.8], "Activity 5: three holes at one height", [
    "Make three holes around a plastic bottle, all at the same height from the base. Pour in water. The picture shows what happens: the water comes out on every side and lands at the same distance.",
    "Same depth, same pressure, in all directions. Do this over a sink, and let an adult make the holes.",
  ], [
    "பிளாஸ்டிக் பாட்டிலைச் சுற்றி, அடியிலிருந்து ஒரே உயரத்தில் மூன்று துளைகள் இடுங்கள். நீரை ஊற்றுங்கள். என்ன நடக்கிறது என்பதைப் படம் காட்டுகிறது: எல்லாப் பக்கமும் நீர் வெளியேறி ஒரே தூரத்தில் விழுகிறது.",
    "ஒரே ஆழம், ஒரே அழுத்தம், எல்லாத் திசைகளிலும். தொட்டியின் மேல் வைத்துச் செய்யுங்கள்; துளையிடப் பெரியவரின் உதவியைக் கேளுங்கள்.",
  ]),
  part(20, [52, 9.6, 36, 53], "Activity 6: three holes at different heights", [
    "This time the holes are one above the other. The lowest hole sends the water out with the greatest force and the top hole with the least.",
    "Look at the drawing. The arrow on the left says that pressure increases with depth. The top jet is the low pressure jet and it falls close to the can. The bottom jet is the high pressure jet and it goes the farthest.",
  ], [
    "இம்முறை துளைகள் ஒன்றன் மேல் ஒன்றாக உள்ளன. மிகக் கீழே உள்ள துளையிலிருந்து நீர் அதிக விசையுடன் வருகிறது; மேலே உள்ள துளையிலிருந்து குறைந்த விசையுடன் வருகிறது.",
    "படத்தைப் பாருங்கள். ஆழத்துடன் அழுத்தம் கூடுகிறது என்று இடப்பக்க அம்புக்குறி சொல்கிறது. மேல் நீர்த்தாரை குறைந்த அழுத்தம் கொண்டது; பக்கத்திலேயே விழுகிறது. கீழ் நீர்த்தாரை அதிக அழுத்தம் கொண்டது; மிகத் தொலைவில் விழுகிறது.",
  ], "Place the bottle on a raised block, as in the drawing. If it stands flat on the table, the lowest jet meets the table almost at once and may not land farthest, although it is the fastest."),
  part(20, [52, 65, 36, 12.4], "Thinking corner: dams and divers", [
    "Water at the bottom of a dam is deepest, so it presses hardest there. The wall must be thicker and stronger at the bottom than at the top.",
    "A deep sea diver has a tall column of water above. Its pressure is very high. A special suit protects the body from that pressure and from the cold.",
  ], [
    "அணையின் அடியில் நீரின் ஆழம் அதிகம்; அங்கேதான் அழுத்தமும் அதிகம். எனவே சுவர் மேலே இருப்பதைவிட அடியில் தடிமனாகவும் வலுவாகவும் இருக்க வேண்டும்.",
    "ஆழ்கடலில் நீந்துபவருக்கு மேலே உயரமான நீர்த்தூண் உள்ளது. அதன் அழுத்தம் மிக அதிகம். அந்த அழுத்தத்திலிருந்தும் குளிரிலிருந்தும் சிறப்பு உடை அவரைப் பாதுகாக்கிறது.",
  ]),
  part(20, [52, 78.4, 36, 10], "Home assignments", [
    "Ask a doctor or nurse how blood pressure is measured. Look for the arm band that is filled with air, and note the two numbers. They are written in millimetres of mercury, the same unit as a barometer.",
    "Then read about Blaise Pascal. The pascal is named after him, and his law is your next lesson.",
  ], [
    "இரத்த அழுத்தம் எப்படி அளக்கப்படுகிறது என்று மருத்துவரிடமோ செவிலியரிடமோ கேளுங்கள். காற்று நிரப்பும் கைப்பட்டையைப் பாருங்கள்; இரண்டு எண்களைக் குறித்துக்கொள்ளுங்கள். அவை மில்லிமீட்டர் பாதரசத்தில் எழுதப்படும்; காற்றழுத்தமானியின் அதே அலகு.",
    "பிறகு பிளெய்ஸ் பாஸ்கலின் வாழ்க்கையைப் படியுங்கள். பாஸ்கல் அலகுக்கு அவர் பெயரே வைக்கப்பட்டது; அவரது விதியே அடுத்த பாடம்.",
  ], "The book prints his name as “Blasie”. The correct spelling is Blaise Pascal."),
];
