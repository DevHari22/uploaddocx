import type { Box, LearnPart } from "@/lib/types";

/** Explains everything printed on pages 46 to 50, in the order of the book.
 *  scripts/check-content.ts fails if a line of the book is not inside one of these boxes.
 *  In English, symbols of elements stand in “quotes”: the voice then spells them. */
export const part = (page: number, box: Box, title: string, en: string[], ta: string[], bookNote?: string): LearnPart => ({ page, box, title, en, ta, bookNote });

export const particles: LearnPart[] = [
  part(46, [13, 21, 75, 24.6], "What you will learn", [
    "This box lists what you can do after this unit. You will learn what things are made of, and how scientists write the names of elements in one or two letters.",
    "Then you will sort elements into metals, non-metals and metalloids, and meet the compounds you use every day, like salt and baking soda.",
  ], [
    "இந்த அலகை முடித்த பிறகு உங்களால் என்ன செய்ய முடியும் என்பதை இந்தப் பெட்டி சொல்கிறது. பொருள்கள் எதனால் ஆனவை, அறிவியலாளர்கள் தனிமங்களின் பெயரை ஓரிரு எழுத்துகளில் எப்படி எழுதுகிறார்கள் என்று கற்பீர்கள்.",
    "பிறகு தனிமங்களை உலோகம், அலோகம், உலோகப்போலி என்று பிரிப்பீர்கள். உப்பு, சமையல் சோடா போன்ற அன்றாடச் சேர்மங்களையும் அறிவீர்கள்.",
  ]),
  part(46, [13, 47, 37, 44], "One substance, three forms", [
    "Look at pictures a and b. Ice and water are the same substance. Ice is the solid form and water is the liquid form.",
    "When water boils, it becomes steam, the gas form. Only the form changes. It is still water.",
  ], [
    "படம் a, b ஆகியவற்றைப் பாருங்கள். பனிக்கட்டியும் நீரும் ஒரே பொருள்தான். பனிக்கட்டி திண்ம நிலை; நீர் திரவ நிலை.",
    "நீர் கொதிக்கும்போது நீராவி என்ற வாயு நிலைக்கு மாறுகிறது. நிலை மட்டுமே மாறுகிறது; பொருள் நீர்தான்.",
  ], "The caption calls picture c “Steam”, but it shows burning agarbatti sticks. What you see rising there is smoke, not steam."),
  part(46, [52, 47, 36, 24.4], "What is matter?", [
    "Everything around you is made of matter. You find it with your senses: you see a glass tumbler, you smell a burning agarbatti, you feel the wind.",
    "All matter does two things. It has mass, and it takes up space. So matter is anything that has mass and occupies space, and that our senses can notice.",
  ], [
    "நம்மைச் சுற்றியுள்ள எல்லாம் பருப்பொருளால் ஆனவை. புலன்களால் அதை அறிகிறோம்: கண்ணாடி டம்ளரைப் பார்க்கிறோம், ஊதுவத்தியை முகர்கிறோம், காற்றை உணர்கிறோம்.",
    "எல்லாப் பருப்பொருளுக்கும் நிறை உண்டு; அது இடத்தையும் அடைத்துக்கொள்ளும். ஆகவே நிறை உடையதும், இடத்தை அடைப்பதும், புலன்களால் உணரக்கூடியதும் பருப்பொருள்.",
  ]),
  part(46, [52, 71.5, 36, 13.4], "Solids, liquids and gases", [
    "You already know the three states of matter. Wood, stone, sand and iron are solids. Water, milk and fruit juice are liquids.",
    "Oxygen, nitrogen, carbon dioxide and steam are gases. We cannot see most gases, but they still have mass and fill space.",
  ], [
    "பருப்பொருளின் மூன்று நிலைகள் உங்களுக்குத் தெரியும். மரம், கல், மணல், இரும்பு ஆகியவை திண்மங்கள். நீர், பால், பழச்சாறு ஆகியவை திரவங்கள்.",
    "ஆக்சிஜன், நைட்ரஜன், கார்பன் டைஆக்சைடு, நீராவி ஆகியவை வாயுக்கள். பெரும்பாலான வாயுக்களைப் பார்க்க முடியாது; ஆனாலும் அவற்றுக்கு நிறை உண்டு, அவை இடத்தை நிரப்பும்.",
  ]),
  part(46, [52, 84.9, 36, 6], "What is matter made of?", [
    "Break any piece of matter again and again. At the end you reach particles far too small to see. They are atoms, molecules or ions.",
  ], [
    "எந்தப் பொருளையும் மீண்டும் மீண்டும் உடைத்துக்கொண்டே போனால், கடைசியில் கண்ணுக்குத் தெரியாத மிகச் சிறிய துகள்கள் கிடைக்கும். அவை அணுக்கள், மூலக்கூறுகள் அல்லது அயனிகள்.",
  ]),
  part(47, [13, 8.6, 36, 6.4], "Atoms are the building blocks", [
    "Molecules are themselves made of atoms, of the same kind or of different kinds. So atoms are like the bricks of a house: everything is built from them.",
  ], [
    "மூலக்கூறுகளும் ஒரே வகை அல்லது வெவ்வேறு வகை அணுக்களால் ஆனவையே. வீட்டுக்குச் செங்கல் போல, பருப்பொருளின் கட்டுமான அலகு அணுதான்.",
  ]),
  part(47, [13, 15, 36, 13], "1. Atom", [
    "An atom is the smallest particle of an element that still behaves like that element. One atom of gold is still gold.",
    "Some atoms, like helium, can stay alone. Many others cannot. But atoms are what take part in every chemical reaction.",
  ], [
    "ஒரு தனிமத்தின் பண்புகளைக் கொண்ட மிகச் சிறிய துகளே அணு. தங்கத்தின் ஓர் அணுவும் தங்கம்தான்.",
    "ஹீலியம் போன்ற சில அணுக்கள் தனித்து இருக்கும்; பல அணுக்களால் அப்படி இருக்க முடியாது. ஆனால் எல்லா வேதிவினைகளிலும் பங்கேற்பவை அணுக்களே.",
  ]),
  part(47, [13, 28, 36, 12.9], "2. Molecule", [
    "When atoms join together, they make a molecule. Two oxygen atoms make one molecule of oxygen. Two hydrogen atoms and one oxygen atom make one molecule of water.",
    "A molecule is the smallest particle of a pure substance that can stay alone and still keep the properties of that substance.",
  ], [
    "அணுக்கள் ஒன்றாகச் சேரும்போது மூலக்கூறு உருவாகிறது. இரண்டு ஆக்சிஜன் அணுக்கள் சேர்ந்தால் ஓர் ஆக்சிஜன் மூலக்கூறு. இரண்டு ஹைட்ரஜன் அணுக்களும் ஓர் ஆக்சிஜன் அணுவும் சேர்ந்தால் ஒரு நீர் மூலக்கூறு.",
    "தனித்து இருக்கக்கூடியதும், அந்தத் தூய பொருளின் பண்புகளைத் தக்கவைத்திருப்பதுமான மிகச் சிறிய துகளே மூலக்கூறு.",
  ]),
  part(47, [13, 41, 36, 5], "3. Ion", [
    "An ion is an atom, or a group of atoms, that carries an electric charge. The charge can be positive or negative. Table salt is made of positive sodium ions and negative chloride ions.",
  ], [
    "மின்சுமை கொண்ட அணு அல்லது அணுத்தொகுதியே அயனி. அந்த மின்சுமை நேர்மின்சுமையாகவோ எதிர்மின்சுமையாகவோ இருக்கலாம். சாப்பாட்டு உப்பில் நேர்மின் சோடியம் அயனிகளும் எதிர்மின் குளோரைடு அயனிகளும் உள்ளன.",
  ]),
];

