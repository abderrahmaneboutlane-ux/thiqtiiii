export type SortCriterion = "price_asc" | "price_desc" | "year_desc" | "score";

export interface SearchCriteria {
  carrosserie: string | null;
  motorisation: string | null;
  transmission: string | null;
  marque: string | null;
  modele: string | null;
  budgetMin: number | null;
  budgetMax: number | null;
  budgetTolerance: number;
  ville: string | null;
  anneeMin: number | null;
  anneeMax: number | null;
  kmMax: number | null;
  intent: string[];
  /** Marques supplémentaires (ex: « Toyota ou Hyundai »). La première est dans `marque`. */
  marques: string[];
  /** Marques à exclure (ex: « enlève les BMW »). */
  excludeBrands: string[];
  /** Carburants à exclure (ex: « pas de diesel »). */
  excludeFuels: string[];
  /** Tri demandé (ex: « les moins chères »). */
  sort: SortCriterion | null;
}

// ---------------------------------------------------------------------------
// Carrosseries (francais + darija)
// ---------------------------------------------------------------------------

const CARROSSERIES: Record<string, string> = {
  suv: "SUV",
  "4x4": "SUV",
  "4 x 4": "SUV",
  toutterrain: "SUV",
  "tout terrain": "SUV",
  offroad: "SUV",
  berline: "Berline",
  citadine: "Citadine",
  compacte: "Compacte",
  utilitaire: "Utilitaire",
  crossover: "Crossover",
  "cross over": "Crossover",
  break: "Break",
  coupé: "Coupé",
  coupe: "Coupé",
  cabriolet: "Cabriolet",
  monospace: "Monospace",
  pickup: "Utilitaire",
  "pick up": "Utilitaire",
  van: "Utilitaire",
  fourgon: "Utilitaire",
  // Darija (arabe)
  "ربع": "SUV",
  "كاروسة": "Berline",
  "مدينة": "Citadine",
  // Darija (Arabizi latin)
  rab3: "SUV",
  rba3: "SUV",
  rab3a: "SUV",
  karosa: "Berline",
  caroussa: "Berline",
  karoussa: "Berline",
  madina: "Citadine",
  mdina: "Citadine",
  ludospace: "Monospace",
  ludospas: "Monospace",
  "pick-up": "Utilitaire",
};

// ---------------------------------------------------------------------------
// Carburants (francais + darija)
// ---------------------------------------------------------------------------

const FUELS: Record<string, string> = {
  diesel: "Diesel",
  essence: "Essence",
  hybride: "Hybride",
  electrique: "Électrique",
  "électrique": "Électrique",
  gnv: "GNV",
  gpl: "GPL",
  gaz: "GPL",
  gasoil: "Diesel",
  // Darija (arabe)
  "مازوت": "Diesel",
  "مازوط": "Diesel",
  "كازوال": "Diesel",
  "ديزل": "Diesel",
  "كاز": "Essence",
  "بنزين": "Essence",
  "ايصانص": "Essence",
  "ايسانس": "Essence",
  "اسانس": "Essence",
  "يسانس": "Essence",
  "سانص": "Essence",
  "هجين": "Hybride",
  "هايبرد": "Hybride",
  "بطارية": "Électrique",
  "بطاريات": "Électrique",
  "كهرباء": "Électrique",
  "كهربائي": "Électrique",
  // Darija (Arabizi latin)
  mazot: "Diesel",
  mazout: "Diesel",
  mazwot: "Diesel",
  mazote: "Diesel",
  kazwal: "Diesel",
  kazwa: "Diesel",
  dizel: "Diesel",
  kaz: "Essence",
  banzin: "Essence",
  benzin: "Essence",
  bnzin: "Essence",
  hjin: "Hybride",
  haibred: "Hybride",
  kahraba: "Électrique",
  kahraoui: "Électrique",
  batariya: "Électrique",
};

// ---------------------------------------------------------------------------
// Transmissions (francais + darija)
// ---------------------------------------------------------------------------

const TRANSMISSIONS: Record<string, string> = {
  manuelle: "Manuelle",
  manuel: "Manuelle",
  mecanique: "Manuelle",
  automatique: "Automatique",
  auto: "Automatique",
  "boîte auto": "Automatique",
  "boite auto": "Automatique",
  "boite automatique": "Automatique",
  // Darija (arabe)
  "اوتوماتيك": "Automatique",
  "اوماتيك": "Automatique",
  "ماتيك": "Automatique",
  "مانيال": "Manuelle",
  "مانيويل": "Manuelle",
  "مانوال": "Manuelle",
  "اليدوي": "Manuelle",
  "يدوي": "Manuelle",
  // Darija (Arabizi latin)
  otomatic: "Automatique",
  awtomatic: "Automatique",
  automatik: "Automatique",
  matik: "Automatique",
  manyal: "Manuelle",
  manyouil: "Manuelle",
  manwal: "Manuelle",
  idawi: "Manuelle",
};

// ---------------------------------------------------------------------------
// Marques (francais + darija) : alias -> marque canonique
// ---------------------------------------------------------------------------

