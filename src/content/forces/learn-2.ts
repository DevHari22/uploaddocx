import type { LearnPart } from "@/lib/types";
import { part } from "./learn-1";

/** Explains everything printed on pages 21 to 26, up to the textbook exercises. */
export const pascal: LearnPart[] = [
  part(21, [13, 9.6, 36, 43.4], "Activity 7: squeeze a ball full of water", [
    "Fill a rubber ball with water and make tiny holes all over it. Now press the ball at any one place. Water comes out of every hole, not only near your finger, and the streams look alike.",
    "Look at the picture. The red arrow is your push from outside. The black arrows show the pressure going out in every direction. Blaise Pascal was the first to explain this.",
  ], [
    "ரப்பர் பந்தில் நீரை நிரப்பி, அதைச் சுற்றிலும் சிறு துளைகள் இடுங்கள். இப்போது பந்தை ஏதாவது ஓர் இடத்தில் அழுத்துங்கள். விரலுக்குப் பக்கத்தில் மட்டுமல்ல, எல்லாத் துளைகளிலிருந்தும் நீர் ஒரே மாதிரி வரும்.",
    "படத்தைப் பாருங்கள். சிவப்பு அம்புக்குறி வெளியிலிருந்து நீங்கள் கொடுக்கும் அழுத்தம். கறுப்பு அம்புக்குறிகள் அந்த அழுத்தம் எல்லாத் திசைகளிலும் பரவுவதைக் காட்டுகின்றன. இதை முதலில் விளக்கியவர் பிளெய்ஸ் பாஸ்கல்.",
  ], "In a real ball the lower holes spray a little faster, because the water above them adds some pressure of its own."),
  part(21, [13, 54.4, 36, 10.6], "Pascal’s law", [
    "Learn this law. The pressure applied at any point of a liquid at rest, in a closed system, is distributed equally through all regions of the liquid.",
    "Closed system means the liquid has no way out. A liquid cannot be squeezed smaller easily, so it passes the push on to everything it touches.",
  ], [
    "இந்த விதியைக் கற்றுக்கொள்ளுங்கள். மூடிய அமைப்பில் ஓய்வில் உள்ள திரவத்தின் ஏதாவது ஒரு புள்ளியில் கொடுக்கப்படும் அழுத்தம், திரவத்தின் எல்லாப் பகுதிகளுக்கும் சமமாகப் பரவும்.",
    "மூடிய அமைப்பு என்றால் திரவம் வெளியேற வழி இல்லை. திரவத்தை எளிதில் சுருக்க முடியாது; அதனால் அது தொடும் எல்லாவற்றுக்கும் அந்த அழுத்தத்தைக் கடத்துகிறது.",
  ]),
  part(21, [13, 65.6, 36, 25], "Three machines that use Pascal’s law", [
    "A hydraulic lift raises a car in a service station. A small push on a narrow piston becomes a large push on a wide piston, because the pressure is the same but the area is bigger.",
    "Car brakes work the same way: your foot presses a liquid, and the liquid presses the brakes at all the wheels. A hydraulic press squeezes cotton or cloth into tight bundles that need less space.",
  ], [
    "சர்வீஸ் நிலையத்தில் நீரியல் உயர்த்தி காரைத் தூக்குகிறது. குறுகிய பிஸ்டனில் கொடுக்கும் சிறிய விசை, அகலமான பிஸ்டனில் பெரிய விசையாகிறது; ஏனெனில் அழுத்தம் ஒன்றுதான், பரப்பு அதிகம்.",
    "காரின் பிரேக்கும் இப்படித்தான்: உங்கள் கால் ஒரு திரவத்தை அழுத்துகிறது; அந்தத் திரவம் எல்லாச் சக்கரங்களின் பிரேக்கையும் அழுத்துகிறது. நீரியல் அழுத்தி பஞ்சையும் துணியையும் சிறிய கட்டுகளாக அழுத்துகிறது.",
  ]),
  part(21, [52, 9.6, 36, 40.6], "Activity 8: two syringes and a tube", [
    "Fill two equal syringes with water and join them with a plastic tube, as in the picture. There must be no air bubbles. Push one piston down and the other one moves up.",
    "Your hand never touches the second piston. The water carried the pressure to it. This is a tiny hydraulic lift.",
  ], [
    "இரண்டு ஒரே மாதிரியான சிரிஞ்சுகளில் நீரை நிரப்பி, படத்தில் உள்ளது போல் பிளாஸ்டிக் குழாயால் இணையுங்கள். காற்றுக் குமிழ்கள் இருக்கக் கூடாது. ஒரு பிஸ்டனைக் கீழே அழுத்தினால் மற்றொன்று மேலே நகரும்.",
    "உங்கள் கை இரண்டாவது பிஸ்டனைத் தொடவே இல்லை. நீர்தான் அழுத்தத்தை அங்கே கொண்டு சென்றது. இது ஒரு சிறிய நீரியல் உயர்த்தி.",
  ]),
];