export const past: LearnPart[] = [
  part(47, [13, 46.5, 36, 22], "Why do we need symbols?", [
    "A symbol is a sign that stands for something. A dove stands for peace. In maths, plus means add and minus means subtract.",
    "Writing the full name of an element every time is slow. So chemists use a short form of the name. That short form is the symbol of the element.",
  ], [
    "ஒன்றைக் குறிக்கும் அடையாளமே குறியீடு. புறா அமைதியைக் குறிக்கும். கணக்கில் + என்றால் கூட்டல், – என்றால் கழித்தல்.",
    "ஒரு தனிமத்தின் முழுப் பெயரையும் ஒவ்வொரு முறையும் எழுதுவது சிரமம். அதனால் வேதியியலாளர்கள் பெயரின் சுருக்கத்தைப் பயன்படுத்துகிறார்கள். அதுவே தனிமத்தின் குறியீடு.",
  ]),
  part(47, [13, 68.5, 36, 22.5], "Greek symbols", [
    "The story of symbols starts with the ancient Greeks. They drew simple shapes, mostly triangles.",
    "Look at figure 4.2. Fire is a triangle pointing up. Water is a triangle pointing down. Air and earth are the same two triangles with a line across them.",
  ], [
    "குறியீடுகளின் கதை பண்டைய கிரேக்கர்களிடம் தொடங்குகிறது. அவர்கள் எளிய வடிவங்களை, பெரும்பாலும் முக்கோணங்களை வரைந்தார்கள்.",
    "படம் 4.2ஐப் பாருங்கள். நெருப்பு மேல்நோக்கிய முக்கோணம். நீர் கீழ்நோக்கிய முக்கோணம். காற்றும் நிலமும் அதே முக்கோணங்கள்தான்; குறுக்கே ஒரு கோடு இருக்கும்.",
  ]),
  part(47, [52, 8.6, 36, 4.9], "Four “elements” of the Greeks", [
    "The Greeks thought that everything was made from earth, air, fire and water. Today we know that none of these four is an element. Water, for example, is a compound.",
  ], [
    "நிலம், காற்று, நெருப்பு, நீர் ஆகிய நான்கிலிருந்தே எல்லாம் உருவானதாகக் கிரேக்கர்கள் நினைத்தார்கள். இவற்றில் எதுவும் தனிமம் அல்ல என்று இன்று நமக்குத் தெரியும். எடுத்துக்காட்டாக, நீர் ஒரு சேர்மம்.",
  ]),
  part(47, [52, 13.6, 36, 13.2], "Alchemists and their dream", [
    "Later came the alchemists. They tried to change cheap metals into gold. This work was called alchemy. They used picture symbols for their materials.",
    "They never made gold. But they tried many substances and tools, and their work helped chemistry to begin.",
  ], [
    "பின்னர் ரசவாதிகள் வந்தார்கள். விலை குறைந்த உலோகங்களைத் தங்கமாக மாற்ற முயன்றார்கள். இந்த முயற்சியே ரசவாதம். தங்கள் பொருள்களுக்குப் படக் குறியீடுகளைப் பயன்படுத்தினார்கள்.",
    "அவர்களால் தங்கம் செய்ய முடியவில்லை. ஆனால் பல பொருள்களையும் கருவிகளையும் பயன்படுத்திப் பார்த்தார்கள்; அது வேதியியல் தோன்ற உதவியது.",
  ]),
  part(47, [52, 26.8, 36, 11.7], "Dalton’s circles", [
    "In 1808 the English scientist John Dalton gave each element its own circle, with a dot, a line or a letter inside.",
    "Nobody uses them now, because they are hard to draw and hard to remember. They matter only as history.",
  ], [
    "1808இல் ஆங்கில அறிவியலாளர் ஜான் டால்டன் ஒவ்வொரு தனிமத்துக்கும் ஒரு வட்டத்தைக் கொடுத்தார். உள்ளே ஒரு புள்ளியோ கோடோ எழுத்தோ இருக்கும்.",
    "வரைவதும் நினைவில் வைப்பதும் கடினம் என்பதால் இன்று அவற்றை யாரும் பயன்படுத்துவதில்லை. வரலாற்றுச் சிறப்பு மட்டுமே உண்டு.",
  ]),
  part(47, [52, 38.6, 36, 12.3], "Picture symbols", [
    "Here are four old picture symbols: nickel, arsenic, antimony and water. Remember the one for water, a triangle pointing down. The exercise at the end asks for it.",
  ], [
    "இங்கே நான்கு பழைய படக் குறியீடுகள் உள்ளன: நிக்கல், ஆர்சனிக், ஆண்டிமனி, நீர். நீருக்கு உரிய கீழ்நோக்கிய முக்கோணத்தை நினைவில் வையுங்கள். இறுதிப் பயிற்சியில் அது கேட்கப்படுகிறது.",
  ], "The book prints this picture under “Dalton symbols”, but these four are the older kind the alchemists used. Dalton’s own symbols are the circles in figure 4.3."),
  part(47, [52, 51.1, 36, 15.3], "Reading Dalton’s table", [
    "Hydrogen is a circle with a dot. Oxygen is an empty circle. Carbon is a black circle. Copper and lead have a letter inside.",
    "For compounds Dalton drew the circles side by side. Carbonic oxide, our carbon monoxide, is one black and one empty circle. So the picture shows what the compound is made of.",
  ], [
    "ஹைட்ரஜன் புள்ளியுள்ள வட்டம். ஆக்சிஜன் வெறும் வட்டம். கார்பன் கறுப்பு வட்டம். காப்பர், லெட் ஆகியவற்றின் வட்டத்தில் ஓர் எழுத்து இருக்கும்.",
    "சேர்மங்களுக்கு டால்டன் வட்டங்களை அருகருகே வரைந்தார். கார்பன் மோனாக்சைடு ஒரு கறுப்பு வட்டமும் ஒரு வெறும் வட்டமும். அதனால் சேர்மத்தில் என்ன உள்ளது என்பதைப் படமே காட்டும்.",
  ], "Dalton drew water with only one hydrogen. We now know that it has two. Soda, pot ash and alumina in his list are compounds, not elements."),
  part(47, [52, 66.4, 36, 12.6], "Berzelius uses letters", [
    "In 1813 Berzelius had a better idea: use letters of the alphabet instead of drawings. Anyone can write and print a letter.",
    "The system we use today grew from his idea.",
  ], [
    "1813இல் பெர்சிலியஸ் ஒரு சிறந்த யோசனை சொன்னார்: படங்களுக்குப் பதிலாக எழுத்துகளைப் பயன்படுத்தலாம். எழுத்தை யாரும் எளிதாக எழுதலாம், அச்சிடலாம்.",
    "இன்று நாம் பயன்படுத்தும் முறை அவருடைய யோசனையிலிருந்து வளர்ந்ததே.",
  ]),
];

