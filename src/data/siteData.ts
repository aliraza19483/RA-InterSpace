export const REGIONS = [
  {
    name: "Hyderabad (Telangana)",
    slug: "hyderabad",
    phone: "+91 83748 97487",
    address: "Road No. 36, Jubilee Hills & Financial District, Gachibowli, Hyderabad 500033",
    areas: "Jubilee Hills, Banjara Hills, Gachibowli, Kokapet, Kondapur, Madhapur, Secunderabad, Kompally, LB Nagar, Warangal & All Across Telangana",
  },
];

export const TELANGANA_AREAS = [
  "Hyderabad (Central / Jubilee Hills)",
  "Gachibowli / Kokapet / Financial District",
  "Kondapur / Madhapur / Hitech City",
  "Secunderabad / Kompally / Sainikpuri",
  "LB Nagar / Uppal / Shamshabad",
  "Warangal / Karimnagar / Nizamabad",
  "Other Telangana Location",
];

export const HYDERABAD_RESIDENTIAL_ZONES = [
  {
    zone: "Neopolis, Kokapet & Financial District",
    tag: "Ultra-Luxury High-Rises",
    homeTypes: "3 & 4 BHK Sky-Villas (3,000 – 7,500+ sq. ft.)",
    communities: "SAS Crown, Brigade Neopolis, Rajapushpa Casa Luxura, My Home Grava & Nishada",
    recommendedPackage: "RA Royale (3BHK / Villa)",
    highlight: "Smart lighting, handle-less German kitchens & walk-in wardrobes",
  },
  {
    zone: "Tellapur, Narsingi & Kollur",
    tag: "Fastest-Growing Residential Belt",
    homeTypes: "Spacious 2.5 & 3 BHK Gated Apartments",
    communities: "My Home, Aparna, Honer & Rajapushpa Residential Corridors",
    recommendedPackage: "RA Signature (3BHK)",
    highlight: "40-working-day possession-ready modular turnkey execution",
  },
  {
    zone: "Jubilee Hills & Banjara Hills",
    tag: "Bespoke Villas & Independent Homes",
    homeTypes: "Custom Villas, Duplexes & Luxury Floors",
    communities: "Jubilee Hills Enclave, Film Nagar, Road No. 12 & Banjara Hills",
    recommendedPackage: "RA Royale (3BHK / Villa)",
    highlight: "Fluted walnut panelling, Italian stone consoles & custom ceilings",
  },
  {
    zone: "Kompally, Sainikpuri & Secunderabad",
    tag: "Family Villas & Value Gated Homes",
    homeTypes: "2 & 3 BHK Apartments & Independent Villas",
    communities: "Kompally, Suchitra, Alwal, Yapral & Sainikpuri",
    recommendedPackage: "RA Essential (2BHK)",
    highlight: "Custom pooja units, heavy-duty kitchens & full-height storage",
  },
];

export const TOP_NAV_LOCATIONS = [
  { name: "Kokapet & Neopolis", area: "West Hyderabad" },
  { name: "Tellapur & Narsingi", area: "West Corridor" },
  { name: "Jubilee Hills", area: "Central Hyderabad" },
  { name: "Gachibowli & Kondapur", area: "IT Corridor" },
  { name: "Banjara Hills", area: "Central Hyderabad" },
  { name: "Kompally & Secunderabad", area: "North Hyderabad" },
];

export const ALL_TELANGANA_LOCATIONS = [
  {
    group: "West Hyderabad (Rangareddy Corridor)",
    areas: [
      "Kokapet & Neopolis",
      "Financial District",
      "Gachibowli",
      "Tellapur",
      "Narsingi",
      "Kollur",
      "Kondapur",
      "Madhapur",
      "HITEC City",
      "Manikonda",
      "Attapur",
      "Rajendranagar",
    ],
  },
  {
    group: "Core & Central Hyderabad",
    areas: [
      "Jubilee Hills",
      "Banjara Hills",
      "Film Nagar",
      "Borabanda",
      "Yousufguda",
      "Ameerpet",
      "Begumpet",
      "Secunderabad",
      "Somajiguda",
      "Panjagutta",
      "Khairatabad",
      "Himayatnagar",
    ],
  },
  {
    group: "North & East Metro Corridor (Medchal–Malkajgiri)",
    areas: [
      "Kukatpally (KPHB)",
      "Miyapur",
      "Kompally",
      "Balanagar",
      "Sainikpuri",
      "Alwal",
      "Yapral",
      "Uppal",
      "ECIL",
      "LB Nagar",
    ],
  },
  {
    group: "Telangana Districts",
    areas: [
      "Warangal",
      "Karimnagar",
      "Nizamabad",
      "Khammam",
      "Nalgonda",
      "Mahabubnagar",
      "Siddipet",
    ],
  },
];

export const HERO_SLIDES = [
  {
    id: 1,
    eyebrow: "TURNKEY HOME INTERIORS",
    title: "Crafting Timeless Spaces,",
    highlight: "Engineered for Life.",
    subtitle:
      "100% customized home interiors with German-engineered modular precision, starting at ₹ 6.37 Lac*.",
    badge: "40 Working Days Handover",
    image: "/images/hero-living.jpg",
  },
  {
    id: 2,
    eyebrow: "GERMAN MODULAR PRECISION",
    title: "Bespoke Kitchens &",
    highlight: "Signature Living.",
    subtitle:
      "Factory-finished woodwork with 10-year structural warranty and dedicated end-to-end project management.",
    badge: "10 Years Warranty",
    image: "/images/modular-kitchen.jpg",
  },
  {
    id: 3,
    eyebrow: "EXPERIENCE LUXURY",
    title: "Designed Around Your",
    highlight: "Way of Living.",
    subtitle:
      "From 2BHK essentials to bespoke luxury villas — transparent pricing with zero hidden costs.",
    badge: "350,000+ Sq. Ft. Factory",
    image: "/images/master-bedroom.jpg",
  },
];

export const USP_STATS = [
  { value: "20+ Yrs", label: "Design Legacy" },
  { value: "10 Yrs", label: "Product Warranty" },
  { value: "40 Days", label: "Project Handover" },
  { value: "300+", label: "Projects / Month" },
  { value: "100%", label: "Custom Factory Made" },
  { value: "Lifelong", label: "Service Support" },
];

