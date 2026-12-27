import type { LearnPart } from "@/lib/types";

/** Explains everything printed on pages 1 to 11 (up to "Points to remember"), in the order of the book.
 *  scripts/check-content.ts fails if a line of the book is not inside one of these boxes. */
const units: LearnPart[] = [
  {
    page: 1, box: [13, 24, 75, 22.6], title: "What you will learn",
    en: [
      "This box lists what you can do after this chapter. You will learn how things are measured, and why the whole world uses the same units.",
      "You will meet temperature, electric current, amount of substance and luminous intensity. Then come angles, clocks, accuracy and some easy sums. Do not worry if a word is new. Each one is explained when we reach it.",
    ],
    ta: [
      "இந்த அத்தியாயத்தை முடித்த பிறகு உங்களால் என்ன செய்ய முடியும் என்பதை இந்தப் பெட்டி சொல்கிறது. பொருள்களை எப்படி அளக்கிறோம், உலகம் முழுவதும் ஏன் ஒரே அலகுகளைப் பயன்படுத்துகிறது என்று கற்பீர்கள்.",
      "வெப்பநிலை, மின்னோட்டம், பொருளின் அளவு, ஒளிச்செறிவு ஆகியவற்றைப் பார்ப்போம். பிறகு கோணங்கள், கடிகாரங்கள், துல்லியத்தன்மை, சில எளிய கணக்குகள் வரும். புதிய சொல் இருந்தால் கவலை வேண்டாம்; அந்த இடம் வரும்போது விளக்குவோம்.",
    ],
  },
  {
    page: 1, box: [13, 48.6, 36, 21.8], title: "Introduction: what is physics?",
    en: [
      "Physics is the study of nature: why things fall, how light travels, why ice melts. Your book calls it the base of all science subjects.",
      "Physics does not run on guesses. Someone has an idea, called a theory, and then tests it with experiments. The theory is accepted only when many experiments agree with it. To test an idea you must measure things, so physics needs measurement.",
    ],
    ta: [
      "இயற்கையைப் பற்றிய படிப்பே இயற்பியல்: பொருள்கள் ஏன் விழுகின்றன, ஒளி எப்படிச் செல்கிறது, பனிக்கட்டி ஏன் உருகுகிறது. எல்லா அறிவியல் பாடங்களுக்கும் இதுவே அடிப்படை என்று புத்தகம் சொல்கிறது.",
      "இயற்பியல் யூகத்தை நம்புவதில்லை. ஒருவர் ஒரு கருத்தை (கோட்பாடு) சொல்வார்; பிறகு அதைச் சோதனைகள் மூலம் சரிபார்ப்பார்கள். பல சோதனைகள் ஒத்துப்போனால்தான் கோட்பாடு ஏற்கப்படும். சோதிக்க வேண்டுமென்றால் அளக்க வேண்டும். அதனால் இயற்பியலுக்கு அளவீடு தேவை.",
    ],
  },
  {
    page: 1, box: [13, 70.6, 36, 19.4], title: "What is measurement?",
    en: [
      "Measurement means finding an unknown quantity by comparing it with a standard quantity. We do it every day: buying 1 kg of rice, checking the time, pouring half a litre of milk.",
      "A good measurement needs three things: an instrument (like a ruler), a standard quantity to compare with, and a unit that everyone accepts (like cm).",
    ],
    ta: [
      "தெரியாத ஓர் அளவை, ஒரு நிலையான அளவுடன் ஒப்பிட்டுக் கண்டுபிடிப்பதே அளவீடு. இதைத் தினமும் செய்கிறோம்: 1 கிலோ அரிசி வாங்குவது, நேரம் பார்ப்பது, அரை லிட்டர் பால் ஊற்றுவது.",
      "சரியான அளவீட்டுக்கு மூன்று தேவை: ஒரு கருவி (அளவுகோல் போல), ஒப்பிடுவதற்கு ஒரு நிலையான அளவு, எல்லோரும் ஏற்றுக்கொண்ட ஓர் அலகு (செ.மீ. போல).",
    ],
  },
  {
    page: 1, box: [52, 48.6, 36, 33.4], title: "Activity 1: measure your science book",
    en: [
      "Take a ruler. Put the 0 mark exactly at one edge of your science book, not the end of the ruler. Read the number at the other edge. Do this once for the length and once for the breadth, and write both down with “cm”.",
      "Now compare with your friends. You all have the same book, so you may expect the same number. See whether you really get it. The next page tells you why the numbers can differ.",
    ],
    ta: [
      "ஓர் அளவுகோலை எடுங்கள். அளவுகோலின் முனையை அல்ல, 0 குறியைப் புத்தகத்தின் ஓர் ஓரத்தில் சரியாக வையுங்கள். மறு ஓரத்தில் உள்ள எண்ணைப் படியுங்கள். நீளம், அகலம் இரண்டையும் அளந்து “செ.மீ.” சேர்த்து எழுதுங்கள்.",
      "இப்போது நண்பர்களின் அளவுடன் ஒப்பிடுங்கள். எல்லோரிடமும் ஒரே புத்தகம்தான்; ஒரே எண் வர வேண்டும் என்று நினைப்பீர்கள். உண்மையில் வருகிறதா என்று பாருங்கள். எண்கள் ஏன் மாறலாம் என்பதை அடுத்த பக்கம் சொல்கிறது.",
    ],
  },
  {
    page: 1, box: [52, 82.6, 36, 8], title: "The four words in “15 cm”",
    en: [
      "Say your book is 15 cm long. Length is the physical quantity, the thing you measure. The ruler is the instrument. 15 is the magnitude, which means “how many”. And cm is the unit.",
      "A number without a unit tells us nothing. “My book is 15 long” could mean 15 cm or 15 m. Always write both.",
    ],
    ta: [
      "உங்கள் புத்தகம் 15 செ.மீ. நீளம் என்று வைத்துக்கொள்வோம். நீளம் என்பது நாம் அளக்கும் இயற்பியல் அளவு. அளவுகோல் என்பது கருவி. 15 என்பது எண்மதிப்பு, அதாவது “எத்தனை”. செ.மீ. என்பது அலகு.",
      "அலகு இல்லாத எண் எதையும் சொல்லாது. “என் புத்தகம் 15 நீளம்” என்றால் 15 செ.மீ.-ஆ, 15 மீட்டரா? எப்போதும் இரண்டையும் எழுதுங்கள்.",
    ],
  },
  {
    page: 2, box: [13, 9, 36, 9.8], title: "Why your friends got different values",
    en: [
      "In Activity 1, not everyone gets the same number. One friend may read 24.9 cm and another 25.1 cm for the same book. The ruler may slip, or the eye may look from the side.",
      "So there may be a small error in a measurement. This chapter shows how to measure better. You will study errors fully on page 9.",
    ],
    ta: [
      "செயல்பாடு 1-ல் எல்லோருக்கும் ஒரே எண் வராது. ஒரே புத்தகத்தை ஒருவர் 24.9 செ.மீ. என்றும், மற்றொருவர் 25.1 செ.மீ. என்றும் படிக்கலாம். அளவுகோல் நகர்ந்திருக்கலாம்; அல்லது பக்கவாட்டிலிருந்து பார்த்திருக்கலாம்.",
      "எனவே அளவீட்டில் ஒரு சிறிய பிழை இருக்கலாம். இன்னும் நன்றாக அளப்பது எப்படி என்று இந்த அத்தியாயம் காட்டும். பிழைகளைப் பற்றி 9-ஆம் பக்கத்தில் முழுமையாகப் படிப்போம்.",
    ],
  },
  {
    page: 2, box: [13, 20, 36, 21.4], title: "Three systems of units",
    en: [
      "People in different parts of the world used different units. Each system is named after the first letters of its units for length, mass and time.",
      "FPS: foot, pound, second. CGS: centimetre, gram, second. MKS: metre, kilogram, second. Notice that time is measured in seconds in all three.",
    ],
    ta: [
      "உலகின் வெவ்வேறு பகுதி மக்கள் வெவ்வேறு அலகுகளைப் பயன்படுத்தினார்கள். நீளம், நிறை, காலம் ஆகியவற்றின் அலகுகளின் முதல் எழுத்துகளே ஒவ்வொரு முறையின் பெயர்.",
      "FPS: அடி, பவுண்டு, வினாடி. CGS: சென்டிமீட்டர், கிராம், வினாடி. MKS: மீட்டர், கிலோகிராம், வினாடி. மூன்றிலும் காலம் வினாடியில்தான் அளக்கப்படுகிறது என்பதைக் கவனியுங்கள்.",
    ],
  },
  {
    page: 2, box: [13, 43, 36, 8.6], title: "Do you know? Metric or not",
    en: [
      "CGS, MKS and SI are metric systems. In a metric system, units change by 10, 100 or 1000. For example, 100 cm = 1 m and 1000 g = 1 kg.",
      "FPS is the British system and it is not metric. There, 12 inches make 1 foot, so changing units is harder. This is a favourite exam question.",
    ],
    ta: [
      "CGS, MKS, SI ஆகியவை மெட்ரிக் முறைகள். மெட்ரிக் முறையில் அலகுகள் 10, 100, 1000 என்று மாறும். எடுத்துக்காட்டு: 100 செ.மீ. = 1 மீ., 1000 கிராம் = 1 கிலோ.",
      "FPS என்பது பிரிட்டிஷ் முறை; அது மெட்ரிக் முறை அல்ல. அதில் 12 அங்குலம் = 1 அடி; அதனால் அலகு மாற்றுவது கடினம். தேர்வில் அடிக்கடி கேட்கப்படும் கேள்வி இது.",
    ],
  },
  {
    page: 2, box: [13, 52.3, 36, 38.5], title: "How the SI system began",
    en: [
      "Earlier, scientists wrote results in their own units. A scientist in another country could not easily compare or use them. So they planned one system for everyone.",
      "In 1960, at the 11th General Conference on Weights and Measures in Paris, they agreed on the International System of Units. “SI” comes from its French name, Système International. They chose seven base quantities and fixed one standard unit for each.",
    ],
    ta: [
      "முன்பு விஞ்ஞானிகள் தங்கள் சொந்த அலகுகளில் முடிவுகளை எழுதினார்கள். வேறு நாட்டு விஞ்ஞானியால் அவற்றை எளிதாக ஒப்பிடவோ பயன்படுத்தவோ முடியவில்லை. அதனால் எல்லோருக்கும் ஒரே முறையைத் திட்டமிட்டார்கள்.",
      "1960-ல் பாரிஸில் நடந்த 11-ஆவது எடைகள் மற்றும் அளவீடுகள் பொது மாநாட்டில் பன்னாட்டு அலகு முறையை ஏற்றுக்கொண்டார்கள். “SI” என்பது Système International என்ற பிரெஞ்சுப் பெயரின் சுருக்கம். ஏழு அடிப்படை அளவுகளைத் தேர்ந்தெடுத்து, ஒவ்வொன்றுக்கும் ஒரு நிலையான அலகை வரையறுத்தார்கள்.",
    ],
    bookNote: "Page 2 says SI was adopted in 1960 at the 11th General Conference. The summary on page 11 says the 14th, in 1971. SI was named in 1960; the mole was added as the seventh base unit in 1971.",
  },
  {
    page: 2, box: [52, 9, 36, 30], title: "Table 1.1: the seven SI base units",
    en: [
      "The seven units are called base units or fundamental units. Read each row as quantity, unit, symbol: length – metre – m, mass – kilogram – kg, time – second – s, temperature – kelvin – K, electric current – ampere – A, amount of substance – mole – mol, luminous intensity – candela – cd.",
      "Look at the symbols: only K and A are capital letters, because kelvin and ampere are named after scientists. Learn this table by heart. Many questions come from it.",
    ],
    ta: [
      "இந்த ஏழு அலகுகளும் அடிப்படை அலகுகள் எனப்படும். ஒவ்வொரு வரிசையையும் அளவு, அலகு, குறியீடு என்று படியுங்கள்: நீளம் – மீட்டர் – m, நிறை – கிலோகிராம் – kg, காலம் – வினாடி – s, வெப்பநிலை – கெல்வின் – K, மின்னோட்டம் – ஆம்பியர் – A, பொருளின் அளவு – மோல் – mol, ஒளிச்செறிவு – கேண்டெலா – cd.",
      "குறியீடுகளைப் பாருங்கள்: K, A இரண்டு மட்டுமே பெரிய எழுத்து. ஏனெனில் கெல்வின், ஆம்பியர் என்பவை விஞ்ஞானிகளின் பெயர்கள். இந்த அட்டவணையை மனப்பாடம் செய்யுங்கள்; பல கேள்விகள் இதிலிருந்து வரும்.",
    ],
  },
  {
    page: 2, box: [52, 39.4, 36, 9.9], title: "What comes next",
    en: ["You already know length, mass and time from lower classes. This chapter teaches the other four base quantities: temperature, electric current, amount of substance and luminous intensity."],
    ta: ["நீளம், நிறை, காலம் ஆகியவற்றை முந்தைய வகுப்புகளில் படித்துவிட்டீர்கள். மீதமுள்ள நான்கு அடிப்படை அளவுகளை இந்த அத்தியாயம் கற்பிக்கிறது: வெப்பநிலை, மின்னோட்டம், பொருளின் அளவு, ஒளிச்செறிவு."],
  },
  {
    page: 2, box: [52, 51, 36, 36.2], title: "Do you know? The spacecraft lost to a unit mistake",
    en: [
      "In December 1998, NASA sent the Mars Climate Orbiter to study the climate of Mars. On 23 September 1999 it came too close to the planet, too low, and disappeared.",
      "Why? Two teams worked on it. One used FPS units and the other used MKS units, and nobody converted the numbers. About 125 million dollars were lost. That is why a number must always carry its unit, and why everyone should use one system.",
    ],
    ta: [
      "1998 டிசம்பரில், செவ்வாய்க் கோளின் காலநிலையை ஆராய நாசா Mars Climate Orbiter விண்கலத்தை அனுப்பியது. 1999 செப்டம்பர் 23 அன்று அது கோளுக்கு மிக அருகில், மிகத் தாழ்வாகச் சென்று மறைந்துவிட்டது.",
      "ஏன்? இரண்டு குழுக்கள் அதில் வேலை செய்தன. ஒரு குழு FPS அலகையும், மற்றொரு குழு MKS அலகையும் பயன்படுத்தியது; யாரும் எண்களை மாற்றவில்லை. சுமார் 12.5 கோடி டாலர் இழப்பு. அதனால்தான் எண்ணுடன் அலகையும் எழுத வேண்டும்; எல்லோரும் ஒரே முறையைப் பயன்படுத்த வேண்டும்.",
    ],
  },
];

