export const REGIONS = [
  {
    name: "Hyderabad (Telangana)",
    slug: "hyderabad",
    phone: "+91 83748 97487",
    address: "Allapur Rd, near JK Point, Swaraj Nagar, Borabanda, Hyderabad, Telangana 500114",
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
    recommendedPackage: "Villa / Duplex Interior",
    highlight: "Smart lighting, handle-less German kitchens & walk-in wardrobes",
  },
  {
    zone: "Tellapur, Narsingi & Kollur",
    tag: "Fastest-Growing Residential Belt",
    homeTypes: "Spacious 2.5 & 3 BHK Gated Apartments",
    communities: "My Home, Aparna, Honer & Rajapushpa Residential Corridors",
    recommendedPackage: "3BHK Full Home Interior",
    highlight: "40-working-day possession-ready modular turnkey execution",
  },
  {
    zone: "Jubilee Hills & Banjara Hills",
    tag: "Bespoke Villas & Independent Homes",
    homeTypes: "Custom Villas, Duplexes & Luxury Floors",
    communities: "Jubilee Hills Enclave, Film Nagar, Road No. 12 & Banjara Hills",
    recommendedPackage: "Villa / Duplex Interior",
    highlight: "Fluted walnut panelling, Italian stone consoles & custom ceilings",
  },
  {
    zone: "Kompally, Sainikpuri & Secunderabad",
    tag: "Family Villas & Value Gated Homes",
    homeTypes: "2 & 3 BHK Apartments & Independent Villas",
    communities: "Kompally, Suchitra, Alwal, Yapral & Sainikpuri",
    recommendedPackage: "2BHK Full Home Interior",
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
      "100% customized home interiors with German-engineered modular precision and transparent itemized quotes.",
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
    badge: "In-House Execution Team",
    image: "/images/master-bedroom.jpg",
  },
];

export const USP_STATS = [
  { value: "10+ Yrs", label: "Design Legacy" },
  { value: "10 Yrs", label: "Product Warranty" },
  { value: "40 Days", label: "Project Handover" },
  { value: "300+", label: "Projects / Month" },
  { value: "100%", label: "Custom Factory Made" },
  { value: "Lifelong", label: "Service Support" },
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
    title: "Material & Site Prep",
    desc: "Verified BWP Marine Ply, HDHMR, Hettich hardware, and branded materials delivered straight to your site.",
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
    project: "3BHK Turnkey Interior",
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
      "Their in-house execution team makes a massive difference—clean site supervision, genuine Hettich hardware, and crisp finishing everywhere.",
    project: "Turnkey Villa Interior",
  },
];

