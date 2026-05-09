export const LEGAL_CATEGORIES = {

  cyber_fraud: [
    "scam",
    "fraud",
    "phishing",
    "otp",
    "upi",
    "bank",
    "hacked",
    "fake link",
    "cyber",
    "online fraud",
    "telegram scam",
    "instagram hacked",
    "remote access",
    "anydesk",
    "teamviewer",
    "card fraud",
    "online harassment",
    "sextortion",
    "fake profile",
    "image abuse",
    "morphed photo",
    "cyberstalking"
  ],

  landlord: [
    "landlord",
    "tenant",
    "rent",
    "deposit",
    "eviction",
    "lease",
    "owner",
    "maintenance",
    "security deposit"
  ],

  workplace: [
    "salary",
    "termination",
    "company",
    "office",
    "boss",
    "harassment",
    "pf",
    "gratuity",
    "fnf",
    "full and final",
    "notice period",
    "job",
    "employee",
    "posh",
    "sexual harassment",
    "internal committee",
    "retaliation"
  ],

  student: [
    "college",
    "school",
    "hostel",
    "fees",
    "exam",
    "teacher",
    "university",
    "principal",
    "marksheet",
    "ragging"
  ],

  consumer: [
    "refund",
    "product",
    "amazon",
    "flipkart",
    "warranty",
    "replacement",
    "consumer",
    "delivery",
    "defective",
    "service",
    "invoice"
  ],

  police: [
    "police",
    "fir",
    "threat",
    "violence",
    "abuse",
    "assault",
    "stalking",
    "blackmail",
    "extortion",
    "complaint refused"
  ],

  relationship: [
    "marriage",
    "divorce",
    "husband",
    "wife",
    "domestic violence",
    "dowry",
    "maintenance",
    "child custody",
    "cruelty",
    "in-laws"
  ],

  property: [
    "land",
    "inheritance",
    "property dispute",
    "partition",
    "ownership",
    "sale deed",
    "mutation",
    "possession",
    "encroachment"
  ],

  cheque: [
    "cheque",
    "check bounce",
    "dishonour",
    "loan",
    "debt",
    "invoice unpaid",
    "payment default",
    "borrowed money"
  ],

  housing: [
    "builder",
    "rera",
    "flat",
    "apartment",
    "homebuyer",
    "possession delay",
    "allotment",
    "occupancy certificate"
  ],

  banking: [
    "banking",
    "loan",
    "credit card",
    "recovery agent",
    "cibil",
    "emi",
    "chargeback",
    "unauthorized transaction",
    "wrong debit"
  ],

  insurance: [
    "insurance",
    "claim rejected",
    "claim denial",
    "cashless",
    "mediclaim",
    "policy",
    "settlement",
    "surveyor",
    "tpa"
  ],

  accident: [
    "accident",
    "road accident",
    "hit and run",
    "bike accident",
    "car crash",
    "injury compensation",
    "maact",
    "motor claim"
  ],

  medical: [
    "medical negligence",
    "hospital",
    "doctor",
    "wrong treatment",
    "surgery",
    "medical records",
    "overbilling",
    "patient rights"
  ],

  defamation: [
    "defamation",
    "false allegation",
    "fake review",
    "reputation",
    "slander",
    "libel",
    "rumour",
    "public post"
  ],

  public_records: [
    "rti",
    "right to information",
    "public records",
    "file status",
    "pio",
    "information officer",
    "first appeal"
  ],

  public_service: [
    "government service",
    "certificate",
    "pension",
    "ration card",
    "municipal delay",
    "grievance",
    "license delay",
    "licence delay"
  ],

  senior: [
    "senior citizen",
    "elder abuse",
    "parents maintenance",
    "old age",
    "maintenance tribunal",
    "neglect"
  ],

  rights: [
    "caste",
    "sc st",
    "atrocity",
    "discrimination",
    "dalit",
    "tribal",
    "hate speech",
    "social boycott"
  ],

  traffic: [
    "traffic",
    "challan",
    "e challan",
    "license suspension",
    "licence suspension",
    "towing",
    "vehicle seized",
    "rto"
  ],

  passport: [
    "passport",
    "visa",
    "immigration",
    "police verification",
    "pcc",
    "regional passport office",
    "travel ban"
  ],

  contract: [
    "contract",
    "agreement breach",
    "freelancer",
    "client not paying",
    "vendor",
    "service agreement",
    "nda",
    "business dispute"
  ],

  criminal: [
    "arrest",
    "bail",
    "summons",
    "warrant",
    "criminal case",
    "questioning",
    "anticipatory bail",
    "custody"
  ],

  intellectual_property: [
    "copyright",
    "trademark",
    "brand name",
    "logo copied",
    "content theft",
    "plagiarism",
    "counterfeit",
    "passing off"
  ],

  tax: [
    "gst",
    "income tax",
    "tds",
    "tax notice",
    "scrutiny",
    "demand notice",
    "itr",
    "gstr",
    "show cause"
  ],

  civic: [
    "neighbour",
    "neighbor",
    "noise",
    "nuisance",
    "encroachment",
    "illegal construction",
    "society dispute",
    "parking"
  ],

  environment: [
    "pollution",
    "environment",
    "waste dumping",
    "tree cutting",
    "sewage",
    "industrial smoke",
    "noise pollution",
    "ngt"
  ],

  privacy: [
    "privacy",
    "data leak",
    "doxxing",
    "aadhaar",
    "pan card",
    "personal information",
    "private data"
  ]
};

export function detectIntent(message) {

  const text = message.toLowerCase().trim();

  // greetings

  if (/^(hi|hello|hey|yo|salam)\b/.test(text)) {
    return "greeting";
  }

  // thanks

  if (/(thanks|thank you)/.test(text)) {
    return "thanks";
  }

  // bye

  if (/(bye|goodbye)/.test(text)) {
    return "bye";
  }

  // category scoring

  let bestMatch = "general";

  let highestScore = 0;

  for (const category in LEGAL_CATEGORIES) {

    let score = 0;

    LEGAL_CATEGORIES[category].forEach(keyword => {

      if (text.includes(keyword)) {
        score++;
      }
    });

    if (score > highestScore) {

      highestScore = score;

      bestMatch = category;
    }
  }

  return bestMatch;
}