const temperature: LearnPart[] = [
  {
    page: 3, box: [13, 9.6, 36, 32.2], title: "Fig 1.1: hot or cold?",
    en: [
      "Look at the four pictures. (a) Ice cream is cold. (b) The iron box is hot; you can see the steam. (c) The fire is very hot. (d) The ice cubes are cold.",
      "You could tell just by looking. But can you say exactly how hot the iron is? For that you need a number, and that is what this lesson is about.",
    ],
    ta: [
      "நான்கு படங்களையும் பாருங்கள். (a) ஐஸ்கிரீம் குளிர்ச்சி. (b) இஸ்திரிப் பெட்டி சூடு; ஆவி வருவதைப் பாருங்கள். (c) நெருப்பு மிகவும் சூடு. (d) பனிக்கட்டிகள் குளிர்ச்சி.",
      "பார்த்தவுடனே சொல்லிவிட்டீர்கள். ஆனால் இஸ்திரிப் பெட்டி சரியாக எவ்வளவு சூடு என்று சொல்ல முடியுமா? அதற்கு ஓர் எண் தேவை. அதைப் பற்றியதே இந்தப் பாடம்.",
    ],
  },
  {
    page: 3, box: [13, 42.4, 36, 17.6], title: "Why we need temperature",
    en: [
      "Among hot things, some are hotter: fire is hotter than hot tea. Among cold things, some are colder: ice is colder than tap water.",
      "Touching is not a safe or reliable way to decide. After holding ice, even normal water feels warm. So we need a reliable quantity that tells the degree of hotness or coldness. That quantity is temperature.",
    ],
    ta: [
      "சூடான பொருள்களிலும் சில இன்னும் சூடானவை: சூடான தேநீரை விட நெருப்பு சூடு. குளிர்ந்தவற்றிலும் சில இன்னும் குளிர்ந்தவை: குழாய் நீரை விடப் பனிக்கட்டி குளிர்ச்சி.",
      "தொட்டுப் பார்த்து முடிவு செய்வது பாதுகாப்பானதும் அல்ல, நம்பகமானதும் அல்ல. பனிக்கட்டியைப் பிடித்த பிறகு சாதாரண நீர்கூட வெதுவெதுப்பாகத் தோன்றும். எனவே சூட்டின் அல்லது குளிர்ச்சியின் அளவைச் சொல்ல நம்பகமான ஓர் அளவு தேவை. அதுவே வெப்பநிலை.",
    ],
  },
  {
    page: 3, box: [13, 60, 36, 9.8], title: "Heat changes temperature",
    en: [
      "Temperature is a physical quantity that expresses how hot or cold a substance is.",
      "Give heat to a substance and its temperature goes up, like water on a stove. Take heat away and it goes down, like water kept in a fridge.",
    ],
    ta: [
      "ஒரு பொருள் எவ்வளவு சூடு அல்லது குளிர்ச்சி என்பதைச் சொல்லும் இயற்பியல் அளவே வெப்பநிலை.",
      "பொருளுக்கு வெப்பம் கொடுத்தால் வெப்பநிலை உயரும்; அடுப்பில் வைத்த நீர் போல. வெப்பத்தை எடுத்தால் குறையும்; ஃபிரிட்ஜில் வைத்த நீர் போல.",
    ],
  },
  {
    page: 3, box: [52, 9, 36, 6.9], title: "1.2.1 Definition of temperature",
    en: [
      "Everything is made of tiny particles that are always moving. Moving things have kinetic energy. Temperature is a measure of the average kinetic energy of the particles.",
      "In simple words: particles move faster, temperature is higher. Particles move slower, temperature is lower. Write the book’s sentence in the exam.",
    ],
    ta: [
      "எல்லாப் பொருள்களும் எப்போதும் இயங்கிக்கொண்டிருக்கும் சிறு துகள்களால் ஆனவை. இயங்கும் பொருளுக்கு இயக்க ஆற்றல் உண்டு. துகள்களின் சராசரி இயக்க ஆற்றலின் அளவே வெப்பநிலை.",
      "எளிதாகச் சொன்னால்: துகள்கள் வேகமாக இயங்கினால் வெப்பநிலை அதிகம்; மெதுவாக இயங்கினால் குறைவு. தேர்வில் புத்தகத்தின் வரையறையை எழுதுங்கள்.",
    ],
  },
  {
    page: 3, box: [52, 16, 36, 13.9], title: "Thermometers and their scales",
    en: [
      "A thermometer measures temperature directly. The SI unit of temperature is the kelvin (K).",
      "Calibrated means the instrument is marked with a scale so that you can read a number. The three common scales are Celsius (°C), Fahrenheit (°F) and Kelvin (K).",
    ],
    ta: [
      "வெப்பநிலைமானி வெப்பநிலையை நேரடியாக அளக்கிறது. வெப்பநிலையின் SI அலகு கெல்வின் (K).",
      "ஒரு கருவியில் எண்ணைப் படிக்கும்படி அளவுகளைக் குறிப்பதே அளவுத்திருத்தம் (calibration). மூன்று பொதுவான அளவுகோல்கள்: செல்சியஸ் (°C), ஃபாரன்ஹீட் (°F), கெல்வின் (K).",
    ],
  },
  {
    page: 3, box: [52, 30, 36, 26.4], title: "Fixed points and Table 1.2",
    en: [
      "To mark a thermometer you need two temperatures that everyone can make again. The lower fixed point (LFP) is where pure ice melts. The upper fixed point (UFP) is where water boils.",
      "Now read the table. Celsius: 0°C to 100°C, 100 divisions. Fahrenheit: 32°F to 212°F, 180 divisions. Kelvin: 273 K to 373 K, 100 divisions. The divisions are simply UFP minus LFP: 212 − 32 = 180.",
    ],
    ta: [
      "வெப்பநிலைமானியில் அளவுகளைக் குறிக்க, எல்லோராலும் மீண்டும் உருவாக்கக்கூடிய இரண்டு வெப்பநிலைகள் தேவை. தூய பனிக்கட்டி உருகுவது கீழ் நிலைப்புள்ளி (LFP). நீர் கொதிப்பது மேல் நிலைப்புள்ளி (UFP).",
      "இப்போது அட்டவணையைப் படியுங்கள். செல்சியஸ்: 0°C முதல் 100°C, 100 பிரிவுகள். ஃபாரன்ஹீட்: 32°F முதல் 212°F, 180 பிரிவுகள். கெல்வின்: 273 K முதல் 373 K, 100 பிரிவுகள். பிரிவுகள் = UFP − LFP; எ.கா. 212 − 32 = 180.",
    ],
  },
  {
    page: 3, box: [52, 58, 36, 14], title: "Activity 2: room temperature for a week",
    en: [
      "Use a thermometer to measure the temperature inside and outside your classroom at different times, for a week. Wait until the reading stops changing before you note it, and do not hold the bulb.",
      "What will you usually see? It is often warmer in the afternoon than in the morning, and outside changes more than inside. Discuss why: think of sunlight, shade, fans and rain.",
    ],
    ta: [
      "ஒரு வாரத்துக்கு, வகுப்பறையின் உள்ளேயும் வெளியேயும் வெவ்வேறு நேரங்களில் வெப்பநிலைமானியால் அளங்கள். எண் மாறுவது நின்ற பிறகு குறித்துக்கொள்ளுங்கள்; குமிழைக் கையால் பிடிக்காதீர்கள்.",
      "பொதுவாக என்ன தெரியும்? காலையை விடப் பிற்பகலில் பெரும்பாலும் சூடு அதிகம்; உள்ளே விட வெளியே அதிகம் மாறும். ஏன் என்று பேசுங்கள்: வெயில், நிழல், மின்விசிறி, மழை ஆகியவற்றை நினையுங்கள்.",
    ],
  },
  {
    page: 3, box: [13, 75.5, 75, 15], title: "How to fill this table",
    en: [
      "Each row is one day. Each time (10 a.m., 12 p.m., 2 p.m., 4 p.m.) has two boxes: inside and outside. So you write 8 readings a day, and 40 readings in five days.",
      "Example: Day-1, 10:00 a.m., inside 28°C, outside 30°C. When it is full, look along a row to see how one day changes, and down a column to compare the days.",
    ],
    ta: [
      "ஒவ்வொரு வரிசையும் ஒரு நாள். ஒவ்வொரு நேரத்துக்கும் (காலை 10, மதியம் 12, 2, 4) இரண்டு கட்டங்கள்: உள்ளே, வெளியே. எனவே ஒரு நாளுக்கு 8 அளவுகள்; ஐந்து நாளுக்கு 40 அளவுகள்.",
      "எடுத்துக்காட்டு: நாள் 1, காலை 10:00, உள்ளே 28°C, வெளியே 30°C. நிரப்பிய பிறகு, ஒரு வரிசையில் பார்த்தால் ஒரு நாளின் மாற்றம் தெரியும்; ஒரு நெடுவரிசையில் பார்த்தால் நாள்களை ஒப்பிடலாம்.",
    ],
  },
  {
    page: 4, box: [13, 9, 36, 13.3], title: "1.2.2 Changing one scale to another",
    en: [
      "The book’s formula joins the three scales: (C − 0) ÷ 100 = (F − 32) ÷ 180 = (K − 273) ÷ 100. Each part means “how far above the lower fixed point, out of all the divisions”.",
      "For Celsius and Kelvin it becomes very easy: K = C + 273. So 80°C = 353 K. For Fahrenheit: F = C × 1.8 + 32. So 37°C = 66.6 + 32 = 98.6°F.",
    ],
    ta: [
      "புத்தகத்தின் சூத்திரம் மூன்று அளவுகோல்களையும் இணைக்கிறது: (C − 0) ÷ 100 = (F − 32) ÷ 180 = (K − 273) ÷ 100. ஒவ்வொரு பகுதியும் “மொத்தப் பிரிவுகளில், கீழ் நிலைப்புள்ளிக்கு மேல் எவ்வளவு தூரம்” என்பதைச் சொல்கிறது.",
      "செல்சியஸ், கெல்வினுக்கு இது மிக எளிது: K = C + 273. எனவே 80°C = 353 K. ஃபாரன்ஹீட்டுக்கு: F = C × 1.8 + 32. எனவே 37°C = 66.6 + 32 = 98.6°F.",
    ],
  },
  {
    page: 4, box: [13, 22.4, 36, 17.6], title: "Fig 1.2: three thermometers side by side",
    en: [
      "The three thermometers show the same temperatures with different numbers. Read straight across. Water freezes: 273 K = 0°C = 32°F. Normal body temperature: 310 K = 37°C = 98.6°F. Water boils: 373 K = 100°C = 212°F.",
      "Between freezing and boiling there are 100 steps in Kelvin and in Celsius, but 180 steps in Fahrenheit. So one Fahrenheit step is smaller.",
    ],
    ta: [
      "மூன்று வெப்பநிலைமானிகளும் ஒரே வெப்பநிலையை வெவ்வேறு எண்களில் காட்டுகின்றன. நேராகக் குறுக்கே படியுங்கள். நீர் உறைவது: 273 K = 0°C = 32°F. உடலின் இயல்பு வெப்பநிலை: 310 K = 37°C = 98.6°F. நீர் கொதிப்பது: 373 K = 100°C = 212°F.",
      "உறைவதற்கும் கொதிப்பதற்கும் இடையே கெல்வினிலும் செல்சியஸிலும் 100 படிகள்; ஃபாரன்ஹீட்டில் 180 படிகள். அதனால் ஃபாரன்ஹீட்டின் ஒரு படி சிறியது.",
    ],
  },
  {
    page: 4, box: [13, 41, 36, 18.7], title: "1.2.3 Who uses which scale?",
    en: [
      "Doctors use a clinical thermometer, marked in Fahrenheit. “The fever is 101” means 101°F. Scientists use the Kelvin scale.",
      "For everyday use we use Celsius. When the news says “Chennai, 38 degrees”, it means 38°C.",
    ],
    ta: [
      "மருத்துவர்கள் ஃபாரன்ஹீட் அளவுள்ள மருத்துவ வெப்பநிலைமானியைப் பயன்படுத்துகிறார்கள். “காய்ச்சல் 101” என்றால் 101°F. விஞ்ஞானிகள் கெல்வின் அளவுகோலைப் பயன்படுத்துகிறார்கள்.",
      "அன்றாடப் பயன்பாட்டுக்கு செல்சியஸ். செய்தியில் “சென்னை 38 டிகிரி” என்றால் 38°C.",
    ],
  },
  {
    page: 4, box: [13, 60, 36, 7.1], title: "Info bits: normal body temperature",
    en: ["The normal temperature of the human body is between 98.4°F and 98.6°F, about 37°C. If it is clearly higher, you have a fever."],
    ta: ["மனித உடலின் இயல்பான வெப்பநிலை 98.4°F முதல் 98.6°F வரை; அதாவது சுமார் 37°C. அதை விடத் தெளிவாக அதிகமாக இருந்தால் காய்ச்சல்."],
  },
  {
    page: 4, box: [13, 67.2, 36, 8.1], title: "Do you know? Infrared thermometer",
    en: ["An infrared thermometer measures temperature without touching. A warm object gives out infrared rays, which we cannot see. The instrument senses them and shows a number. You may have seen one held near people’s foreheads at an entrance."],
    ta: ["அகச்சிவப்பு வெப்பநிலைமானி தொடாமலேயே வெப்பநிலையை அளக்கிறது. சூடான பொருள் கண்ணுக்குத் தெரியாத அகச்சிவப்புக் கதிர்களை வெளியிடும். கருவி அவற்றை உணர்ந்து எண்ணைக் காட்டும். நுழைவாயிலில் நெற்றி அருகே பிடிப்பதைப் பார்த்திருப்பீர்கள்."],
  },
  {
    page: 4, box: [13, 75.5, 36, 14], title: "Activity 3: your town’s temperature",
    en: [
      "Every day for a week, find the highest and lowest temperature of your town in the newspaper or on TV. Make a table with three columns: date, highest, lowest.",
      "Does it stay the same all year? No. In Tamil Nadu, May is much hotter than December. The temperature changes with the season, rain and wind.",
    ],
    ta: [
      "ஒரு வாரம் தினமும், உங்கள் ஊரின் அதிகபட்ச, குறைந்தபட்ச வெப்பநிலையை நாளிதழிலோ தொலைக்காட்சியிலோ பாருங்கள். தேதி, அதிகபட்சம், குறைந்தபட்சம் என்று மூன்று நெடுவரிசை அட்டவணை போடுங்கள்.",
      "ஆண்டு முழுவதும் இது மாறாமல் இருக்குமா? இல்லை. தமிழ்நாட்டில் டிசம்பரை விட மே மாதம் மிகவும் சூடு. பருவம், மழை, காற்று ஆகியவற்றால் வெப்பநிலை மாறும்.",
    ],
  },
];

