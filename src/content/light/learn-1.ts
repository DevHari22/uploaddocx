import type { Box, LearnPart } from "@/lib/types";

/** Explains everything printed on pages 31 to 36 (first half), in the order of the book.
 *  scripts/check-content.ts fails if a line of the book is not inside one of these boxes. */
export const part = (page: number, box: Box, title: string, en: string[], ta: string[], bookNote?: string): LearnPart => ({ page, box, title, en, ta, bookNote });

export const mirrors: LearnPart[] = [
  part(31, [13, 24, 75, 23], "What you will learn", [
    "This box lists what you can do after this unit. First come mirrors: flat ones and curved ones, and the pictures they make.",
    "Then you will see how light bounces, how it bends in water and glass, and how white light opens into seven colours.",
  ], [
    "இந்த அலகை முடித்த பிறகு உங்களால் என்ன செய்ய முடியும் என்பதை இந்தப் பெட்டி சொல்கிறது. முதலில் ஆடிகள்: தட்டையானவை, வளைந்தவை, அவை உருவாக்கும் பிம்பங்கள்.",
    "பிறகு ஒளி எப்படித் திரும்புகிறது, நீரிலும் கண்ணாடியிலும் எப்படி வளைகிறது, வெள்ளை ஒளி ஏழு நிறங்களாக எப்படிப் பிரிகிறது என்று பார்ப்போம்.",
  ]),
  part(31, [13, 49.5, 36, 21.4], "We see because light reaches our eyes", [
    "Think of mountains, trees, streams and the morning sky. In a completely dark room you could see none of them.",
    "We see a tree only when light falls on it, bounces off and enters our eyes. That bouncing is called reflection.",
  ], [
    "மலைகள், மரங்கள், ஓடைகள், காலை வானம் ஆகியவற்றை நினையுங்கள். முழு இருட்டான அறையில் இவை எதையும் பார்க்க முடியாது.",
    "ஒரு மரத்தின் மீது ஒளி பட்டு, திரும்பி, நம் கண்ணை அடையும்போதுதான் அதைப் பார்க்கிறோம். ஒளி இப்படித் திரும்புவதே எதிரொளிப்பு.",
  ]),
  part(31, [13, 71, 36, 20], "Light travels in a straight line", [
    "Light is a form of energy, and it travels in a straight line. That is why a torch beam looks like a straight path.",
    "You already know the flat plane mirror. This lesson adds curved mirrors, the laws of reflection and refraction, and two instruments that use mirrors: the periscope and the kaleidoscope.",
  ], [
    "ஒளி ஒரு வகை ஆற்றல்; அது நேர்கோட்டில் செல்லும். அதனால்தான் டார்ச் ஒளி நேரான பாதையாகத் தெரிகிறது.",
    "தட்டையான சமதள ஆடி உங்களுக்கு ஏற்கெனவே தெரியும். இந்தப் பாடத்தில் வளைந்த ஆடிகள், எதிரொளிப்பு விதிகள், ஒளிவிலகல் விதிகள், ஆடிகளைப் பயன்படுத்தும் பெரிஸ்கோப், கலைடாஸ்கோப் ஆகியவற்றைக் கற்போம்.",
  ]),
  part(31, [52, 49.5, 36, 24.4], "What is a mirror?", [
    "We use mirrors to decorate a room, to look behind a vehicle, and inside telescopes. A mirror is an optical device with a polished surface that reflects the light falling on it.",
    "A common mirror is a glass sheet with a thin coat of aluminium or silver on one side. Its surface can be plane, which means flat, or curved. The book names four curved shapes: spherical, cylindrical, parabolic and ellipsoid.",
  ], [
    "அறையை அலங்கரிக்க, வாகனத்தின் பின்னால் பார்க்க, தொலைநோக்கிகளில் என்று ஆடிகளைப் பயன்படுத்துகிறோம். தன் மீது விழும் ஒளியைத் திருப்பி அனுப்பும் பளபளப்பான பரப்புள்ள ஒளியியல் கருவியே ஆடி.",
    "சாதாரண ஆடி என்பது ஒரு பக்கத்தில் அலுமினியம் அல்லது வெள்ளி மெல்லியதாகப் பூசப்பட்ட கண்ணாடித் தகடு. அதன் பரப்பு தட்டையாகவோ வளைந்தோ இருக்கலாம். புத்தகம் நான்கு வளைந்த வடிவங்களைச் சொல்கிறது: கோளகம், உருளை, பரவளையம், நீள்வட்டகம்.",
  ]),
  part(31, [52, 74, 36, 13.5], "The shape decides the picture", [
    "The picture you see in a mirror is called its image. A plane mirror gives an image of the same size as you. A curved mirror can make the image enlarged, which is bigger, or diminished, which is smaller.",
  ], [
    "ஆடியில் தெரியும் உருவம் பிம்பம் எனப்படும். சமதள ஆடி உங்கள் அளவிலேயே பிம்பத்தைத் தரும். வளைந்த ஆடி பிம்பத்தைப் பெரிதாக்கலாம் அல்லது சிறிதாக்கலாம்.",
  ]),
  part(32, [13, 9, 75, 14.6], "The family tree of mirrors", [
    "Read this chart from the top. Mirrors are of two kinds: plane mirrors and curved mirrors.",
    "Curved mirrors are divided again into spherical, cylindrical, parabolic and ellipsoid mirrors. This unit studies the spherical and the parabolic ones.",
  ], [
    "இந்த வரைபடத்தை மேலிருந்து படியுங்கள். ஆடிகள் இரண்டு வகை: சமதள ஆடிகள், வளைந்த ஆடிகள்.",
    "வளைந்த ஆடிகள் மீண்டும் கோளக, உருளை, பரவளைய, நீள்வட்டக ஆடிகள் என்று பிரியும். இந்த அலகில் கோளக ஆடியையும் பரவளைய ஆடியையும் படிக்கிறோம்.",
  ]),
  part(32, [13, 24, 36, 16], "Do you know: how glass becomes a mirror", [
    "In the 16th century, people in Venice coated glass with a mix of tin and mercury. A mix of a metal with mercury is called an amalgam.",
    "Today a thin layer of molten aluminium or silver is used instead. That is safer too, because mercury is poisonous.",
  ], [
    "16ஆம் நூற்றாண்டில் வெனிஸ் நகர மக்கள் வெள்ளீயமும் பாதரசமும் கலந்த கலவையைக் கண்ணாடியில் பூசினார்கள். ஒரு உலோகமும் பாதரசமும் சேர்ந்த கலவை இரசக்கலவை எனப்படும்.",
    "இப்போது அதற்குப் பதிலாக உருகிய அலுமினியம் அல்லது வெள்ளி மெல்லிய அடுக்காகப் பூசப்படுகிறது. பாதரசம் நச்சுத்தன்மை உடையது என்பதால் இது பாதுகாப்பானதும்கூட.",
  ]),
  part(32, [13, 40.2, 36, 19.8], "Spherical mirrors", [
    "Imagine a hollow ball made of shiny material. Cut a small piece out of it. That curved piece has the shape of a spherical mirror.",
    "So a spherical mirror is a curved mirror that is part of a sphere. One side is silvered, and the light is reflected at the other side.",
  ], [
    "பளபளப்பான பொருளால் ஆன ஒரு உள்ளீடற்ற பந்தை நினையுங்கள். அதிலிருந்து ஒரு சிறு துண்டை வெட்டி எடுங்கள். அந்த வளைந்த துண்டின் வடிவமே கோளக ஆடியின் வடிவம்.",
    "எனவே, ஒரு கோளத்தின் பகுதியாக இருக்கும் வளைந்த ஆடியே கோளக ஆடி. அதன் ஒரு பக்கத்தில் வெள்ளி பூசப்பட்டிருக்கும்; மறுபக்கத்தில் ஒளி எதிரொளிக்கும்.",
  ]),
  part(32, [13, 60.2, 36, 20], "Figure 3.1: one ball, two mirrors", [
    "The dotted circle is the hollow sphere, and C is its centre. The two thick grey curves are the pieces that become mirrors.",
    "Look at where the light meets the mirror. If it is reflected by the outside of the curve, the mirror is convex. If it is reflected by the inside, the mirror is concave.",
  ], [
    "புள்ளியிட்ட வட்டம் உள்ளீடற்ற கோளம்; C அதன் மையம். தடித்த சாம்பல் நிற வளைவுகள் இரண்டும் ஆடிகளாக மாறும் துண்டுகள்.",
    "ஒளி ஆடியின் எந்தப் பக்கம் படுகிறது என்று பாருங்கள். வளைவின் வெளிப்பக்கம் எதிரொளித்தால் அது குவியாடி. உட்பக்கம் எதிரொளித்தால் அது குழியாடி.",
  ]),
  part(32, [13, 80.6, 36, 9.6], "Concave mirror", [
    "A spherical mirror that reflects light from its inner, hollow surface is a concave mirror. An easy way to remember it: concave is curved in, like a cave.",
  ], [
    "உட்புறமாக வளைந்த, குழிவான பரப்பில் ஒளியை எதிரொளிக்கும் கோளக ஆடியே குழியாடி. நினைவில் வைக்க எளிய வழி: குழியாடி குழி போல உள்ளே வளைந்திருக்கும்.",
  ]),
  part(32, [52, 23.6, 36, 6.9], "A concave mirror can magnify", [
    "When an object is very close to a concave mirror, its image looks bigger. That is why it is used as a make-up mirror.",
  ], [
    "ஒரு பொருள் குழியாடிக்கு மிக அருகில் இருந்தால் அதன் பிம்பம் பெரிதாகத் தெரியும். அதனால்தான் ஒப்பனைக் கண்ணாடியாக அது பயன்படுகிறது.",
  ]),
  part(32, [52, 30.8, 36, 14.2], "Convex mirror", [
    "A spherical mirror that reflects light from its outer, bulging surface is a convex mirror. Its image is always smaller than the object.",
    "The rear view mirror of a bike or a car is a convex mirror.",
  ], [
    "வெளிப்புறமாகப் புடைத்த பரப்பில் ஒளியை எதிரொளிக்கும் கோளக ஆடியே குவியாடி. அதன் பிம்பம் எப்போதும் பொருளைவிடச் சிறியதாக இருக்கும்.",
    "பைக் அல்லது காரின் பின்னோக்குக் கண்ணாடி ஒரு குவியாடி.",
  ]),
  part(32, [52, 45.4, 36, 18.6], "Figure 3.2 (a): a concave mirror gathers light", [
    "Follow the arrows from the left. The rays come in parallel to each other. The hollow surface turns them inwards, and they really meet at one point, F, the focus.",
    "The small lines behind the mirror show the silver coating, which is protected by paint. The distance marked f is the focal length. You will learn it in the next lesson.",
  ], [
    "இடப்பக்கத்திலிருந்து அம்புக்குறிகளைப் பின்தொடருங்கள். கதிர்கள் ஒன்றுக்கொன்று இணையாக வருகின்றன. குழிவான பரப்பு அவற்றை உள்நோக்கித் திருப்புகிறது; அவை F என்ற ஒரே புள்ளியில் உண்மையாகவே சந்திக்கின்றன. அதுவே குவியம்.",
    "ஆடியின் பின்னால் உள்ள சிறு கோடுகள் வெள்ளிப் பூச்சைக் காட்டுகின்றன; அதை வண்ணப்பூச்சு பாதுகாக்கிறது. f என்று குறித்த தொலைவு குவியத் தொலைவு. அடுத்த பாடத்தில் அதைக் கற்போம்.",
  ]),
  part(32, [52, 64, 36, 26.4], "Figure 3.2 (b): a convex mirror spreads light", [
    "Here the parallel rays hit the bulging surface and spread apart. They never meet.",
    "Now extend the spread rays backwards, as the dotted lines do. They seem to come from a point F behind the mirror. No light is really there. It only looks that way.",
  ], [
    "இங்கே இணையான கதிர்கள் புடைத்த பரப்பில் பட்டு விரிந்து செல்கின்றன. அவை சந்திப்பதே இல்லை.",
    "விரிந்த கதிர்களைப் புள்ளிக் கோடுகள் போல பின்னோக்கி நீட்டுங்கள். அவை ஆடியின் பின்னால் உள்ள F என்ற புள்ளியிலிருந்து வருவதுபோல் தோன்றும். உண்மையில் அங்கே ஒளி இல்லை; அப்படித் தோன்றுகிறது, அவ்வளவுதான்.",
  ]),
];