const BRAND_NAMES: Record<string, string> = {
  "toyota": "Toyota",
  "تويوتا": "Toyota",
  "تويوطة": "Toyota",
  "renault": "Renault",
  "reno": "Renault",
  "رونو": "Renault",
  "رينو": "Renault",
  "peugeot": "Peugeot",
  "peugeo": "Peugeot",
  "بيجو": "Peugeot",
  "dacia": "Dacia",
  "داسيا": "Dacia",
  "hyundai": "Hyundai",
  "hyundei": "Hyundai",
  "hyunday": "Hyundai",
  "huyndai": "Hyundai",
  "هيونداي": "Hyundai",
  "kia": "Kia",
  "كيا": "Kia",
  "volkswagen": "Volkswagen",
  "volks": "Volkswagen",
  "vw": "Volkswagen",
  "فولكس": "Volkswagen",
  "mercedes": "Mercedes",
  "mercedes-benz": "Mercedes",
  "merco": "Mercedes",
  "مرسيدس": "Mercedes",
  "bmw": "BMW",
  "بي ام": "BMW",
  "بي إم": "BMW",
  "audi": "Audi",
  "ford": "Ford",
  "fiat": "Fiat",
  "nissan": "Nissan",
  "opel": "Opel",
  "citroen": "Citroën",
  "citro": "Citroën",
  "سيتروين": "Citroën",
  "skoda": "Škoda",
  "seat": "Seat",
  "mazda": "Mazda",
  "سوزوكي": "Suzuki",
  "suzuki": "Suzuki",
  "honda": "Honda",
  "ميتسوبيشي": "Mitsubishi",
  "mitsubishi": "Mitsubishi",
  "mitsubichi": "Mitsubishi",
  "volvo": "Volvo",
  "jeep": "Jeep",
  "جيب": "Jeep",
  "chevrolet": "Chevrolet",
  "chevy": "Chevrolet",
  "lexus": "Lexus",
  "لكزس": "Lexus",
  "infiniti": "Infiniti",
  "alfa romeo": "Alfa Romeo",
  "alfa": "Alfa Romeo",
  "porsche": "Porsche",
  "بورش": "Porsche",
  "tesla": "Tesla",
  "land rover": "Land Rover",
  "landrover": "Land Rover",
  "range rover": "Range Rover",
  "jaguar": "Jaguar",
  "subaru": "Subaru",
  "smart": "Smart",
  "polestar": "Polestar",
  "dodge": "Dodge",
  "chrysler": "Chrysler",
  "bentley": "Bentley",
  "lamborghini": "Lamborghini",
  "ferrari": "Ferrari",
  "mclaren": "McLaren",
  "maserati": "Maserati",
  "aston martin": "Aston Martin",
  "rolls royce": "Rolls-Royce",
  "rolls": "Rolls-Royce",
  "gmc": "GMC",
  "cadillac": "Cadillac",
  "buick": "Buick",
  "acura": "Acura",
  "byd": "BYD",
  "changan": "Changan",
  "chery": "Chery",
  "haval": "Haval",
  "gac": "GAC",
  "baic": "BAIC",
  "geely": "Geely",
  "dfsk": "DFSK",
  "jac": "JAC",
  "omoda": "Omoda",
  "jaecoo": "Jaecoo",
  "exeed": "EXEED",
  "xpeng": "XPENG",
  "dongfeng": "Dongfeng",
  "isuzu": "Isuzu",
  "mahindra": "Mahindra",
  "tata": "Tata",
  "lada": "Lada",
  "great wall": "Great Wall",
};

// ---------------------------------------------------------------------------
// Villes (francais + darija) : alias -> ville canonique
// ---------------------------------------------------------------------------

const CITY_NAMES: Record<string, string[]> = {
  "Casablanca": ["casablanca", "casa", "الدار البيضاء", "البيضاء", "كازا", "كازابلانكا", "da7let beida", "l7ay beida"],
  "Rabat": ["rabat", "الرباط", "rbat"],
  "Marrakech": ["marrakech", "مراكش", "mchicha", "amrcouch"],
  "Fès": ["fes", "فاس", "fass"],
  "Tanger": ["tanger", "طنجة", "tnja"],
  "Agadir": ["agadir", "اكادير", "أكادير", "agadir"],
  "Meknès": ["meknes", "مكناس", "mknas"],
  "Oujda": ["oujda", "وجدة", "wjd"],
  "Tétouan": ["tetouan", "تطوان", "ttwan"],
  "Nador": ["nador", "الناظور", "nador"],
  "El Jadida": ["el jadida", "الجديدة", "jadida", "ljadida"],
  "Kénitra": ["kenitra", "القنيطرة", "qnitra"],
  "Béni Mellal": ["beni mellal", "بني ملال", "bni mlal"],
  "Salé": ["سلا", "sela"],
  "Temara": ["temara", "تمارة", "tmar"],
  "Mohammedia": ["mohammedia", "المحمدية", "mhamdia"],
  "Safi": ["safi", "اسفي", "آسفي", "safi"],
  "Essaouira": ["essaouira", "الصويرة", "swira"],
  "Khouribga": ["khouribga", "خريبكة", "khribga"],
  "Settat": ["settat", "سطات", "sttat"],
  "Benslimane": ["benslimane", "بن سليمان", "bn sliman"],
  "Ouarzazate": ["ouarzazate", "ورزازات", "wzazt"],
  "Laâyoune": ["laayoune", "العيون", "layoun"],
  "Dakhla": ["dakhla", "الداخلة", "dxla"],
  "Taza": ["taza", "تازة", "tza"],
  "Al Hoceima": ["al hoceima", "الحسيمة", "l7sima"],
  "Sidi Kacem": ["sidi kacem", "سيدي قاسم", "sidi qasm"],
  "Sidi Slimane": ["sidi slimane", "سيدي سليمان", "sidi sliman"],
  "Errachidia": ["errachidia", "الرشيدية", "rshidia"],
  "Sefrou": ["sefrou", "صفرو", "sfrou"],
  "Taroudant": ["taroudant", "تارودانت", "trudant"],
  "Khémisset": ["khemisset", "خميسات", "xmisset"],
  "Guercif": ["guercif", "جرسيف", "grsif"],
  "Youssoufia": ["youssoufia", "اليوسفية", "yusufia"],
  "Ben Guerir": ["ben guerir", "بنجرير", "bn jirir"],
  "Berkane": ["berkane", "بوركان", "barkan"],
  "Fkih Ben Salah": ["fkih ben salah", "الفقيه بن صالح", "fqih bn sla7"],
  "Sidi Bennour": ["sidi bennour", "سيدي بنور", "sidi bnur"],
  "Larache": ["larache", "العرائش", "larech"],
  "Azemmour": ["azemmour", "ازمور", "zmmur"],
};

// ---------------------------------------------------------------------------
// Modeles (canonique -> alias de saisie)
// ---------------------------------------------------------------------------