const current: LearnPart[] = [
  {
    page: 4, box: [52, 9.7, 36, 12.8], title: "1.3 What is electric current?",
    en: [
      "Electric current is the flow of electric charges in a particular direction, like water flowing through a pipe. Its symbol is I.",
      "Its size (magnitude) is the amount of charge that flows through a conductor in one second. More charge each second means a bigger current. A conductor is a material, like copper wire, that lets current pass.",
    ],
    ta: [
      "மின்னூட்டங்கள் ஒரு குறிப்பிட்ட திசையில் பாய்வதே மின்னோட்டம்; குழாயில் நீர் பாய்வது போல. இதன் குறியீடு I.",
      "ஒரு வினாடியில் ஒரு கடத்தியின் வழியே பாயும் மின்னூட்டத்தின் அளவே அதன் எண்மதிப்பு. ஒவ்வொரு வினாடியும் அதிக மின்னூட்டம் பாய்ந்தால் மின்னோட்டம் அதிகம். கடத்தி என்பது மின்னோட்டத்தைச் செல்ல விடும் பொருள்; செம்புக் கம்பி போல.",
    ],
  },
  {
    page: 4, box: [52, 22.6, 36, 29], title: "The formula, the ampere and the ammeter",
    en: [
      "I = Q ÷ t. Here I is current, Q is charge in coulomb (C) and t is time in seconds (s). If 10 C flows in 5 s, I = 10 ÷ 5 = 2 A.",
      "The SI unit of current is the ampere (A). One ampere means one coulomb of charge moving through a conductor in one second. Fig 1.3 shows an ammeter, the instrument that measures current. See the letter A on its dial.",
    ],
    ta: [
      "I = Q ÷ t. I என்பது மின்னோட்டம்; Q என்பது கூலும் (C) அலகில் மின்னூட்டம்; t என்பது வினாடியில் (s) காலம். 5 வினாடியில் 10 C பாய்ந்தால் I = 10 ÷ 5 = 2 A.",
      "மின்னோட்டத்தின் SI அலகு ஆம்பியர் (A). ஒரு வினாடியில் ஒரு கூலும் மின்னூட்டம் கடத்தியில் பாய்ந்தால் அது ஓர் ஆம்பியர். படம் 1.3-ல் இருப்பது அம்மீட்டர்; மின்னோட்டத்தை அளக்கும் கருவி. அதன் முகப்பில் A என்ற எழுத்தைப் பாருங்கள்.",
    ],
    bookNote: "Page 4 also prints a formula about “Total capitalised value of the business”. It does not belong in this chapter. Skip it.",
  },
  {
    page: 4, box: [52, 53.1, 36, 37.6], title: "More to know: superconductors",
    en: [
      "An ordinary wire resists current a little, so some energy is lost as heat. Some conductors, when made extremely cold (around 30 K, which is about −243°C), carry current without any loss. These are called superconductors.",
      "They are used in trains that float above the track. That is what levitate means, and the photo shows such a fast train. They can also be used as memory or storage parts in computers.",
    ],
    ta: [
      "சாதாரணக் கம்பி மின்னோட்டத்தைச் சிறிது தடுக்கும்; அதனால் சிறிது ஆற்றல் வெப்பமாக வீணாகும். சில கடத்திகளை மிக மிகக் குளிர்வித்தால் (சுமார் 30 K, அதாவது ஏறத்தாழ −243°C) எந்த இழப்பும் இல்லாமல் மின்னோட்டத்தைக் கடத்தும். இவை மீக்கடத்திகள் (superconductors).",
      "தண்டவாளத்துக்கு மேல் மிதந்து செல்லும் இரயில்களில் இவை பயன்படுகின்றன. Levitate என்றால் மிதப்பது; படத்தில் அப்படிப்பட்ட வேகமான இரயில். கணினியின் நினைவகப் பகுதிகளிலும் பயன்படுத்தலாம்.",
    ],
  },
  {
    page: 5, box: [13, 9.5, 36, 25.7], title: "Activity 4: read the circuit",
    en: [
      "There are two pictures of the same circuit. The top one is a circuit diagram with symbols: a circle with A is the ammeter, the long and short lines are the battery, and the crossed circle is the lamp. The lower one shows the real things.",
      "Follow the wire with your finger: battery, ammeter, lamp and back to the battery. There is only one path. Current flows only when this path is closed.",
    ],
    ta: [
      "ஒரே சுற்றுக்கு இரண்டு படங்கள் உள்ளன. மேலே குறியீடுகள் கொண்ட சுற்றுப்படம்: A எழுதிய வட்டம் அம்மீட்டர்; நீளமும் குட்டையுமான கோடுகள் மின்கலம்; குறுக்குக் கோடிட்ட வட்டம் விளக்கு. கீழே உண்மையான பொருள்கள்.",
      "விரலால் கம்பியைத் தொடருங்கள்: மின்கலம், அம்மீட்டர், விளக்கு, மீண்டும் மின்கலம். ஒரே ஒரு பாதைதான். இந்தப் பாதை மூடியிருந்தால் மட்டுமே மின்னோட்டம் பாயும்.",
    ],
  },
  {
    page: 5, box: [13, 35.3, 36, 14], title: "Activity 4: measure the current",
    en: [
      "You need a battery, an ammeter and a lamp. Connect them one after another in a single loop. This is called a series connection. The lamp glows and the needle moves. Note the reading.",
      "The same current passes through every part of a series circuit, so the ammeter reading is the current in the circuit. Do this with your teacher. Use only a battery, never the wall socket.",
    ],
    ta: [
      "ஒரு மின்கலம், ஓர் அம்மீட்டர், ஒரு விளக்கு தேவை. அவற்றை ஒன்றன்பின் ஒன்றாக ஒரே சுற்றில் இணையுங்கள். இது தொடர் இணைப்பு. விளக்கு ஒளிரும், முள் நகரும். அளவைக் குறித்துக்கொள்ளுங்கள்.",
      "தொடர் சுற்றின் எல்லாப் பகுதியிலும் ஒரே மின்னோட்டம் பாயும். எனவே அம்மீட்டர் காட்டுவதே சுற்றின் மின்னோட்டம். ஆசிரியருடன் சேர்ந்து செய்யுங்கள். மின்கலத்தை மட்டும் பயன்படுத்துங்கள்; சுவர் மின்இணைப்பை ஒருபோதும் பயன்படுத்தாதீர்கள்.",
    ],
  },
];