export const terms: LearnPart[] = [
  part(33, [13, 9, 36, 14], "Do you know: closer than they appear", [
    "Some rear view mirrors carry the words “Objects in the mirror are closer than they appear”. A convex mirror makes the vehicle behind look small, and small things look far away.",
    "So the driver may think there is plenty of space when there is not. The warning reminds the driver to be careful.",
  ], [
    "சில பின்னோக்குக் கண்ணாடிகளில் “கண்ணாடியில் தெரியும் பொருள்கள் தோன்றுவதைவிட அருகில் உள்ளன” என்று எழுதியிருக்கும். குவியாடி பின்னால் வரும் வண்டியைச் சிறிதாகக் காட்டும்; சிறியவை தொலைவில் இருப்பதாகத் தோன்றும்.",
    "அதனால் நிறைய இடம் இருக்கிறது என்று ஓட்டுநர் தவறாக நினைக்கலாம். கவனமாக இருக்க அந்த எச்சரிக்கை நினைவூட்டுகிறது.",
  ]),
  part(33, [13, 23.6, 36, 12.4], "Parabolic mirror", [
    "A parabolic mirror has the shape of a curve called a parabola. You see a parabola when you throw a ball and it goes up and comes down.",
    "Its hollow surface sends the whole incoming parallel beam to one single point, the focus.",
  ], [
    "பரவளைய ஆடி பரவளையம் என்ற வளைவின் வடிவில் இருக்கும். ஒரு பந்தை எறிந்தால் அது மேலே சென்று கீழே வரும் பாதை பரவளையம்.",
    "அதன் குழிவான பரப்பு, இணையாக வரும் ஒளி முழுவதையும் குவியம் என்ற ஒரே புள்ளிக்கு அனுப்புகிறது.",
  ]),
  part(33, [13, 36.1, 36, 13.1], "It also works backwards", [
    "Put a small lamp at the focus. Now the light hits the mirror and leaves as a straight, parallel beam along the principal axis.",
    "A parallel beam does not spread out much, so it reaches far away without becoming weak. A vehicle head light works like this.",
  ], [
    "குவியத்தில் ஒரு சிறிய விளக்கை வையுங்கள். இப்போது ஒளி ஆடியில் பட்டு, முதன்மை அச்சுக்கு இணையான நேரான கற்றையாக வெளியேறும்.",
    "இணையான கற்றை அதிகம் விரியாது; அதனால் வலிமை குறையாமல் வெகுதூரம் செல்லும். வாகனத்தின் முன்விளக்கு இப்படித்தான் வேலை செய்கிறது.",
  ]),
  part(33, [13, 49.3, 36, 12.5], "Where parabolic mirrors are used", [
    "They collect energy or send it out. The energy can be light, heat, sound or radio waves.",
    "Examples: reflecting telescopes, radio telescopes, parabolic microphones, solar cookers and solar water heaters. The dish antenna on a roof has this shape too.",
  ], [
    "அவை ஆற்றலைச் சேகரிக்கும் அல்லது வெளியே அனுப்பும். அந்த ஆற்றல் ஒளி, வெப்பம், ஒலி அல்லது ரேடியோ அலைகளாக இருக்கலாம்.",
    "எடுத்துக்காட்டுகள்: எதிரொளிப்புத் தொலைநோக்கி, ரேடியோ தொலைநோக்கி, பரவளைய ஒலிவாங்கி, சூரிய அடுப்பு, சூரிய நீர் சூடேற்றி. வீட்டுக் கூரையில் உள்ள டிஷ் ஆண்டெனாவும் இதே வடிவம்தான்.",
  ]),
  part(33, [13, 61.9, 36, 28.6], "Figure 3.3: one focus for all rays", [
    "In the drawing, every ray enters parallel and every ray ends at the same red dot. That dot is the focus.",
    "The photo shows a solar cooker. The pot sits at the focus, where the heat of the whole dish is collected. Never look at that spot or put your hand there. It can burn you.",
  ], [
    "படத்தில் எல்லாக் கதிர்களும் இணையாக நுழைந்து ஒரே சிவப்புப் புள்ளியில் முடிகின்றன. அந்தப் புள்ளியே குவியம்.",
    "புகைப்படம் ஒரு சூரிய அடுப்பைக் காட்டுகிறது. முழுத் தட்டின் வெப்பமும் சேரும் குவியத்தில் பாத்திரம் இருக்கிறது. அந்த இடத்தை நேராகப் பார்க்காதீர்கள்; கையையும் வைக்காதீர்கள். சுட்டுவிடும்.",
  ]),
  part(33, [52, 9, 36, 23.6], "Do you know: an old idea", [
    "The idea of the parabolic mirror is more than two thousand years old. The mathematician Diocles wrote about it in a book called “On Burning Mirrors”. In the 10th century the physicist Ibn Sahl studied it again.",
    "Much later, in 1888, the German physicist Heinrich Hertz built parabolic reflectors as antennae for radio waves.",
  ], [
    "பரவளைய ஆடி பற்றிய கருத்து இரண்டாயிரம் ஆண்டுகளுக்கும் பழமையானது. கணித அறிஞர் டயோக்ளிஸ் “எரிக்கும் ஆடிகள்” என்ற நூலில் அதைப் பற்றி எழுதினார். 10ஆம் நூற்றாண்டில் இயற்பியலாளர் இபன் சால் அதை மீண்டும் ஆராய்ந்தார்.",
    "பிறகு 1888இல் ஜெர்மன் இயற்பியலாளர் ஹென்ரிச் ஹெர்ட்ஸ் ரேடியோ அலைகளுக்கான ஆண்டெனாவாகப் பரவளைய எதிரொளிப்பான்களை உருவாக்கினார்.",
  ], "Hertz built the first parabolic reflectors for radio waves. Telescopes with parabolic mirrors for light were already made in the 1700s."),
  part(33, [52, 33.4, 36, 22.6], "Centre of curvature, C", [
    "To talk about images, we need names for a few points and lines. They are the words of this lesson, so learn them one by one.",
    "A spherical mirror is a piece cut from a ball. The centre of that whole ball is the centre of curvature. In drawings it is the letter C. A drawing that shows how rays make an image is called a ray diagram.",
  ], [
    "பிம்பங்களைப் பற்றிப் பேச சில புள்ளிகளுக்கும் கோடுகளுக்கும் பெயர்கள் தேவை. அவை இந்தப் பாடத்தின் முக்கியச் சொற்கள்; ஒவ்வொன்றாகக் கற்றுக்கொள்ளுங்கள்.",
    "கோளக ஆடி ஒரு பந்திலிருந்து வெட்டிய துண்டு. அந்த முழுப் பந்தின் மையமே வளைவு மையம். படங்களில் அது C என்ற எழுத்து. கதிர்கள் எப்படிப் பிம்பத்தை உருவாக்குகின்றன என்று காட்டும் படம் கதிர்ப்படம் எனப்படும்.",
  ]),
  part(33, [52, 56.1, 36, 15.6], "Pole P and radius of curvature R", [
    "The pole is the middle point of the mirror’s surface. Its letter is P. The book also calls it the vertex.",
    "The radius of curvature is the distance from C to P. Its letter is R. It is simply the radius of the ball.",
  ], [
    "ஆடியின் பரப்பின் நடுப்புள்ளி ஆடி மையம். அதன் எழுத்து P. புத்தகம் அதை முனை என்றும் சொல்கிறது.",
    "C யிலிருந்து P வரை உள்ள தொலைவு வளைவு ஆரம். அதன் எழுத்து R. அது அந்தப் பந்தின் ஆரம்தான்.",
  ]),
  part(33, [52, 71.8, 36, 18.6], "Principal axis and focus F", [
    "Draw a straight line through P and C. That line is the principal axis.",
    "When a parallel beam falls on the mirror, a concave mirror makes the reflected rays meet at a point on this axis. A convex mirror makes them only appear to come from such a point. That point is the focus, F.",
  ], [
    "P, C ஆகியவற்றின் வழியாக ஒரு நேர்கோடு வரையுங்கள். அதுவே முதன்மை அச்சு.",
    "இணையான ஒளிக்கற்றை ஆடியில் விழும்போது, குழியாடி கதிர்களை இந்த அச்சில் ஒரு புள்ளியில் சந்திக்க வைக்கும். குவியாடியில் அவை அப்படி ஒரு புள்ளியிலிருந்து வருவதுபோல் தோன்றும். அந்தப் புள்ளியே குவியம், F.",
  ]),
  part(34, [13, 9, 36, 15.1], "Focal length is half of the radius", [
    "The distance from the pole P to the focus F is the focal length. Its letter is a small f.",
    "There is an easy rule: f = R ÷ 2. The focus lies exactly halfway between the mirror and the centre of curvature.",
  ], [
    "ஆடி மையம் P யிலிருந்து குவியம் F வரை உள்ள தொலைவு குவியத் தொலைவு. அதன் எழுத்து சிறிய f.",
    "ஒரு எளிய விதி: f = R ÷ 2. ஆடிக்கும் வளைவு மையத்துக்கும் சரியாக நடுவில் குவியம் இருக்கும்.",
  ]),
  part(34, [13, 24.1, 36, 12.3], "Figure 3.4: find V, F and C", [
    "In both drawings, start at the mirror. V is the vertex, which is the same point as the pole. Next comes F, and then C at double the distance.",
    "Check the hatching, the small lines on one side. They mark the silvered side. The light is reflected at the other side.",
  ], [
    "இரண்டு படங்களிலும் ஆடியிலிருந்து தொடங்குங்கள். V என்பது முனை; அதுவும் ஆடி மையமும் ஒன்றுதான். அடுத்து F; அதன் இரண்டு மடங்கு தொலைவில் C.",
    "ஒரு பக்கத்தில் உள்ள சிறு கோடுகளைப் பாருங்கள். அவை வெள்ளி பூசிய பக்கத்தைக் காட்டுகின்றன. ஒளி மறுபக்கத்தில் எதிரொளிக்கிறது.",
  ]),
  part(34, [13, 37.4, 36, 17], "Problem 1: from R to f", [
    "The radius of curvature is 20 cm. The focal length is half of it.",
    "f = 20 ÷ 2 = 10 cm. Always write the unit.",
  ], [
    "வளைவு ஆரம் 20 செ.மீ. குவியத் தொலைவு அதில் பாதி.",
    "f = 20 ÷ 2 = 10 செ.மீ. அலகை எப்போதும் எழுதுங்கள்.",
  ]),
  part(34, [13, 54.6, 36, 15.8], "Problem 2: from f to R", [
    "Now the focal length is given: 7 cm. The radius is double the focal length.",
    "R = 2 × 7 = 14 cm. So: going from R to f, divide by 2. Going from f to R, multiply by 2.",
  ], [
    "இப்போது குவியத் தொலைவு கொடுக்கப்பட்டுள்ளது: 7 செ.மீ. ஆரம் அதன் இரண்டு மடங்கு.",
    "R = 2 × 7 = 14 செ.மீ. எனவே R லிருந்து f க்கு 2 ஆல் வகுக்கவும்; f லிருந்து R க்கு 2 ஆல் பெருக்கவும்.",
  ]),
];