export interface PackageItemSpec {
  name: string;
  dimensions: string;
  material: string;
  finish: string;
  description: string;
  image: string;
}

export interface PackageRoomDetail {
  room: string;
  tagline: string;
  items: PackageItemSpec[];
}

export interface PackageMaterialSpec {
  label: string;
  value: string;
}

export interface InteriorPackage {
  id: string;
  slug: string;
  name: string;
  modalValue: string;
  tag: string;
  originalPrice: string;
  offerPrice: string;
  savings: string;
  summary: string;
  heroImage: string;
  areaRange: string;
  deliveryDays: string;
  warranty: string;
  gstNote: string;
  features: string[];
  roomBreakdown: { room: string; items: string }[];
  detailedRooms: PackageRoomDetail[];
  materials: PackageMaterialSpec[];
  exclusions: string[];
  featured: boolean;
}

export const PACKAGES: InteriorPackage[] = [
  {
    id: "essential",
    slug: "essential",
    name: "RA Essential",
    modalValue: "RA Essential (2BHK)",
    tag: "2BHK Smart Package",
    originalPrice: "₹ 8.85 Lac",
    offerPrice: "₹ 6.37 Lac*",
    savings: "Save ₹ 2.48 Lac",
    summary: "Essential modular woodwork & finishes tailored for modern 2BHK homes.",
    heroImage: "/images/ra-apartment-living.jpg",
    areaRange: "Ideal for 950 – 1,350 sq. ft. 2BHK Homes",
    deliveryDays: "40 Working Days",
    warranty: "10 Years Warranty",
    gstNote: "*Indicative price excluding GST. Final quote based on exact site measurements.",
    features: [
      "Modular Kitchen (Base & Wall Units)",
      "2 Bedroom Wardrobes with Lofts",
      "TV Unit & Living Display",
      "Crockery / Dining Storage Unit",
      "Faber Hood & Hob Included",
    ],
    roomBreakdown: [
      { room: "Foyer & Living", items: "Shoe rack (90x75 cm), Floating TV console with wall shelf" },
      { room: "Dining", items: "Glass-front crockery storage unit with base drawers" },
      { room: "Master Bedroom", items: "2-door sliding/hinged wardrobe + loft + Queen hydraulic bed" },
      { room: "Guest Bedroom", items: "2-door wardrobe with loft & study ledge" },
      { room: "Modular Kitchen", items: "L-Shape / Straight BWP marine ply base & wall units + Faber Hood & Hob" },
    ],
    detailedRooms: [
      {
        room: "Foyer & Living",
        tagline: "Clean entryway storage and sleek entertainment wall for compact 2BHK layouts.",
        items: [
          {
            name: "Foyer Shoe Rack Console",
            dimensions: "W 90 × D 35 × H 75 cm",
            material: "18mm BWR Plywood",
            finish: "Matte Woodgrain Laminate",
            description: "Ventilated louvered shoe cabinet with top utility ledge and concealed soft-close drawers.",
            image: "/images/essential-shoe-rack.jpg",
          },
          {
            name: "Floating TV Console & Wall Shelf",
            dimensions: "W 180 × D 40 × H 42 cm",
            material: "18mm HDHMR / Plywood",
            finish: "Dual-Tone Matte & Marble Laminate",
            description: "Cable-managed floating media unit with two push-to-open drawers and open display ledge.",
            image: "/images/hero-living.jpg",
          },
        ],
      },
      {
        room: "Dining",
        tagline: "Smart storage and display unit designed for everyday family dining.",
        items: [
          {
            name: "Glass-Front Crockery Unit",
            dimensions: "W 120 × D 40 × H 210 cm",
            material: "18mm Plywood + 5mm Toughened Glass",
            finish: "Slim Aluminium Profile + Warm Laminate",
            description: "Upper tinted glass display cabinets paired with soft-close base drawers and serving counter.",
            image: "/images/luxury-dining.jpg",
          },
        ],
      },
      {
        room: "Master Bedroom",
        tagline: "Balanced comfort with full-height storage and hydraulic bed space.",
        items: [
          {
            name: "2-Door Sliding / Hinged Wardrobe + Loft",
            dimensions: "W 180 × D 60 × H 240 cm (incl. loft)",
            material: "18mm BWR Plywood",
            finish: "Suede Matte Laminate",
            description: "Internal hanging rails, 2 lockable drawers, adjustable shelves, and overhead loft storage.",
            image: "/images/exact-acrylic-pu.jpg",
          },
          {
            name: "Queen Hydraulic Storage Bed",
            dimensions: "L 206 × W 158 cm (Mattress: 198 × 152 cm)",
            material: "18mm Plywood + Hydraulic Lift",
            finish: "Laminate Frame + Cushioned Headboard",
            description: "Effortless lift-up under-bed storage with two compact bedside ledges.",
            image: "/images/master-bedroom.jpg",
          },
        ],
      },
      {
        room: "Guest Bedroom",
        tagline: "Practical guest suite combining wardrobe storage and compact workspace.",
        items: [
          {
            name: "2-Door Wardrobe with Loft & Study Ledge",
            dimensions: "Wardrobe: W 150 × D 60 × H 240 cm",
            material: "18mm BWR Plywood",
            finish: "Matte Pastel / Woodgrain Laminate",
            description: "Space-saving hinged wardrobe paired with a floating study ledge and overhead bookshelf.",
            image: "/images/ra-study-wardrobe.jpg",
          },
        ],
      },
      {
        room: "Modular Kitchen",
        tagline: "Moisture-resistant kitchen engineered for daily Indian cooking.",
        items: [
          {
            name: "L-Shape / Straight Modular Cabinets",
            dimensions: "Base D 60 × H 85 cm • Wall D 32 × H 60 cm",
            material: "18mm BWP Marine Ply (Wet Zones)",
            finish: "High-Pressure Gloss / Matte Laminate",
            description: "Ergonomic base and wall units with PUR edge-banding, SS cutlery tray, and 6 Hettich wire baskets.",
            image: "/images/modular-kitchen.jpg",
          },
          {
            name: "Faber Chimney Hood & 3-Burner Hob",
            dimensions: "Hood: 60 cm • Hob: 78 × 52.5 cm",
            material: "Toughened Glass & SS Body",
            finish: "Black Glass Finish",
            description: "Standard Faber wall-mounted suction hood and 3-burner built-in hob included in package.",
            image: "/images/essential-hood-hob.jpg",
          },
        ],
      },
    ],
    materials: [
      { label: "Wet Area Carcass", value: "18mm BWP Marine Plywood (IS:710)" },
      { label: "Dry Area Carcass", value: "18mm BWR Plywood / HDHMR" },
      { label: "Shutters & Finish", value: "1mm Branded Matte / Gloss Laminate" },
      { label: "Edge Banding", value: "Automated PUR Hot-Melt Sealing" },
      { label: "Hardware", value: "Hettich Soft-Close Hinges & Channels" },
      { label: "Appliances", value: "Faber 60cm Hood & 3-Burner Hob" },
    ],
    exclusions: [
      "Civil modifications, wall demolition & granite/quartz countertop",
      "Concealed electrical wiring, switchboards & decorative light fixtures",
      "Wall painting, texture finishes & false ceiling work",
      "Loose furniture (sofa, dining table/chairs, curtains, mattress)",
      "GST as applicable & society/building utility fees",
    ],
    featured: false,
  },
  {
    id: "eleganza",
    slug: "signature",
    name: "RA Signature",
    modalValue: "RA Signature (3BHK)",
    tag: "Most Popular • 3BHK",
    originalPrice: "₹ 15.84 Lac",
    offerPrice: "₹ 11.41 Lac*",
    savings: "Save ₹ 4.43 Lac",
    summary: "Detailed architectural woodwork & premium hardware for spacious 3BHK residences.",
    heroImage: "/images/hero-living.jpg",
    areaRange: "Ideal for 1,450 – 2,200 sq. ft. 3BHK Homes",
    deliveryDays: "40 Working Days",
    warranty: "10 Years Warranty",
    gstNote: "*Indicative price excluding GST. Final quote based on exact site measurements.",
    features: [
      "Designer Modular Kitchen + Tall Unit",
      "3 Custom Floor-to-Ceiling Wardrobes",
      "Master & Guest Bed Frames + Side Tables",
      "Foyer Shoe Rack & Partition",
      "Hettich Soft-Close Hardware (15-Yr)",
    ],
    roomBreakdown: [
      { room: "Foyer & Living", items: "Designer CNC/fluted partition, full-height shoe cabinet, backlit TV wall unit" },
      { room: "Dining", items: "6-seater dining table + illuminated crockery & bar display unit" },
      { room: "Master Bedroom", items: "3-door floor-to-ceiling wardrobe, King bed with side tables, dresser unit" },
      { room: "Kids & Guest Bedrooms", items: "2 custom wardrobes with lofts, study desk & bookshelf" },
      { room: "Modular Kitchen", items: "L/Parallel kitchen with tall pantry unit, Hettich soft-close channels & Faber Hood/Hob" },
    ],
    detailedRooms: [
      {
        room: "Foyer & Living",
        tagline: "Statement entryway partition and backlit living entertainment wall.",
        items: [
          {
            name: "Designer CNC / Fluted Partition",
            dimensions: "W 120 × H 240 cm (custom to ceiling)",
            material: "18mm MDF / Plywood CNC Cut",
            finish: "PU / Deco Paint Finish",
            description: "Creates graceful privacy between foyer and living room without blocking natural light.",
            image: "/images/exact-cnc-shutter.jpg",
          },
          {
            name: "Backlit TV Wall Unit & Console",
            dimensions: "W 240 × D 40 × H 210 cm",
            material: "18mm HDHMR + Fluted Louvers",
            finish: "Walnut Fluted + Marble Laminate",
            description: "Full-height media paneling with warm recessed LED strips and soft-close storage drawers.",
            image: "/images/hero-living.jpg",
          },
        ],
      },
      {
        room: "Dining",
        tagline: "Warm hosting zone with a complete dining set and lit crockery showcase.",
        items: [
          {
            name: "6-Seater Dining Table Ensemble",
            dimensions: "L 180 × W 95 × H 76 cm",
            material: "Solid Wood Base + Stone-Look Top",
            finish: "Engineered Marble / Walnut Finish",
            description: "Spacious family dining table designed to pair seamlessly with your interior palette.",
            image: "/images/luxury-dining.jpg",
          },
          {
            name: "Illuminated Crockery & Bar Display",
            dimensions: "W 150 × D 42 × H 215 cm",
            material: "18mm Plywood + Tinted Glass",
            finish: "Slim Aluminium Frame + Profile LED",
            description: "Glass-front upper display with internal warm LED lighting and deep lower storage drawers.",
            image: "/images/exact-crockery-unit.jpg",
          },
        ],
      },
      {
        room: "Master Bedroom",
        tagline: "Serene architectural master suite with generous wardrobe and vanity storage.",
        items: [
          {
            name: "3-Door Floor-to-Ceiling Wardrobe",
            dimensions: "W 210 × D 60 × H 270 cm",
            material: "18mm HDHMR / BWR Plywood",
            finish: "Acrylic / Matte PU Laminate",
            description: "Full-height sliding/hinged wardrobe with integrated dresser niche and Hettich soft-close drawers.",
            image: "/images/ra-glass-wardrobe.jpg",
          },
          {
            name: "King Hydraulic Bed & Side Tables",
            dimensions: "Bed: L 206 × W 188 cm • Tables: 50 × 40 cm",
            material: "18mm Plywood + Hydraulic Frame",
            finish: "Upholstered Headboard + Woodgrain",
            description: "King-size hydraulic storage bed flanked by two soft-close bedside drawer tables.",
            image: "/images/master-bedroom.jpg",
          },
        ],
      },
      {
        room: "Kids & Guest Bedrooms",
        tagline: "Two fully tailored secondary bedrooms built for study, play, and rest.",
        items: [
          {
            name: "Kids Wardrobe + Study Desk Suite",
            dimensions: "Wardrobe: W 150 × D 60 × H 240 cm",
            material: "18mm BWR Plywood",
            finish: "Scratch-Resistant Matte Laminate",
            description: "Custom floor-to-ceiling wardrobe paired with an ergonomic study desk and floating bookshelf.",
            image: "/images/ra-kids-room.webp",
          },
          {
            name: "Guest Wardrobe & Study Ledge",
            dimensions: "W 180 × D 60 × H 240 cm",
            material: "18mm BWR Plywood",
            finish: "Warm Neutral Matte Laminate",
            description: "Clean modern wardrobe with overhead lofts and smooth soft-close tandem drawers.",
            image: "/images/ra-study-wardrobe.jpg",
          },
        ],
      },
      {
        room: "Modular Kitchen",
        tagline: "High-efficiency kitchen upgraded with tall pantry tower and tandem drawers.",
        items: [
          {
            name: "L / Parallel Kitchen + Tall Pantry Unit",
            dimensions: "Tall Unit: W 60 × D 60 × H 215 cm",
            material: "18mm BWP Marine Ply (Wet Zones)",
            finish: "Acrylic / Anti-Fingerprint Matte",
            description: "Complete modular kitchen with Hettich tandem boxes, tall pull-out pantry, and Faber Hood & Hob.",
            image: "/images/exact-acrylic-pu.jpg",
          },
        ],
      },
    ],
    materials: [
      { label: "Wet Area Carcass", value: "18mm BWP Marine Plywood (IS:710)" },
      { label: "Dry Area Carcass", value: "18mm HDHMR / BWR Plywood" },
      { label: "Shutters & Finish", value: "High-Gloss Acrylic / Suede Laminate" },
      { label: "Edge Banding", value: "Zero-Joint German PUR Edge Banding" },
      { label: "Hardware", value: "Hettich Soft-Close Tandem & Hinges (15-Yr)" },
      { label: "Appliances", value: "Faber Chimney Hood & Built-In Hob" },
    ],
    exclusions: [
      "Civil cutting, plumbing shifts & natural granite/quartz countertop",
      "Main electrical wiring, DB changes & decorative chandeliers",
      "Complete home painting & false ceiling (available as add-on)",
      "Soft furnishings (sofas, rugs, curtains, mattresses)",
      "GST as applicable & society/building utility fees",
    ],
    featured: true,
  },
  {
    id: "luxury",
    slug: "royale",
    name: "RA Royale",
    modalValue: "RA Royale (3BHK / Villa)",
    tag: "3BHK / Villa Luxury",
    originalPrice: "₹ 24.03 Lac",
    offerPrice: "₹ 16.82 Lac*",
    savings: "Save ₹ 7.21 Lac",
    summary: "Complete woodwork, wall panelling, lighting accents & turnkey beautification.",
    heroImage: "/images/ra-luxury-villa.jpg",
    areaRange: "Ideal for 2,200 – 4,500+ sq. ft. 3BHK / Villas",
    deliveryDays: "45–50 Working Days",
    warranty: "10 Years Warranty",
    gstNote: "*Indicative price excluding GST. Custom villa scopes quoted after site survey.",
    features: [
      "Island / U-Shape Luxury Kitchen",
      "Walk-in Wardrobe & Dressing Suite",
      "Designer False Ceiling & Accent Walls",
      "Custom Dining & Bar Console",
      "Dedicated Senior Design Architect",
    ],
    roomBreakdown: [
      { room: "Foyer & Living", items: "Fluted walnut wall panelling, marble-finish TV console, false ceiling with cove LED" },
      { room: "Dining & Bar", items: "Quartz-top 6-seater dining, backlit glass bar & crockery suite" },
      { room: "Master Suite", items: "Walk-in tinted-glass wardrobe, upholstered headboard wall, vanity dresser" },
      { room: "2 Secondary Suites", items: "Floor-to-ceiling wardrobes, custom beds, study & media consoles" },
      { room: "Modular Kitchen", items: "Island / U-Shape acrylic or PU-finish kitchen + built-in oven/microwave tower" },
    ],
    detailedRooms: [
      {
        room: "Foyer & Living",
        tagline: "Architectural wall panelling, cove lighting, and luxury entertainment suite.",
        items: [
          {
            name: "Fluted Walnut Paneling & Marble TV Wall",
            dimensions: "Custom full-wall (up to 360 × 300 cm)",
            material: "18mm HDHMR + Fluted Slats + Marble Sheet",
            finish: "Matte PU Walnut + Brass Inlays",
            description: "Signature living room backdrop with concealed wiring, floating stone ledge, and warm backlighting.",
            image: "/images/svc-marble-walnut.jpg",
          },
          {
            name: "Designer False Ceiling & Cove LED",
            dimensions: "Living & Dining Area Ceiling",
            material: "Gypsum Board + GI Framing",
            finish: "Smooth Putty + Matte Emulsion + Warm LED",
            description: "Multi-layer architectural ceiling with recessed profile LEDs and spotlight cutouts.",
            image: "/images/ra-false-ceiling.jpg",
          },
        ],
      },
      {
        room: "Dining & Bar",
        tagline: "Elevated dining and entertaining console with warm glass illumination.",
        items: [
          {
            name: "Quartz-Top 6-Seater Dining & Backlit Bar",
            dimensions: "Dining: 210 × 105 cm • Bar: W 180 × H 225 cm",
            material: "Quartz Top + 18mm Plywood + Tinted Glass",
            finish: "Slim Black Profile + Sensor LED",
            description: "Statement dining ensemble paired with a glass-front crockery and wine bar console.",
            image: "/images/luxury-dining.jpg",
          },
        ],
      },
      {
        room: "Master Suite",
        tagline: "Boutique hotel-inspired master suite with walk-in glass wardrobe.",
        items: [
          {
            name: "Walk-In Tinted Glass Wardrobe",
            dimensions: "Custom L/Parallel (up to 360 × 270 cm)",
            material: "18mm HDHMR + 5mm Smoked Glass",
            finish: "Champagne / Black Aluminium Profile + LED",
            description: "Sensor-lit walk-in closet with velvet jewellery organizers, pull-out trouser racks, and glass shutters.",
            image: "/images/ra-glass-wardrobe.jpg",
          },
          {
            name: "Upholstered Headboard Wall & Vanity",
            dimensions: "Bed: King • Headboard: Full Wall",
            material: "18mm Plywood + Velvet/Suede Panels",
            finish: "Custom Fabric + Brass Accents",
            description: "Plush accent headboard wall paired with floating vanity dresser and backlit mirror.",
            image: "/images/ra-luxury-villa.jpg",
          },
        ],
      },
      {
        room: "2 Secondary Suites",
        tagline: "Cohesive luxury detailing across guest and kids/family bedrooms.",
        items: [
          {
            name: "Floor-to-Ceiling Wardrobes & Media Consoles",
            dimensions: "Wardrobes: W 180–210 × H 270 cm",
            material: "18mm HDHMR / BWR Plywood",
            finish: "PU / Acrylic Matte Shutters",
            description: "Complete wardrobe, custom bed, study console, and ambient lighting accents for both suites.",
            image: "/images/ra-white-wardrobe-drawers.jpg",
          },
        ],
      },
      {
        room: "Modular Kitchen",
        tagline: "Showstopper Island or U-Shape kitchen crafted in Acrylic or PU.",
        items: [
          {
            name: "Island / U-Shape Luxury Kitchen + Tall Tower",
            dimensions: "Island: 240 × 90 cm • Custom U-Shape",
            material: "18mm BWP Marine Ply + HDHMR Shutters",
            finish: "Multi-Coat PU / Premium Acrylic",
            description: "Built-in oven/microwave tower, corner carousel, Hettich Legrabox/tandem systems, and Faber Hood & Hob.",
            image: "/images/modular-kitchen.jpg",
          },
        ],
      },
    ],
    materials: [
      { label: "Wet Area Carcass", value: "18mm BWP Marine Plywood (IS:710)" },
      { label: "Dry Area Carcass", value: "18mm High-Density HDHMR" },
      { label: "Shutters & Finish", value: "Multi-Coat Matte/Gloss PU & Acrylic" },
      { label: "Glass & Profiles", value: "5mm Toughened Tinted Glass + Slim Alu" },
      { label: "Hardware", value: "Hettich / Hafele Soft-Close (15-Yr Warranty)" },
      { label: "Design Lead", value: "Dedicated Senior Design Architect" },
    ],
    exclusions: [
      "Structural RCC changes, waterproofing & heavy civil remodeling",
      "Main DB upgrades & external electrical cabling",
      "Built-in oven/microwave/dishwasher appliances (provision included)",
      "Imported loose sofas, mattresses & exterior landscaping",
      "GST as applicable & society/building utility fees",
    ],
    featured: false,
  },
];