const moleLight: LearnPart[] = [
  {
    page: 5, box: [13, 50, 36, 41.2], title: "1.4 Coins you can count, atoms you cannot",
    en: [
      "Look at Fig 1.4. You can count the copper coins easily. But one coin is made of copper atoms. They are too small to see, and there are far too many to count one by one.",
      "So scientists use an indirect way. They count in big groups called moles, the way a shop sells eggs by the dozen or paper by the bundle.",
    ],
    ta: [
      "படம் 1.4-ஐப் பாருங்கள். செம்பு நாணயங்களை எளிதாக எண்ணலாம். ஆனால் ஒரு நாணயம் செம்பு அணுக்களால் ஆனது. அவை கண்ணுக்குத் தெரியாத அளவு சிறியவை; ஒவ்வொன்றாக எண்ண முடியாத அளவு அதிகம்.",
      "அதனால் விஞ்ஞானிகள் மறைமுக வழியைப் பயன்படுத்துகிறார்கள். மோல் எனப்படும் பெரிய தொகுப்புகளாக எண்ணுகிறார்கள்; கடையில் முட்டையை டஜன் கணக்கிலும், காகிதத்தைக் கட்டுக் கணக்கிலும் விற்பது போல.",
    ],
  },
  {
    page: 5, box: [52, 9, 36, 13.7], title: "What is amount of substance?",
    en: [
      "Amount of substance is a measure of the number of particles (entities) in a substance. The particle may be an atom, a molecule, an ion, an electron or a proton.",
      "It is directly proportional to the number of atoms or molecules. That means they grow together: twice as many atoms, twice the amount of substance.",
    ],
    ta: [
      "ஒரு பொருளில் உள்ள துகள்களின் எண்ணிக்கையின் அளவே பொருளின் அளவு. துகள் என்பது அணு, மூலக்கூறு, அயனி, எலக்ட்ரான் அல்லது புரோட்டானாக இருக்கலாம்.",
      "இது அணுக்கள் அல்லது மூலக்கூறுகளின் எண்ணிக்கைக்கு நேர்த்தகவில் இருக்கும். அதாவது இரண்டும் சேர்ந்தே வளரும்: அணுக்கள் இரண்டு மடங்கு என்றால் பொருளின் அளவும் இரண்டு மடங்கு.",
    ],
  },
  {
    page: 5, box: [52, 22.8, 36, 15.8], title: "The mole and the Avogadro number",
    en: [
      "The SI unit of amount of substance is the mole, written mol. One mole contains 6.023 × 10²³ particles.",
      "That is about 6 followed by 23 zeros. The box below gives its name: the Avogadro number. So 2 moles have 2 × 6.023 × 10²³ particles.",
    ],
    ta: [
      "பொருளின் அளவின் SI அலகு மோல்; mol என்று எழுதுவோம். ஒரு மோலில் 6.023 × 10²³ துகள்கள் உள்ளன.",
      "அது சுமார் 6-ஐத் தொடர்ந்து 23 பூஜ்ஜியங்கள். கீழே உள்ள பெட்டி அதன் பெயரைச் சொல்கிறது: அவகாட்ரோ எண். எனவே 2 மோலில் 2 × 6.023 × 10²³ துகள்கள்.",
    ],
    bookNote: "Newer books write 6.022 × 10²³. For this chapter, use your book’s value, 6.023 × 10²³.",
  },
  {
    page: 5, box: [52, 39.7, 36, 49.6], title: "1.5 What is the umpire doing?",
    en: [
      "In these cricket photos the umpire is not taking a selfie. He is checking whether there is enough light to play safely. When clouds come or evening falls, the ball becomes hard to see.",
      "The small instrument in his hand is a photometer. It measures the intensity of light as our eyes feel it. That quantity is luminous intensity, the last of the seven base quantities.",
    ],
    ta: [
      "இந்த கிரிக்கெட் படங்களில் நடுவர் செல்ஃபி எடுக்கவில்லை. பாதுகாப்பாக விளையாடப் போதிய வெளிச்சம் உள்ளதா என்று பார்க்கிறார். மேகம் வந்தாலோ மாலை ஆனாலோ பந்து சரியாகத் தெரியாது.",
      "அவர் கையில் உள்ள சிறிய கருவி ஒளிமானி (photometer). நம் கண் உணரும் ஒளியின் செறிவை அது அளக்கிறது. அந்த அளவே ஒளிச்செறிவு; ஏழு அடிப்படை அளவுகளில் கடைசி.",
    ],
  },
  {
    page: 6, box: [13, 9, 36, 14.6], title: "1.5.1 Definition of luminous intensity",
    en: [
      "Luminous intensity is the measure of the power of light given out by a source in a particular direction, per unit solid angle. Think of a torch: its light is strong in front and weak at the sides. We ask how strong it is in one direction.",
      "“Solid angle” is explained later on this same page. The SI unit is the candela, written cd.",
    ],
    ta: [
      "ஓர் ஒளி மூலம் ஒரு குறிப்பிட்ட திசையில், ஓரலகு திண்மக் கோணத்தில் வெளியிடும் ஒளியின் திறனின் அளவே ஒளிச்செறிவு. டார்ச் விளக்கை நினையுங்கள்: முன்னால் ஒளி வலிமை, பக்கவாட்டில் மங்கல். ஒரு திசையில் எவ்வளவு வலிமை என்று கேட்கிறோம்.",
      "“திண்மக் கோணம்” இதே பக்கத்தில் பின்னர் விளக்கப்படும். SI அலகு கேண்டெலா; cd என்று எழுதுவோம்.",
    ],
  },
  {
    page: 6, box: [13, 23.8, 36, 34.7], title: "One candle and the photometer",
    en: [
      "How much is one candela? About the light of one ordinary wax candle. The name itself will help you remember: candle, candela.",
      "Fig 1.6 shows a photometer. The round white part takes in the light and the other part shows a number. Your book says it gives luminous intensity directly in candela.",
    ],
    ta: [
      "ஒரு கேண்டெலா எவ்வளவு? சாதாரண மெழுகுவர்த்தி ஒன்றின் ஒளி அளவு. பெயரே நினைவில் வைக்க உதவும்: candle, candela.",
      "படம் 1.6-ல் ஒளிமானி உள்ளது. வட்டமான வெள்ளைப் பகுதி ஒளியைப் பெறும்; மறு பகுதி எண்ணைக் காட்டும். இது ஒளிச்செறிவை நேரடியாகக் கேண்டெலாவில் தரும் என்று புத்தகம் சொல்கிறது.",
    ],
    bookNote: "The meter in the photo is marked “lux”. Lux tells how much light falls on a surface. For the exam, write what your book says: luminous intensity is measured with a photometer, in candela.",
  },
  {
    page: 6, box: [13, 59.4, 36, 16.5], title: "Info bits: luminous flux and lumen",
    en: [
      "Luminous flux, or luminous power, is the measure of the perceived power of light: how much light our eyes get from a source. Its SI unit is the lumen. You can see “lumen” printed on LED bulb boxes.",
      "One lumen is the light that a source of one candela sends into a solid angle of one steradian. Do not mix them: candela is for one direction, lumen is for the amount of light.",
    ],
    ta: [
      "ஒளிப்பாயம் (luminous flux) அல்லது ஒளித்திறன் என்பது நம் கண் உணரும் ஒளியின் திறனின் அளவு. இதன் SI அலகு லூமென். LED விளக்குப் பெட்டியில் “lumen” என்று அச்சிட்டிருப்பதைப் பார்க்கலாம்.",
      "ஒரு கேண்டெலா செறிவுள்ள ஒளி மூலம், ஒரு ஸ்டிரேடியன் திண்மக் கோணத்தில் அனுப்பும் ஒளியே ஒரு லூமென். குழப்ப வேண்டாம்: கேண்டெலா ஒரு திசைக்கானது; லூமென் ஒளியின் அளவுக்கானது.",
    ],
  },
];