const MODELS: Record<string, string[]> = {
  // Dacia
  "Duster": ["duster", "داستر"],
  "Sandero": ["sandero", "stepway"],
  "Logan": ["logan"],
  "Jogger": ["jogger"],
  "Spring": ["spring"],
  "Dokker": ["dokker"],
  "Lodgy": ["lodgy"],
  // Renault
  "Clio": ["clio", "كلارو"],
  "Megane": ["megane", "meganne", "megan"],
  "Captur": ["captur"],
  "Kadjar": ["kadjar"],
  "Arkana": ["arkana"],
  "Koleos": ["koleos"],
  "Kangoo": ["kangoo"],
  "Trafic": ["trafic"],
  "Twingo": ["twingo"],
  "Symbol": ["symbol"],
  "Talisman": ["talisman"],
  "Scenic": ["scenic"],
  "Espace": ["espace"],
  "Zoe": ["zoe"],
  "Kardian": ["kardian"],
  "Express": ["express"],
  // Peugeot
  "208": ["208"],
  "308": ["308"],
  "2008": ["2008"],
  "3008": ["3008"],
  "5008": ["5008"],
  "508": ["508"],
  "301": ["301"],
  "206": ["206"],
  "207": ["207"],
  "407": ["407"],
  "406": ["406"],
  "107": ["107"],
  "108": ["108"],
  "Partner": ["partner"],
  "Rifter": ["rifter"],
  // Toyota
  "Yaris": ["yaris"],
  "Yaris Cross": ["yaris cross"],
  "Corolla": ["corolla"],
  "Corolla Cross": ["corolla cross"],
  "RAV4": ["rav4"],
  "C-HR": ["c-hr", "chr"],
  "Land Cruiser": ["land cruiser", "landcruiser", "prado"],
  "Prado": ["prado"],
  "Hilux": ["hilux"],
  "Fortuner": ["fortuner"],
  "Highlander": ["highlander"],
  "Aygo": ["aygo"],
  "Auris": ["auris"],
  "Camry": ["camry"],
  // Hyundai
  "Tucson": ["tucson"],
  "Santa Fe": ["santa fe", "sante fe"],
  "Kona": ["kona"],
  "i10": ["i10"],
  "i20": ["i20"],
  "Elantra": ["elantra"],
  "Accent": ["accent"],
  "Creta": ["creta"],
  "Getz": ["getz"],
  "Sonata": ["sonata"],
  "Palisade": ["palisade"],
  "Venue": ["venue"],
  "Bayon": ["bayon"],
  // Kia
  "Picanto": ["picanto"],
  "Rio": ["rio"],
  "Sportage": ["sportage"],
  "Sorento": ["sorento"],
  "Stonic": ["stonic"],
  "Soul": ["soul"],
  "Carnival": ["carnival"],
  "Ceed": ["ceed", "cee'd"],
  "Cerato": ["cerato"],
  "Niro": ["niro"],
  "Seltos": ["seltos"],
  "Telluride": ["telluride"],
  // Volkswagen
  "Golf": ["golf"],
  "Polo": ["polo"],
  "Passat": ["passat"],
  "Tiguan": ["tiguan"],
  "T-Roc": ["t-roc", "troc"],
  "Jetta": ["jetta"],
  "Touareg": ["touareg"],
  "Touran": ["touran"],
  "Sharan": ["sharan"],
  "Caddy": ["caddy"],
  "Transporter": ["transporter"],
  "Coccinelle": ["coccinelle", "beetle", "bug"],
  // BMW
  "Série 1": ["serie 1", "serie1"],
  "Série 3": ["serie 3", "serie3", "320i", "330i"],
  "Série 5": ["serie 5", "serie5", "520i", "530i"],
  "Série 7": ["serie 7", "serie7"],
  "X1": ["x1"],
  "X2": ["x2"],
  "X3": ["x3"],
  "X4": ["x4"],
  "X5": ["x5"],
  "X6": ["x6"],
  "X7": ["x7"],
  // Mercedes
  "Classe A": ["classe a", "classea"],
  "Classe B": ["classe b", "classeb"],
  "Classe C": ["classe c", "classec", "c 200", "c200"],
  "Classe E": ["classe e", "classee"],
  "Classe S": ["classe s", "classes"],
  "GLC": ["glc"],
  "GLE": ["gle"],
  "GLA": ["gla"],
  "GLB": ["glb"],
  "GLS": ["gls"],
  "Classe G": ["classe g", "classeg", "g class", "gclass"],
  "CLA": ["cla"],
  "Vito": ["vito"],
  "Sprinter": ["sprinter"],
  // Audi
  "A3": ["a3"],
  "A4": ["a4"],
  "A5": ["a5"],
  "A6": ["a6"],
  "A8": ["a8"],
  "Q2": ["q2"],
  "Q3": ["q3"],
  "Q5": ["q5"],
  "Q7": ["q7"],
  "Q8": ["q8"],
  "TT": ["tt"],
  "e-tron": ["e-tron", "etron", "e tron"],
  // Ford
  "Fiesta": ["fiesta"],
  "Focus": ["focus"],
  "Kuga": ["kuga"],
  "Puma": ["puma"],
  "Ranger": ["ranger"],
  "Mustang": ["mustang"],
  "Mondeo": ["mondeo"],
  "EcoSport": ["ecosport"],
  "Explorer": ["explorer"],
  "Escape": ["escape"],
  // Nissan
  "Qashqai": ["qashqai", "kashkai", "كشكاي"],
  "Juke": ["juke"],
  "X-Trail": ["x-trail", "xtrail", "x trail"],
  "Micra": ["micra"],
  "Patrol": ["patrol"],
  "Pathfinder": ["pathfinder"],
  "Navara": ["navara"],
  "Sunny": ["sunny"],
  "Sentra": ["sentra"],
  "Murano": ["murano"],
  "Kicks": ["kicks"],
  // Opel
  "Corsa": ["corsa"],
  "Astra": ["astra"],
  "Mokka": ["mokka"],
  "Grandland": ["grandland"],
  "Insignia": ["insignia"],
  "Crossland": ["crossland"],
  "Zafira": ["zafira"],
  // Citroën
  "C1": ["c1"],
  "C3": ["c3"],
  "C4": ["c4"],
  "C4 Cactus": ["cactus"],
  "C5": ["c5"],
  "C5 Aircross": ["c5 aircross"],
  "C3 Aircross": ["c3 aircross"],
  "Picasso": ["picasso"],
  "Berlingo": ["berlingo"],
  "Jumpy": ["jumpy"],
  "Elysée": ["elysee"],
  "DS3": ["ds3"],
  "DS4": ["ds4"],
  "DS7": ["ds7"],
  // Škoda
  "Octavia": ["octavia"],
  "Fabia": ["fabia"],
  "Superb": ["superb"],
  "Kamiq": ["kamiq"],
  "Karoq": ["karoq"],
  "Kodiaq": ["kodiaq"],
  "Rapid": ["rapid"],
  "Enyaq": ["enyaq"],
  // Seat
  "Ibiza": ["ibiza"],
  "Leon": ["leon"],
  "Arona": ["arona"],
  "Ateca": ["ateca"],
  "Alhambra": ["alhambra"],
  "Toledo": ["toledo"],
  // Mazda
  "Mazda 2": ["mazda 2", "mazda2"],
  "Mazda 3": ["mazda 3", "mazda3"],
  "Mazda 6": ["mazda 6", "mazda6"],
  "CX-3": ["cx-3", "cx3", "cx 3"],
  "CX-5": ["cx-5", "cx5", "cx 5"],
  "CX-30": ["cx-30", "cx30", "cx 30"],
  "MX-5": ["mx-5", "mx5"],
  // Suzuki
  "Swift": ["swift"],
  "Vitara": ["vitara"],
  "S-Cross": ["s-cross", "scross", "s cross"],
  "Jimny": ["jimny"],
  "Baleno": ["baleno"],
  "Alto": ["alto"],
  "Ignis": ["ignis"],
  "Ertiga": ["ertiga"],
  // Honda
  "Civic": ["civic", "سيفيك"],
  "Accord": ["accord"],
  "CR-V": ["cr-v", "crv", "cr v"],
  "HR-V": ["hr-v", "hrv", "hr v"],
  "Jazz": ["jazz"],
  "City": ["city"],
  // Mitsubishi
  "Lancer": ["lancer"],
  "Outlander": ["outlander"],
  "Pajero": ["pajero"],
  "ASX": ["asx"],
  "Eclipse Cross": ["eclipse"],
  "Triton": ["triton"],
  "L200": ["l200"],
  "Montero": ["montero"],
  // Volvo
  "XC40": ["xc40"],
  "XC60": ["xc60"],
  "XC90": ["xc90"],
  "S60": ["s60"],
  "S90": ["s90"],
  // Jeep
  "Cherokee": ["cherokee"],
  "Grand Cherokee": ["grand cherokee"],
  "Wrangler": ["wrangler"],
  "Compass": ["compass"],
  "Renegade": ["renegade"],
  "Gladiator": ["gladiator"],
  "Liberty": ["liberty"],
  // Fiat
  "500": ["500"],
  "Panda": ["panda"],
  "Punto": ["punto"],
  "Tipo": ["tipo"],
  "Doblo": ["doblo"],
  "Ducato": ["ducato"],
  // Land Rover / Range Rover
  "Defender": ["defender"],
  "Range Rover": ["range rover"],
  "Discovery": ["discovery"],
  "Evoque": ["evoque"],
  // Chevrolet
  "Cruze": ["cruze"],
  "Malibu": ["malibu"],
  "Spark": ["spark"],
  "Aveo": ["aveo"],
  "Tahoe": ["tahoe"],
  "Camaro": ["camaro"],
  // Lexus
  "RX": ["rx"],
  "NX": ["nx"],
  "LX": ["lx"],
  "UX": ["ux"],
  // BYD
  "Seal": ["seal"],
  "Dolphin": ["dolphin"],
  "Atto 3": ["atto 3", "atto3"],
  "Han": ["han"],
  "Tang": ["tang"],
  "Song": ["song"],
  // MG
  "ZS": ["zs ev", "zsev", "zs"],
  "MG5": ["mg5"],
  "MG3": ["mg3"],
  "HS": ["hs"],
  "Marvel": ["marvel"],
};