export const GALLERY_ITEMS = [
  { id: 1, title: "Marble-Backlit TV Wall & Console", category: "Living", city: "Jubilee Hills, Hyderabad", image: "/images/projects/ra-tv-marble-console.jpg" },
  { id: 2, title: "White & Black Pendant Island Kitchen", category: "Kitchen", city: "Kokapet, Hyderabad", image: "/images/projects/ra-island-kitchen-pendants.jpg" },
  { id: 3, title: "Warm Walnut Panelled Master Suite", category: "Bedroom", city: "Gachibowli, Hyderabad", image: "/images/projects/ra-master-walnut-panel.jpg" },
  { id: 4, title: "Sage & Glass Illuminated Crockery Unit", category: "Dining", city: "Tellapur, Hyderabad", image: "/images/projects/ra-sage-crockery-unit.jpg" },
  { id: 5, title: "Deep Navy Matte L-Shape Kitchen", category: "Kitchen", city: "Narsingi, Hyderabad", image: "/images/projects/ra-navy-lshape-kitchen.jpg" },
  { id: 6, title: "Walnut Arch & Circular Room Partition", category: "Living", city: "Banjara Hills, Hyderabad", image: "/images/projects/ra-walnut-arch-partition.jpg" },
  { id: 7, title: "Full-Width White Wardrobe & Vanity", category: "Bedroom", city: "Kondapur, Hyderabad", image: "/images/projects/ra-white-wardrobe-vanity.jpg" },
  { id: 8, title: "Glossy White & Glass U-Shape Kitchen", category: "Kitchen", city: "Neopolis, Hyderabad", image: "/images/projects/ra-ushape-gloss-kitchen.jpg" },
  { id: 9, title: "White Marble TV Unit & Glass Tower", category: "Living", city: "Financial District, Hyderabad", image: "/images/projects/ra-marble-tv-glass-tower.jpg" },
  { id: 10, title: "Fluted Study Desk & Wardrobe Suite", category: "Bedroom", city: "Madhapur, Hyderabad", image: "/images/projects/ra-fluted-study-wardrobe.jpg" },
  { id: 11, title: "Warm Walnut Parallel Kitchen", category: "Kitchen", city: "Kollur, Hyderabad", image: "/images/projects/ra-walnut-parallel-kitchen.jpg" },
  { id: 12, title: "Minimal Fluted Arch & LED Wall", category: "Living", city: "Jubilee Hills, Hyderabad", image: "/images/projects/ra-minimal-arch-panelling.jpg" },
  { id: 13, title: "Cloud-Arch Sliding Wardrobe", category: "Bedroom", city: "Kompally, Hyderabad", image: "/images/projects/ra-arch-sliding-wardrobe.jpg" },
  { id: 14, title: "Navy Kitchen & Cove False Ceiling", category: "Kitchen", city: "Manikonda, Hyderabad", image: "/images/projects/ra-navy-kitchen-ceiling.jpg" },
  { id: 15, title: "Custom Bay Window Lounge Seating", category: "Living", city: "Secunderabad, Hyderabad", image: "/images/projects/ra-bay-window-seating.jpg" },
  { id: 16, title: "Cove Ceiling & White Wardrobe Suite", category: "Bedroom", city: "Sainikpuri, Hyderabad", image: "/images/projects/ra-cove-wardrobe-suite.jpg" },
  { id: 17, title: "Sage & Black Profile Gloss Kitchen", category: "Kitchen", city: "Miyapur, Hyderabad", image: "/images/projects/ra-sage-black-kitchen.jpg" },
  { id: 18, title: "Contemporary Teal Headboard Bedroom", category: "Bedroom", city: "Kukatpally, Hyderabad", image: "/images/projects/ra-modern-teal-bedroom.jpg" },
  { id: 19, title: "LED Backlit Marble Vanity Wall", category: "Living", city: "Film Nagar, Hyderabad", image: "/images/projects/ra-led-marble-vanity.jpg" },
  { id: 20, title: "White & Black Glass Pantry Wall", category: "Dining", city: "Attapur, Hyderabad", image: "/images/projects/ra-white-black-pantry-wall.jpg" },
  { id: 21, title: "Beige Gloss Wardrobe & Seating Nook", category: "Bedroom", city: "LB Nagar, Hyderabad", image: "/images/projects/ra-beige-gloss-wardrobe.jpg" },
  { id: 22, title: "Brass & Marble 6-Seater Dining", category: "Dining", city: "Narsingi, Hyderabad", image: "/images/luxury-dining.jpg" },
  { id: 23, title: "Gold & Fluted LED Vanity Suite", category: "Bathroom", city: "Jubilee Hills, Hyderabad", image: "/images/projects/ra-luxury-vanity-gold.jpg" },
  { id: 24, title: "Oval LED Mirror & Fluted Vanity", category: "Bathroom", city: "Banjara Hills, Hyderabad", image: "/images/projects/ra-led-oval-mirror-vanity.jpg" },
  { id: 25, title: "Floating Grey Bathroom Vanity", category: "Bathroom", city: "Kokapet, Hyderabad", image: "/images/projects/ra-modern-grey-vanity.jpg" },
  { id: 26, title: "Classic Arched Vanity & Mirror", category: "Bathroom", city: "Film Nagar, Hyderabad", image: "/images/projects/ra-classic-arched-vanity.jpg" },
  { id: 27, title: "Frosted Sliding Shower Partition", category: "Bathroom", city: "Gachibowli, Hyderabad", image: "/images/projects/ra-frosted-shower-partition.jpg" },
  { id: 28, title: "Tinted Glass LED Wardrobe", category: "Bedroom", city: "Financial District, Hyderabad", image: "/images/projects/ra-tinted-glass-wardrobe-led.jpg" },
  { id: 29, title: "White & Glass Illuminated Display Wall", category: "Living", city: "Tellapur, Hyderabad", image: "/images/projects/ra-white-glass-display-wall.jpg" },
  { id: 30, title: "Warm LED Backlit TV Feature Unit", category: "Living", city: "Kondapur, Hyderabad", image: "/images/projects/ra-warm-led-tv-unit.jpg" },
  { id: 31, title: "Black Profile Crockery & Glass Unit", category: "Dining", city: "Madhapur, Hyderabad", image: "/images/projects/ra-black-profile-crockery.jpg" },
  { id: 32, title: "Amber Glass Bar & Crockery Console", category: "Dining", city: "Manikonda, Hyderabad", image: "/images/projects/ra-amber-glass-crockery-bar.jpg" },
  { id: 33, title: "Backlit Luxury Pooja Mandir", category: "Pooja", city: "Jubilee Hills, Hyderabad", image: "/images/projects/ra-luxury-pooja-mandir.jpg" },
  { id: 34, title: "Etched Glass Lotus Pooja Doors", category: "Pooja", city: "Kukatpally, Hyderabad", image: "/images/projects/ra-etched-glass-pooja-door.jpg" },
  { id: 35, title: "Gold Frame Glass Pooja Doors", category: "Pooja", city: "Kompally, Hyderabad", image: "/images/projects/ra-gold-frame-pooja-door.jpg" },
  { id: 36, title: "Brass Oval Arch Room Partition", category: "Partition", city: "Banjara Hills, Hyderabad", image: "/images/projects/ra-brass-oval-partition.jpg" },
  { id: 37, title: "Brass & Mirror Living Partition", category: "Partition", city: "Kokapet, Hyderabad", image: "/images/projects/ra-brass-mirror-partition.jpg" },
  { id: 38, title: "Modern Living Brass Divider", category: "Partition", city: "Narsingi, Hyderabad", image: "/images/projects/ra-living-brass-partition.jpg" },
  { id: 39, title: "Floral Inlay Brass Partition", category: "Partition", city: "Secunderabad, Hyderabad", image: "/images/projects/ra-floral-brass-partition.jpg" },
  { id: 40, title: "Fluted Walnut & Marble Living Room", category: "Living", city: "Jubilee Hills, Hyderabad", image: "/images/hero-living.jpg" },
  { id: 41, title: "Smoked Glass Wardrobe Master Suite", category: "Bedroom", city: "Kokapet, Hyderabad", image: "/images/master-bedroom.jpg" },
  { id: 42, title: "Cashmere & Quartz Island Kitchen", category: "Kitchen", city: "Neopolis, Hyderabad", image: "/images/modular-kitchen.jpg" },
  { id: 43, title: "Sage & Cream Acrylic Wardrobe Suite", category: "Bedroom", city: "Gachibowli, Hyderabad", image: "/images/exact-acrylic-pu.jpg" },
  { id: 44, title: "Fluted Arch Wall Panelling", category: "Living", city: "Banjara Hills, Hyderabad", image: "/images/svc-arch-wall.jpg" },
  { id: 45, title: "Backlit Marble & Walnut Feature Wall", category: "Living", city: "Film Nagar, Hyderabad", image: "/images/svc-marble-walnut.jpg" },
  { id: 46, title: "Geometric Slatted Walnut Accent Wall", category: "Living", city: "Kondapur, Hyderabad", image: "/images/svc-geometric-wood.jpg" },
  { id: 47, title: "Open-Plan Living & Staircase", category: "Living", city: "Kompally, Hyderabad", image: "/images/ra-apartment-living.jpg" },
  { id: 48, title: "Designer Cove False Ceiling", category: "Living", city: "Madhapur, Hyderabad", image: "/images/ra-false-ceiling.jpg" },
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
      "At RA Interspace, transparent itemized quotations lock in your pricing before production begins, eliminating mid-project cost escalations.",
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
    a: "Once your 3D designs and material swatches are signed off, our in-house execution team schedules materials, daily supervision, and milestone tracking with a dedicated project manager.",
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