const angles: LearnPart[] = [
  {
    page: 6, box: [13, 77, 36, 13.4], title: "1.6 Plane angle",
    en: [
      "When two straight lines cross, or two flat surfaces (planes) meet, the angle between them is a plane angle. The corner of your notebook and the gap between two clock hands are examples.",
      "Its SI unit is the radian, written rad. In daily life we use degrees.",
    ],
    ta: [
      "இரண்டு நேர்கோடுகள் வெட்டும்போதோ இரண்டு தளங்கள் சந்திக்கும்போதோ அவற்றுக்கு இடையே உள்ள கோணமே தளக் கோணம். நோட்டுப் புத்தகத்தின் மூலையும், கடிகாரத்தின் இரண்டு முட்களுக்கு இடையே உள்ள கோணமும் எடுத்துக்காட்டுகள்.",
      "இதன் SI அலகு ரேடியன்; rad என்று எழுதுவோம். அன்றாட வாழ்வில் டிகிரியைப் பயன்படுத்துகிறோம்.",
    ],
  },
  {
    page: 6, box: [52, 8.5, 36, 17.5], title: "Fig 1.7: two planes meeting",
    en: ["This picture shows two flat sheets crossing along one line. Open a book a little: the two covers are the planes and the spine is the line where they meet. The opening between them is the angle, marked θ. We read θ as “theta”."],
    ta: ["இரண்டு தட்டையான தளங்கள் ஒரு கோட்டில் வெட்டுவதை இந்தப் படம் காட்டுகிறது. ஒரு புத்தகத்தைச் சிறிது திறந்து பாருங்கள்: இரண்டு அட்டைகளும் தளங்கள்; அவை சேரும் முதுகுப் பகுதி அந்தக் கோடு. இடையே உள்ள திறப்பே கோணம்; அதை θ (தீட்டா) என்று குறித்துள்ளார்கள்."],
  },
  {
    page: 6, box: [52, 26.2, 36, 31.4], title: "What is one radian?",
    en: [
      "In Fig 1.8, r is the radius and the red curve s is a piece of the circle, called an arc. When the arc is exactly as long as the radius (r = s), the angle it makes at the centre is one radian.",
      "Remember π radian = 180°. So 1 radian = 180° ÷ π, about 57.3°. To change degrees to radian, multiply by π/180. To change radian to degrees, multiply by 180/π.",
    ],
    ta: [
      "படம் 1.8-ல் r என்பது ஆரம்; சிவப்பு வளைவு s என்பது வட்டத்தின் ஒரு துண்டு, அதாவது வில். வில்லின் நீளம் ஆரத்துக்குச் சரியாகச் சமமாக (r = s) இருந்தால், அது மையத்தில் உருவாக்கும் கோணமே ஒரு ரேடியன்.",
      "π ரேடியன் = 180° என்பதை நினைவில் வையுங்கள். எனவே 1 ரேடியன் = 180° ÷ π, சுமார் 57.3°. டிகிரியை ரேடியனாக மாற்ற π/180 ஆல் பெருக்குங்கள். ரேடியனை டிகிரியாக மாற்ற 180/π ஆல் பெருக்குங்கள்.",
    ],
  },
  {
    page: 6, box: [52, 58, 36, 20.9], title: "1.7 Solid angle",
    en: [
      "When three or more planes meet at one point, they make a solid angle. Look up at a corner of your room: two walls and the ceiling meet there.",
      "The tip of a cone also makes a solid angle. Think of the pointed end of an ice cream cone. The SI unit is the steradian, written sr.",
    ],
    ta: [
      "மூன்று அல்லது அதற்கு மேற்பட்ட தளங்கள் ஒரே புள்ளியில் சந்திக்கும்போது திண்மக் கோணம் உருவாகிறது. உங்கள் அறையின் மேல் மூலையைப் பாருங்கள்: இரண்டு சுவர்களும் மேற்கூரையும் அங்கே சந்திக்கின்றன.",
      "கூம்பின் முனையிலும் திண்மக் கோணம் உண்டு. ஐஸ்கிரீம் கோனின் கூர்மையான முனையை நினையுங்கள். SI அலகு ஸ்டிரேடியன்; sr என்று எழுதுவோம்.",
    ],
  },
  {
    page: 6, box: [52, 79.2, 36, 11.1], title: "1.7.1 Definition of steradian",
    en: [
      "Take a ball (sphere). Mark a patch on its surface whose area equals radius × radius. The solid angle that this patch makes at the centre is one steradian.",
      "Compare: for a radian, arc length = radius. For a steradian, surface area = radius².",
    ],
    ta: [
      "ஒரு பந்தை (கோளம்) எடுத்துக்கொள்ளுங்கள். அதன் மேற்பரப்பில், ஆரம் × ஆரம் அளவு பரப்புள்ள ஒரு பகுதியைக் குறியுங்கள். அந்தப் பகுதி மையத்தில் உருவாக்கும் திண்மக் கோணமே ஒரு ஸ்டிரேடியன்.",
      "ஒப்பிடுங்கள்: ரேடியனுக்கு வில்லின் நீளம் = ஆரம். ஸ்டிரேடியனுக்கு மேற்பரப்பின் பரப்பு = ஆரம்².",
    ],
  },
  {
    page: 7, box: [13, 8.5, 36, 24.6], title: "Fig 1.9: one steradian on a sphere",
    en: ["The picture shows a sphere of radius 1 m. The coloured patch on its surface has an area of 1 m². Since 1 × 1 = 1, the area equals the radius squared. So the cone from the centre to this patch has a solid angle of exactly 1 steradian."],
    ta: ["1 மீ. ஆரமுள்ள கோளத்தைப் படம் காட்டுகிறது. மேற்பரப்பில் உள்ள வண்ணப் பகுதியின் பரப்பு 1 மீ². 1 × 1 = 1 என்பதால் பரப்பு = ஆரத்தின் வர்க்கம். எனவே மையத்திலிருந்து அந்தப் பகுதிக்குச் செல்லும் கூம்பின் திண்மக் கோணம் சரியாக 1 ஸ்டிரேடியன்."],
  },
  {
    page: 7, box: [13, 35, 36, 8.7], title: "Do you know? What changed in 1995",
    en: ["Until 1995, plane angle and solid angle had their own group called supplementary quantities. In 1995 they were moved to derived quantities. A derived quantity is one worked out from base quantities. For example, speed comes from length and time."],
    ta: ["1995 வரை, தளக் கோணமும் திண்மக் கோணமும் துணை அளவுகள் என்ற தனிப் பிரிவில் இருந்தன. 1995-ல் அவை வழி அளவுகளுக்கு மாற்றப்பட்டன. அடிப்படை அளவுகளிலிருந்து கணக்கிடப்படுவதே வழி அளவு. எடுத்துக்காட்டு: நீளம், காலம் இரண்டிலிருந்து வேகம் வருகிறது."],
  },
  {
    page: 7, box: [13, 45, 36, 18.6], title: "Table 1.3: plane angle and solid angle",
    en: [
      "The table compares the two, row by row. Plane angle: two lines or planes, two-dimensional (flat), unit radian. Solid angle: three or more planes at one common point, three-dimensional, unit steradian.",
      "If the exam asks “Differentiate plane angle and solid angle”, write these three rows as a table.",
    ],
    ta: [
      "அட்டவணை இரண்டையும் வரிசை வரிசையாக ஒப்பிடுகிறது. தளக் கோணம்: இரண்டு கோடுகள் அல்லது தளங்கள், இரு பரிமாணம், அலகு ரேடியன். திண்மக் கோணம்: ஒரு பொதுப் புள்ளியில் மூன்று அல்லது அதற்கு மேற்பட்ட தளங்கள், முப்பரிமாணம், அலகு ஸ்டிரேடியன்.",
      "தேர்வில் “தளக் கோணம், திண்மக் கோணம் வேறுபடுத்துக” என்று கேட்டால் இந்த மூன்று வரிசைகளை அட்டவணையாக எழுதுங்கள்.",
    ],
  },
];