const INTENT_KEYWORDS: Record<string, string[]> = {
  achat: [
    "acheter", "achete", "achetons", "acheteur", "achat",
    "je veux acheter", "je souhaite acheter", "j'aimerais acheter", "je veux prendre",
    "bghit nchri", "bghit nchri", "nchri", "ghadi nchri", "bghit nechri", "bghit nechri",
    "buy", "want to buy", "looking for", "interested in",
    "nchri tomobil", "nchri tomobila", "tomobil", "tomobila", "toumobil", "tiomobil", "tiamobil", "tyomobil",
    "عندني", "بغيت نشري",
  ],
  familial: ["famille", "familial", "familiale", "enfant", "enfants", "bébé", "bebe", "pratique", "7aml", "عائلة", "اولاد", "دراري", "صغار", "عائلي"],
  sportif: ["sport", "sportif", "sportive", "puissant", "puissance", "vitesse", "performance", "sari3", "riyadi", "riyadia", "ryadi", "سريع", "قوي", "رياضي", "رياضية"],
  economique: ["économique", "economique", "petit budget", "abordable", "pas cher", "moins cher", "pas trop cher", "budget serré", "رخيص", "رخص", "اقتصادي"],
  confort: ["confort", "confortable", "luxueux", "luxe", "premium", "haut de gamme", "مرتاح", "فخم", "راحة", "هادئ"],
  ville: ["ville", "urbain", "urbaine", "parking", "stationnement", "مدينة"],
  route: ["autoroute", "route", "longue distance", "voyage", "سفر", "طريق", "طويلة"],
  tout_terrain: ["tout-terrain", "tout terrain", "piste", "chemin", "offroad", "boue", "وعر"],
  mixte: ["mixte", "usage mixte", "ville et route", "ville et autoroute", "moitie ville", "moitié ville", "مختلط", "متعدد"],
};

// ---------------------------------------------------------------------------
// Détection « usage familial » tolérante aux fautes de frappe et à l'arabizi.
// Couvre : famille/familial/famillial/fammille, familya, 3a2ila / 3aila / 3a7la,
// aaila, et l'arabe (عائلة، عائلي، عائلية، اولاد، عائله).
// ---------------------------------------------------------------------------

const FAMILY_STEMS: RegExp[] = [
  /(?:^|[^a-z])famil/i,       // famille, familial, familiale, famillial(le)
  /(?:^|[^a-z])famm/i,        // fammile / fammill (fautes de frappe)
  /(?:^|[^a-z])familya/i,     // familya
  /(?:^|[^a-z])family/i,      // family
  /(?:^|[^a-z])famel/i,       // famella / famile
  /(?:^|[^a-z])3a2?[iy]l/i,   // 3a2il, 3a2la, 3ail, 3ayl, 3ayla
  /(?:^|[^a-z])3a7l/i,        // 3a7la
  /(?:^|[^a-z])ea2[iy]l/i,    // ea2ila
  /(?:^|[^a-z])a[yi]l/i,      // ayl / aila (عيلة en arabizi)
];

function hasFamilyIntent(text: string): boolean {
  const n = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  for (const re of FAMILY_STEMS) {
    if (re.test(n)) return true;
  }
  return /عا[يئ]ل[تةه]?|اولاد|دراري|صغار|الاولاد/i.test(n);
}

// ---------------------------------------------------------------------------
// Normalisation
// ---------------------------------------------------------------------------

function normalizeText(text: string): string {
  const arabicDigits: Record<string, string> = {
    "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
    "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4", "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9",
  };
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (d) => arabicDigits[d])
    .replace(/[^\w\s\d\u0600-\u06FF\u0400-\u04FF]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Translitération Arabizi → Arabe : convertit les chiffres/digraphes
// Arabizi en leurs équivalents arabes pour enrichir le lookup.
// Ex: "mazot" → "mazot" (inchangé, déjà dans dict), "3andi" → "عandi"
// Sert de couche de secours si un terme n'est pas dans le dict Arabizi.
function transliterateArabizi(text: string): string {
  let result = text;
  // Chiffres arabizi → lettres arabes (dans l'ordre, digraphes avant single)
  const map: [RegExp, string][] = [
    [/7[ba]/g, "حبا"],
    [/7t/g, "حت"],
    [/7m/g, "حم"],
    [/7y/g, "حي"],
    [/7a/g, "حا"],
    [/7/g, "ح"],
    [/3in/g, "عين"],
    [/3an/g, "عان"],
    [/3a/g, "ع"],
    [/3i/g, "عي"],
    [/3/g, "ع"],
    [/9a/g, "قا"],
    [/9i/g, "قي"],
    [/9/g, "ق"],
    [/2/g, "ء"],
    [/8/g, "غ"],
    [/kh/g, "خ"],
    [/gh/g, "غ"],
    [/sh/g, "ش"],
    [/ch/g, "ش"],
    [/6/g, "ط"],
    [/5/g, "خ"],
  ];
  for (const [pattern, replacement] of map) {
    result = result.replace(pattern, replacement);
  }
  return result;
}

function hasKeyword(text: string, key: string): boolean {
  if (key.includes(" ")) return text.includes(key);
  return new RegExp(`(^|[^a-z0-9])${key}([^a-z0-9]|$)`).test(text);
}

function normalizeAlias(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, " ")
    .trim();
}

