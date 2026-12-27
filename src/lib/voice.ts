const POWERS: Record<string, string> = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };
/** Writes symbols the way a teacher says them, for the English voice. */
export function sayEnglish(t: string) {
  return t
    // Symbols of elements stand in quotes, formulas have small numbers: say them letter by letter.
    .replace(/“([A-Z])([a-z])”/g, (_, a: string, b: string) => `${a} ${b.toUpperCase()}`)
    .replace(/Système International/g, "Systaym Internasyonal").replace(/\bAppa\b/g, "Uppa").replace(/\bPaatti\b/g, "Paatee")
    .replace(/aCcurate/g, "accurate").replace(/pRecise/g, "precise")
    .replace(/10([⁰¹²³⁴-⁹]{2,}|[⁴-⁹])/g, (_, p: string) => `10 to the power ${[...p].map((c) => POWERS[c]).join("")}`)
    .replace(/(\d) m²/g, "$1 square metre").replace(/²/g, " squared")
    .replace(/(\d)°C\b/g, "$1 degrees Celsius").replace(/(\d)°F\b/g, "$1 degrees Fahrenheit").replace(/°C\b/g, "degree Celsius").replace(/°F\b/g, "degree Fahrenheit").replace(/“°K”/g, "degree K").replace(/°/g, " degrees")
    .replace(/1,08,000/g, "1 lakh 8 thousand").replace(/1,00,000/g, "1 lakh")
    .replace(/P₁/g, "P 1").replace(/P₂/g, "P 2").replace(/(\d) N\b/g, "$1 newton").replace(/(\d) Pa\b/g, "$1 pascal").replace(/(\d) mm\b/g, "$1 millimetres").replace(/(\d) atm\b/g, "$1 atmosphere").replace(/written as Pa\b/g, "written as capital P, small a").replace(/\bSI\b/g, "S I").replace(/\bCGS\b/g, "C G S")
    .replace(/π\/(\d+)/g, "pi by $1").replace(/(\d+)\/π/g, "$1 by pi").replace(/π/g, "pi").replace(/ ?≈ ?/g, " is about ")
    .replace(/(\d) ?cm\b/g, "$1 centimetres").replace(/(\d) kg\b/g, "$1 kilograms").replace(/(\d) g\b/g, "$1 grams").replace(/(\d) m\b/g, "$1 metres")
    .replace(/(\d) K\b/g, "$1 kelvin").replace(/(\d) A\b/g, "$1 ampere").replace(/(\d) C\b/g, "$1 coulomb").replace(/(\d) s\b/g, "$1 seconds").replace(/\bcm\b/g, "centimetre")
    .replace(/ [−-] /g, " minus ").replace(/−(\d)/g, "minus $1").replace(/ × /g, " times ").replace(/ ÷ /g, " divided by ").replace(/ \+ /g, " plus ").replace(/ = /g, " equals ")
    .replace(/(\d)\/(\d)/g, "$1 by $2").replace(/ – /g, ", ").replace(/θ₁/g, "theta 1").replace(/θ₂/g, "theta 2").replace(/θ/g, "theta").replace(/µ/g, "mew").replace(/\bsin\b/g, "sine").replace(/[“”]/g, " ").replace(/’/g, "'")
    .replace(/\b1 (kilogram|metre|gram|centimetre|second|degree)s\b/g, "1 $1")
    .replace(/\(([A-Z] minus \d+)\)/g, "$1, all").replace(/\(([^)]*)\)/g, ", $1,")
    .replace(/\s+/g, " ").replace(/ ([,.?!:;])/g, "$1").replace(/,+([,.?!:;])/g, "$1").replace(/^, |,$/g, "").trim();
}