const clocks: LearnPart[] = [
  {
    page: 7, box: [13, 64, 36, 27.2], title: "1.8 Clocks",
    en: [
      "Clocks measure time intervals: how much time passes between two events. People have used many kinds of clocks since ancient times, such as sundials and water clocks.",
      "Fig 1.10 shows an old clock with a long swinging part, the pendulum. Scientists kept improving how clocks work so that they became more accurate.",
    ],
    ta: [
      "இரண்டு நிகழ்வுகளுக்கு இடையே எவ்வளவு நேரம் சென்றது என்ற கால இடைவெளியைக் கடிகாரங்கள் அளக்கின்றன. பண்டைய காலம் முதல் சூரியக் கடிகாரம், நீர்க் கடிகாரம் போன்ற பல கடிகாரங்களை மக்கள் பயன்படுத்தினார்கள்.",
      "படம் 1.10-ல் நீண்ட ஆடும் பகுதி (ஊசல்) கொண்ட பழைய கடிகாரம் உள்ளது. மேலும் துல்லியமாக இருக்க, கடிகாரம் இயங்கும் விதத்தை விஞ்ஞானிகள் தொடர்ந்து மேம்படுத்தினார்கள்.",
    ],
  },
  {
    page: 7, box: [52, 9, 36, 6.2], title: "1.8.1 Two types by display",
    en: ["We can group clocks by how they show the time. There are two types: analog clocks, which use hands, and digital clocks, which use numbers."],
    ta: ["நேரத்தைக் காட்டும் விதத்தை வைத்துக் கடிகாரங்களைப் பிரிக்கலாம். இரண்டு வகை: முட்களைப் பயன்படுத்தும் அனலாக் கடிகாரம்; எண்களைப் பயன்படுத்தும் டிஜிட்டல் கடிகாரம்."],
  },
  {
    page: 7, box: [52, 15.3, 36, 46.8], title: "Analog clocks and their three hands",
    en: [
      "Hours hand: short and thick. Minutes hand: long and thin. Seconds hand: long and very thin. The seconds hand goes round once in one minute, so it goes round 60 times in one hour.",
      "The numbers on the clock in Fig 1.11 are Roman numerals: I is 1, V is 5, X is 10. An analog clock can run mechanically, with a spring you wind, or electronically, with a battery.",
    ],
    ta: [
      "மணி முள்: குட்டை, தடிமன். நிமிட முள்: நீளம், மெல்லியது. வினாடி முள்: நீளம், மிக மெல்லியது. வினாடி முள் ஒரு நிமிடத்தில் ஒரு முறை சுற்றும்; எனவே ஒரு மணி நேரத்தில் 60 முறை சுற்றும்.",
      "படம் 1.11-ல் உள்ள எண்கள் ரோமன் எண்கள்: I = 1, V = 5, X = 10. அனலாக் கடிகாரம் சாவி கொடுக்கும் சுருள்வில்லால் இயந்திர முறையிலோ, மின்கலத்தால் மின்னணு முறையிலோ இயங்கலாம்.",
    ],
  },
  {
    page: 7, box: [52, 62.5, 36, 8.1], title: "Activity 5: make an analog clock",
    en: ["Cut a round piece of cardboard. Write 12 at the top, 6 at the bottom, 3 at the right and 9 at the left, then fill in the rest. Cut three hands: short and thick for hours, long and thin for minutes, very thin for seconds. Fix them at the centre with a pin and show 7:30 to a friend."],
    ta: ["அட்டையை வட்டமாக வெட்டுங்கள். மேலே 12, கீழே 6, வலப்பக்கம் 3, இடப்பக்கம் 9 எழுதி, மற்ற எண்களை நிரப்புங்கள். மூன்று முட்களை வெட்டுங்கள்: மணிக்குக் குட்டையும் தடிமனும், நிமிடத்துக்கு நீளமும் மெல்லியதும், வினாடிக்கு மிக மெல்லியது. மையத்தில் ஊசியால் பொருத்தி, 7:30-ஐ நண்பருக்குக் காட்டுங்கள்."],
  },
  {
    page: 7, box: [52, 70.7, 36, 17.8], title: "Digital clocks",
    en: [
      "A digital clock shows the time directly in numbers or symbols, so you just read it. The display can be 12-hour or 24-hour. For example, 4 in the evening is 4:00 PM or 16:00.",
      "Newer ones also show the date, day, month, year and temperature. Digital clocks are often called electronic clocks.",
    ],
    ta: [
      "டிஜிட்டல் கடிகாரம் நேரத்தை நேரடியாக எண்களில் அல்லது குறியீடுகளில் காட்டும்; படித்தால் போதும். 12 மணி அல்லது 24 மணி வடிவில் இருக்கலாம். எடுத்துக்காட்டு: மாலை 4 என்பது 4:00 PM அல்லது 16:00.",
      "புதியவை தேதி, கிழமை, மாதம், ஆண்டு, வெப்பநிலை ஆகியவற்றையும் காட்டும். டிஜிட்டல் கடிகாரங்களை மின்னணுக் கடிகாரங்கள் என்றும் அழைப்பார்கள்.",
    ],
  },
  {
    page: 8, box: [13, 8.5, 36, 20], title: "Fig 1.12: read these digital clocks",
    en: ["The first clock shows 12:59:59, which is 12 hours, 59 minutes and 59 seconds. After one more second it will show the next hour. The second one is at a railway station and shows 08:34:30. Stations use digital clocks because people can read them quickly from far away."],
    ta: ["முதல் கடிகாரம் 12:59:59 காட்டுகிறது: 12 மணி, 59 நிமிடம், 59 வினாடி. இன்னும் ஒரு வினாடியில் அடுத்த மணியைக் காட்டும். இரண்டாவது இரயில் நிலையத்தில் 08:34:30 காட்டுகிறது. தொலைவிலிருந்தும் விரைவாகப் படிக்க முடியும் என்பதால் நிலையங்களில் டிஜிட்டல் கடிகாரம் வைக்கிறார்கள்."],
  },
  {
    page: 8, box: [13, 29.4, 36, 9.8], title: "Activity 6: matchstick digital clock",
    en: ["Stick matchsticks on cardboard to make the digits. Every digit uses up to 7 sticks: 8 needs all 7, and 1 needs only 2. Make the time, then the date below it. Ask an elder to remove the match heads first, so that it is safe."],
    ta: ["அட்டையில் தீக்குச்சிகளை ஒட்டி எண்களை உருவாக்குங்கள். ஒவ்வோர் எண்ணுக்கும் அதிகபட்சம் 7 குச்சிகள்: 8-க்கு ஏழும் தேவை, 1-க்கு இரண்டு போதும். நேரத்தையும், அதன் கீழே தேதியையும் உருவாக்குங்கள். பாதுகாப்புக்காக, முதலில் பெரியவரிடம் சொல்லித் தீக்குச்சியின் தலைப்பகுதியை நீக்குங்கள்."],
  },
  {
    page: 8, box: [13, 40.6, 36, 29.8], title: "1.8.2 Quartz clocks",
    en: [
      "Now we group clocks by how they work. First, the quartz clock. A small quartz crystal inside controls electronic oscillations. An oscillation is a regular to-and-fro movement.",
      "The crystal vibrates at a very precise rate, so a quartz clock is more accurate than a mechanical clock. Your book gives its accuracy as one second in every 10⁹ seconds.",
    ],
    ta: [
      "இப்போது இயங்கும் விதத்தை வைத்துப் பிரிக்கிறோம். முதலில் குவார்ட்ஸ் கடிகாரம். உள்ளே உள்ள சிறிய குவார்ட்ஸ் படிகம் மின்னணு அலைவுகளைக் கட்டுப்படுத்துகிறது. அலைவு என்பது சீரான முன்னும் பின்னுமான இயக்கம்.",
      "படிகம் மிகத் துல்லியமான வேகத்தில் அதிர்வதால், இது இயந்திரக் கடிகாரத்தை விடத் துல்லியமானது. ஒவ்வொரு 10⁹ வினாடிக்கும் ஒரு வினாடி என்ற துல்லியம் என்று புத்தகம் சொல்கிறது.",
    ],
  },
  {
    page: 8, box: [13, 70.5, 36, 20.2], title: "More to know: the piezo-electric property",
    en: [
      "Press some crystals, like quartz, in one direction, and a small voltage (potential difference) appears across them in another direction. This is the piezo-electric property. Some gas lighters make their spark this way.",
      "It also works in reverse: apply a voltage across the crystal and its shape is squeezed a little. A quartz clock uses this. The battery gives the voltage and the crystal vibrates.",
    ],
    ta: [
      "குவார்ட்ஸ் போன்ற சில படிகங்களை ஒரு திசையில் அழுத்தினால், வேறொரு திசையில் சிறிய மின்னழுத்த வேறுபாடு தோன்றும். இதுவே பீசோ மின் பண்பு (piezo-electric property). சில கேஸ் லைட்டர்களில் இப்படித்தான் தீப்பொறி வருகிறது.",
      "இது தலைகீழாகவும் நடக்கும்: படிகத்துக்கு மின்னழுத்தம் கொடுத்தால் அதன் வடிவம் சிறிது மாறும். குவார்ட்ஸ் கடிகாரம் இதைப் பயன்படுத்துகிறது. மின்கலம் மின்னழுத்தம் தர, படிகம் அதிர்கிறது.",
    ],
  },
  {
    page: 8, box: [52, 9, 36, 34.9], title: "Atomic clocks",
    en: [
      "An atomic clock uses the periodic vibrations inside atoms. Periodic means repeating at equal times. Your book gives its accuracy as one second in every 10¹³ seconds, far better than quartz.",
      "Such accuracy is needed for GPS (the map on a phone), for GLONASS, which is a similar system, and for giving the correct time to the whole world.",
    ],
    ta: [
      "அணுக் கடிகாரம் அணுவுக்குள் நிகழும் சீரான கால அதிர்வுகளைப் பயன்படுத்துகிறது. Periodic என்றால் சம நேரத்தில் மீண்டும் மீண்டும் நிகழ்வது. ஒவ்வொரு 10¹³ வினாடிக்கும் ஒரு வினாடி என்ற துல்லியம் என்று புத்தகம் சொல்கிறது; குவார்ட்ஸை விட மிகச் சிறந்தது.",
      "GPS (கைபேசியின் வரைபடம்), அதைப் போன்ற GLONASS, உலகம் முழுவதும் சரியான நேரத்தை அறிவிப்பது ஆகியவற்றுக்கு இந்தத் துல்லியம் தேவை.",
    ],
  },
  {
    page: 8, box: [52, 44.3, 36, 33.7], title: "More to know: the first atomic clocks",
    en: [
      "The first atomic clock was made in 1949 at the US National Bureau of Standards. It was less accurate than a quartz clock.",
      "The first accurate one, based on caesium-133 atoms, was built in 1955 at the National Physical Laboratory in the United Kingdom. The old photo shows it with two men beside it. It was as big as a table!",
    ],
    ta: [
      "முதல் அணுக் கடிகாரம் 1949-ல் அமெரிக்காவின் தேசிய தர நிர்ணய அமைப்பில் உருவாக்கப்பட்டது. அது குவார்ட்ஸ் கடிகாரத்தை விடத் துல்லியம் குறைவு.",
      "சீசியம்-133 அணுக்களை அடிப்படையாகக் கொண்ட முதல் துல்லியமான அணுக் கடிகாரம் 1955-ல் ஐக்கிய இராச்சியத்தின் தேசிய இயற்பியல் ஆய்வகத்தில் உருவாக்கப்பட்டது. பழைய படத்தில் அதன் அருகே இருவர் நிற்கிறார்கள். அது ஒரு மேசை அளவு பெரியது!",
    ],
    bookNote: "Your book prints the names as “Lauis Essan and Jack Penny”. The correct spellings are Louis Essen and Jack Parry.",
  },
  {
    page: 8, box: [52, 78.8, 36, 12], title: "Activity 7: make a sundial",
    en: [
      "Fix a straight stick upright in open ground or on cardboard, where the sun falls all day. Every hour, mark the tip of its shadow and write the time beside it. Next day, the shadow tells you the time.",
      "Compare it with a clock. A sundial will be a little different, and it does not work at night or when it is cloudy. Never look straight at the sun.",
    ],
    ta: [
      "நாள் முழுவதும் வெயில் படும் திறந்த இடத்தில் ஒரு நேரான குச்சியைச் செங்குத்தாக நடுங்கள். ஒவ்வொரு மணிக்கும் நிழலின் முனையைக் குறித்து, அருகில் நேரத்தை எழுதுங்கள். அடுத்த நாள் நிழலே நேரத்தைச் சொல்லும்.",
      "கடிகாரத்துடன் ஒப்பிடுங்கள். சூரியக் கடிகாரம் சிறிது மாறுபடும்; இரவிலும் மேகமூட்டத்திலும் வேலை செய்யாது. சூரியனை நேராகப் பார்க்காதீர்கள்.",
    ],
  },
  {
    page: 9, box: [13, 9, 36, 25.1], title: "Greenwich Mean Time and time zones",
    en: [
      "Greenwich Mean Time (GMT) is the mean solar time at the Royal Observatory in Greenwich, London, at 0° longitude. The photo shows the clock there.",
      "The Earth turns 360° in 24 hours, so 360 ÷ 24 = 15° in one hour. That is why there are 24 time zones, each 15° wide, and why neighbouring zones differ by 1 hour.",
    ],
    ta: [
      "லண்டனின் கிரீன்விச்சில், 0° தீர்க்கரேகையில் உள்ள இராயல் வானியல் ஆய்வகத்தின் சராசரி சூரிய நேரமே கிரீன்விச் சராசரி நேரம் (GMT). அங்குள்ள கடிகாரமே படத்தில் உள்ளது.",
      "பூமி 24 மணி நேரத்தில் 360° சுழல்கிறது; எனவே ஒரு மணிக்கு 360 ÷ 24 = 15°. அதனால்தான் 15° அகலமுள்ள 24 நேர மண்டலங்கள்; அடுத்தடுத்த மண்டலங்களுக்கு 1 மணி நேர வேறுபாடு.",
    ],
  },
  {
    page: 9, box: [13, 34.2, 36, 18], title: "Indian Standard Time",
    en: [
      "All of India uses one time. It is taken at 82.5° east longitude, at Mirzapur in Uttar Pradesh. The line on the map shows it.",
      "82.5 ÷ 15 = 5.5 hours. So IST = GMT + 5:30 hours. When it is 12:00 noon in Greenwich, it is 5:30 in the evening in India.",
    ],
    ta: [
      "இந்தியா முழுவதும் ஒரே நேரத்தைப் பயன்படுத்துகிறது. உத்தரப் பிரதேசத்தின் மிர்சாபூரில் உள்ள 82.5° கிழக்குத் தீர்க்கரேகையில் இது கணக்கிடப்படுகிறது. வரைபடத்தில் உள்ள கோடு அதைக் காட்டுகிறது.",
      "82.5 ÷ 15 = 5.5 மணி. எனவே IST = GMT + 5:30 மணி. கிரீன்விச்சில் நண்பகல் 12:00 என்றால் இந்தியாவில் மாலை 5:30.",
    ],
  },
];