export const surface: LearnPart[] = [
  part(21, [52, 51.2, 36, 25.3], "Surface tension: three puzzles", [
    "The lesson opens with three questions. Why are raindrops round? Why does water from a tiny opening come out as small drops and not as a thread? How does water climb up a plant?",
    "Think about them for a minute. All three have the same answer, and it is about the skin of a liquid.",
  ], [
    "மூன்று கேள்விகளுடன் இந்தப் பாடம் தொடங்குகிறது. மழைத்துளிகள் ஏன் உருண்டையாக உள்ளன? மிகச் சிறிய துளையிலிருந்து வரும் நீர் ஏன் தொடர்ந்து வராமல் சிறு துளிகளாக வருகிறது? செடியில் நீர் எப்படி மேலே ஏறுகிறது?",
    "ஒரு நிமிடம் யோசியுங்கள். மூன்றுக்கும் ஒரே விடை; அது திரவத்தின் மேற்பரப்பைப் பற்றியது.",
  ], "Water reaches the top of tall trees mainly because the leaves lose water and pull more up. Surface tension in the narrow tubes helps. For the exam, answer “due to surface tension”."),
  part(21, [52, 76.6, 36, 14], "A liquid tries to shrink its surface", [
    "Molecules of a liquid pull on one another. At the surface this pull makes the liquid cover the smallest area it can, as if it had a thin stretched skin.",
    "The definition begins here and ends on the next page: it is about the force acting per unit length on the surface.",
  ], [
    "திரவத்தின் மூலக்கூறுகள் ஒன்றையொன்று இழுக்கின்றன. மேற்பரப்பில் இந்த இழுப்பு, திரவம் முடிந்தவரை சிறிய பரப்பைப் பெறச் செய்கிறது; இழுத்துக் கட்டிய மெல்லிய தோல் இருப்பது போல.",
    "வரையறை இங்கே தொடங்கி அடுத்த பக்கத்தில் முடிகிறது: அது மேற்பரப்பில் ஓரலகு நீளத்துக்குச் செயல்படும் விசையைப் பற்றியது.",
  ]),
  part(22, [13, 9, 36, 4.8], "Definition and unit", [
    "Surface tension is the force acting per unit length on the surface of a liquid. Its unit is newton per metre.",
    "Be careful in the exam. Pressure is newton per square metre, because it is force on an area. Surface tension is newton per metre, because it is force along a length.",
  ], [
    "திரவப் பரப்பில் ஓரலகு நீளத்துக்குச் செயல்படும் விசையே பரப்பு இழுவிசை. அதன் அலகு மீட்டருக்கு நியூட்டன்.",
    "தேர்வில் கவனம். அழுத்தம் என்பது பரப்பின் மீதான விசை; எனவே சதுர மீட்டருக்கு நியூட்டன். பரப்பு இழுவிசை என்பது நீளத்தின் மீதான விசை; எனவே மீட்டருக்கு நியூட்டன்.",
  ]),
  part(22, [13, 14.4, 36, 49.6], "Activity 10: a paper clip on water", [
    "Spread a tissue paper on water in a beaker and place a paper clip gently on it. The tissue gets wet and sinks. The clip stays on top, in a small dent on the surface, as the picture shows.",
    "The clip is denser than water, so this is not ordinary floating. The surface acts like a stretched rubber sheet and holds the clip up. Push the clip under the water and it sinks at once.",
  ], [
    "பீக்கரில் உள்ள நீரின் மேல் டிஷ்யூ காகிதத்தை விரித்து, அதன் மேல் காகிதக் கவ்வியை மெதுவாக வையுங்கள். காகிதம் நனைந்து மூழ்கும். கவ்வி, படத்தில் உள்ளது போல், மேற்பரப்பில் ஒரு சிறு பள்ளத்தில் நிற்கும்.",
    "கவ்வி நீரைவிட அடர்த்தியானது; எனவே இது சாதாரண மிதத்தல் அல்ல. நீரின் மேற்பரப்பு இழுத்த ரப்பர் விரிப்பு போல் செயல்பட்டுக் கவ்வியைத் தாங்குகிறது. கவ்வியை நீருக்குள் அழுத்தினால் உடனே மூழ்கிவிடும்.",
  ], "The book jumps from Activity 8 to Activity 10. There is no Activity 9, so you have not missed anything."),
  part(22, [13, 64.6, 36, 17.6], "Use 1: water climbs in plants", [
    "Plants have very narrow tubes called xylem. Roots take in water, and water rises by itself in such thin tubes. This is called capillary action, and surface tension causes it.",
    "See it at home. Dip the corner of a cloth or tissue in water. The water creeps upward.",
  ], [
    "தாவரங்களில் சைலம் என்னும் மிகக் குறுகிய குழாய்கள் உள்ளன. வேர்கள் நீரை உறிஞ்சுகின்றன; இவ்வளவு மெல்லிய குழாய்களில் நீர் தானாகவே மேலே ஏறும். இதுவே நுண்புழைச் செயல்; இதற்குக் காரணம் பரப்பு இழுவிசை.",
    "வீட்டில் பாருங்கள். துணி அல்லது டிஷ்யூ காகிதத்தின் ஒரு மூலையை நீரில் வையுங்கள். நீர் மேல்நோக்கி ஏறும்.",
  ]),
  part(22, [13, 82.2, 36, 6.4], "Use 2: why drops are round", [
    "For the same volume, a sphere has the smallest surface area of all shapes. A liquid wants the smallest surface, so a small drop becomes a sphere.",
    "That is why dew drops on a leaf look like tiny beads.",
  ], [
    "ஒரே கன அளவில், எல்லா வடிவங்களிலும் மிகக் குறைந்த பரப்பு உள்ளது கோளம். திரவம் குறைந்த பரப்பையே விரும்புகிறது; அதனால் சிறு துளி கோளமாகிறது.",
    "அதனால்தான் இலையில் உள்ள பனித்துளிகள் சிறு முத்துக்கள் போல் தெரிகின்றன.",
  ]),
  part(22, [52, 9, 36, 29.6], "Use 3: water strider, and ships in a storm", [
    "A water strider is an insect that slides on water. Look at figure 2.3: its long legs rest on the surface and only make small dents. Surface tension holds it up.",
    "The book also says that sailors pour oil or soap powder on the sea in a storm. This lowers the surface tension, and the water hits the ship less violently.",
  ], [
    "நீர்த்தாண்டிப் பூச்சி நீரின் மேல் சறுக்கிச் செல்லும். படம் 2.3-ஐப் பாருங்கள்: அதன் நீண்ட கால்கள் மேற்பரப்பில் சிறு பள்ளங்களை மட்டும் ஏற்படுத்துகின்றன. பரப்பு இழுவிசை அதைத் தாங்குகிறது.",
    "புயலின்போது மாலுமிகள் கடலில் எண்ணெய் அல்லது சோப்புத் தூள் ஊற்றுவார்கள் என்றும் புத்தகம் சொல்கிறது. இது பரப்பு இழுவிசையைக் குறைக்கிறது; நீர் கப்பலை மோதும் வேகம் குறைகிறது.",
  ], "Write this in the exam as the book says. Today it is an old practice, because oil in the sea harms fish and birds."),
  part(22, [52, 38.8, 36, 37], "Activity 11: which liquid flows fastest?", [
    "Put one drop each of water, coconut oil, ghee and honey on glass plates and tilt them. Water runs down first, coconut oil is slower, and ghee is very slow. Try honey too. It is thick, so it takes a long time.",
    "Why the difference? A flowing liquid moves in layers, and the layers rub against each other. That rubbing slows the liquid down. In honey the rubbing is much greater than in water.",
  ], [
    "நீர், தேங்காய் எண்ணெய், நெய், தேன் ஆகியவற்றில் ஒவ்வொரு துளியைக் கண்ணாடித் தட்டுகளில் வைத்துச் சாயுங்கள். நீர் முதலில் ஓடும், தேங்காய் எண்ணெய் மெதுவாக ஓடும், நெய் மிக மெதுவாக ஓடும். தேனையும் பாருங்கள்; அது கெட்டியானது, அதிக நேரம் எடுக்கும்.",
    "ஏன் இந்த வேறுபாடு? பாயும் திரவம் அடுக்குகளாக நகர்கிறது; அடுக்குகள் ஒன்றோடொன்று உராய்கின்றன. அந்த உராய்வு திரவத்தின் வேகத்தைக் குறைக்கிறது. நீரைவிடத் தேனில் இந்த உராய்வு மிக அதிகம்.",
  ], "The heading is printed as 2.7, but it comes between 2.4 and 2.6. It should be 2.5."),
  part(22, [52, 76.8, 36, 14], "Viscous force and viscosity", [
    "When a liquid flows, there is a frictional force between its layers. This force opposes the motion of one layer over another. It is called viscous force, and the property is called viscosity.",
    "High viscosity means thick and slow, like honey. Low viscosity means thin and fast, like water. Warm honey flows faster, because heating lowers the viscosity.",
  ], [
    "திரவம் பாயும்போது அதன் அடுக்குகளுக்கு இடையே ஓர் உராய்வு விசை உண்டாகிறது. ஓர் அடுக்கு மற்றொன்றின் மேல் நகர்வதை அது எதிர்க்கிறது. அதுவே பாகியல் விசை; அந்தப் பண்பே பாகுநிலை.",
    "பாகுநிலை அதிகம் என்றால் கெட்டியாக, மெதுவாக ஓடும்; தேன் போல. பாகுநிலை குறைவு என்றால் எளிதாக, வேகமாக ஓடும்; நீர் போல. சூடாக்கினால் பாகுநிலை குறைவதால் தேன் வேகமாக ஓடும்.",
  ]),
  part(23, [13, 9.6, 36, 5], "Units of viscosity", [
    "In the CGS system viscosity is measured in poise. In SI the unit is kilogram per metre per second, which is the same as newton second per square metre.",
    "For the exam, remember one word first: poise.",
  ], [
    "CGS முறையில் பாகுநிலையின் அலகு பாய்ஸ். SI முறையில் கிலோகிராம் / மீட்டர் வினாடி; இதுவும் நியூட்டன் வினாடி / சதுர மீட்டரும் ஒன்றுதான்.",
    "தேர்வுக்கு முதலில் ஒரு சொல்லை நினைவில் வையுங்கள்: பாய்ஸ் (poise).",
  ], "The book says these are units of viscous force. They are units of viscosity. A viscous force is a force, so it is measured in newton."),
];