export const images: LearnPart[] = [
  part(34, [52, 9.4, 36, 13.5], "Real image and virtual image", [
    "There are two kinds of images. A real image is made where light rays really meet, so you can catch it on a screen, like the picture in a cinema.",
    "A virtual image only appears to be there. You can see it in the mirror, but you cannot catch it on a screen. Your own face in a plane mirror is a virtual image.",
  ], [
    "பிம்பங்கள் இரண்டு வகை. ஒளிக்கதிர்கள் உண்மையாகவே சந்திக்கும் இடத்தில் உருவாவது மெய் பிம்பம்; திரையரங்கில் வரும் படத்தைப் போல அதைத் திரையில் பிடிக்கலாம்.",
    "மாய பிம்பம் அங்கே இருப்பதுபோல் தோன்றும், அவ்வளவுதான். ஆடியில் அதைப் பார்க்கலாம்; திரையில் பிடிக்க முடியாது. சமதள ஆடியில் தெரியும் உங்கள் முகம் ஒரு மாய பிம்பம்.",
  ]),
  part(34, [52, 23, 36, 7.1], "Convex mirror: always the same kind of image", [
    "Learn three words for the convex mirror. Its image is always erect, which means upright, virtual, and diminished, which means smaller. So it can never be shown on a screen.",
  ], [
    "குவியாடிக்கு மூன்று சொற்களைக் கற்றுக்கொள்ளுங்கள். அதன் பிம்பம் எப்போதும் நேரானது, மாயமானது, சிறியது. அதனால் அதைத் திரையில் காட்டவே முடியாது.",
  ]),
  part(34, [52, 30.2, 36, 18.9], "Concave mirror: the distance matters", [
    "With a concave mirror, the image changes as the object moves. If the object is very far away, the image is a tiny point at the focus.",
    "Bring the object closer and the image grows. When the object reaches C, the image is the same size as the object. Move the object back again and the image becomes smaller.",
  ], [
    "குழியாடியில் பொருள் நகரும்போது பிம்பம் மாறும். பொருள் மிகத் தொலைவில் இருந்தால் பிம்பம் குவியத்தில் ஒரு சிறு புள்ளியாக இருக்கும்.",
    "பொருளை அருகில் கொண்டுவந்தால் பிம்பம் வளரும். பொருள் C ஐ அடையும்போது பிம்பம் பொருளின் அளவுக்குச் சமமாகும். பொருளைப் பின்னால் நகர்த்தினால் பிம்பம் சிறியதாகும்.",
  ], "The image does not stop growing at C. If the object comes even closer, between C and F, the image becomes bigger than the object. Table 3.2 shows this."),
  part(34, [52, 49.2, 36, 18], "Two mirrors, two tables", [
    "The convex mirror needs only a short table, Table 3.1, because its image is always the same kind.",
    "A concave mirror usually makes a real image, and its place, size and nature depend on where the object is. That needs the longer Table 3.2 on the next page.",
  ], [
    "குவியாடியின் பிம்பம் எப்போதும் ஒரே வகை என்பதால் அட்டவணை 3.1 சிறியது.",
    "குழியாடி பெரும்பாலும் மெய் பிம்பத்தை உருவாக்கும். பொருள் இருக்கும் இடத்தைப் பொறுத்து பிம்பத்தின் இடம், அளவு, தன்மை மாறும். அதனால் அடுத்த பக்கத்தில் உள்ள அட்டவணை 3.2 நீளமானது.",
  ]),
  part(34, [13, 71.4, 75, 19.2], "Table 3.1: convex mirror", [
    "Read one row at a time, from left to right. When the object is at infinity, which means very far away, the image is a point at F.",
    "At any other distance, the image lies between P and F and is smaller. Look at the last column. Both rows say virtual and erect.",
  ], [
    "ஒவ்வொரு வரிசையாக இடமிருந்து வலமாகப் படியுங்கள். பொருள் முடிவிலியில், அதாவது மிகத் தொலைவில் இருந்தால், பிம்பம் F இல் ஒரு புள்ளியாக இருக்கும்.",
    "வேறு எந்தத் தொலைவிலும் பிம்பம் P க்கும் F க்கும் இடையில் சிறியதாக இருக்கும். கடைசிப் பத்தியைப் பாருங்கள்: இரண்டு வரிசைகளும் மாயமானது, நேரானது என்றே சொல்கின்றன.",
  ]),
  part(35, [13, 9, 75, 23.2], "Table 3.2: concave mirror", [
    "The rows start with the object very far away and bring it closer step by step: infinity, beyond C, at C, between C and F, at F, and between F and P.",
    "See the pattern. The object comes closer, so the image goes farther and gets bigger. At C both are equal. The last row is special: the image is behind the mirror, virtual and erect.",
  ], [
    "வரிசைகள் மிகத் தொலைவில் உள்ள பொருளில் தொடங்கி, படிப்படியாக அருகில் கொண்டுவருகின்றன: முடிவிலி, C க்கு அப்பால், C இல், C க்கும் F க்கும் இடையில், F இல், F க்கும் P க்கும் இடையில்.",
    "ஒழுங்கைக் கவனியுங்கள். பொருள் அருகில் வர வர பிம்பம் தள்ளிப் போய்ப் பெரிதாகும். C இல் இரண்டும் சமம். கடைசி வரிசை சிறப்பானது: பிம்பம் ஆடியின் பின்னால், மாயமாக, நேராக இருக்கும்.",
  ]),
  part(35, [13, 33.6, 36, 11.8], "One rule to remember from the table", [
    "A concave mirror gives a real and inverted image, which means upside down, in every case except one.",
    "The exception: when the object is between the focus and the pole, the image is virtual and erect. That is how a make-up mirror is used.",
  ], [
    "ஒரே ஒரு நிலையைத் தவிர மற்ற எல்லா நிலைகளிலும் குழியாடி மெய்யான, தலைகீழான பிம்பத்தைத் தரும்.",
    "அந்த விதிவிலக்கு: பொருள் குவியத்துக்கும் ஆடி மையத்துக்கும் இடையில் இருந்தால் பிம்பம் மாயமானது, நேரானது. ஒப்பனைக் கண்ணாடி அப்படித்தான் பயன்படுகிறது.",
  ]),
  part(35, [13, 46, 36, 29.2], "Activity 1: the spoon test", [
    "Take a shiny steel spoon. Look at the back of it, then at the inside, holding it a little away from your face.",
    "The outside is a convex mirror, so you see yourself upright and small. The inside is a concave mirror, so you see yourself upside down. The photo shows both.",
  ], [
    "பளபளப்பான ஒரு எவர்சில்வர் கரண்டியை எடுங்கள். அதன் பின்பக்கத்தைப் பாருங்கள்; பிறகு முகத்திலிருந்து சற்றுத் தள்ளிப் பிடித்து உட்பக்கத்தைப் பாருங்கள்.",
    "வெளிப்பக்கம் குவியாடி; அதில் நீங்கள் நேராகவும் சிறிதாகவும் தெரிவீர்கள். உட்பக்கம் குழியாடி; அதில் தலைகீழாகத் தெரிவீர்கள். புகைப்படம் இரண்டையும் காட்டுகிறது.",
  ]),
];