const accuracy: LearnPart[] = [
  {
    page: 9, box: [13, 54.4, 36, 17], title: "1.9 Every measurement has some error",
    en: [
      "Every experiment needs measurement, but no measurement is perfect. There is always a little uncertainty. Your book calls these uncertainties errors.",
      "Error is the difference between the real value and the observed value. If a pencil is really 12.0 cm and you read 12.2 cm, the error is 0.2 cm.",
    ],
    ta: [
      "எல்லாச் சோதனைகளுக்கும் அளவீடு தேவை; ஆனால் எந்த அளவீடும் முழுமையானது அல்ல. எப்போதும் சிறிது நிச்சயமின்மை இருக்கும். புத்தகம் இவற்றைப் பிழைகள் என்கிறது.",
      "உண்மையான மதிப்புக்கும் கண்ட மதிப்புக்கும் உள்ள வேறுபாடே பிழை. பென்சில் உண்மையில் 12.0 செ.மீ., நீங்கள் படித்தது 12.2 செ.மீ. என்றால் பிழை 0.2 செ.மீ.",
    ],
  },
  {
    page: 9, box: [52, 9, 36, 10.7], title: "1.9.1 Accuracy",
    en: ["Accuracy is how close your measured value is to the actual value, or true value. If a packet really has 500 g of sugar, a scale that shows 499 g is more accurate than one that shows 480 g."],
    ta: ["உங்கள் அளவீடு உண்மையான மதிப்புக்கு எவ்வளவு அருகில் உள்ளது என்பதே துல்லியத்தன்மை (accuracy). ஒரு பொட்டலத்தில் உண்மையில் 500 கிராம் சர்க்கரை இருந்தால், 480 கிராம் காட்டும் தராசை விட 499 கிராம் காட்டும் தராசு துல்லியமானது."],
  },
  {
    page: 9, box: [52, 20, 36, 7.2], title: "1.9.2 Precision",
    en: ["Precision is how close two or more measurements are to each other. Suppose a scale shows 480 g, 481 g and 480 g for the same 500 g packet. The readings agree, so it is precise. But they are far from 500 g, so it is not accurate."],
    ta: ["இரண்டு அல்லது அதற்கு மேற்பட்ட அளவீடுகள் ஒன்றுக்கொன்று எவ்வளவு அருகில் உள்ளன என்பதே நுட்பம் (precision). அதே 500 கிராம் பொட்டலத்துக்கு ஒரு தராசு 480, 481, 480 கிராம் என்று காட்டினால், அளவீடுகள் ஒத்துப்போகின்றன; எனவே நுட்பம் உண்டு. ஆனால் 500-லிருந்து விலகியுள்ளன; எனவே துல்லியம் இல்லை."],
  },
  {
    page: 9, box: [15, 71.6, 72, 19], title: "Fig 1.15: the dartboard picture",
    en: [
      "The centre of the board is the true value and each dart is one measurement. First board: darts together, at the centre. Good accuracy, good precision.",
      "Second board: darts together but away from the centre. Poor accuracy, good precision. Third board: darts spread everywhere. Poor accuracy, poor precision.",
    ],
    ta: [
      "பலகையின் மையம் உண்மையான மதிப்பு; ஒவ்வோர் அம்பும் ஓர் அளவீடு. முதல் பலகை: அம்புகள் மையத்தில் ஒன்றாக. துல்லியமும் நுட்பமும் நன்று.",
      "இரண்டாவது பலகை: ஒன்றாக, ஆனால் மையத்திலிருந்து விலகி. துல்லியம் குறைவு, நுட்பம் நன்று. மூன்றாவது பலகை: எல்லா இடமும் சிதறி. இரண்டுமே குறைவு.",
    ],
  },
];