export const ROOM_CATEGORIES = [
  {
    id: "kitchen",
    slug: "kitchen",
    title: "Modular Kitchens",
    subtitle: "Island • L-Shape • Parallel • U-Shape",
    description:
      "Moisture-resistant marine ply & HDHMR kitchens crafted with German edge-banding and soft-close hardware.",
    image: "/images/modular-kitchen.jpg",
    variants: [
      { name: "Island Kitchen", desc: "Open-plan centerpiece with waterfall quartz counter & breakfast bar." },
      { name: "L-Shape Kitchen", desc: "Ergonomic work-triangle layout ideal for modern 2BHK & 3BHK apartments." },
      { name: "Parallel Kitchen", desc: "Dual-counter high-efficiency layout maximizing prep and storage space." },
      { name: "U-Shape Kitchen", desc: "Wrap-around cabinetry with corner carousels and tall appliance towers." },
      { name: "Straight Kitchen", desc: "Sleek single-wall modular setup tailored for compact urban studios." },
    ],
  },
  {
    id: "bedroom",
    slug: "bedroom",
    title: "Bedroom Suites",
    subtitle: "Wardrobes • Hydraulic Beds • Dressers",
    description:
      "Serene personal sanctuaries featuring sliding/hinged wardrobes, fluted headboards, and smart storage.",
    image: "/images/master-bedroom.jpg",
    variants: [
      { name: "Walk-In Wardrobes", desc: "Smoked glass shutters with sensor-activated internal LED strips." },
      { name: "Sliding & Hinged Wardrobes", desc: "Floor-to-ceiling lofts with German soft-close channels." },
      { name: "Hydraulic Storage Beds", desc: "Custom upholstered headboards paired with effortless lift-up storage." },
      { name: "Kids & Study Suites", desc: "Ergonomic study desks, bookshelves, and modular bunk/trundle beds." },
    ],
  },
  {
    id: "living",
    slug: "living",
    title: "Living Rooms",
    subtitle: "TV Consoles • Partitions • Panelling",
    description:
      "Statement entertainment walls, foyer partitions, and bespoke seating layouts built for effortless hosting.",
    image: "/images/hero-living.jpg",
    variants: [
      { name: "Fluted TV Walls", desc: "Warm walnut slats, veined marble backdrops, and concealed cable management." },
      { name: "Foyer & Shoe Consoles", desc: "Welcoming entryway units with cushioned seating and key niches." },
      { name: "Designer Partitions", desc: "Metal-and-wood or fluted glass dividers separating living and dining zones." },
      { name: "False Ceiling & Lighting", desc: "Architectural cove lighting and magnetic track fixtures." },
    ],
  },
  {
    id: "dining",
    slug: "dining",
    title: "Dining & Crockery",
    subtitle: "Dining Sets • Bar Units • Crockery",
    description:
      "Warm, inviting dining spaces with glass-front crockery displays, stone-top tables, and ambient lighting.",
    image: "/images/luxury-dining.jpg",
    variants: [
      { name: "Glass-Front Crockery Units", desc: "Tinted glass shutters with warm internal profile lighting." },
      { name: "Stone-Top Dining Tables", desc: "Custom 4, 6, and 8-seater marble & quartz dining ensembles." },
      { name: "Home Bar Consoles", desc: "Integrated wine racks, stemware holders, and pull-out serving trays." },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Meet & Estimate",
    desc: "Consult with our senior interior designer and receive a transparent, itemized quote.",
  },
  {
    step: "02",
    title: "3D Design & Approval",
    desc: "Explore photorealistic 3D renders, material swatches, and final engineering drawings.",
  },
  {
    step: "03",
    title: "Factory Production",
    desc: "Precision CNC cutting, German PUR edge-banding, and multi-stage quality checks.",
  },
  {
    step: "04",
    title: "Delivery & Execution",
    desc: "Damage-free flat-pack delivery and dust-free installation by certified technicians.",
  },
  {
    step: "05",
    title: "40-Day Handover",
    desc: "Deep-cleaned, ready-to-move-in dream home handed over on schedule with 10-year warranty.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Aarav & Meera Nair",
    location: "Prestige Lakeside, Bengaluru",
    quote:
      "RA Interspace delivered our 3BHK in exactly 39 working days. The finish on the fluted walnut panelling and kitchen is museum-grade.",
    project: "3BHK Signature Package",
  },
  {
    name: "Vikramaditya Deshmukh",
    location: "Koregaon Park, Pune",
    quote:
      "Zero hidden surprises. Whatever was shown in the 3D walkthrough was executed millimeter-for-millimeter at our apartment.",
    project: "4BHK Luxury Villa",
  },
  {
    name: "Dr. Sneha Kulkarni",
    location: "Jubilee Hills, Hyderabad",
    quote:
      "Their own factory production makes a massive difference—no noisy carpentry at home and crisp German edge-banding everywhere.",
    project: "RA Royale Turnkey",
  },
];

export const GALLERY_ITEMS = [
  { id: 1, title: "Open-Plan Living & Staircase", category: "Living", city: "Jubilee Hills, Hyderabad", image: "/images/ra-apartment-living.jpg" },
  { id: 2, title: "Luxury Villa Master Suite", category: "Bedroom", city: "Kokapet, Hyderabad", image: "/images/ra-luxury-villa.jpg" },
  { id: 3, title: "Contemporary L-Shape Kitchen", category: "Kitchen", city: "Tellapur, Hyderabad", image: "/images/ra-modern-kitchen.webp" },
  { id: 4, title: "Fluted Study & Wardrobe Suite", category: "Bedroom", city: "Gachibowli, Hyderabad", image: "/images/ra-study-wardrobe.jpg" },
  { id: 5, title: "Vibrant Kids Room & Study", category: "Bedroom", city: "Kompally, Hyderabad", image: "/images/ra-kids-room.webp" },
  { id: 6, title: "Designer Cove False Ceiling", category: "Living", city: "Banjara Hills, Hyderabad", image: "/images/ra-false-ceiling.jpg" },
  { id: 7, title: "Cashmere & Quartz Island Kitchen", category: "Kitchen", city: "Neopolis, Hyderabad", image: "/images/modular-kitchen.jpg" },
  { id: 8, title: "Brass & Marble 6-Seater Dining", category: "Dining", city: "Narsingi, Hyderabad", image: "/images/luxury-dining.jpg" },
];

export const BLOG_POSTS = [
  {
    slug: "2bhk-3bhk-interior-design-cost-india-2026",
    title: "Complete Guide to 2BHK & 3BHK Interior Design Costs in India (2026)",
    category: "Cost Guide",
    date: "Dec 18, 2026",
    readTime: "5 min read",
    image: "/images/hero-living.jpg",
    excerpt: "Break down material choices, modular kitchen pricing, wardrobe finishes, and how turnkey packages save up to 25%.",
    content: [
      "Planning home interiors in cities like Bengaluru, Mumbai, or Delhi NCR starts with understanding where your budget goes. Roughly 35–40% of a home interior budget is invested in the modular kitchen and wardrobes.",
      "Using factory-finished BWP marine plywood or HDHMR with German PUR edge-banding ensures moisture resistance and a 10+ year lifespan—far outperforming manual site carpentry.",
      "At RA Interspace, transparent package tiers (starting at ₹ 6.37 Lac* for 2BHKs and ₹ 11.41 Lac* for 3BHKs) lock in your pricing before production begins, eliminating mid-project cost escalations.",
    ],
  },
  {
    slug: "island-vs-parallel-modular-kitchen-layouts",
    title: "Island vs. Parallel Modular Kitchens: Which Suits Your Floor Plan?",
    category: "Kitchen Design",
    date: "Dec 10, 2026",
    readTime: "4 min read",
    image: "/images/modular-kitchen.jpg",
    excerpt: "Compare ergonomics, counter space, and appliance placement for modern Indian cooking.",
    content: [
      "Selecting the right kitchen layout depends on your apartment's width and whether you prefer an open-concept entertaining zone or a dedicated enclosed utility space.",
      "Parallel kitchens maximize linear counter space in 8–10 ft wide layouts, keeping the hob and sink on opposite sides for a zero-clutter workflow.",
      "Island kitchens shine in open-plan 3BHKs and villas, doubling as a casual breakfast counter and social hub while housing built-in ovens and under-counter storage.",
    ],
  },
  {
    slug: "why-40-day-factory-interiors-beat-local-carpentry",
    title: "Why 40-Day Factory-Made Interiors Beat Traditional Site Carpentry",
    category: "Craftsmanship",
    date: "Nov 29, 2026",
    readTime: "4 min read",
    image: "/images/master-bedroom.jpg",
    excerpt: "Discover how CNC precision, dust-free installation, and 10-year warranties transform home execution.",
    content: [
      "Traditional site carpentry often stretches 4 to 6 months, leaves apartments covered in sawdust, and relies on hand-glued edge bands that peel in humid monsoons.",
      "Automated factory production runs in parallel with your site civil work. Precision CNC machines cut every panel to 0.1mm tolerance, and PUR hot-melt adhesives create waterproof seams.",
      "Once delivered, certified installation teams assemble your entire home in just 40 working days—backed by a formal 10-year structural warranty.",
    ],
  },
];

export const OFFER_FAQS = [
  {
    q: "What is included in the 10-year warranty?",
    a: "Our 10-year warranty covers manufacturing defects, core board delamination, and structural integrity across all factory-made modular units, plus up to 15 years on Hettich hardware.",
  },
  {
    q: "Can I customize the package items to fit my exact floor plan?",
    a: "Yes! Every package is 100% customizable—you can add, remove, or resize wardrobes, kitchen modules, and finishes based on your exact site measurements.",
  },
  {
    q: "How do you guarantee completion in 40 working days?",
    a: "Once your 3D designs and material swatches are signed off, automated factory production and logistics are scheduled with milestone tracking and a dedicated project manager.",
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  points: string[];
  note?: string;
}

export interface ServiceCategory {
  id: "electrical" | "painting" | "woodwork";
  name: string;
  tagline: string;
  items: ServiceItem[];
}

export const SERVICE_CATALOGUES: ServiceCategory[] = [
  {
    id: "electrical",
    name: "Residential Electrical Work",
    tagline: "Concealed wiring, branded fittings, switchboards & DB protection for safe modern homes.",
    items: [
      {
        number: "01",
        title: "Concealed Electrical Wiring – Primary Work",
        subtitle: "Material + Labour Scope",
        image: "/images/svc-concealed-wiring.jpg",
        description:
          "Complete primary electrical routing for lighting, fan, 6A socket, and 16A power points.",
        points: [
          "Wall marking and electrical layout",
          "Wall chipping and concealed conduit installation",
          "Electrical box fixing",
          "Finolex copper wire pulling",
          "Light, fan and socket point wiring",
          "Circuit identification and primary wiring testing",
        ],
      },
      {
        number: "02",
        title: "Electrical Wall Chipping & Box Installation",
        subtitle: "4, 6–8, 12 & 18–24 Module Boxes",
        image: "/images/svc-wall-chipping.jpg",
        description:
          "Accurate wall chasing and modular box mounting aligned to your finalized furniture layout.",
        points: [
          "Marking as per the electrical layout",
          "Wall chipping and conduit route preparation",
          "Modular switch box fixing",
          "Conduit connection and alignment",
          "Plaster patching and basic finishing",
        ],
      },
      {
        number: "03",
        title: "Finolex Copper Wire Installation",
        subtitle: "1.5, 2.5, 4 & 6 sq mm FR Copper Wires",
        image: "/images/svc-copper-wires.jpg",
        description:
          "Dedicated circuit-wise pulling using flame-retardant Finolex copper wires for residential safety.",
        points: [
          "Finolex FR copper wire selection",
          "Circuit-wise wire pulling",
          "Lighting and socket wiring",
          "Wire colour identification",
          "Circuit connection preparation up to the DB",
        ],
      },
      {
        number: "04",
        title: "Crompton LED Light Installation",
        subtitle: "9W, 12W, 15W & 18W LED Fittings",
        image: "/images/exact-led-lights.jpg",
        description:
          "Clean recessed and surface LED installation coordinated with your false ceiling lighting plan.",
        points: [
          "Light location marking",
          "Required cut-out preparation",
          "Crompton LED fitting installation",
          "Wiring connection and testing",
          "Final light alignment and illumination check",
        ],
      },
      {
        number: "05",
        title: "Modular Switchboard Installation",
        subtitle: "4, 6, 8, 12, 18 & 24 Module Boards",
        image: "/images/exact-switchboard.jpg",
        description:
          "Precision installation and termination of modular switchboards across every room.",
        points: [
          "Modular box installation",
          "Switch and socket layout",
          "Switch and regulator fitting",
          "Board wiring and termination",
          "Plate fixing and final testing",
        ],
        note: "Switches and sockets are provided as per your selected brand and model.",
      },
      {
        number: "06",
        title: "Ceiling Fan & Exhaust Fan Installation",
        subtitle: "Ceiling Fans, Exhaust Fans & Regulators",
        image: "/images/ra-false-ceiling.jpg",
        description:
          "Secure bracket mounting, wiring connection, and regulator testing for smooth airflow.",
        points: [
          "Fan mounting location inspection",
          "Suitable ceiling support verification",
          "Mounting bracket and fan installation",
          "Electrical connection",
          "Regulator operation and final testing",
        ],
      },
      {
        number: "07",
        title: "Distribution Board (DB) Installation",
        subtitle: "DB, MCB, RCCB & Earthing Protection",
        image: "/images/exact-db-panel.jpg",
        description:
          "Organized circuit termination with safety breakers and clear labelling inside the main DB.",
        points: [
          "DB location marking",
          "DB box fixing",
          "Circuit termination",
          "MCB / RCCB installation",
          "Circuit labelling",
          "Earthing and protection testing",
        ],
        note: "DB box, MCB, RCCB and electrical materials are supplied as per actual specification.",
      },
    ],
  },
  {
    id: "painting",
    name: "Painting Work",
    tagline: "Smooth wall preparation, branded emulsions, and luxury sheen finishes for Hyderabad homes.",
    items: [
      {
        number: "01",
        title: "Putty + Primer + Paint",
        subtitle: "Complete Fresh Painting System",
        image: "/images/ra-apartment-living.jpg",
        description:
          "Ideal for fresh apartments and renovations using Asian Paints Tractor, Berger Rangoli Premium, or Asian Paints Apcolite Premium.",
        points: [
          "Surface scraping, cleaning and minor levelling",
          "Two coats of wall putty with sanding",
          "One coat of interior wall primer",
          "Two coats of selected interior emulsion",
          "Final touch-up and finishing",
        ],
      },
      {
        number: "02",
        title: "Primer + Paint Only",
        subtitle: "Without Putty • For Smooth Existing Walls",
        image: "/images/exact-primer-paint.jpg",
        description:
          "Smart repainting system for well-maintained walls available in Tractor Emulsion, Berger Rangoli, and Apcolite Premium.",
        points: [
          "Basic wall cleaning and sanding",
          "One coat of primer",
          "Two coats of selected paint",
          "Minor touch-up and final finishing",
        ],
      },
      {
        number: "03",
        title: "Premium & Luxury Painting",
        subtitle: "Nerolac Beauty Gold • Royale Shyne • Royale Aspira",
        image: "/images/ra-luxury-villa.jpg",
        description:
          "Washable luxury emulsions delivering elegant sheen and rich decorative finishes for bedrooms, living spaces, and villas.",
        points: [
          "Complete surface preparation",
          "Two coats of wall putty",
          "Fine sanding for smooth finish",
          "One coat of suitable primer",
          "Two coats of selected premium emulsion",
          "Detailed corner cutting and final touch-up",
        ],
      },
      {
        number: "04",
        title: "Primer + Paint – Labour Only",
        subtitle: "Customer Supplies All Materials",
        image: "/images/ra-kids-room.webp",
        description:
          "Skilled painting execution when you prefer to supply your own paint and primer materials.",
        points: [
          "Primer Application: One coat over prepared walls for even base and adhesion",
          "Paint Application: Two coats of interior emulsion with roller and brush",
          "Final Finishing: Inspection, clean corner cutting, touch-up and cleaning",
        ],
      },
    ],
  },
  {
    id: "woodwork",
    name: "Woodwork & Civil Modifications",
    tagline: "Custom shutters, German hardware, teakwood frames, and careful site modification work.",
    items: [
      {
        number: "01",
        title: "Premium Glass Shutter Work",
        subtitle: "Aluminium Frame • 5mm Toughened Glass",
        image: "/images/ra-glass-wardrobe.jpg",
        description:
          "Glass shutters with precision aluminium profile frames crafted and fitted on plywood cabinets and wardrobes.",
        points: [
          "Premium aluminium profile frame fabrication",
          "5mm toughened or specified glass selection",
          "Corner jointing and clean assembly",
          "Hinges, handles and fittings installation",
          "Final alignment and smooth operation check",
        ],
      },
      {
        number: "02",
        title: "Aluminium Profile Shutter Work",
        subtitle: "Slim Profile • Glass / Acrylic Panel",
        image: "/images/luxury-dining.jpg",
        description:
          "Sleek slim aluminium profile frames fitted with glass, acrylic, or custom decorative panels.",
        points: [
          "Precision slim profile cutting",
          "Frame assembly and jointing",
          "Glass / acrylic panel fitting",
          "Hinges and fittings installation",
          "Final fixing and door adjustment",
        ],
      },
      {
        number: "03",
        title: "CNC Design Shutter Work",
        subtitle: "18mm MDF / Plywood • Custom Patterns",
        image: "/images/exact-cnc-shutter.jpg",
        description:
          "Decorative CNC-carved designs on MDF or plywood finished with primer, paint, or specified laminate.",
        points: [
          "18mm MDF / Plywood base board preparation",
          "Custom CNC pattern cutting",
          "Sanding and primer surface preparation",
          "Paint or specified laminate finishing",
          "Hinges installation and final fixing",
        ],
      },
      {
        number: "04",
        title: "Acrylic / PU Finish Shutter Work",
        subtitle: "18mm MDF / Plywood • High-Gloss or Matte PU",
        image: "/images/exact-acrylic-pu.jpg",
        description:
          "Refined shutters finished with branded acrylic sheet bonding or multi-coat polished PU coating.",
        points: [
          "18mm MDF / Plywood base board",
          "Premium acrylic sheet bonding with trimming & edge finishing",
          "Or PU sanding, primer, multiple coats & final polishing",
          "Branded adhesive and consumables",
          "Fixing, alignment and final adjustment",
        ],
      },
      {
        number: "05",
        title: "Premium Tandem Drawer Work",
        subtitle: "Hettich / Hafele Soft-Close Channels",
        image: "/images/ra-white-wardrobe-drawers.jpg",
        description:
          "Heavy-duty drawer boxes engineered inside kitchen and wardrobe cabinets with soft-close tandem channels.",
        points: [
          "Branded plywood drawer box & 6mm bottom panel",
          "Hettich / Hafele premium tandem channel",
          "Soft-close mechanism setup",
          "Premium handle fitting",
          "Channel alignment and smooth movement check",
        ],
      },
      {
        number: "06",
        title: "Tall Unit / Pantry Hardware Work",
        subtitle: "Pull-Out Pantry & Multi-Level Baskets",
        image: "/images/modular-kitchen.jpg",
        description:
          "Full-height pull-out pantry and specialized basket systems installed for maximum kitchen storage.",
        points: [
          "Hardware selection to match cabinet dimensions",
          "Internal support preparation",
          "Multi-level basket and pull-out installation",
          "Alignment and smooth movement testing",
        ],
        note: "Cabinet body and shutters are planned separately as per your kitchen layout.",
      },
      {
        number: "07",
        title: "Teakwood Door Frame Work",
        subtitle: "Custom Sections & Selected Polish Finish",
        image: "/images/exact-teak-door.jpg",
        description:
          "Solid teakwood door frames accurately cut, jointed, anchored, and finished for lasting durability.",
        points: [
          "Selected teakwood section cutting",
          "Precision frame fabrication and jointing",
          "Wall anchoring, fixing and levelling",
          "Shutter fitting",
          "Selected polish / finishing",
        ],
      },
      {
        number: "08",
        title: "Civil Cutting & Wall Modification",
        subtitle: "Minor Adjustments • Openings • Repair",
        image: "/images/exact-civil-cutting.jpg",
        description:
          "Targeted wall cutting, cabinet recesses, opening adjustments, and cement plaster repair prior to woodwork.",
        points: [
          "Minor wall cutting for cabinet fitment",
          "Standard brick wall opening modification",
          "Debris collection and disposal",
          "Cement plaster wall repair and finishing",
        ],
        note: "Important: Cutting of RCC beams, columns or structural walls is not included in general civil modification. Structural engineer approval is required.",
      },
      {
        number: "09",
        title: "Crockery Unit Work",
        subtitle: "Glass-Front Display • LED Profile Lighting",
        image: "/images/exact-crockery-unit.jpg",
        description:
          "Custom-built dining crockery units with illuminated glass-front display cabinets, open serving shelves, and soft-close base drawers.",
        points: [
          "Custom layout sizing to fit your dining wall",
          "Toughened glass-front upper display shutters",
          "Warm recessed LED profile lighting inside shelves",
          "Base storage cabinets with soft-close hinges & drawers",
          "Countertop ledge for serving, appliances, or decor",
        ],
      },
      {
        number: "10",
        title: "Bedroom Interior Work",
        subtitle: "Wardrobes • Hydraulic Beds • Dressers",
        image: "/images/master-bedroom.jpg",
        description:
          "Complete turnkey bedroom execution combining floor-to-ceiling wardrobes, upholstered headboard walls, hydraulic storage beds, and ambient lighting.",
        points: [
          "Floor-to-ceiling sliding or hinged wardrobes with lofts",
          "Custom hydraulic storage bed with side tables",
          "Fluted or upholstered headboard accent wall",
          "Vanity dresser unit with mirror & warm lighting",
          "Soft-close German hardware & clean finishing",
        ],
      },
    ],
  },
];