function startsWithPhrase(text: string, phrases: string[]): boolean {
  const t = text.trim();
  return phrases.some((p) => t === p || t.startsWith(`${p} `));
}

// ---------------------------------------------------------------------------
// Budget
// ---------------------------------------------------------------------------

function expandMoneyUnits(text: string): string {
  const clean = (n: string) => n.replace(/\s/g, "");
  return text
    .replace(/(\d[\d\s]*\d?)\s*millions?\b/g, (_, n) => `${clean(n)}000000`)
    .replace(/(\d[\d\s]*\d?)\s*mille\b/g, (_, n) => `${clean(n)}000`)
    .replace(/(\d[\d\s]*\d?)\s*مليون/g, (_, n) => `${clean(n)}000000`)
    .replace(/(\d[\d\s]*\d?)\s*(?:الف|الاف)/g, (_, n) => `${clean(n)}000`)
    .replace(/(\d[\d\s]*\d?)\s*k\b/gi, (_, n) => `${clean(n)}000`);
}

function extractBudget(text: string): { min: number | null; max: number | null; tolerance: number } {
  let min: number | null = null;
  let max: number | null = null;
  let tolerance = 0.15;
  const t = expandMoneyUnits(text);

  const aroundMatch = t.match(/(?:autour\s+d[e']|environ|a peu pres|vers|تقريبا|حوالي|على ما يقارب)\s*(\d[\d\s]*\d)\s*(?:dh|درهم)?/i);
  if (aroundMatch) {
    const val = parseInt(aroundMatch[1].replace(/\s/g, ""));
    if (val >= 10000 && val <= 5000000) {
      max = Math.round(val * 1.2);
      min = Math.round(val * 0.8);
      tolerance = 0.2;
    }
  }

  if (min === null) {
    const rangeMatch = t.match(/(?:entre|بين)\s+(\d[\d\s]*\d)\s*(?:et|a|à|و)\s+(\d[\d\s]*\d)\s*(?:dh|درهم)?/i);
    if (rangeMatch) {
      const v1 = parseInt(rangeMatch[1].replace(/\s/g, ""));
      const v2 = parseInt(rangeMatch[2].replace(/\s/g, ""));
      if (v1 >= 10000 && v2 >= 10000) { min = Math.min(v1, v2); max = Math.max(v1, v2); }
    }
  }

  if (min === null) {
    const underMatch = t.match(/(?:sous|moins de|max|maximum|plafond|اقل من|اقل|تحت|اقصى)\s+(\d[\d\s]*\d)\s*(?:dh|درهم)?/i);
    if (underMatch) {
      const val = parseInt(underMatch[1].replace(/\s/g, ""));
      if (val >= 10000 && val <= 5000000) max = val;
    }
  }

  if (min === null) {
    const aboveMatch = t.match(/(?:plus de|au-dessus de|min|minimum|a partir de|a partir|اكثر من|اكثر|فوق|اعلى من|الاكثر)\s+(\d[\d\s]*\d)\s*(?:dh|درهم)?/i);
    if (aboveMatch) {
      const val = parseInt(aboveMatch[1].replace(/\s/g, ""));
      if (val >= 10000 && val <= 5000000) min = val;
    }
  }

  if (min === null && max === null) {
    const budgetWordMatch = t.match(/(?:budget|ميزانية|عندي|خاصني|بغيت)\s+(\d[\d\s]*\d)/i);
    if (budgetWordMatch) {
      const val = parseInt(budgetWordMatch[1].replace(/\s/g, ""));
      if (val >= 10000 && val <= 5000000) {
        max = Math.round(val * 1.15);
        min = Math.round(val * 0.85);
      }
    }
  }

  // Darija patterns
  if (min === null && max === null) {
    const darMatch = t.match(/(?:ف|على|ب)\s*(\d[\d\s]*\d)\s*(?:درهم|دهم|dh)?/i);
    if (darMatch) {
      const val = parseInt(darMatch[1].replace(/\s/g, ""));
      if (val >= 10000 && val <= 5000000) {
        max = Math.round(val * 1.15);
        min = Math.round(val * 0.85);
        tolerance = 0.15;
      }
    }
  }

  if (min === null && max === null) {
    const budgetMatch = t.match(/(\d[\d\s]*\d)\s*(?:dh|mad|درهم|دهم)/i);
    if (budgetMatch) {
      const val = parseInt(budgetMatch[1].replace(/\s/g, ""));
      if (val >= 10000 && val <= 5000000) {
        max = Math.round(val * 1.15);
        min = Math.round(val * 0.85);
        tolerance = 0.15;
      }
    }
  }

  // Nombre seul (ex. "200000", "200 000") : considéré comme un budget en DH,
  // sauf s'il s'agit d'une année (20xx) ou d'une petite valeur (modèle, km).
  if (min === null && max === null) {
    const bareMatch = t.match(/(\d[\d\s]*\d)/);
    if (bareMatch) {
      const val = parseInt(bareMatch[1].replace(/\s/g, ""));
      if (val >= 10000 && val <= 9000000 && !(val >= 2000 && val <= 2026)) {
        max = Math.round(val * 1.15);
        min = Math.round(val * 0.85);
        tolerance = 0.15;
      }
    }
  }

  return { min, max, tolerance };
}

function extractYear(text: string, ignored?: string[]): { min: number | null; max: number | null } {
  let min: number | null = null;
  let max: number | null = null;

  if (ignored && ignored.length) {
    for (const token of ignored) {
      text = text.split(token).join(" ");
    }
  }

  const sinceMatch = text.match(/(?:depuis|a partir de|apres|post|من|بعد)\s*(\d{4})/i);
  if (sinceMatch) {
    const year = parseInt(sinceMatch[1]);
    if (year >= 2000 && year <= 2026) min = year;
  }

  const beforeMatch = text.match(/(?:avant|jusqua|قبل)\s*(\d{4})/i);
  if (beforeMatch) {
    const year = parseInt(beforeMatch[1]);
    if (year >= 2000 && year <= 2026) max = year;
  }

  if (min === null && max === null) {
    const yearMatch = text.match(/(?<!\d)(20[0-2]\d)(?!\d)/g);
    if (yearMatch) {
      const years = yearMatch.map(Number).filter((y) => y >= 2000 && y <= 2026);
      if (years.length === 1) { min = years[0]; max = years[0] + 1; }
      else if (years.length >= 2) { min = Math.min(...years); max = Math.max(...years); }
    }
  }

  return { min, max };
}

function extractKmMax(text: string): number | null {
  const kmMatch = text.match(/(?:moins de|sous|max|maximum|تحت|اقل|اقل من|اقصى)\s*(\d[\d\s]*)\s*(?:km|كلم|كيلومتر)/i);
  if (kmMatch) {
    const val = parseInt(kmMatch[1].replace(/\s/g, ""));
    if (val > 0 && val <= 500000) return val;
  }
  const kmExact = text.match(/(\d[\d\s]*)\s*(?:km|كلم|كيلومتر)/i);
  if (kmExact) {
    const val = parseInt(kmExact[1].replace(/\s/g, ""));
    if (val > 0 && val <= 500000) return val;
  }
  return null;
}

// ---------------------------------------------------------------------------
// Tables pre-triees (plus specifique d'abord)
// ---------------------------------------------------------------------------

const BRAND_ENTRIES = Object.entries(BRAND_NAMES).sort((a, b) => b[0].length - a[0].length);
const CITY_ENTRIES = Object.entries(CITY_NAMES)
  .flatMap(([city, aliases]) => aliases.map((a) => [a, city] as [string, string]))
  .sort((a, b) => b[0].length - a[0].length);
const MODEL_ENTRIES = Object.entries(MODELS)
  .flatMap(([model, aliases]) => aliases.map((a) => [normalizeAlias(a), model] as [string, string]))
  .sort((a, b) => b[0].length - a[0].length);

// ---------------------------------------------------------------------------
// Négations / exclusions (« pas de diesel », « enlève les BMW », « bla les X »)
// ---------------------------------------------------------------------------

const NEGATION_WORDS = new Set([
  "pas", "sans", "enleve", "enlever", "enlevec", "retire", "retirer", "retirez",
  "supprime", "supprimer", "supprimez", "exclure", "exclus", "exclu", "sauf", "hors", "ni",
  "bala", "bla", "bila", "mbatla", "batal",
  "بلا", "بلاصا", "بدون", "باللا",
]);

const NEG_KEYWORDS = ["ما", "tkonch", "tkounch", "tkoun", "تكونش", "تكون", "ماكاينش", "ماكاين"];

const NEGATION_FILLERS = new Set(["de", "d", "des", "la", "le", "les", "du", "au", "aux", "waed"]);

const MULTI_BRAND_TOKENS = new Map<string, string>();
for (const [alias, canon] of BRAND_ENTRIES) {
  if (alias.includes(" ")) MULTI_BRAND_TOKENS.set(alias, canon);
}

const SINGLE_BRAND_TOKENS = new Map<string, string>();
for (const [alias, canon] of BRAND_ENTRIES) {
  if (!alias.includes(" ") && !/[\u0600-\u06FF]/.test(alias)) SINGLE_BRAND_TOKENS.set(alias, canon);
}
// Marques arabes en un seul token-clé (compare l'indexOf directement, pas le token)
for (const [alias, canon] of BRAND_ENTRIES) {
  if (!alias.includes(" ")) SINGLE_BRAND_TOKENS.set(alias, canon);
}

const SINGLE_FUEL_TOKENS = new Map<string, string>();
for (const [key, value] of Object.entries(FUELS)) {
  if (!key.includes(" ")) SINGLE_FUEL_TOKENS.set(key, value);
}

const SINGLE_TRANS_TOKENS = new Map<string, string>();
for (const [key, value] of Object.entries(TRANSMISSIONS)) {
  if (!key.includes(" ")) SINGLE_TRANS_TOKENS.set(key, value);
}

interface ExtractedExclusions {
  /** Texte sans les suites de négation reconnues (extraction positive uniquement). */
  positive: string;
  arPositive: string;
  excludeBrands: string[];
  excludeFuels: string[];
  excludeTransmissions: string[];
}

/** Détecte les négations (« pas de diesel », « enlève les BMW »...) et purge le
 * texte positif du couple mot-négation + entité pour éviter un faux positif
 * (ex: « pas de diesel » ne doit PAS produire motorisation=Diesel). */
function extractExclusions(normalized: string, normalizedAr: string): ExtractedExclusions {
  const tokens = normalized.split(" ");
  const arTokens = normalizedAr.split(" ");
  const keep = tokens.map(() => true);
  const excludeBrands: string[] = [];
  const excludeFuels: string[] = [];
  const excludeTransmissions: string[] = [];

  const removeRange = (from: number, to: number) => {
    for (let k = from; k <= to && k < keep.length; k++) keep[k] = false;
  };

  let i = 0;
  while (i < arTokens.length) {
    const w = arTokens[i];
    let isNegation = NEGATION_WORDS.has(w);
    let skip = 0;
    if (w === "ما" && arTokens[i + 1] && NEG_KEYWORDS.includes(arTokens[i + 1])) {
      isNegation = true;
      skip = 1;
    } else if (NEG_KEYWORDS.includes(w)) {
      // « tkonch », « تكونش »... : pas assez discriminant seuls, on ignore.
      isNegation = false;
    }
    if (!isNegation) { i++; continue; }

    let j = i + 1 + skip;
    while (j < arTokens.length && (NEGATION_FILLERS.has(arTokens[j]) || arTokens[j] === "")) j++;

    if (j >= arTokens.length) { i++; continue; }

    // Marque multi-mots ("range rover", "بي ام")
    const pair = `${arTokens[j]}${arTokens[j + 1] ? " " + arTokens[j + 1] : ""}`;
    const multiBrand = MULTI_BRAND_TOKENS.get(pair);
    if (multiBrand) {
      excludeBrands.push(multiBrand);
      removeRange(i, j + 1);
      i = j + 2;
      continue;
    }

    const singleBrand = SINGLE_BRAND_TOKENS.get(arTokens[j]);
    if (singleBrand) {
      excludeBrands.push(singleBrand);
      removeRange(i, j);
      i = j + 1;
      continue;
    }

    const fuel = SINGLE_FUEL_TOKENS.get(arTokens[j]);
    if (fuel) {
      excludeFuels.push(fuel);
      removeRange(i, j);
      i = j + 1;
      continue;
    }

    const trans = SINGLE_TRANS_TOKENS.get(arTokens[j]);
    if (trans) {
      excludeTransmissions.push(trans);
      removeRange(i, j);
      i = j + 1;
      continue;
    }

    // Pas une entité connue : on ne retire rien (préserve « pas cher » etc.)
    i = j + 1;
  }

  return {
    positive: tokens.filter((_, k) => keep[k]).join(" "),
    arPositive: arTokens.filter((_, k) => keep[k]).join(" "),
    excludeBrands: [...new Set(excludeBrands)],
    excludeFuels: [...new Set(excludeFuels)],
    excludeTransmissions: [...new Set(excludeTransmissions)],
  };
}

/** Première marque trouvée (alias le plus spécifique d'abord). */
function findSingleBrand(text: string): string | null {
  for (const [alias, canonical] of BRAND_ENTRIES) {
    if (text.includes(alias)) return canonical;
  }
  return null;
}

/** Marques multiples séparées par « ou / ola / و / et ... » (« Toyota ou Hyundai »).
 * Un seul nom de marque ne remplit PAS `marques` (il reste dans `marque`). */
function extractBrands(normalized: string, positiveAr: string): { marque: string | null; marques: string[] } {
  const single = findSingleBrand(normalized);
  const joinerRe = /\s+(?:ou|ola|wala|walaw|or|\bet\b|\bva\b|او|و|ولا)\s+/g;
  const parts = normalized.split(joinerRe);
  const found: string[] = [];
  for (const part of parts) {
    const b = findSingleBrand(part + " ");
    if (b && !found.includes(b)) found.push(b);
  }
  if (found.length >= 2) {
    return { marque: found[0], marques: found };
  }
  if (single) return { marque: single, marques: [] };
  const arSingle = findSingleBrand(positiveAr);
  return arSingle ? { marque: arSingle, marques: [] } : { marque: null, marques: [] };
}

function extractSort(normalized: string): SortCriterion | null {
  const n = " " + normalized + " ";
  if (/(?:les|la)\s+moins\s+cher|(?:du|de)\s+moins\s+cher|moins\s+cher(?:s|e)?\b\s*$|prix\s+(?:croissant|ascendant)|trie\w*\s+par\s+prix|par\s+prix\s+(?:croissant|ascendant|le\s+moins\s+cher)/.test(n)) return "price_asc";
  if (/(?:les|la)\s+plus\s+cher|du\s+plus\s+cher|plus\s+cher(?:s|e)?\b\s*$|prix\s+(?:decroissant|descendant)|trie\w*\s+par\s+prix\s+descendant/.test(n)) return "price_desc";
  if (/plus\s+recent|les\s+plus\s+recent|la\s+plus\s+recent|derniere\s+annee|dernieres\s+annees|dernier\s+modele/.test(n)) return "year_desc";
  if (/les\s+meilleur|le\s+meilleur|la\s+meilleure|\btop\s|meilleures?\s+(?:ventes|marques?|voitures)|optimum/.test(n)) return "score";
  return null;
}

/** Numéros ordinaux (1e/2e/3e...) mentionnés par l'utilisateur (« la première et la troisième »). */
export function parseOrdinalIndices(text: string): number[] {
  const n = " " + normalizeText(text) + " ";
  const mapping: [RegExp, number][] = [
    [/(?:^|[^a-z0-9])premiers?|premieres?|1er|1ere|1ere|1re|la une|first/g, 1],
    [/(?:^|[^a-z0-9])2eme|2eme|2e|deux[ièe]me|second[es]?|la deux|deux/g, 2],
    [/(?:^|[^a-z0-9])3eme|3e|trois[ièe]me|trois|la trois/g, 3],
    [/(?:^|[^a-z0-9])4eme|4e|quatrieme|quatre|la quatre/g, 4],
    [/(?:^|[^a-z0-9])5eme|5e|cinquieme|cinq|la cinq/g, 5],
  ];
  const out: number[] = [];
  for (const [re, idx] of mapping) {
    re.lastIndex = 0;
    while (re.exec(n)) out.push(idx);
  }
  return [...new Set(out)].sort((a, b) => a - b);
}

/** Actions explicites que l'utilisateur demande sur les résultats affichés. */
export type ChatActionDetected =
  | { type: "favorite"; index: number | null }
  | { type: "unfavorite"; index: number | null }
  | { type: "compare"; indices: number[] | "first_two" };

export function detectAction(text: string): ChatActionDetected | null {
  const n = " " + normalizeText(text) + " ";
  const indices = parseOrdinalIndices(text);
  const firstIdx = indices[0] ?? null;

  // Comparaison sur les résultats affichés
  if (/(?:compare|comparer|comparaison)/.test(n)) {
    if (indices.length >= 2) return { type: "compare", indices };
    if (/avec la (?:premiere|deuxieme|troisieme|cette|celle)/.test(n) || indices.length === 1) {
      return { type: "compare", indices: indices.length ? [...indices, ...(indices.includes(1) ? [2] : [1])] : "first_two" };
    }
    if (/(?:laquelle|quelle)\s+est\s+(?:la|le)\s+(?:moins|plus)\s+cher|qui\s+(?:consomme|coute|est)\s+(?:le|la)?\s*moins/.test(n)) {
      return { type: "compare", indices: "first_two" };
    }
    return { type: "compare", indices: "first_two" };
  }

  const favWords =
    /(?:ajoute|ajouter|enregistr|sauvegard|mettre\s+(?:aux|dans|en)|liker|bookmark|favorite|nzid|zid|ضيف|زيد|حفظ|احفظ|سجل)/;
  const unfavWords =
    /(?:retire|enleve|enlever|supprime|supprimer|retirer|n7i|nhi|حيد|احذف|امسح)/;
  if (unfavWords.test(n) && /fav/.test(n)) return { type: "unfavorite", index: firstIdx };
  if (favWords.test(n) && /fav|liste\s+de\s+souhait|bookmark|liker/.test(n)) return { type: "favorite", index: firstIdx };

  return null;
}

export function parseQuery(query: string): SearchCriteria {
  let normalized = normalizeText(query);
  const normalizedAr = transliterateArabizi(normalized);

  const exclusions = extractExclusions(normalized, normalizedAr);
  const positive = exclusions.positive;
  const arPositive = exclusions.arPositive;
  normalized = positive;

  let carrosserie: string | null = null;
  for (const [key, value] of Object.entries(CARROSSERIES)) {
    if (positive.includes(key) || arPositive.includes(key)) { carrosserie = value; break; }
  }

  let motorisation: string | null = null;
  for (const [key, value] of Object.entries(FUELS)) {
    if (positive.includes(key) || arPositive.includes(key)) { motorisation = value; break; }
  }

  let transmission: string | null = null;
  for (const [key, value] of Object.entries(TRANSMISSIONS)) {
    if (hasKeyword(positive, key) || hasKeyword(arPositive, key)) { transmission = value; break; }
  }

  const { marque, marques } = extractBrands(positive, arPositive);

  let ville: string | null = null;
  for (const [alias, canonical] of CITY_ENTRIES) {
    if (positive.includes(alias) || arPositive.includes(alias)) { ville = canonical; break; }
  }

  let modele: string | null = null;
  for (const [alias, canonical] of MODEL_ENTRIES) {
    const matched = alias.includes(" ")
      ? positive.includes(alias) || arPositive.includes(alias)
      : hasKeyword(positive, alias) || hasKeyword(arPositive, alias);
    if (matched) { modele = canonical; break; }
  }

  const { min: budgetMin, max: budgetMax, tolerance: budgetTolerance } = extractBudget(positive);
  const numericModel = modele && /^\d+$/.test(modele) ? [modele] : [];
  const { min: anneeMin, max: anneeMax } = extractYear(positive, numericModel);
  const kmMax = extractKmMax(positive);
  const sort = extractSort(positive);

  const intent: string[] = [];
  for (const [key, keywords] of Object.entries(INTENT_KEYWORDS)) {
    for (const kw of keywords) {
      if (positive.includes(kw.toLowerCase()) || arPositive.includes(kw.toLowerCase())) { intent.push(key); break; }
    }
  }
  if (!intent.includes("familial") && hasFamilyIntent(positive)) {
    intent.push("familial");
  }

  return {
    carrosserie, motorisation, transmission, marque, modele,
    budgetMin, budgetMax, budgetTolerance,
    ville, anneeMin, anneeMax, kmMax, intent,
    marques,
    excludeBrands: exclusions.excludeBrands,
    excludeFuels: [...exclusions.excludeFuels, ...exclusions.excludeTransmissions],
    sort,
  };
}

/** Construit un texte de recherche canonique (entites normalisees). */
export function queryFromCriteria(c: SearchCriteria): string {
  const parts: string[] = [];
  if (c.marque) parts.push(c.marque);
  if (c.modele) parts.push(c.modele);
  if (c.carrosserie) parts.push(c.carrosserie);
  if (c.motorisation) parts.push(c.motorisation);
  if (c.transmission) parts.push(c.transmission);
  if (c.ville) parts.push(c.ville);
  return parts.join(" ").trim();
}

/** Détecte une salutation / formule de politesse en francais et darija. */
export function isGreeting(text: string): boolean {
  const n = normalizeText(text);
  return startsWithPhrase(n, ["bonjour", "bonsoir", "salut", "hello", "hi", "hey", "salam", "salamo", "السلام", "سلام"]) ||
    /bonjour|bonsoir|salut|hello|hi|hey|salam|صباح|مساء|السلام/.test(n);
}

export function isThanks(text: string): boolean {
  return /merci|choukran|chokran|chokra|shukran|thanks|thank|thx|شكرا|الله يخليك|بارك الله/.test(normalizeText(text));
}

export function isHelp(text: string): boolean {
  return /aide|help|comment|aidez|besoin|exemple|فهمني|كيفاش|عاونني/.test(normalizeText(text));
}

export function isSkip(text: string): boolean {
  return /passer|passe|skip|sauter|peu importe|n'importe|nimporte|aucune|aucun|je ne sais pas|jsp|لا فرق|غير مهم|اي شيء|ماشي مهم|خلاص|بلاها/.test(normalizeText(text));
}

export function isYes(text: string): boolean {
  return /oui|ouais|yes|yep|ok|dac|daccord|d'accord|bien sur|نعم|ايه|اوك|واه|يه/.test(normalizeText(text));
}

// ---------------------------------------------------------------------------
// Comparaisons / conseil : "mazot ola essence", "renault ou dacia", "شنو احسن"
// ---------------------------------------------------------------------------

export type ComparisonDimension =
  | "motorisation"
  | "marque"
  | "carrosserie"
  | "transmission"
  | "inventory";

export interface ComparisonOption {
  dimension: ComparisonDimension;
  value: string;
}

const COMPARISON_INTENT_RE =
  /\b(?:cho|chno|chnou|chnoa|chnowa|which|better|best|meilleur|meilleure|hsen|hsan|mzyan|mli7|mellih|comparer|compare|versus|vs)\b|(?:احسن|الاحسن|افضل|الافضل|خير|مزيان|المزيان)/i;

/** Retourne TOUTES les options de comparaison trouvées (et pas seulement la première). */
export function parseComparisonOptions(query: string): ComparisonOption[] {
  const normalized = normalizeText(query);
  const normalizedAr = transliterateArabizi(normalized);
  const out: ComparisonOption[] = [];
  const push = (dimension: ComparisonDimension, value: string) => {
    if (value && !out.some((o) => o.dimension === dimension && o.value === value)) {
      out.push({ dimension, value });
    }
  };
  for (const [key, value] of Object.entries(FUELS)) {
    if (normalized.includes(key) || normalizedAr.includes(key)) push("motorisation", value);
  }
  for (const [alias, canonical] of BRAND_ENTRIES) {
    if (normalized.includes(alias) || normalizedAr.includes(alias)) push("marque", canonical);
  }
  for (const [key, value] of Object.entries(CARROSSERIES)) {
    if (normalized.includes(key) || normalizedAr.includes(key)) push("carrosserie", value);
  }
  for (const [key, value] of Object.entries(TRANSMISSIONS)) {
    if (hasKeyword(normalized, key) || hasKeyword(normalizedAr, key)) push("transmission", value);
  }
  if (/neuf|neuve|nouveau|0\s?km|zero\s?km|جديد/.test(normalized)) push("inventory", "Neuf");
  if (/occasion|d'occasion|usag|seconde main|used|مستعمل/.test(normalized)) push("inventory", "Occasion");
  return out;
}

/** Vrai quand le message demande un conseil entre options ("lequel est mieux ? X ola Y"). */
export function isComparisonQuestion(query: string): boolean {
  const n = normalizeText(query);
  const options = parseComparisonOptions(query);
  const byDim = new Map<ComparisonDimension, number>();
  for (const o of options) byDim.set(o.dimension, (byDim.get(o.dimension) ?? 0) + 1);
  // Deux marques = recherche multi-marques (« Toyota ou Hyundai »), PAS une question.
  // Deux carburants/carrosseries sans intention = question d'avis (dimension non gérée en multi-choix).
  const hasTwoOfSameNonBrand = [...byDim.entries()].some(([dim, count]) => dim !== "marque" && count >= 2);
  // « Montre-moi les meilleures » n'est PAS une comparaison (aucune option citée).
  return (COMPARISON_INTENT_RE.test(n) && options.length > 0) || hasTwoOfSameNonBrand;
}