const rounding: LearnPart[] = [
  {
    page: 9, box: [52, 28.4, 36, 23.2], title: "1.10 Activity 8: how is rasam made?",
    en: [
      "Watch rasam being made at home and ask the book’s questions. For how many people is it? How do you make it tastier? How much salt goes in? Is there a fixed rule for the ingredients?",
      "You will probably hear “a pinch of this, a little of that”. For more people, the cook just adds more of everything. Nobody weighs the salt. Your family cook uses approximation every day!",
    ],
    ta: [
      "வீட்டில் ரசம் வைப்பதைக் கவனித்து, புத்தகத்தின் கேள்விகளைக் கேளுங்கள். எத்தனை பேருக்கு? சுவையை எப்படிக் கூட்டலாம்? எவ்வளவு உப்பு? பொருள்களைச் சேர்க்க நிலையான அளவு ஏதும் உண்டா?",
      "“இது ஒரு சிட்டிகை, அது கொஞ்சம்” என்ற பதில்தான் பெரும்பாலும் வரும். அதிகம் பேர் என்றால் எல்லாவற்றையும் கொஞ்சம் கூடுதலாகச் சேர்ப்பார்கள். யாரும் உப்பை எடை போடுவதில்லை. உங்கள் வீட்டில் சமைப்பவர் தினமும் தோராயத்தைப் பயன்படுத்துகிறார்!",
    ],
  },
  {
    page: 9, box: [52, 51.7, 36, 17.9], title: "What is approximation?",
    en: [
      "In cooking we do not use standard values. We take the ingredients approximately, which means “about the right amount”.",
      "In science, approximation is the process of finding a number that is acceptably close to the exact value of a measurement. Example: a school has 1,987 students, so we say “about 2,000”.",
    ],
    ta: [
      "சமையலில் நாம் நிலையான அளவுகளைப் பயன்படுத்துவதில்லை. பொருள்களைத் தோராயமாக, அதாவது “சுமார் சரியான அளவு” எடுக்கிறோம்.",
      "அறிவியலில், ஓர் அளவீட்டின் சரியான மதிப்புக்கு ஏற்றுக்கொள்ளும் அளவு அருகில் உள்ள எண்ணைக் கண்டுபிடிப்பதே தோராயம். எடுத்துக்காட்டு: பள்ளியில் 1,987 மாணவர்கள்; “சுமார் 2,000” என்கிறோம்.",
    ],
  },
  {
    page: 10, box: [13, 9, 36, 15.6], title: "When do scientists approximate?",
    en: [
      "An approximation is an estimate, made by rounding a number to its nearest place value. Physicists use it when the data they have is not enough but they still need an answer.",
      "It is not a blind guess. It is based on assumptions with a scientific reason, and it can be improved later when more accuracy is needed.",
    ],
    ta: [
      "ஓர் எண்ணை அருகிலுள்ள இடமதிப்புக்கு முழுமையாக்கிப் பெறும் மதிப்பீடே தோராயம். தகவல் போதாமல் இருந்தும் விடை தேவைப்படும்போது இயற்பியலாளர்கள் இதைப் பயன்படுத்துகிறார்கள்.",
      "இது கண்மூடித்தனமான யூகம் அல்ல. அறிவியல் காரணமுள்ள அனுமானங்களை அடிப்படையாகக் கொண்டது; அதிகத் துல்லியம் தேவைப்படும்போது பின்னர் திருத்தலாம்.",
    ],
  },
  {
    page: 10, box: [13, 25.6, 36, 9.8], title: "Activity 8: heartbeats in a day",
    en: [
      "Your book says to take 75 beats in a minute. One hour has 60 minutes: 75 × 60 = 4,500 beats. One day has 24 hours: 4,500 × 24 = 1,08,000 beats.",
      "So the heart beats about one lakh times a day. It is approximate, because your heart beats faster when you run and slower when you sleep.",
    ],
    ta: [
      "ஒரு நிமிடத்துக்கு 75 துடிப்பு என்று எடுக்கப் புத்தகம் சொல்கிறது. ஒரு மணிக்கு 60 நிமிடம்: 75 × 60 = 4,500 துடிப்பு. ஒரு நாளுக்கு 24 மணி: 4,500 × 24 = 1,08,000 துடிப்பு.",
      "எனவே இதயம் ஒரு நாளில் சுமார் ஒரு லட்சம் முறை துடிக்கிறது. இது தோராயமே; ஓடும்போது வேகமாகவும் தூங்கும்போது மெதுவாகவும் துடிக்கும்.",
    ],
  },
  {
    page: 10, box: [13, 37, 36, 14.9], title: "1.11 Why we round off",
    en: ["A calculator may give too many digits. Try 10 ÷ 3: it shows 3.3333333. You do not need all of them, so you round off and write 3.33. Rounding off keeps only the digits that are useful. It is used in many areas of physics."],
    ta: ["கணிப்பான் தேவைக்கு அதிகமான இலக்கங்களைத் தரலாம். 10 ÷ 3 போட்டுப் பாருங்கள்: 3.3333333 வரும். எல்லாம் தேவையில்லை; முழுமையாக்கி 3.33 என்று எழுதுகிறோம். பயனுள்ள இலக்கங்களை மட்டும் வைத்துக்கொள்வதே முழுமையாக்கல். இயற்பியலின் பல பகுதிகளில் இது பயன்படுகிறது."],
  },
  {
    page: 10, box: [13, 52.3, 36, 13.3], title: "Rules for rounding off",
    en: [
      "Step 1: decide the last digit you want to keep. Step 2: look only at the next digit.",
      "If the next digit is less than 5 (0, 1, 2, 3, 4), keep your digit the same. If it is 5 or more (5, 6, 7, 8, 9), increase your digit by one. Then drop the rest.",
    ],
    ta: [
      "படி 1: வைத்துக்கொள்ள வேண்டிய கடைசி இலக்கத்தை முடிவு செய்யுங்கள். படி 2: அதற்கு அடுத்த இலக்கத்தை மட்டும் பாருங்கள்.",
      "அடுத்த இலக்கம் 5-ஐ விடக் குறைவு (0, 1, 2, 3, 4) என்றால் உங்கள் இலக்கத்தை மாற்ற வேண்டாம். 5 அல்லது அதற்கு மேல் (5, 6, 7, 8, 9) என்றால் ஒன்றைக் கூட்டுங்கள். பிறகு மீதியை விட்டுவிடுங்கள்.",
    ],
  },
  {
    page: 10, box: [13, 66.4, 36, 9], title: "Thinking corner: what is a true value?",
    en: ["The book asks a clever question: if even the true value comes from someone’s measurement, what is “true”? One way to think: we can never know it perfectly. So we accept the value found by the best instruments, measured carefully many times, as the true value. Discuss it with your friends."],
    ta: ["புத்தகம் ஒரு நல்ல கேள்வி கேட்கிறது: உண்மையான மதிப்பும் யாரோ அளந்ததுதான் என்றால், “உண்மை” என்பது என்ன? இப்படி யோசிக்கலாம்: அதை முழுமையாக ஒருபோதும் அறிய முடியாது. எனவே சிறந்த கருவிகளால் கவனமாகப் பலமுறை அளந்து கிடைத்த மதிப்பை உண்மையான மதிப்பாக ஏற்கிறோம். நண்பர்களுடன் பேசுங்கள்."],
  },
  {
    page: 10, box: [13, 77, 36, 12.3], title: "Problem 1: 80°C into kelvin",
    en: ["Celsius to Kelvin: add 273. K = C + 273 = 80 + 273 = 353. The answer is 353 K. The last line of this sum is printed at the top of the next column. Write “K”, not “°K”."],
    ta: ["செல்சியஸிலிருந்து கெல்வினுக்கு 273-ஐக் கூட்டுங்கள். K = C + 273 = 80 + 273 = 353. விடை 353 K. இந்தக் கணக்கின் கடைசி வரி அடுத்த பத்தியின் மேலே அச்சிடப்பட்டுள்ளது. “°K” அல்ல, “K” என்று எழுதுங்கள்."],
  },
  {
    page: 10, box: [52, 9, 36, 13.3], title: "Problem 2: 300 K into Celsius",
    en: ["Kelvin to Celsius is the reverse: subtract 273. C = K − 273 = 300 − 273 = 27. The answer is 27°C, a normal room temperature. (The first line here, K = 353 kelvin, is the answer to Problem 1.)"],
    ta: ["கெல்வினிலிருந்து செல்சியஸுக்குத் தலைகீழ்: 273-ஐக் கழியுங்கள். C = K − 273 = 300 − 273 = 27. விடை 27°C; ஒரு சாதாரண அறை வெப்பநிலை. (இங்குள்ள முதல் வரி, K = 353 kelvin, கணக்கு 1-ன் விடை.)"],
  },
  {
    page: 10, box: [52, 22.6, 36, 16.2], title: "Problem 3: find the current",
    en: ["First write what is given: charge Q = 2 C, time t = 10 s. Then the formula: I = Q ÷ t. Put the numbers in: I = 2 ÷ 10 = 0.2. Then the unit: 0.2 A. Always follow this order: given, formula, numbers, answer with unit."],
    ta: ["முதலில் கொடுக்கப்பட்டதை எழுதுங்கள்: மின்னூட்டம் Q = 2 C, காலம் t = 10 s. பிறகு சூத்திரம்: I = Q ÷ t. எண்களைப் போடுங்கள்: I = 2 ÷ 10 = 0.2. பிறகு அலகு: 0.2 A. எப்போதும் இந்த வரிசை: கொடுக்கப்பட்டது, சூத்திரம், எண்கள், அலகுடன் விடை."],
  },
  {
    page: 10, box: [52, 39.1, 36, 12.7], title: "Problem 4: 60° into radian",
    en: ["180° = π radian, so 1° = π/180 radian. For 60°, multiply: 60 × π/180. Cancel 60 and 180: 60 goes into 180 three times. The answer is π/3 radian. You can leave π in the answer."],
    ta: ["180° = π ரேடியன்; எனவே 1° = π/180 ரேடியன். 60°-க்குப் பெருக்குங்கள்: 60 × π/180. சுருக்குங்கள்: 180-ல் 60 மூன்று முறை போகும். விடை π/3 ரேடியன். விடையில் π-ஐ அப்படியே விடலாம்."],
  },
  {
    page: 10, box: [52, 51.9, 36, 9.6], title: "Problem 5: π/4 radian into degrees",
    en: ["Now go the other way. π radian = 180°, so put 180 in the place of π. π/4 radian = 180 ÷ 4 = 45°. The answer is 45°, half of a right angle."],
    ta: ["இப்போது தலைகீழ். π ரேடியன் = 180°; எனவே π இருக்கும் இடத்தில் 180 போடுங்கள். π/4 ரேடியன் = 180 ÷ 4 = 45°. விடை 45°; செங்கோணத்தில் பாதி."],
  },
  {
    page: 10, box: [52, 61.7, 36, 14.2], title: "Problem 6: round off 1.864",
    en: ["We need two decimal places. Step 1: the last digit to keep is 6 (1.86). Step 2: the next digit is 4, which is less than 5. So 6 stays the same. The answer is 1.86."],
    ta: ["இரண்டு தசம இடங்கள் தேவை. படி 1: வைத்துக்கொள்ளும் கடைசி இலக்கம் 6 (1.86). படி 2: அடுத்த இலக்கம் 4; இது 5-ஐ விடக் குறைவு. எனவே 6 மாறாது. விடை 1.86."],
  },
  {
    page: 10, box: [52, 76.1, 36, 14.2], title: "Problem 7: round off 1.868",
    en: ["Again two decimal places. Step 1: the last digit to keep is 6. Step 2: the next digit is 8, which is greater than 5. So 6 becomes 7. The answer is 1.87. Compare with Problem 6: only the next digit changed the answer."],
    ta: ["மீண்டும் இரண்டு தசம இடங்கள். படி 1: வைத்துக்கொள்ளும் கடைசி இலக்கம் 6. படி 2: அடுத்த இலக்கம் 8; இது 5-ஐ விட அதிகம். எனவே 6 என்பது 7 ஆகிறது. விடை 1.87. கணக்கு 6-உடன் ஒப்பிடுங்கள்: அடுத்த இலக்கம் மட்டுமே விடையை மாற்றியது."],
  },
  {
    page: 11, box: [13, 9.5, 36, 36], title: "Points to remember, part 1",
    en: [
      "Read this just before an exam. SI is the International System of Units. It has 7 base quantities: length, mass, time, temperature, electric current, amount of substance and luminous intensity.",
      "Temperature: hotness or coldness, average kinetic energy of particles, unit kelvin. Electric current: flow of charges in unit time, unit ampere. Amount of substance: number of particles, unit mole.",
    ],
    ta: [
      "தேர்வுக்குச் சற்று முன் இதைப் படியுங்கள். SI என்பது பன்னாட்டு அலகு முறை. 7 அடிப்படை அளவுகள்: நீளம், நிறை, காலம், வெப்பநிலை, மின்னோட்டம், பொருளின் அளவு, ஒளிச்செறிவு.",
      "வெப்பநிலை: சூடு அல்லது குளிர்ச்சி, துகள்களின் சராசரி இயக்க ஆற்றல், அலகு கெல்வின். மின்னோட்டம்: ஓரலகு காலத்தில் மின்னூட்டங்களின் ஓட்டம், அலகு ஆம்பியர். பொருளின் அளவு: துகள்களின் எண்ணிக்கை, அலகு மோல்.",
    ],
    bookNote: "This page says SI was introduced at the 14th Conference in 1971. Page 2 says the 11th, in 1960. SI was named in 1960; the mole was added in 1971. If this comes in your exam, ask your teacher which one to write.",
  },
  {
    page: 11, box: [52, 9, 36, 35.2], title: "Points to remember, part 2",
    en: [
      "Luminous intensity: light in a particular direction, unit candela. Plane angle: two lines or planes, unit radian. Solid angle: three or more planes, unit steradian. Quartz clock: electronic oscillations controlled by a crystal. Atomic clock: vibrations within the atom.",
      "Accuracy: close to the actual value. Precision: measurements close to each other. Approximation: finding the solution by estimation. If one of these is not clear, tap its page and read that part again, or ask in the chat.",
    ],
    ta: [
      "ஒளிச்செறிவு: ஒரு குறிப்பிட்ட திசையில் ஒளி, அலகு கேண்டெலா. தளக் கோணம்: இரண்டு கோடுகள் அல்லது தளங்கள், அலகு ரேடியன். திண்மக் கோணம்: மூன்று அல்லது அதற்கு மேற்பட்ட தளங்கள், அலகு ஸ்டிரேடியன். குவார்ட்ஸ் கடிகாரம்: படிகம் கட்டுப்படுத்தும் மின்னணு அலைவுகள். அணுக் கடிகாரம்: அணுவுக்குள் நிகழும் அதிர்வுகள்.",
      "துல்லியத்தன்மை: உண்மையான மதிப்புக்கு அருகில். நுட்பம்: அளவீடுகள் ஒன்றுக்கொன்று அருகில். தோராயம்: மதிப்பீடு மூலம் விடை காண்பது. ஏதாவது புரியவில்லை என்றால் அந்தப் பக்கத்துக்குச் சென்று மீண்டும் படியுங்கள், அல்லது அரட்டையில் கேளுங்கள்.",
    ],
    bookNote: "Here luminous intensity is described “per unit time”. The definition on page 6, “per unit solid angle”, is the correct one. Use that.",
  },
];

export const learn = { units, temperature, current, moleLight, angles, clocks, accuracy, rounding };
