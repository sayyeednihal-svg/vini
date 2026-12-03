export type UnitKey = "2bhk" | "3bhk";
export type PlanViewMode = "iso" | "2d";
export type SpecCategory = "all" | "structure" | "interiors" | "kitchen" | "security";

export interface RoomSpec {
  code: string;
  name: string;
  size: string;
  note: string;
}

export interface ResidencePlan {
  key: UnitKey;
  tabLabel: string;
  title: string;
  subtitle: string;
  area: string;
  facing: string;
  isoImage: string;
  highlights: string[];
  rooms: RoomSpec[];
}

export interface ProjectSpecification {
  id: string;
  category: Exclude<SpecCategory, "all">;
  badge: string;
  title: string;
  detail: string;
}

export interface LandmarkItem {
  id: string;
  name: string;
  category: string;
  distance: string;
  searchQuery: string;
}

export const ASSETS = {
  brandEmblem: "/assets/aistudio/img_brand_emblem_5e7d328f.png",
  exteriorHero: "/assets/aistudio/img_exterior_hero_09f081b2.jpg",
  sanctionPlan: "/assets/aistudio/img_sanction_plan_82813291.jpg",
  plan2bhkIso: "/assets/aistudio/img_plan_2bhk_iso_d4f123e4.jpg",
  plan3bhkIso: "/assets/aistudio/img_plan_3bhk_iso_e847e6f0.jpg",
  floorPlan2d: "/assets/aistudio/img_floor_plan_2d_7d46a58a.jpg",
  brochurePdf: "/assets/aistudio/Shree_Vinayak_Constructions_EB_30.4.25_59faeb5c.pdf",
} as const;