export const frictionTypes: LearnPart[] = [
  part(23, [13, 15, 36, 33.4], "Friction: the banana peel story", [
    "Ram threw banana peels on the path. His brother stepped on one, slipped and fell. Ram helped him up, understood his mistake, and put the peels in the dustbin.",
    "Then he asked himself a science question: why did the peel make his brother slide? Can you answer before you read on?",
  ], [
    "ராம் வாழைப்பழத் தோல்களைப் பாதையில் எறிந்தான். அதன் மேல் கால் வைத்த அவனுடைய சகோதரன் வழுக்கி விழுந்தான். ராம் அவனைத் தூக்கிவிட்டு, தன் தவறை உணர்ந்து, தோல்களைக் குப்பைத் தொட்டியில் போட்டான்.",
    "பிறகு ஓர் அறிவியல் கேள்வியைக் கேட்டுக்கொண்டான்: வாழைப்பழத் தோல் ஏன் வழுக்கியது? மேலே படிக்கும் முன் உங்களால் சொல்ல முடியுமா?",
  ]),
  part(23, [13, 48.4, 36, 23.4], "Friction is a contact force", [
    "The peel is soft and wet, so there was very little friction between his foot and the ground. Friction is the force that stops things from slipping.",
    "Friction is a contact force: it acts only when two surfaces touch. You can hold a tumbler because of friction. With oil on your palm the friction is less, and the tumbler slips.",
  ], [
    "தோல் மென்மையாகவும் ஈரமாகவும் இருந்ததால் காலுக்கும் தரைக்கும் இடையே உராய்வு மிகக் குறைவாக இருந்தது. பொருள்கள் வழுக்காமல் தடுக்கும் விசையே உராய்வு.",
    "உராய்வு ஒரு தொடு விசை: இரண்டு பரப்புகள் தொடும்போது மட்டுமே அது செயல்படும். உராய்வால்தான் டம்ளரைப் பிடிக்க முடிகிறது. உள்ளங்கையில் எண்ணெய் இருந்தால் உராய்வு குறைந்து டம்ளர் வழுக்கும்.",
  ]),
  part(23, [13, 72.4, 36, 16.4], "Where friction comes from", [
    "No surface is perfectly smooth. Under a microscope even a polished table has tiny hills and valleys. When two surfaces touch, these catch on each other. That is friction.",
    "Friction acts opposite to the motion. Slide a book to the right and friction on the book acts to the left.",
  ], [
    "எந்தப் பரப்பும் முழுமையாக வழவழப்பானது அல்ல. நுண்ணோக்கியில் பார்த்தால் பளபளப்பான மேசையிலும் சிறு மேடு பள்ளங்கள் தெரியும். இரண்டு பரப்புகள் தொடும்போது அவை ஒன்றில் ஒன்று சிக்குகின்றன. அதுவே உராய்வு.",
    "உராய்வு இயக்கத்துக்கு எதிர்த் திசையில் செயல்படும். புத்தகத்தை வலது பக்கம் நகர்த்தினால், அதன் மீது உராய்வு இடது பக்கம் செயல்படும்.",
  ]),
  part(23, [52, 9, 36, 13.4], "Three effects of friction", [
    "Friction opposes motion: a rolling ball stops after some time. Friction causes wear and tear: your slippers become thin. Friction produces heat: rub your palms together and feel it.",
    "Remember them as three short words: slows, wears, heats.",
  ], [
    "உராய்வு இயக்கத்தை எதிர்க்கிறது: உருளும் பந்து சிறிது நேரத்தில் நிற்கிறது. உராய்வு தேய்மானத்தை ஏற்படுத்துகிறது: செருப்பு தேய்கிறது. உராய்வு வெப்பத்தை உண்டாக்குகிறது: உள்ளங்கைகளைத் தேய்த்துப் பாருங்கள்.",
    "மூன்று சொற்களாக நினைவில் வையுங்கள்: எதிர்க்கும், தேய்க்கும், சூடாக்கும்.",
  ]),
  part(23, [52, 23.4, 36, 14.4], "Static friction", [
    "Friction has two basic types. The first is static friction. Static means not moving. It acts on things that are at rest.",
    "Push a heavy cupboard gently. It does not move, because static friction balances your push. A knot in a thread also stays tight because of static friction.",
  ], [
    "உராய்வு இரண்டு அடிப்படை வகைகள் கொண்டது. முதலாவது நிலை உராய்வு. ஓய்வில் உள்ள பொருள்களின் மீது இது செயல்படுகிறது.",
    "கனமான அலமாரியை மெதுவாகத் தள்ளுங்கள். அது நகராது; உங்கள் விசையை நிலை உராய்வு சமன் செய்கிறது. நூலில் உள்ள முடிச்சு இறுக்கமாக இருப்பதும் நிலை உராய்வால்தான்.",
  ]),
  part(23, [52, 37.8, 36, 17.2], "Kinetic friction and sliding friction", [
    "The second type is kinetic friction. Kinetic means moving. It acts while a body is in motion, and it has two kinds: sliding and rolling.",
    "Sliding friction acts when one surface slides over another, like a box pushed along the floor or an eraser rubbed on paper.",
  ], [
    "இரண்டாவது வகை இயக்க உராய்வு. பொருள் நகரும்போது இது செயல்படுகிறது. இது இரண்டு வகைப்படும்: நழுவு உராய்வு, உருளும் உராய்வு.",
    "ஒரு பரப்பு மற்றொன்றின் மேல் நழுவும்போது நழுவு உராய்வு செயல்படும்; தரையில் தள்ளப்படும் பெட்டி, காகிதத்தில் தேய்க்கும் அழிப்பான் போல.",
  ]),
  part(23, [52, 55, 36, 13.6], "Rolling friction", [
    "Rolling friction acts when a body rolls over a surface, like a ball or a wheel. It is less than sliding friction.",
    "That is why suitcases, trolleys and vehicles have wheels. Pull a suitcase on its wheels, then drag it on its side. You will feel the difference.",
  ], [
    "பந்து அல்லது சக்கரம் போல ஒரு பொருள் பரப்பின் மேல் உருளும்போது உருளும் உராய்வு செயல்படுகிறது. இது நழுவு உராய்வைவிடக் குறைவு.",
    "அதனால்தான் பெட்டிகளுக்கும் தள்ளுவண்டிகளுக்கும் வாகனங்களுக்கும் சக்கரங்கள் உள்ளன. பெட்டியைச் சக்கரத்தில் இழுத்துப் பாருங்கள்; பிறகு படுக்க வைத்து இழுத்துப் பாருங்கள். வித்தியாசம் தெரியும்.",
  ]),
  part(23, [52, 69.4, 36, 21], "Activity 12: a book on pencils", [
    "Push a book along a rough table. It is hard to move. Now put some round pencils under it and push again. It moves easily.",
    "The pencils roll in the direction of your push, and they keep the book away from the rough table. Sliding has been changed into rolling.",
  ], [
    "சொரசொரப்பான மேசையில் ஒரு புத்தகத்தைத் தள்ளுங்கள். நகர்த்துவது கடினம். இப்போது அதன் கீழ் சில உருண்டைப் பென்சில்களை வைத்து மீண்டும் தள்ளுங்கள். எளிதாக நகரும்.",
    "நீங்கள் தள்ளும் திசையில் பென்சில்கள் உருள்கின்றன; புத்தகம் சொரசொரப்பான மேசையைத் தொடாமல் காக்கின்றன. நழுவுதல் உருளுதலாக மாறிவிட்டது.",
  ]),
  part(24, [13, 9, 36, 11.8], "Moving heavy logs", [
    "This finishes the reason from the last page. Rolling pencils give the least friction, so the book moves easily.",
    "Workers use the same trick. They put round poles under a heavy log or machine and roll it from one place to another.",
  ], [
    "முந்தைய பக்கத்தின் காரணம் இங்கே முடிகிறது. உருளும் பென்சில்கள் மிகக் குறைந்த உராய்வைத் தருகின்றன; அதனால் புத்தகம் எளிதாக நகர்கிறது.",
    "தொழிலாளர்களும் இதே வழியைப் பயன்படுத்துகிறார்கள். கனமான மரத்தின் அல்லது இயந்திரத்தின் கீழ் உருண்டைக் கம்புகளை வைத்து உருட்டிச் செல்கிறார்கள்.",
  ]),
];