export const symbols: LearnPart[] = [
  part(47, [52, 79, 36, 10.6], "Rule 1: use the first letter", [
    "Many common elements, mostly non-metals, use the first letter of their English name. Hydrogen is “H”. Oxygen is “O”.",
  ], [
    "பொதுவான பல தனிமங்களுக்கு, குறிப்பாக அலோகங்களுக்கு, ஆங்கிலப் பெயரின் முதல் எழுத்தே குறியீடு. Hydrogen என்றால் H. Oxygen என்றால் O.",
  ]),
  part(48, [13, 9.5, 36, 14], "One-letter symbols", [
    "Read each name and look at its first letter. Boron “B”, carbon “C”, fluorine “F”, iodine “I”, nitrogen “N”, phosphorus “P”, sulphur “S”, vanadium “V”, uranium “U” and yttrium “Y”.",
    "Learn this table first. These symbols come again and again.",
  ], [
    "ஒவ்வொரு பெயரையும் அதன் முதல் எழுத்தையும் பாருங்கள். போரான் B, கார்பன் C, ஃபுளூரின் F, அயோடின் I, நைட்ரஜன் N, பாஸ்பரஸ் P, சல்ஃபர் S, வனேடியம் V, யுரேனியம் U, இட்ரியம் Y.",
    "முதலில் இந்த அட்டவணையைக் கற்றுக்கொள்ளுங்கள். இவை மீண்டும் மீண்டும் வரும்.",
  ]),
  part(48, [13, 23.6, 36, 25], "Rule 2: add the second letter", [
    "Boron already has “B”. So barium, beryllium, bismuth and bromine need one more letter. They use the first two letters: “Ba”, “Be”, “Bi” and “Br”.",
    "The first letter is a capital. The second letter is small. Aluminium is “Al”, helium is “He” and neon is “Ne”.",
  ], [
    "B என்பது ஏற்கெனவே போரானுக்கு. அதனால் பேரியம், பெரிலியம், பிஸ்மத், புரோமின் ஆகியவற்றுக்கு இன்னோர் எழுத்து தேவை. முதல் இரண்டு எழுத்துகள்: Ba, Be, Bi, Br.",
    "முதல் எழுத்து பெரிய எழுத்து; இரண்டாவது சிறிய எழுத்து. அலுமினியம் Al, ஹீலியம் He, நியான் Ne.",
  ]),
  part(48, [13, 49, 36, 25.2], "Rule 3: when two letters are the same", [
    "Magnesium and manganese both start with M, A. So we skip to a letter they do not share. Magnesium takes “Mg” and manganese takes “Mn”.",
    "In the same way chlorine is “Cl” but chromium is “Cr”. Calcium is “Ca” but cadmium is “Cd”. Argon is “Ar” but arsenic is “As”.",
  ], [
    "Magnesium, Manganese இரண்டும் M, a என்றே தொடங்குகின்றன. அதனால் இரண்டுக்கும் பொதுவாக இல்லாத எழுத்தை எடுக்கிறோம். மெக்னீசியம் Mg; மாங்கனீசு Mn.",
    "இதேபோல் குளோரின் Cl, ஆனால் குரோமியம் Cr. கால்சியம் Ca, ஆனால் காட்மியம் Cd. ஆர்கான் Ar, ஆனால் ஆர்சனிக் As.",
  ], "Bromine, silicon and cobalt are printed in this table too, but they simply use their first two letters. They belong to rule 2."),
  part(48, [13, 74.6, 36, 16.4], "Rule 4: symbols from old names", [
    "Some symbols do not look like the English name at all. They come from an old name, mostly Latin. There are eleven of them.",
    "Sodium was called natrium, so it is “Na”. Potassium was kalium, so it is “K”. Iron was ferrum, so it is “Fe”.",
  ], [
    "சில குறியீடுகள் ஆங்கிலப் பெயரைப் போலவே இருக்காது. அவை பழைய பெயரிலிருந்து, பெரும்பாலும் இலத்தீன் பெயரிலிருந்து வந்தவை. இப்படிப் பதினொரு தனிமங்கள் உள்ளன.",
    "சோடியத்தின் பழைய பெயர் natrium, அதனால் Na. பொட்டாசியம் kalium, அதனால் K. இரும்பு ferrum, அதனால் Fe.",
  ]),
  part(48, [52, 9.5, 36, 20], "The other eight old names", [
    "Copper is “Cu”, silver is “Ag” and gold is “Au”. Mercury is “Hg”, lead is “Pb” and tin is “Sn”. Antimony is “Sb” and tungsten is “W”.",
    "A trick to remember: a plumber once worked with lead pipes, and lead was called plumbum.",
  ], [
    "காப்பர் Cu, வெள்ளி Ag, தங்கம் Au. பாதரசம் Hg, காரீயம் Pb, வெள்ளீயம் Sn. ஆண்டிமனி Sb, டங்ஸ்டன் W.",
    "நினைவில் வைக்க ஒரு வழி: முன்பு plumber காரீயக் குழாய்களில் வேலை செய்தார்; காரீயத்தின் பெயர் plumbum.",
  ], "The Latin name of copper is spelt cuprum. Wolfram, the old name of tungsten, is German, not Latin."),
  part(48, [52, 29.7, 36, 31], "Rule 5: names with a story", [
    "Some elements are named after a place, a scientist, a colour, a god or a planet. Americium comes from America. Nobelium honours Alfred Nobel.",
    "Iodine means violet in Greek, because its vapour is violet. Neptunium and uranium come from Neptune and Uranus. Mercury is named after the god Mercury.",
  ], [
    "சில தனிமங்களுக்கு இடம், அறிவியலாளர், நிறம், கடவுள் அல்லது கோளின் பெயர் வைக்கப்பட்டுள்ளது. அமெரிசியம் அமெரிக்காவிலிருந்து வந்தது. நோபிலியம் ஆல்ஃபிரட் நோபலைச் சிறப்பிக்கிறது.",
    "அயோடின் என்றால் கிரேக்க மொழியில் ஊதா நிறம்; அதன் ஆவி ஊதா நிறமாக இருக்கும். நெப்டியூனியமும் யுரேனியமும் நெப்டியூன், யுரேனஸ் கோள்களின் பெயர்கள். மெர்க்குரி என்பது மெர்க்குரி கடவுளின் பெயர்.",
  ], "Europe and America are continents, not countries. Pluto was called a planet when plutonium got its name. Today it is a dwarf planet."),
  part(48, [52, 61.2, 36, 19.2], "How to write a symbol", [
    "Two simple rules. If the symbol has one letter, write it as a capital. If it has two letters, write the first as a capital and the second small.",
    "This matters. Capital C with a small o is the element cobalt. But capital C with capital O is carbon monoxide, a poisonous gas.",
  ], [
    "இரண்டு எளிய விதிகள். குறியீடு ஓர் எழுத்து என்றால் பெரிய எழுத்தில் எழுதுங்கள். இரண்டு எழுத்து என்றால் முதல் எழுத்து பெரியது, இரண்டாவது சிறியது.",
    "இது முக்கியம். Co என்றால் கோபால்ட் என்ற தனிமம். CO என்றால் கார்பன் மோனாக்சைடு என்ற நச்சு வாயு.",
  ]),
  part(48, [52, 80.4, 36, 10.2], "What a symbol tells us", [
    "One small symbol tells two things: the name of the element, and one atom of that element.",
  ], [
    "ஒரு சிறிய குறியீடு இரண்டு செய்திகளைச் சொல்கிறது: தனிமத்தின் பெயர், அந்தத் தனிமத்தின் ஓர் அணு.",
  ]),
  part(49, [13, 8.6, 36, 7.1], "Example: the symbol O", [
    "So the symbol “O” means the element oxygen. It also means one atom of oxygen.",
  ], [
    "ஆகவே O என்ற குறியீடு ஆக்சிஜன் என்ற தனிமத்தைக் குறிக்கிறது. ஆக்சிஜனின் ஓர் அணுவையும் குறிக்கிறது.",
  ]),
  part(49, [13, 15.8, 36, 33.5], "Activity 1: a memory game", [
    "Make a card game with your friends. Take 15 elements from the list. Write each name on one card and its symbol on another. Now you have 30 cards.",
  ], [
    "நண்பர்களுடன் ஒரு சீட்டு விளையாட்டு செய்யுங்கள். பட்டியலில் உள்ள 15 தனிமங்களை எடுங்கள். ஒரு சீட்டில் பெயரையும், இன்னொன்றில் குறியீட்டையும் எழுதுங்கள். இப்போது 30 சீட்டுகள்.",
  ]),
  part(49, [13, 49.4, 36, 27], "How to play", [
    "Mix the cards and place them face down. On your turn, open two cards. If the name and the symbol match, show them, keep the pair and play again.",
    "If they do not match, turn them back in the same place. Remember where they were! The player with the most cards wins.",
  ], [
    "சீட்டுகளைக் கலந்து கவிழ்த்து வையுங்கள். உங்கள் முறை வரும்போது இரண்டு சீட்டுகளைத் திறவுங்கள். பெயரும் குறியீடும் பொருந்தினால் எல்லோருக்கும் காட்டி அவற்றை வைத்துக்கொண்டு மீண்டும் விளையாடுங்கள்.",
    "பொருந்தாவிட்டால் அதே இடத்தில் கவிழ்த்து வையுங்கள். எங்கே இருந்தன என்று நினைவில் வையுங்கள்! அதிகச் சீட்டுகள் வைத்திருப்பவரே வெற்றியாளர்.",
  ]),
];