export const CONTACT = {
  whatsappNumber: "919119595277",
  phoneDisplay: "+91 9119 59 52 77",
  phoneHref: "tel:+919119595277",
  email: "info.svc.pune@shreevinayakconstructions.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Aranyeshwar+Mandir+Sahakar+Nagar+Pune",
  address:
    "S.No.82/1B, C.T.S. No. 2012, Plot No. 12, Opposite Aranyeshwar Mandir, Sahakar Nagar, Pune — 411009",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const PROJECT_METRICS = [
  { value: "7", label: "Residential Storeys" },
  { value: "14", label: "Boutique Residences" },
  { value: "15+", label: "Puzzle Car & Scooter Bays" },
  { value: "519.58", label: "Sq.M. Corner Plot" },
] as const;

export const PROJECT_CREDITS = [
  {
    role: "Developer",
    name: "Vikas Deshmukh",
    org: "Shree Vinayak Constructions",
  },
  {
    role: "Design Architects",
    name: "Ar. Vivek Dixit",
    org: "Designers & Planners, Pune",
  },
  {
    role: "RCC Structural Design",
    name: "G.A. Bhilare",
    org: "Structural Consultants",
  },
] as const;

export const BUILDER_PROFILE = {
  name: "Vikas Deshmukh",
  title: "Founder · Shree Vinayak Constructions",
  intro:
    "With an active footprint across Pune and Mumbai, Vikas leads boutique residential developments focused on structural longevity, refined material finishes, and neighbourhood-first planning.",
  stats: [
    { value: "10+", label: "Years Experience" },
    { value: "7+", label: "Projects Completed" },
    { value: "2", label: "Cities · Pune & Mumbai" },
  ],
  cities: [
    { city: "Pune", corridor: "Sahakar Nagar · Kothrud corridor" },
    { city: "Mumbai", corridor: "Bandra & western suburbs" },
  ],
  upcoming: [
    {
      tag: "Upcoming · Pune",
      title: "Nal Stop · Kothrud",
      description:
        "Next residential development near the Nal Stop–Kothrud belt, designed for low-density urban living in west Pune.",
    },
    {
      tag: "Upcoming · Mumbai",
      title: "Bandra, Mumbai",
      description:
        "Upcoming boutique residential project in Bandra, extending Shree Vinayak Constructions’ footprint into Mumbai’s premier neighbourhood.",
    },
  ],
} as const;

export const RESIDENCE_PLANS: Record<UnitKey, ResidencePlan> = {
  "2bhk": {
    key: "2bhk",
    tabLabel: "2 BHK Signature",
    title: "2 BHK Signature Residence",
    subtitle: "Flats 101 · 201 · 301 · 401 · 501 · 601 · 701",
    area: "991.15 sq.ft. carpet",
    facing: "East-West Cross-Ventilated Layout with Glass-Railed Terrace",
    isoImage: ASSETS.plan2bhkIso,
    highlights: [
      "Only 2 residences per floor for complete acoustic and visual privacy",
      "Zero-wastage corridor planning with 800×800 matt vitrified tiles",
      "8-to-10 person passenger elevator right outside your foyer",
    ],
    rooms: [
      {
        code: "A",
        name: "Living Room",
        size: "13'0\" × 15'3\"",
        note: "Expansive living lounge opening onto private terrace",
      },
      {
        code: "B",
        name: "Terrace Balcony",
        size: "13'0\" × 4'5\"",
        note: "Toughened glass railing with outdoor seating width",
      },
      {
        code: "C",
        name: "Kitchen & Dining",
        size: "9'6\" × 16'1\"",
        note: "Granite platform with integrated 4-seat dining bay",
      },
      {
        code: "D",
        name: "Dry Balcony",
        size: "Utility Bay",
        note: "Granite utility counter & washing machine point",
      },
      {
        code: "E",
        name: "WC / Bath (×2)",
        size: "Dual Baths",
        note: "Full-width granite frames & Jaquar Opal S.S. fittings",
      },
      {
        code: "F",
        name: "Kids Bedroom",
        size: "13'0\" × 14'3\"",
        note: "Corner window ventilation with dedicated wardrobe niche",
      },
      {
        code: "G",
        name: "Master Bedroom",
        size: "13'0\" × 16'5\"",
        note: "Generous master suite with attached en-suite bath",
      },
    ],
  },
  "3bhk": {
    key: "3bhk",
    tabLabel: "3 BHK Grand",
    title: "3 BHK Grand Residence",
    subtitle: "Flats 102 · 202 · 302 · 402 · 502 · 602 · 702",
    area: "1,445.60 sq.ft. carpet",
    facing: "Dual-Master Corner Suite with 18'10\" Grand Terrace",
    isoImage: ASSETS.plan3bhkIso,
    highlights: [
      "Dual Master Bedrooms with dedicated en-suite bathrooms",
      "18'10\" wide living & terrace frontage overlooking Sahakar Nagar",
      "Includes dedicated puzzle car & scooter parking bays",
    ],
    rooms: [
      {
        code: "A",
        name: "Grand Living Room",
        size: "18'10\" × 15'3\"",
        note: "Palatial entertaining zone with wide terrace frontage",
      },
      {
        code: "B",
        name: "Panoramic Terrace",
        size: "18'10\" × 4'5\"",
        note: "Full-span architectural glass railing balcony",
      },
      {
        code: "C",
        name: "Kitchen & Dining",
        size: "10'4\" × 21'8\"",
        note: "6-seater formal dining + granite chef's kitchen",
      },
      {
        code: "D",
        name: "Dry Balcony",
        size: "Utility Bay",
        note: "Dedicated service balcony with granite counter",
      },
      {
        code: "E",
        name: "WC / Bath (×3)",
        size: "Three Baths",
        note: "Three designer baths with Jaquar Opal S.S. range",
      },
      {
        code: "F",
        name: "Kids Bedroom",
        size: "9'2\" × 16'5\"",
        note: "Full-length bedroom with study & wardrobe bay",
      },
      {
        code: "G",
        name: "Master Bedroom",
        size: "14'3\" × 16'5\"",
        note: "Primary corner master suite with en-suite bath",
      },
      {
        code: "H",
        name: "2nd Master Bedroom",
        size: "11'8\" × 15'3\"",
        note: "Second full master suite with private bath & closet",
      },
    ],
  },
};

export const SPEC_CATEGORIES: { key: SpecCategory; label: string }[] = [
  { key: "all", label: "All Specifications" },
  { key: "structure", label: "Structure" },
  { key: "interiors", label: "Interiors" },
  { key: "kitchen", label: "Kitchen & Bath" },
  { key: "security", label: "Security & Utilities" },
];

export const SPECIFICATIONS: ProjectSpecification[] = [
  {
    id: "elevator",
    category: "structure",
    badge: "Inverter Backup",
    title: "8-to-10-Person Capacity Elevator",
    detail:
      "High-speed passenger lift (1.90m × 1.95m shaft) equipped with seamless inverter backup for uninterrupted vertical mobility.",
  },
  {
    id: "parking",
    category: "structure",
    badge: "15 Cars + 15 Scooters",
    title: "Automated Puzzle Parking",
    detail:
      "Engineered mechanical puzzle parking system for 15 cars & 15 scooters supported by dedicated inverter power backup.",
  },
  {
    id: "lobby",
    category: "structure",
    badge: "All 7 Floors",
    title: "Granite Entrance Lobby & Staircase",
    detail:
      "Natural granite flooring across the grand entrance lobby, extending seamlessly across treads and risers on all 7 floors.",
  },
  {
    id: "exterior",
    category: "structure",
    badge: "Weather Shield",
    title: "Sand-Faced Weather Shield Exterior",
    detail:
      "Double-coat external sand-faced plaster finished with premium acrylic weather-shield paint for long-term monsoon resilience.",
  },
  {
    id: "flooring",
    category: "interiors",
    badge: "800 × 800 mm",
    title: "Large-Format Matt Vitrified Flooring",
    detail:
      "800 × 800 mm satin-matt vitrified tiles across living, dining, and bedrooms for sleek minimal grout lines.",
  },
  {
    id: "walls",
    category: "interiors",
    badge: "Plastic Emulsion",
    title: "PoP / Gypsum Smooth Wall Finish",
    detail:
      "Precision PoP/gypsum internal wall plaster finished with velvet-smooth interior plastic emulsion paint.",
  },
  {
    id: "teak-door",
    category: "interiors",
    badge: "Teak Wood",
    title: "125 × 75 Teak Wood Main Door Frame",
    detail:
      "Heavy-section 125 × 75 mm seasoned Teak Wood main entrance frame built for acoustic insulation and lasting elegance.",
  },
  {
    id: "glass-railing",
    category: "interiors",
    badge: "All Balconies",
    title: "Toughened Glass Balcony Railings",
    detail:
      "Architectural laminated glass railings across all front terraces and balconies for unobstructed daylight and views.",
  },
  {
    id: "kitchen-counters",
    category: "kitchen",
    badge: "Dual Granite",
    title: "Granite Kitchen & Utility Counters",
    detail:
      "Mirror-polished granite worktops provided in both the main kitchen and the adjacent dry utility balcony.",
  },
  {
    id: "bath-dado",
    category: "kitchen",
    badge: "Full Ceiling Height",
    title: "Designer Bath Wall Dado",
    detail:
      "300 × 450 mm matt finish vitrified wall dado extending cleanly up to the false ceiling level in all bathrooms.",
  },
  {
    id: "bath-frames",
    category: "kitchen",
    badge: "Full Wall Width",
    title: "Full-Width Granite Bath Door Frames",
    detail:
      "Moisture-proof, full wall-width natural granite door frames for every bathroom and toilet entrance.",
  },
  {
    id: "jaquar",
    category: "kitchen",
    badge: "Jaquar Opal",
    title: "Jaquar Opal S.S. Bathroom Fittings",
    detail:
      "Curated Jaquar Opal range sanitary & brushed stainless-steel finish CP fittings across every washroom.",
  },
  {
    id: "cctv",
    category: "security",
    badge: "24/7 Monitoring",
    title: "Common Area CCTV Surveillance",
    detail:
      "High-definition CCTV monitoring across entrance foyer, stilt puzzle parking, elevator lobby, and perimeter gates.",
  },
  {
    id: "softener",
    category: "security",
    badge: "Water Treatment",
    title: "Central Bore Water Softener Plant",
    detail:
      "Dedicated water softening plant treating borewell supply to protect skin, hair, and premium Jaquar fittings.",
  },
];

export const LANDMARKS: LandmarkItem[] = [
  {
    id: "aranyeshwar",
    name: "Aranyeshwar Mandir",
    category: "Heritage Landmark",
    distance: "Opposite Site · 1 min",
    searchQuery: "Aranyeshwar Mandir, Sahakar Nagar, Pune, Maharashtra 411009",
  },
  {
    id: "taware",
    name: "Taware Bakery",
    category: "Daily Convenience",
    distance: "2 mins walk",
    searchQuery: "Taware Bakery, Sahakar Nagar, Pune",
  },
  {
    id: "shinde",
    name: "Shinde High School",
    category: "Education",
    distance: "3 mins drive",
    searchQuery: "Shinde High School, Sahakar Nagar, Pune",
  },
  {
    id: "gajanan",
    name: "Gajanan Maharaj Math",
    category: "Spiritual Center",
    distance: "4 mins drive",
    searchQuery: "Gajanan Maharaj Math, Sahakar Nagar, Pune",
  },
  {
    id: "taljai",
    name: "Taljai Road & Tekdi",
    category: "Green Hills",
    distance: "5 mins drive",
    searchQuery: "Taljai Tekdi, Sahakar Nagar, Pune",
  },
  {
    id: "citypride",
    name: "City Pride · Satara Rd",
    category: "Entertainment & Transit",
    distance: "5 mins drive",
    searchQuery: "City Pride Satara Road, Pune",
  },
  {
    id: "bibwewadi",
    name: "Bibwewadi Junction",
    category: "Residential Hub",
    distance: "6 mins drive",
    searchQuery: "Bibwewadi, Pune, Maharashtra",
  },
  {
    id: "katraj",
    name: "Katraj Corridor",
    category: "Highway Access",
    distance: "8 mins drive",
    searchQuery: "Katraj, Pune, Maharashtra",
  },
];