export const frictionFactors: LearnPart[] = [
  part(24, [13, 21.6, 36, 49.4], "Activity 13: how far does the marble go?", [
    "Now we ask what changes friction. The first factor is the nature of the surface. Make a slope with some notebooks and a wide scale. Let a marble roll down onto paper, and measure how far it goes before it stops.",
    "Repeat with plastic, wood and cotton cloth. To be fair, change only the surface. Keep the same slope and the same marble, and let it go from the same height. Do not push it.",
  ], [
    "உராய்வை எது மாற்றுகிறது என்று இப்போது கேட்கிறோம். முதல் காரணி பரப்பின் தன்மை. சில குறிப்பேடுகள், ஓர் அகலமான அளவுகோல் கொண்டு சரிவை அமையுங்கள். கோலிக் குண்டைக் காகிதத்தின் மேல் உருளவிட்டு, நிற்கும் வரை எவ்வளவு தூரம் செல்கிறது என்று அளவிடுங்கள்.",
    "பிளாஸ்டிக், மரம், பருத்தித் துணி ஆகியவற்றிலும் செய்யுங்கள். பரப்பை மட்டும் மாற்றுங்கள். சரிவு, குண்டு, விடும் உயரம் எல்லாம் ஒன்றாக இருக்க வேண்டும். தள்ளிவிடக் கூடாது.",
  ]),
  part(24, [13, 71, 36, 17.8], "The table to fill in", [
    "The table is empty because the numbers must be yours. Write the distance in centimetres for paper, glass, cotton cloth and wood.",
    "Measure each surface three times and take the average. A long distance means little friction. A short distance means a lot of friction.",
  ], [
    "எண்கள் உங்களுடையதாக இருக்க வேண்டும் என்பதால் அட்டவணை காலியாக உள்ளது. காகிதம், கண்ணாடி, பருத்தித் துணி, மரம் ஆகியவற்றுக்கான தூரத்தைச் சென்டிமீட்டரில் எழுதுங்கள்.",
    "ஒவ்வொரு பரப்பிலும் மூன்று முறை அளந்து சராசரி எடுங்கள். அதிக தூரம் என்றால் உராய்வு குறைவு. குறைந்த தூரம் என்றால் உராய்வு அதிகம்.",
  ]),
  part(24, [52, 9.6, 36, 27], "Rough surfaces give more friction", [
    "The marble stops soonest on cotton cloth and travels farthest on glass. Cloth is rough, so it gives more friction. Glass is smooth, so it gives less.",
    "So friction increases when the surface is rougher. The book adds that riding on sand is harder than riding on a road for the same reason.",
  ], [
    "பருத்தித் துணியில் குண்டு விரைவில் நிற்கிறது; கண்ணாடியில் அதிக தூரம் செல்கிறது. துணி சொரசொரப்பானது; உராய்வு அதிகம். கண்ணாடி வழவழப்பானது; உராய்வு குறைவு.",
    "எனவே பரப்பு எவ்வளவு சொரசொரப்பாக இருக்கிறதோ அவ்வளவு உராய்வு கூடும். சாலையைவிட மணலில் வண்டி ஓட்டுவது கடினம் என்பதற்கும் இதையே காரணமாகப் புத்தகம் சொல்கிறது.",
  ]),
  part(24, [52, 37.8, 36, 12], "Weight changes friction", [
    "Riding your cycle alone is easy. With a heavy bag or a friend on the carrier it is harder. More weight presses the tyres on the road more strongly, so the friction is greater.",
    "Try it with a book on a table. Put a second book on top and push again.",
  ], [
    "தனியாகச் சைக்கிள் ஓட்டுவது எளிது. பின்னால் கனமான பையோ நண்பரோ இருந்தால் கடினம். அதிக எடை டயரைச் சாலையில் அதிகமாக அழுத்துகிறது; அதனால் உராய்வு கூடுகிறது.",
    "மேசையில் ஒரு புத்தகத்தை வைத்துப் பாருங்கள். அதன் மேல் இன்னொரு புத்தகத்தை வைத்து மீண்டும் தள்ளுங்கள்.",
  ]),
  part(24, [52, 49.8, 36, 17], "Area of contact", [
    "The book’s third factor is area. It says that, for the same weight, a greater area of contact gives greater friction.",
    "Its examples are a road roller, which has a broad base and more friction, and a cycle, whose thin tyres touch very little of the road and have the least friction.",
  ], [
    "புத்தகம் சொல்லும் மூன்றாவது காரணி பரப்பு. ஒரே எடைக்கு, தொடும் பரப்பு அதிகமானால் உராய்வும் அதிகம் என்று அது சொல்கிறது.",
    "எடுத்துக்காட்டுகள்: அகலமான அடிப்பாகம் கொண்ட சாலை உருளையில் உராய்வு அதிகம்; மெல்லிய டயர் கொண்ட சைக்கிள் சாலையை மிகக் குறைவாகத் தொடுவதால் உராய்வு குறைவு.",
  ], "Write this in the exam. In higher classes you will learn that for hard, dry surfaces the friction hardly depends on the area. Rubber tyres and soft surfaces are different."),
  part(24, [52, 67.4, 36, 21.6], "Advantages of friction", [
    "We could not live without friction. It lets you hold a pen, a glass or a bag.",
    "It lets you walk too. Your shoe pushes the ground back, and friction stops the shoe from slipping. Walk on a wet, soapy floor and you will notice when friction is missing. The list goes on to the next page.",
  ], [
    "உராய்வு இல்லாமல் நம்மால் வாழ முடியாது. பேனா, டம்ளர், பை எதையும் பிடிக்க உதவுவது உராய்வுதான்.",
    "நடப்பதற்கும் அதுவே உதவுகிறது. உங்கள் காலணி தரையைப் பின்னால் தள்ளுகிறது; அது வழுக்காமல் உராய்வு தடுக்கிறது. ஈரமான சோப்புத் தரையில் நடந்தால் உராய்வு இல்லாதது புரியும். பட்டியல் அடுத்த பக்கத்தில் தொடர்கிறது.",
  ]),
  part(25, [13, 9, 36, 22.6], "A necessary evil", [
    "More help from friction: a pen writes on paper, tyres grip the road, and brakes stop a vehicle. You can light a matchstick, sew cloth, tie a knot, and fix a nail in a wall.",
    "It also causes trouble, as the next part shows. We need it, but it does harm. That is why friction is called a necessary evil.",
  ], [
    "உராய்வின் மேலும் சில உதவிகள்: பேனா காகிதத்தில் எழுதுகிறது, டயர் சாலையைப் பிடிக்கிறது, பிரேக் வண்டியை நிறுத்துகிறது. தீக்குச்சியைப் பற்றவைக்க, துணி தைக்க, முடிச்சுப் போட, சுவரில் ஆணி அடிக்க முடிகிறது.",
    "அடுத்த பகுதி காட்டுவது போல் அது தொல்லையும் தருகிறது. அது நமக்குத் தேவை, ஆனால் தீங்கும் செய்கிறது. அதனால்தான் உராய்வை “தேவையான தீமை” என்கிறோம்.",
  ]),
  part(25, [13, 32, 36, 17.8], "Disadvantages of friction", [
    "Friction wears things out: screws, gears and the soles of shoes. Machines need extra effort to work against it, so energy is wasted.",
    "It also produces heat, which can damage machines. Touch a drill bit just after use? Never. Friction has made it very hot.",
  ], [
    "உராய்வு பொருள்களைத் தேய்க்கிறது: திருகுகள், பற்சக்கரங்கள், காலணி அடிப்பாகம். அதை எதிர்த்து இயங்க இயந்திரங்களுக்குக் கூடுதல் விசை தேவை; அதனால் ஆற்றல் வீணாகிறது.",
    "அது வெப்பத்தையும் உண்டாக்குகிறது; அது இயந்திரங்களைச் சேதப்படுத்தலாம். துளையிட்டவுடன் துளையிடும் கருவியின் முனையைத் தொடவே கூடாது. உராய்வு அதை மிகவும் சூடாக்கியிருக்கும்.",
  ]),
  part(25, [13, 50, 36, 32.6], "How to increase friction", [
    "Sometimes we want more grip. Shoes have grooves and tyres have treads. Brake shoes are set close to the rim so that they press it well.",
    "Kabaddi and sumo players rub mud on their hands for a better grip. Football shoes have studs that dig into the ground.",
  ], [
    "சில நேரங்களில் நமக்கு அதிகப் பிடிமானம் தேவை. காலணிகளில் பள்ளங்களும் டயர்களில் வரிப்பள்ளங்களும் உள்ளன. பிரேக் கட்டைகள் சக்கர விளிம்பை நன்றாக அழுத்தும்படி அருகில் வைக்கப்படுகின்றன.",
    "கபடி வீரர்களும் சுமோ வீரர்களும் பிடிமானத்துக்காகக் கைகளில் மண்ணைத் தேய்த்துக்கொள்கிறார்கள். கால்பந்துக் காலணிகளில் தரையில் பதியும் புடைப்புகள் உள்ளன.",
  ]),
  part(25, [13, 82.8, 36, 8.2], "Lubricants", [
    "A lubricant is a substance that reduces friction. Grease, coconut oil, graphite and castor oil are examples.",
    "When a door hinge squeaks, one drop of oil makes it quiet. That oil is a lubricant.",
  ], [
    "உராய்வைக் குறைக்கும் பொருளே உயவுப் பொருள். கிரீஸ், தேங்காய் எண்ணெய், கிராஃபைட், ஆமணக்கு எண்ணெய் ஆகியவை எடுத்துக்காட்டுகள்.",
    "கதவுக் கீல் கிரீச்சிட்டால் ஒரு துளி எண்ணெய் விட்டால் சத்தம் நிற்கும். அந்த எண்ணெய் ஓர் உயவுப் பொருள்.",
  ]),
  part(25, [52, 9, 36, 9.8], "How a lubricant works", [
    "The oil fills the tiny gaps in both surfaces and makes a thin smooth layer between them. The two rough surfaces no longer touch directly.",
    "They now slide on oil, not on each other. So there is less friction, less heat and less wear.",
  ], [
    "எண்ணெய் இரண்டு பரப்புகளிலும் உள்ள சிறு பள்ளங்களை நிரப்பி, நடுவில் வழவழப்பான மெல்லிய அடுக்கை உருவாக்குகிறது. சொரசொரப்பான பரப்புகள் நேரடியாகத் தொடுவதில்லை.",
    "இப்போது அவை ஒன்றன் மேல் ஒன்று அல்ல, எண்ணெயின் மேல் நழுவுகின்றன. எனவே உராய்வு, வெப்பம், தேய்மானம் எல்லாம் குறைகின்றன.",
  ]),
  part(25, [52, 19.2, 36, 10.4], "Ball bearings", [
    "Rolling friction is smaller than sliding friction. So engineers put small balls between the moving parts. The parts then roll and do not slide.",
    "Open a cycle hub and you will see a ring of small shiny balls. Fans and motors have them too.",
  ], [
    "உருளும் உராய்வு நழுவு உராய்வைவிடக் குறைவு. எனவே பொறியாளர்கள் நகரும் பாகங்களுக்கு இடையே சிறு குண்டுகளை வைக்கிறார்கள். பாகங்கள் நழுவாமல் உருள்கின்றன.",
    "சைக்கிள் சக்கரத்தின் நடுப்பகுதியைத் திறந்தால் பளபளப்பான சிறு குண்டுகளின் வளையத்தைக் காணலாம். மின்விசிறியிலும் மோட்டாரிலும் இவை உண்டு.",
  ], "The book calls them lead shots. The balls in a cycle hub are made of hard steel. Lead is too soft."),
  part(25, [52, 30, 36, 21.6], "Points to remember: force", [
    "A short summary for revision. Force is a push or a pull. It can start a motion, stop it, turn it, or change a shape. Its SI unit is the newton.",
    "One new point: a force acts only when two or more objects interact. You cannot push without something to push.",
  ], [
    "மீள்பார்வைக்கான சுருக்கம். தள்ளுதல் அல்லது இழுத்தலே விசை. அது இயக்கத்தைத் தொடங்கும், நிறுத்தும், திசை மாற்றும், வடிவத்தை மாற்றும். அதன் SI அலகு நியூட்டன்.",
    "ஒரு புதிய கருத்து: இரண்டு அல்லது அதற்கு மேற்பட்ட பொருள்கள் ஒன்றோடொன்று செயல்படும்போதுதான் விசை இருக்கும். தள்ளுவதற்கு எதுவும் இல்லாமல் உங்களால் தள்ள முடியாது.",
  ]),
  part(25, [52, 51.6, 36, 37.2], "Points to remember: pressure", [
    "Pressure is the force acting perpendicularly on one square metre. Its unit is the pascal. Solids, liquids and gases all exert pressure.",
    "The air above us gives atmospheric pressure, measured with a barometer. One atmosphere is the pressure of 76 cm of mercury, about 1.01 × 10⁵ newton per square metre.",
  ], [
    "ஒரு சதுர மீட்டரில் செங்குத்தாகச் செயல்படும் விசையே அழுத்தம். அதன் அலகு பாஸ்கல். திண்மம், திரவம், வாயு எல்லாமே அழுத்தத்தைத் தருகின்றன.",
    "நமக்கு மேலே உள்ள காற்று வளிமண்டல அழுத்தத்தைத் தருகிறது; அதைக் காற்றழுத்தமானி அளக்கிறது. 76 செ.மீ. பாதரசத்தின் அழுத்தமே ஒரு வளிமண்டல அழுத்தம்; சதுர மீட்டருக்கு ஏறத்தாழ 1.01 × 10⁵ நியூட்டன்.",
  ]),
  part(26, [13, 9, 36, 27.4], "Points to remember: friction", [
    "Friction opposes motion and produces heat. Its cause is the unevenness of the two surfaces that touch. It depends on the kind of surface and on the mass of the body.",
    "Keep this small tree in your mind. Friction has two branches: static and kinetic. The kinetic branch has two more: sliding and rolling.",
  ], [
    "உராய்வு இயக்கத்தை எதிர்க்கிறது; வெப்பத்தை உண்டாக்குகிறது. தொடும் இரண்டு பரப்புகளின் மேடு பள்ளங்களே அதற்குக் காரணம். பரப்பின் தன்மையையும் பொருளின் நிறையையும் அது பொறுத்தது.",
    "இந்தச் சிறு கிளைப் படத்தை மனத்தில் வையுங்கள். உராய்வுக்கு இரண்டு கிளைகள்: நிலை, இயக்கம். இயக்க உராய்வுக்கு மேலும் இரண்டு: நழுவு உராய்வு, உருளும் உராய்வு.",
  ]),
  part(26, [13, 36.4, 36, 4.6], "Points to remember: surface tension", [
    "Surface tension is a property of liquids. Solids do not show it the way liquids do.",
    "The rest of this point is at the top of the next column.",
  ], [
    "பரப்பு இழுவிசை திரவங்களின் பண்பு. திரவங்களில் தெரிவது போல் திண்மங்களில் இது தெரிவதில்லை.",
    "இந்தக் கருத்தின் மீதி அடுத்த பத்தியின் மேலே உள்ளது.",
  ]),
  part(26, [52, 9, 36, 12], "Why the surface shrinks", [
    "The molecules pull the surface together, so water takes the smallest surface area it can. This is why drops are round.",
    "Surface tension is the force per unit length on the surface. Its unit is newton per metre.",
  ], [
    "மூலக்கூறுகள் மேற்பரப்பைச் சுருக்கி இழுக்கின்றன; எனவே நீர் மிகக் குறைந்த பரப்பைப் பெறுகிறது. அதனால்தான் துளிகள் உருண்டையாக உள்ளன.",
    "மேற்பரப்பில் ஓரலகு நீளத்துக்கான விசையே பரப்பு இழுவிசை. அதன் அலகு மீட்டருக்கு நியூட்டன்.",
  ]),
  part(26, [52, 21, 36, 18.4], "Points to remember: viscous force", [
    "When a liquid flows, its layers rub against each other. That frictional force is the viscous force, and the property is viscosity.",
    "Its unit is poise in CGS. Honey has high viscosity and water has low viscosity.",
  ], [
    "திரவம் பாயும்போது அதன் அடுக்குகள் ஒன்றோடொன்று உராய்கின்றன. அந்த உராய்வு விசையே பாகியல் விசை; அந்தப் பண்பே பாகுநிலை.",
    "CGS முறையில் அதன் அலகு பாய்ஸ். தேனின் பாகுநிலை அதிகம்; நீரின் பாகுநிலை குறைவு.",
  ]),
  part(26, [13, 41.2, 75, 19.6], "Glossary: six words to know", [
    "Six words with short meanings. Cover the right side with your hand and try to say each meaning yourself: force, thrust, pressure, buoyant force, surface tension, friction.",
    "Mind the difference between two of them. Thrust is the whole force acting straight on a surface. Pressure is the force on just one unit of area.",
  ], [
    "ஆறு சொற்களும் அவற்றின் சுருக்கமான பொருளும் இங்கே உள்ளன. வலப்பக்கத்தைக் கையால் மறைத்து, ஒவ்வொன்றின் பொருளையும் நீங்களே சொல்லிப் பாருங்கள்: விசை, உந்து விசை, அழுத்தம், மிதப்பு விசை, பரப்பு இழுவிசை, உராய்வு.",
    "இரண்டு சொற்களின் வேறுபாட்டைக் கவனியுங்கள். உந்து விசை என்பது பரப்பின் மீது நேராகச் செயல்படும் முழு விசை. அழுத்தம் என்பது ஓரலகுப் பரப்பின் மீதான விசை மட்டுமே.",
  ]),
];