export const uses: LearnPart[] = [
  part(35, [13, 75.6, 36, 14.9], "Concave mirrors: make-up and shaving", [
    "Now we see which mirror suits which job. Hold your face close to a concave mirror and you see it magnified. Small details become easy to see, so it helps with make-up and shaving.",
  ], [
    "எந்த வேலைக்கு எந்த ஆடி பொருந்தும் என்று இப்போது பார்ப்போம். குழியாடிக்கு அருகில் முகத்தை வைத்தால் அது பெரிதாகத் தெரியும். சிறு விவரங்களும் எளிதாகத் தெரிவதால் ஒப்பனைக்கும் முகச்சவரத்துக்கும் உதவும்.",
  ]),
  part(35, [52, 33.6, 36, 12.5], "Torches and solar cookers", [
    "In a torch, a search light or a head light, the lamp is near the focus. The concave mirror sends the light out as a strong beam that travels far.",
    "A solar cooker works the other way round. A large concave mirror collects sunlight from a wide area and brings it to one small, very hot spot.",
  ], [
    "டார்ச், தேடு விளக்கு, முன்விளக்கு ஆகியவற்றில் விளக்கு குவியத்துக்கு அருகில் இருக்கும். குழியாடி ஒளியை வெகுதூரம் செல்லும் வலுவான கற்றையாக அனுப்பும்.",
    "சூரிய அடுப்பு எதிர்த்திசையில் வேலை செய்கிறது. பெரிய குழியாடி பரந்த இடத்திலிருந்து சூரிய ஒளியைச் சேகரித்து, மிகச் சூடான ஒரு சிறிய இடத்தில் குவிக்கிறது.",
  ]),
  part(35, [52, 46.2, 36, 10.5], "Doctors and telescopes", [
    "A doctor may wear a concave head mirror. It sends bright light, without shadows, into the ear, the eye or the throat.",
    "Reflecting telescopes use a large concave mirror to gather the weak light of faraway stars.",
  ], [
    "மருத்துவர் தலையில் குழியாடி அணியலாம். அது நிழல் விழாமல் பிரகாசமான ஒளியைக் காது, கண் அல்லது தொண்டைக்குள் அனுப்பும்.",
    "எதிரொளிப்புத் தொலைநோக்கிகள், தொலைவிலுள்ள விண்மீன்களின் மங்கலான ஒளியைச் சேகரிக்கப் பெரிய குழியாடியைப் பயன்படுத்துகின்றன.",
  ]),
  part(35, [52, 56.9, 36, 25], "The four photos", [
    "Match each photo with its use: a shaving mirror shows a bigger face, a torch throws a beam, and a doctor’s head mirror lights up a patient.",
    "In each one, ask yourself: is the mirror gathering light, sending out a beam, or magnifying?",
  ], [
    "ஒவ்வொரு புகைப்படத்தையும் அதன் பயனுடன் பொருத்துங்கள்: சவரக் கண்ணாடி முகத்தைப் பெரிதாகக் காட்டுகிறது; டார்ச் ஒளிக்கற்றையை வீசுகிறது; மருத்துவரின் தலை ஆடி நோயாளி மீது ஒளியைச் செலுத்துகிறது.",
    "ஒவ்வொன்றிலும் கேளுங்கள்: ஆடி ஒளியைச் சேகரிக்கிறதா, கற்றையாக அனுப்புகிறதா, பெரிதாகக் காட்டுகிறதா?",
  ], "The book uses the number 3.3 for three different figures: here, on page 33 and on page 36. When you write about one of them, give its name as well."),
  part(35, [52, 82.4, 36, 8.2], "Convex mirrors: rear view mirrors", [
    "A driver needs an upright picture of the road behind. A convex mirror always gives one. The sentence continues at the top of the next page with a second reason.",
  ], [
    "பின்னால் உள்ள சாலையை ஓட்டுநர் நேரான பிம்பமாகப் பார்க்க வேண்டும். குவியாடி எப்போதும் அதையே தரும். இரண்டாவது காரணம் அடுத்த பக்கத்தின் தொடக்கத்தில் உள்ளது.",
  ]),
  part(36, [13, 8.8, 36, 4.6], "A wider view", [
    "The second reason: a convex mirror curves outwards, so it shows a wider area than a plane mirror of the same size. This is called a wider field of view.",
  ], [
    "இரண்டாவது காரணம்: குவியாடி வெளிப்புறமாக வளைந்திருப்பதால், அதே அளவுள்ள சமதள ஆடியைவிடப் பரந்த இடத்தைக் காட்டும். இதுவே பரந்த பார்வைப் புலம்.",
  ]),
  part(36, [13, 13.5, 36, 12.9], "Corners and bends", [
    "In hospitals, hotels, schools and shops, a convex mirror hangs where a hallway makes a sharp turn. You can see who is coming before you reach the corner.",
    "For the same reason they stand beside roads with sharp curves. They help to prevent accidents.",
  ], [
    "மருத்துவமனை, விடுதி, பள்ளி, கடை ஆகியவற்றில் நடைபாதை சட்டென்று திரும்பும் இடத்தில் குவியாடி மாட்டப்பட்டிருக்கும். மூலையை அடையும் முன்பே யார் வருகிறார்கள் என்று பார்க்கலாம்.",
    "அதே காரணத்துக்காகக் கூர்மையான வளைவுள்ள சாலைகளிலும் வைக்கப்படுகின்றன. அவை விபத்தைத் தடுக்க உதவுகின்றன.",
  ]),
  part(36, [13, 26.6, 36, 25.2], "Convex mirrors in real places", [
    "The photos show a hallway and round convex mirrors fixed high up. Notice how much of the place fits into one small mirror. Everything looks small, but nothing is missed.",
  ], [
    "புகைப்படங்கள் ஒரு நடைபாதையையும் உயரத்தில் பொருத்தப்பட்ட வட்டமான குவியாடிகளையும் காட்டுகின்றன. ஒரு சிறிய ஆடியில் எவ்வளவு இடம் அடங்குகிறது என்று கவனியுங்கள். எல்லாம் சிறியதாகத் தெரியும்; ஆனால் எதுவும் விடுபடாது.",
  ]),
  part(36, [13, 53, 36, 8.4], "Activity 2: mirrors around you", [
    "Make two lists. Concave: torch, shaving mirror, inside of a spoon. Convex: bike mirror, shop corner mirror, back of a spoon.",
    "Add one more to each list from your own house or street.",
  ], [
    "இரண்டு பட்டியல்கள் எழுதுங்கள். குழியாடி: டார்ச், சவரக் கண்ணாடி, கரண்டியின் உட்பக்கம். குவியாடி: பைக் கண்ணாடி, கடை மூலைக் கண்ணாடி, கரண்டியின் பின்பக்கம்.",
    "உங்கள் வீடு அல்லது தெருவிலிருந்து ஒவ்வொரு பட்டியலிலும் இன்னும் ஒன்றைச் சேருங்கள்.",
  ]),
];