export const metals: LearnPart[] = [
  part(49, [13, 77.6, 36, 13.4], "Metals built our world", [
    "Think of the first iron plough, the first copper pot, the first machine. Each new metal changed the way people lived.",
    "Even today, how much metal and non-metal a country produces is one sign of how rich it is.",
  ], [
    "முதல் இரும்புக் கலப்பை, முதல் செம்புப் பாத்திரம், முதல் இயந்திரம் ஆகியவற்றை நினையுங்கள். ஒவ்வொரு புதிய உலோகமும் மனித வாழ்க்கையை மாற்றியது.",
    "இன்றும் ஒரு நாடு எவ்வளவு உலோகம், அலோகம் உற்பத்தி செய்கிறது என்பது அதன் செழிப்பின் ஓர் அடையாளம்.",
  ]),
  part(49, [52, 8.6, 36, 4.7], "Gold in reserve", [
    "A country also keeps gold in its reserve bank. The amount of gold is used as one measure of its wealth.",
  ], [
    "ஒரு நாடு தன் ரிசர்வ் வங்கியில் தங்கத்தையும் சேமித்து வைக்கிறது. அந்தத் தங்கத்தின் அளவு நாட்டின் செல்வத்துக்கு ஓர் அளவுகோல்.",
  ]),
  part(49, [52, 13.3, 36, 14.6], "Common metals and non-metals", [
    "Common metals are iron, copper, silver, gold, lead, zinc, aluminium, magnesium, nickel, chromium and mercury.",
    "Common non-metals are nitrogen, oxygen, hydrogen, carbon, sulphur, phosphorus and chlorine. We use both to make tools, machines, cars and utensils.",
  ], [
    "பொதுவான உலோகங்கள்: இரும்பு, காப்பர், வெள்ளி, தங்கம், காரீயம், துத்தநாகம், அலுமினியம், மெக்னீசியம், நிக்கல், குரோமியம், பாதரசம்.",
    "பொதுவான அலோகங்கள்: நைட்ரஜன், ஆக்சிஜன், ஹைட்ரஜன், கார்பன், கந்தகம், பாஸ்பரஸ், குளோரின். கருவிகள், இயந்திரங்கள், கார்கள், பாத்திரங்கள் செய்ய இரண்டையும் பயன்படுத்துகிறோம்.",
  ]),
  part(49, [52, 28, 36, 27.2], "Three groups of elements", [
    "To place an element, compare its properties. Does it shine? Does it bend? Does it carry current? The answers show whether it is a metal or a non-metal.",
    "A few elements are in between. They are called metalloids or semi-metals. So the chart has three boxes: metals, non-metals and metalloids.",
  ], [
    "ஒரு தனிமத்தை வகைப்படுத்த அதன் பண்புகளை ஒப்பிடுங்கள். பளபளக்கிறதா? வளைகிறதா? மின்சாரத்தைக் கடத்துகிறதா? பதில்கள் அது உலோகமா அலோகமா என்று காட்டும்.",
    "சில தனிமங்கள் இரண்டுக்கும் நடுவில் இருக்கும். அவை உலோகப்போலிகள். அதனால் வரைபடத்தில் மூன்று பெட்டிகள்: உலோகங்கள், அலோகங்கள், உலோகப்போலிகள்.",
  ]),
  part(49, [52, 55.3, 36, 35.7], "4.2.1 Metals around you", [
    "Iron, copper, gold and silver are metals that you see every day. Look around your kitchen: the aluminium pan, the copper pot in the picture and the zinc coat on a bucket are more examples.",
  ], [
    "இரும்பு, காப்பர், தங்கம், வெள்ளி ஆகியவை நீங்கள் தினமும் பார்க்கும் உலோகங்கள். உங்கள் சமையலறையைப் பாருங்கள்: அலுமினியப் பாத்திரம், படத்தில் உள்ள செம்புக் குடம், வாளியின் துத்தநாகப் பூச்சு ஆகியவை மேலும் சில எடுத்துக்காட்டுகள்.",
  ]),
  part(50, [13, 8.6, 36, 16.6], "1. Physical state", [
    "Metals are solids at room temperature. Mercury is the famous exception: it is a liquid.",
    "Cesium, rubidium, francium and gallium melt at or just above room temperature. A piece of gallium melts in your hand.",
  ], [
    "அறை வெப்பநிலையில் உலோகங்கள் திண்மங்கள். பாதரசம் மட்டும் புகழ்பெற்ற விதிவிலக்கு; அது திரவம்.",
    "சீசியம், ருபீடியம், ஃபிரான்சியம், காலியம் ஆகியவை அறை வெப்பநிலையில் அல்லது அதற்குச் சற்று மேலே உருகும். காலியம் துண்டு உங்கள் உள்ளங்கையிலேயே உருகிவிடும்.",
  ]),
  part(50, [13, 25.2, 36, 6.9], "2. Hardness", [
    "Most metals are hard. Osmium is so hard that it can scratch glass. Sodium and potassium are the exceptions. They are soft like cold butter, and a knife cuts them.",
  ], [
    "பெரும்பாலான உலோகங்கள் கடினமானவை. ஆஸ்மியம் கண்ணாடியையே கீறும் அளவுக்குக் கடினம். சோடியமும் பொட்டாசியமும் விதிவிலக்கு; குளிர்ந்த வெண்ணெய் போல மென்மையானவை, கத்தியால் வெட்டலாம்.",
  ]),
  part(50, [13, 32.2, 36, 27.8], "3. Lustre", [
    "Metals shine. This special shine is called metallic lustre. Think of a new steel tumbler or a gold ring.",
  ], [
    "உலோகங்கள் பளபளக்கும். இந்தச் சிறப்பான பளபளப்பே உலோகப் பளபளப்பு எனப்படும். புதிய எவர்சில்வர் டம்ளரையோ தங்க மோதிரத்தையோ நினையுங்கள்.",
  ], "The book names calcium as an exception. Freshly cut calcium is shiny too. It looks dull because it reacts quickly with air. In an exam, write what the book says."),
  part(50, [13, 60.1, 36, 5.8], "4. Density", [
    "Metals are usually dense, so a small piece feels heavy. Sodium and potassium are exceptions. They are so light that they float on water.",
  ], [
    "உலோகங்களின் அடர்த்தி பொதுவாக அதிகம்; சிறிய துண்டும் கனமாக இருக்கும். சோடியமும் பொட்டாசியமும் விதிவிலக்கு; அவை நீரில் மிதக்கும் அளவுக்கு லேசானவை.",
  ]),
  part(50, [13, 65.9, 36, 7.2], "5. Melting and boiling point", [
    "You need great heat to melt most metals. Iron melts only at about 1500 degrees Celsius. Sodium, potassium, mercury and gallium melt easily, so they are exceptions.",
  ], [
    "பெரும்பாலான உலோகங்களை உருக்க மிக அதிக வெப்பம் தேவை. இரும்பு சுமார் 1500 டிகிரி செல்சியஸில்தான் உருகும். சோடியம், பொட்டாசியம், பாதரசம், காலியம் ஆகியவை எளிதில் உருகும்; அவை விதிவிலக்குகள்.",
  ]),
  part(50, [13, 73.1, 36, 10.9], "6. Tensile strength", [
    "Pull a metal rod hard and it does not break. This power to bear a pull is called tensile strength.",
    "That is why railway tracks are made with iron. Zinc, arsenic and antimony are weak under a pull.",
  ], [
    "உலோகக் கம்பியைப் பலமாக இழுத்தாலும் அது உடையாது. இழுப்பைத் தாங்கும் இந்தத் திறனே இழுவிசை வலிமை.",
    "அதனால்தான் ரயில் தண்டவாளங்கள் இரும்பால் செய்யப்படுகின்றன. துத்தநாகம், ஆர்சனிக், ஆண்டிமனி ஆகியவை இழுப்பைத் தாங்காது.",
  ], "Arsenic and antimony are listed here with the metals, but page 52 correctly calls them metalloids."),
  part(50, [13, 84, 36, 6.8], "7. Malleability", [
    "Hammer a metal and it does not break. It spreads into a thin sheet. This property is called malleability.",
  ], [
    "உலோகத்தைச் சுத்தியால் அடித்தால் உடையாது; மெல்லிய தகடாகப் பரவும். இந்தப் பண்பே தகடாகும் தன்மை.",
  ]),
  part(50, [52, 8.6, 36, 4.8], "Aluminium foil", [
    "Aluminium is very malleable. That is how it becomes the thin silvery foil that wraps your food.",
  ], [
    "அலுமினியம் எளிதில் தகடாகும். உங்கள் உணவைச் சுற்றும் மெல்லிய வெள்ளி நிறத் தாள் இப்படித்தான் உருவாகிறது.",
  ]),
  part(50, [52, 13.6, 36, 24.2], "Activity 2: hammer and see", [
    "Beat each sample with a hammer and write what happens. Coal breaks into powder, and so does sulphur. The iron nail and the copper wire become flat.",
    "So metals are malleable and these non-metals are brittle. Do it with an adult, and protect your eyes.",
  ], [
    "ஒவ்வொரு மாதிரியையும் சுத்தியால் அடித்து, நடப்பதை எழுதுங்கள். நிலக்கரி பொடியாகும்; கந்தகமும் அப்படியே. இரும்பு ஆணியும் செம்புக் கம்பியும் தட்டையாகும்.",
    "ஆகவே உலோகங்கள் தகடாகும்; இந்த அலோகங்கள் நொறுங்கும். பெரியவர் துணையுடன், கண்களைப் பாதுகாத்துக்கொண்டு செய்யுங்கள்.",
  ]),
  part(50, [52, 38.7, 36, 6.4], "8. Ductility", [
    "A metal can be pulled into a long thin wire. This is ductility. The copper wire inside an electric cable is made this way.",
  ], [
    "உலோகத்தை நீண்ட மெல்லிய கம்பியாக இழுக்கலாம். இதுவே கம்பியாக நீளும் தன்மை. மின்கேபிளுக்குள் இருக்கும் செம்புக் கம்பி இப்படித்தான் செய்யப்படுகிறது.",
  ]),
  part(50, [52, 45.1, 36, 9.6], "9. Conductivity", [
    "Heat and electricity travel easily through metals. Silver and copper are the best. That is why wires are copper, and why a steel spoon gets hot in hot soup.",
  ], [
    "வெப்பமும் மின்சாரமும் உலோகங்கள் வழியே எளிதாகச் செல்லும். வெள்ளியும் காப்பரும் மிகச் சிறந்தவை. அதனால்தான் மின்கம்பிகள் செம்பால் ஆனவை; சூடான சூப்பில் உள்ள ஸ்பூன் சூடாவதும் அதனால்தான்.",
  ], "Bismuth is a poor conductor for a metal. Tungsten is weaker than copper, but it is not really poor: a bulb filament carries current. In an exam, write what the book says."),
  part(50, [52, 55, 36, 26.7], "Activity 3: does it conduct?", [
    "Make a circuit with a cell, a bulb and wires. Leave a gap, and close the gap with the iron nail. The bulb glows, so iron conducts.",
    "Now try a pencil lead. The bulb glows again, perhaps faintly. Pencil lead is graphite, a non-metal that conducts!",
  ], [
    "மின்கலம், பல்பு, கம்பிகள் கொண்டு ஒரு மின்சுற்று அமையுங்கள். ஓர் இடைவெளி விட்டு, அதை இரும்பு ஆணியால் இணையுங்கள். பல்பு எரியும்; இரும்பு மின்சாரத்தைக் கடத்துகிறது.",
    "இப்போது பென்சில் முனையை வையுங்கள். பல்பு சற்று மங்கலாக எரியலாம். பென்சில் முனை கிராஃபைட்; அது மின்சாரத்தைக் கடத்தும் அலோகம்!",
  ]),
  part(50, [52, 81.9, 36, 7.8], "10. Sonorous", [
    "Hit a metal and it rings. We say that metals are sonorous. That is why temple bells and school bells are made of metal.",
  ], [
    "உலோகத்தைத் தட்டினால் கணீர் என்று ஒலிக்கும். உலோகங்கள் ஒலிக்கும் தன்மை உடையவை என்கிறோம். அதனால்தான் கோயில் மணியும் பள்ளி மணியும் உலோகத்தால் ஆனவை.",
  ]),
];
