export interface HyderabadArea {
  slug: string;
  name: string;
  zone: string;
  pincode: string;
  homeTypes: string;
  communities: string;
  distanceFromHub: string;
  summary: string;
  popularWorks: string[];
  faqs: { q: string; a: string }[];
  galleryImages: string[];
}

export const BORABANDA_ADDRESS =
  "Allapur Rd, near JK Point, Swaraj Nagar, Borabanda, Hyderabad, Telangana 500114";

export const HYDERABAD_AREAS: HyderabadArea[] = [
  {
    slug: "borabanda",
    name: "Borabanda",
    zone: "Core & Central Hyderabad",
    pincode: "500114",
    homeTypes: "2BHK & 3BHK Apartments, Independent Floors",
    communities: "Swaraj Nagar, Allapur Road, Moti Nagar, Gayatri Nagar",
    distanceFromHub: "Home Base — Same-Day Site Visit",
    summary:
      "Located right next to our Swaraj Nagar, Borabanda hub, homeowners get the fastest site measurements, material swatch reviews, and 40-day turnkey execution for modular kitchens, wardrobes, and full-home renovations.",
    popularWorks: ["Space-Saving Modular Kitchens", "Full-Height Hinged Wardrobes", "Putty, Primer & Emulsion Painting", "False Ceiling & LED Profiles"],
    faqs: [
      { q: "How fast can you visit my home in Borabanda?", a: "Since our head hub is on Allapur Rd, Swaraj Nagar, Borabanda, we offer same-day or next-day free site measurement." },
      { q: "Do you handle full 2BHK & 3BHK home interiors in Borabanda?", a: "Yes—kitchens, wardrobes, TV units, electrical wiring, false ceilings, and painting are all executed in-house." },
    ],
    galleryImages: ["/images/projects/ra-tv-marble-console.jpg", "/images/projects/ra-navy-lshape-kitchen.jpg", "/images/projects/ra-white-wardrobe-vanity.jpg"],
  },
  {
    slug: "jubilee-hills",
    name: "Jubilee Hills",
    zone: "Core & Central Hyderabad",
    pincode: "500033",
    homeTypes: "Luxury Villas, Duplexes & Bespoke Residences",
    communities: "Road No. 12, Road No. 36, Peddamma Temple Enclave, Prashasan Nagar",
    distanceFromHub: "15 mins from our Borabanda hub",
    summary:
      "Architectural villa and residence interiors across Jubilee Hills featuring fluted walnut wall panelling, tinted glass walk-in wardrobes, PU-finish modular kitchens, and custom cove ceiling lighting.",
    popularWorks: ["Walk-In Tinted Glass Wardrobes", "Fluted Walnut TV & Accent Walls", "PU & Acrylic Modular Kitchens", "Luxury Emulsion & Cove Lighting"],
    faqs: [
      { q: "Do you take up full villa renovations in Jubilee Hills?", a: "Yes, we handle turnkey luxury villas, duplexes, and independent floors including woodwork, lighting, and civil refinements." },
      { q: "What materials do you use for humid kitchens and master suites?", a: "IS:710 BWP marine plywood in wet zones and high-density HDHMR with German PUR edge-banding and Hettich soft-close hardware." },
    ],
    galleryImages: ["/images/projects/ra-walnut-arch-partition.jpg", "/images/projects/ra-master-walnut-panel.jpg", "/images/projects/ra-island-kitchen-pendants.jpg"],
  },
  {
    slug: "banjara-hills",
    name: "Banjara Hills",
    zone: "Core & Central Hyderabad",
    pincode: "500034",
    homeTypes: "Premium Apartments, Independent Homes & Penthouses",
    communities: "Road No. 1, Road No. 10, Road No. 12, MLA Colony",
    distanceFromHub: "20 mins from our Borabanda hub",
    summary:
      "Tailored residential interiors for Banjara Hills apartments and independent homes—combining warm marble-look wall panelling, illuminated crockery bars, and whisper-quiet Hettich modular storage.",
    popularWorks: ["Marble-Backlit TV Consoles", "Illuminated Crockery & Bar Units", "Custom Headboard Accent Walls", "End-to-End Electrical & Painting"],
    faqs: [
      { q: "Can you customize interiors for older apartments in Banjara Hills?", a: "Yes, we specialize in modernizing existing residences with concealed wiring, fresh painting, false ceilings, and modular furniture." },
      { q: "Do you also execute commercial offices in Banjara Hills?", a: "For commercial office and showroom fit-outs, visit our sister site racontractor.in." },
    ],
    galleryImages: ["/images/projects/ra-marble-tv-glass-tower.jpg", "/images/projects/ra-minimal-arch-panelling.jpg", "/images/projects/ra-ushape-gloss-kitchen.jpg"],
  },
  {
    slug: "gachibowli",
    name: "Gachibowli",
    zone: "West Hyderabad (IT Corridor)",
    pincode: "500032",
    homeTypes: "2BHK, 3BHK & 4BHK Gated-Community Flats",
    communities: "My Home Vihanga, Aparna Sarovar, Jayabheri Pine Valley, Indis Viva City",
    distanceFromHub: "25 mins from our Borabanda hub",
    summary:
      "Possession-ready turnkey home interiors for Gachibowli's premier gated communities—delivered on a crisp 40-working-day timeline with factory-finished edge-banding and zero messy site carpentry.",
    popularWorks: ["L-Shape & Parallel Modular Kitchens", "Floor-to-Ceiling Sliding Wardrobes", "WFH Study Desk & Bookshelf Suites", "Cove False Ceiling & LED Lights"],
    faqs: [
      { q: "Do you coordinate with Gachibowli gated-community society rules?", a: "Yes, our project manager handles work permits, material timings, and dust-free modular installation." },
      { q: "What is the handover timeline for a 3BHK flat in Gachibowli?", a: "Standard turnkey modular handover is 40 working days after final 3D design sign-off." },
    ],
    galleryImages: ["/images/projects/ra-fluted-study-wardrobe.jpg", "/images/projects/ra-navy-kitchen-ceiling.jpg", "/images/projects/ra-cove-wardrobe-suite.jpg"],
  },
  {
    slug: "kokapet",
    name: "Kokapet",
    zone: "West Hyderabad (Rangareddy Corridor)",
    pincode: "500075",
    homeTypes: "High-Rise 3BHK & 4BHK Sky-Villas",
    communities: "Neopolis, Rajapushpa Casa Luxura, My Home Tarkshya, Brigade Neopolis, SAS Crown",
    distanceFromHub: "30 mins from our Borabanda hub",
    summary:
      "High-rise turnkey interiors tailored for Kokapet & Neopolis luxury towers—featuring handle-less acrylic/PU kitchens, full-wall fluted panels, walk-in wardrobes, and warm architectural lighting.",
    popularWorks: ["Island & U-Shape Luxury Kitchens", "Walk-In Glass Wardrobes", "Fluted Arch & Marble Panelling", "Smart Profile & Cove Lighting"],
    faqs: [
      { q: "Do you execute brand-new bare-shell flats in Kokapet?", a: "Yes, we handle everything from concealed electrical changes and false ceiling to modular kitchens, wardrobes, and painting." },
      { q: "Can we see material samples before production?", a: "Yes, we bring curated laminate, acrylic, PU, glass, and Hettich hardware swatches directly to your site or studio." },
    ],
    galleryImages: ["/images/projects/ra-island-kitchen-pendants.jpg", "/images/projects/ra-walnut-parallel-kitchen.jpg", "/images/projects/ra-led-marble-vanity.jpg"],
  },
  {
    slug: "financial-district",
    name: "Financial District",
    zone: "West Hyderabad (IT Corridor)",
    pincode: "500032",
    homeTypes: "New 2.5BHK, 3BHK & 4BHK Apartments",
    communities: "Nanakramguda, My Home Nishada, Prestige High Fields, WaveRock Enclave",
    distanceFromHub: "30 mins from our Borabanda hub",
    summary:
      "Modern, minimalist home interiors crafted for busy IT families in the Financial District & Nanakramguda—with transparent itemized BOQs and single-point project tracking.",
    popularWorks: ["Anti-Fingerprint Matte Kitchens", "Full-Height Wardrobes with Lofts", "Integrated Home Office Desks", "Designer TV Walls & Crockery Units"],
    faqs: [
      { q: "Can I get an online 3D walkthrough before moving to Hyderabad?", a: "Yes! We share photorealistic 3D designs and video progress updates for NRI and relocating homeowners." },
      { q: "What materials do you use for modular cabinets?", a: "We use IS:710 BWP marine plywood in wet zones and high-density HDHMR with genuine Hettich/Hafele hardware." },
    ],
    galleryImages: ["/images/projects/ra-ushape-gloss-kitchen.jpg", "/images/projects/ra-modern-teal-bedroom.jpg", "/images/projects/ra-white-black-pantry-wall.jpg"],
  },
  {
    slug: "tellapur",
    name: "Tellapur",
    zone: "West Hyderabad (Growth Corridor)",
    pincode: "502032",
    homeTypes: "Spacious 2.5BHK & 3BHK Gated Apartments",
    communities: "My Home Tridasa, Rajapushpa Imperia, Aparna Zenon, Honer Aquantis",
    distanceFromHub: "35 mins from our Borabanda hub",
    summary:
      "Complete possession-ready interior execution for Tellapur's fastest-growing gated communities—covering modular kitchens, wardrobes, pooja units, false ceilings, and interior painting.",
    popularWorks: ["Tall Pantry Modular Kitchens", "Custom Backlit Pooja Units", "Sliding & Hinged Wardrobes", "Balcony & Bay Window Seating"],
    faqs: [
      { q: "Is the pricing transparent with zero hidden charges?", a: "Yes, every project starts with a clear itemized quote detailing boards, finishes, hardware, and timelines." },
      { q: "Do you provide painting and electrical work together?", a: "Yes, our in-house teams handle electrical, painting, false ceiling, and woodwork under one roof." },
    ],
    galleryImages: ["/images/projects/ra-sage-crockery-unit.jpg", "/images/projects/ra-arch-sliding-wardrobe.jpg", "/images/projects/ra-walnut-parallel-kitchen.jpg"],
  },
  {
    slug: "narsingi",
    name: "Narsingi",
    zone: "West Hyderabad (Growth Corridor)",
    pincode: "500089",
    homeTypes: "3BHK Flats & Gated Villa Communities",
    communities: "Hallmark Skyrena, Lansum Encanto, Rajapushpa Provincia, My Home Avatar",
    distanceFromHub: "25 mins from our Borabanda hub",
    summary:
      "Refined residential interiors in Narsingi tailored for modern family living—mixing durable BWP marine ply kitchens, soft-close bedroom suites, and warm architectural dining spaces.",
    popularWorks: ["U-Shape & L-Shape Kitchens", "Master & Kids Bedroom Suites", "Glass-Front Crockery Displays", "Cove Lighting & Painting"],
    faqs: [
      { q: "What is the best finish for high-use family kitchens in Narsingi?", a: "BWP marine plywood carcass with high-pressure laminate, acrylic, or matte PU shutters for easy cleaning and longevity." },
      { q: "Do you handle custom pooja units and partitions?", a: "Yes, CNC, fluted wood, and tinted glass partitions and backlit pooja units are custom-built to your layout." },
    ],
    galleryImages: ["/images/projects/ra-navy-lshape-kitchen.jpg", "/images/projects/ra-beige-gloss-wardrobe.jpg", "/images/projects/ra-bay-window-seating.jpg"],
  },
  {
    slug: "kondapur",
    name: "Kondapur",
    zone: "West Hyderabad (IT Corridor)",
    pincode: "500084",
    homeTypes: "2BHK & 3BHK Apartments Near IT Hubs",
    communities: "Botanical Garden Road, Raghavendra Colony, Whitefields, Serilingampally",
    distanceFromHub: "20 mins from our Borabanda hub",
    summary:
      "Smart, storage-rich apartment interiors in Kondapur built for everyday convenience—featuring ergonomic kitchens, WFH study corners, loft wardrobes, and crisp factory finishes.",
    popularWorks: ["Ergonomic Modular Kitchens", "Full-Height Loft Wardrobes", "Floating TV Units", "Study Desks & Bookshelves"],
    faqs: [
      { q: "How long does a 2BHK interior take in Kondapur?", a: "Typically 35–40 working days once designs and material swatches are finalized." },
      { q: "Do you include Hettich soft-close hardware?", a: "Yes, we use genuine Hettich/Hafele soft-close hinges and tandem channels across kitchens and wardrobes." },
    ],
    galleryImages: ["/images/projects/ra-fluted-study-wardrobe.jpg", "/images/projects/ra-sage-black-kitchen.jpg", "/images/projects/ra-tv-marble-console.jpg"],
  },
  {
    slug: "madhapur",
    name: "Madhapur",
    zone: "West Hyderabad (IT Corridor)",
    pincode: "500081",
    homeTypes: "Modern Apartments, Studios & Duplexes",
    communities: "Ayyappa Society, Kavuri Hills, 100 Feet Road, Image Gardens",
    distanceFromHub: "15 mins from our Borabanda hub",
    summary:
      "Quick-turnaround residential interiors in Madhapur & Kavuri Hills—just 15 minutes from our Borabanda hub—ideal for modern apartments needing sleek kitchens, wardrobes, and mood lighting.",
    popularWorks: ["Compact Modular Kitchens", "Sliding Mirror & Glass Wardrobes", "Backlit TV Feature Walls", "Electrical & False Ceiling Upgrades"],
    faqs: [
      { q: "Can you maximize storage in a compact Madhapur 2BHK?", a: "Yes—overhead lofts, hydraulic beds, floating consoles, and tall kitchen pantry units keep spaces open and clutter-free." },
      { q: "Need office fit-out in Madhapur?", a: "Our commercial division RA Contractor (racontractor.in) handles offices and co-working spaces across Madhapur." },
    ],
    galleryImages: ["/images/projects/ra-modern-teal-bedroom.jpg", "/images/projects/ra-white-black-pantry-wall.jpg", "/images/projects/ra-minimal-arch-panelling.jpg"],
  },
  {
    slug: "hitec-city",
    name: "HITEC City",
    zone: "West Hyderabad (IT Corridor)",
    pincode: "500081",
    homeTypes: "High-Rise Apartments & Executive Flats",
    communities: "Cyberabad, Shilpakala Vedika Enclave, Raidurg, Mindspace Belt",
    distanceFromHub: "18 mins from our Borabanda hub",
    summary:
      "Contemporary turnkey interiors for HITEC City & Raidurg apartments—featuring sleek matte finishes, concealed wiring, noise-free installation, and end-to-end project management.",
    popularWorks: ["Handle-Less Modern Kitchens", "Floor-to-Ceiling Wardrobes", "Smart Lighting & False Ceilings", "Custom Study & Media Walls"],
    faqs: [
      { q: "Do you handle weekend-friendly consultations?", a: "Yes, our design architects are available for weekend site visits and studio meetings by appointment." },
      { q: "Are electrical & painting included?", a: "We offer them as part of your custom turnkey quote so you deal with just one accountable team." },
    ],
    galleryImages: ["/images/projects/ra-marble-tv-glass-tower.jpg", "/images/projects/ra-navy-kitchen-ceiling.jpg", "/images/projects/ra-cove-wardrobe-suite.jpg"],
  },
  {
    slug: "kukatpally",
    name: "Kukatpally (KPHB)",
    zone: "North & East Metro Corridor",
    pincode: "500072",
    homeTypes: "2BHK, 3BHK Apartments & Family Homes",
    communities: "KPHB Colony, JNTU Road, Rainbow Vistas, Lodha Bellezza, Vivekananda Nagar",
    distanceFromHub: "15 mins from our Borabanda hub",
    summary:
      "Durable, value-driven home interiors across Kukatpally & KPHB—crafted with moisture-resistant boards, custom pooja units, spacious kitchens, and full-height wardrobes.",
    popularWorks: ["Heavy-Duty BWP Kitchens", "Full-Height Bedroom Wardrobes", "Custom Pooja Units & Crockery", "Putty, Primer & Royale Painting"],
    faqs: [
      { q: "Do you work in KPHB high-rise gated societies?", a: "Yes, we regularly execute residential apartments across KPHB, Rainbow Vistas, and nearby communities." },
      { q: "Can I get a free itemized quote first?", a: "Yes—book a free site visit and receive a clear room-wise estimate tailored to your exact floor plan." },
    ],
    galleryImages: ["/images/projects/ra-ushape-gloss-kitchen.jpg", "/images/projects/ra-white-wardrobe-vanity.jpg", "/images/projects/ra-sage-crockery-unit.jpg"],
  },
  {
    slug: "miyapur",
    name: "Miyapur",
    zone: "North & East Metro Corridor",
    pincode: "500049",
    homeTypes: "Gated Community Apartments & Independent Houses",
    communities: "Bollaram Road, Madinaguda, Hafeezpet, Chandanagar Belt",
    distanceFromHub: "25 mins from our Borabanda hub",
    summary:
      "Complete modular interiors for Miyapur metro-corridor homes—combining practical storage, clean contemporary aesthetics, and dependable 40-day project completion.",
    popularWorks: ["L-Shape & U-Shape Kitchens", "Sliding & Hinged Wardrobes", "False Ceiling & LED Fittings", "TV Units & Foyer Shoe Racks"],
    faqs: [
      { q: "Do you cover Madinaguda and Hafeezpet too?", a: "Yes, our team serves Miyapur, Madinaguda, Hafeezpet, and Chandanagar with no extra visit charge." },
      { q: "How do you ensure quality for modular woodwork?", a: "Every cabinet is built with calibrated IS:710 BWP ply/HDHMR and inspected at each stage by our dedicated site supervisor." },
    ],
    galleryImages: ["/images/projects/ra-sage-black-kitchen.jpg", "/images/projects/ra-arch-sliding-wardrobe.jpg", "/images/projects/ra-tv-marble-console.jpg"],
  },
  {
    slug: "manikonda",
    name: "Manikonda",
    zone: "West Hyderabad (Rangareddy Corridor)",
    pincode: "500089",
    homeTypes: "Gated Apartments, Independent Floors & Villas",
    communities: "Puppalaguda, Alkapur Township, Lanco Hills, Neknampur",
    distanceFromHub: "22 mins from our Borabanda hub",
    summary:
      "Bespoke apartment and villa interiors across Manikonda, Puppalaguda & Alkapur Township—engineered for everyday durability, soft-close comfort, and timeless modern warmth.",
    popularWorks: ["Modular Kitchens + Tall Units", "Master Bedroom Suites", "Walnut Partition & TV Consoles", "Interior Painting & Electrical"],
    faqs: [
      { q: "Do you execute homes in Alkapur Township & Puppalaguda?", a: "Yes, we actively work across Manikonda, Alkapur Township, Lanco Hills, and Neknampur." },
      { q: "Can we customize every laminate and glass color?", a: "100%! Every shutter finish, glass tint, handle, and lighting temperature is customized to your taste." },
    ],
    galleryImages: ["/images/projects/ra-walnut-arch-partition.jpg", "/images/projects/ra-master-walnut-panel.jpg", "/images/projects/ra-navy-lshape-kitchen.jpg"],
  },
  {
    slug: "kompally",
    name: "Kompally",
    zone: "North Hyderabad",
    pincode: "500100",
    homeTypes: "Independent Villas, Duplexes & Gated Apartments",
    communities: "Suchitra, Gundlapochampally, Dhulapally, Petbasheerabad",
    distanceFromHub: "30 mins from our Borabanda hub",
    summary:
      "Turnkey villa and apartment interiors in Kompally & Suchitra—delivering spacious modular kitchens, bay-window lounge seating, custom wardrobes, and warm ceiling lighting.",
    popularWorks: ["Villa Kitchens & Utility Units", "Custom Bay Window Seating", "Full-Height Wardrobes & Dressers", "Wall Panelling & Painting"],
    faqs: [
      { q: "Do you handle full duplex villa woodwork in Kompally?", a: "Yes, we design and execute entire multi-floor villas including kitchens, bedrooms, living walls, and lighting." },
      { q: "What materials resist termites and moisture?", a: "IS:710 BWP marine ply and calibrated HDHMR boards with factory edge-banding." },
    ],
    galleryImages: ["/images/projects/ra-bay-window-seating.jpg", "/images/projects/ra-walnut-parallel-kitchen.jpg", "/images/projects/ra-beige-gloss-wardrobe.jpg"],
  },
  {
    slug: "secunderabad",
    name: "Secunderabad",
    zone: "North & Central Hyderabad",
    pincode: "500003",
    homeTypes: "Heritage Homes, Independent Houses & Apartments",
    communities: "Marredpally, Tarnaka, Bowenpally, Trimulgherry, Karkhana",
    distanceFromHub: "25 mins from our Borabanda hub",
    summary:
      "Thoughtful home renovations and modular interiors across Secunderabad—upgrading classic residences with concealed electrical wiring, sleek kitchens, modern wardrobes, and crisp painting.",
    popularWorks: ["Home Renovation & False Ceilings", "Modern Modular Kitchens", "Crockery & Display Units", "Full-Home Painting & Electrical"],
    faqs: [
      { q: "Do you renovate older independent houses in Secunderabad?", a: "Yes, we coordinate civil modifications, rewiring, painting, false ceiling, and new modular furniture seamlessly." },
      { q: "Do you cover Bowenpally & Marredpally?", a: "Yes, we cover all of Secunderabad including Marredpally, Bowenpally, Tarnaka, and Trimulgherry." },
    ],
    galleryImages: ["/images/projects/ra-ushape-gloss-kitchen.jpg", "/images/projects/ra-minimal-arch-panelling.jpg", "/images/projects/ra-cove-wardrobe-suite.jpg"],
  },
  {
    slug: "begumpet",
    name: "Begumpet",
    zone: "Core & Central Hyderabad",
    pincode: "500016",
    homeTypes: "Premium Apartments & Independent Residences",
    communities: "Prakash Nagar, Greenlands, Kundanbagh, Brahmanwadi",
    distanceFromHub: "18 mins from our Borabanda hub",
    summary:
      "Refined apartment and home interiors in Begumpet featuring crisp lighting layouts, modular kitchens, glass-front crockery displays, and tailored bedroom storage.",
    popularWorks: ["Modular Kitchen Upgrades", "Luxury Emulsion Painting", "Glass-Front Crockery Units", "Wardrobes & False Ceilings"],
    faqs: [
      { q: "Can we upgrade just our kitchen and wardrobes in Begumpet?", a: "Yes, we take up both full-home turnkey interiors and room-specific modular upgrades." },
      { q: "Where is your closest office?", a: "Our main hub in Borabanda is just 15–18 minutes away from Begumpet." },
    ],
    galleryImages: ["/images/projects/ra-led-marble-vanity.jpg", "/images/projects/ra-white-wardrobe-vanity.jpg", "/images/projects/ra-sage-black-kitchen.jpg"],
  },
  {
    slug: "ameerpet",
    name: "Ameerpet",
    zone: "Core & Central Hyderabad",
    pincode: "500016",
    homeTypes: "Apartments, Flats & Family Residences",
    communities: "SR Nagar, Panjagutta, Balkampet, Maitrivanam",
    distanceFromHub: "12 mins from our Borabanda hub",
    summary:
      "Fast-response residential interior execution in Ameerpet & SR Nagar—right next to our Borabanda hub—ideal for smart 2BHK/3BHK upgrades, kitchens, painting, and false ceilings.",
    popularWorks: ["Space-Saving Kitchens", "Wardrobes & Loft Storage", "Electrical Rewiring & LED Lights", "Fresh Putty & Paint Finishes"],
    faqs: [
      { q: "How close is your team to Ameerpet & SR Nagar?", a: "Just 10–12 minutes from our Borabanda hub, making site supervision quick and consistent." },
      { q: "Do you handle minor civil cutting and wall repairs?", a: "Yes, non-structural wall cutting, conduit chasing, and smooth plaster repair are handled by our in-house team." },
    ],
    galleryImages: ["/images/projects/ra-tv-marble-console.jpg", "/images/projects/ra-white-black-pantry-wall.jpg", "/images/projects/ra-arch-sliding-wardrobe.jpg"],
  },
  {
    slug: "yousufguda",
    name: "Yousufguda",
    zone: "Core & Central Hyderabad",
    pincode: "500045",
    homeTypes: "2BHK & 3BHK Apartments, Independent Houses",
    communities: "Madhura Nagar, Vengal Rao Nagar, Krishna Nagar, Rahmat Nagar",
    distanceFromHub: "8 mins from our Borabanda hub",
    summary:
      "Neighbourhood home interior experts in Yousufguda, Madhura Nagar & Krishna Nagar—offering rapid site visits, transparent pricing, and factory-finished modular woodwork.",
    popularWorks: ["Modular Kitchens & Chimney Setup", "Hinged & Sliding Wardrobes", "Designer TV Feature Walls", "False Ceiling & Painting"],
    faqs: [
      { q: "Can we visit your Borabanda hub from Yousufguda?", a: "Yes, it is only 8 minutes away on Allapur Rd, Swaraj Nagar, Borabanda." },
      { q: "Do you provide free estimates in Yousufguda?", a: "Yes, call +91 83748 97487 or fill the estimate form for a free site measurement." },
    ],
    galleryImages: ["/images/projects/ra-navy-lshape-kitchen.jpg", "/images/projects/ra-modern-teal-bedroom.jpg", "/images/projects/ra-fluted-study-wardrobe.jpg"],
  },
  {
    slug: "film-nagar",
    name: "Film Nagar",
    zone: "Core & Central Hyderabad",
    pincode: "500096",
    homeTypes: "Luxury Villas, Independent Residences & Penthouses",
    communities: "Film Nagar Phase I & II, Shaikpet Enclave, Jubilee Hills Border",
    distanceFromHub: "18 mins from our Borabanda hub",
    summary:
      "Bespoke luxury interiors for Film Nagar villas and residences—crafted with walnut wood panelling, marble-finish media walls, cove ceilings, and premium European hardware.",
    popularWorks: ["Bespoke Walnut Wall Panelling", "Walk-In Glass Wardrobes", "Island Modular Kitchens", "Architectural Cove Lighting"],
    faqs: [
      { q: "Do you offer custom architectural detailing for Film Nagar villas?", a: "Yes, every panel, ceiling layer, brass inlay, and wardrobe profile is custom-detailed to your design vision." },
      { q: "How is quality controlled?", a: "All panels undergo CNC cutting, PUR edge-banding, and multi-stage inspection before site assembly." },
    ],
    galleryImages: ["/images/projects/ra-island-kitchen-pendants.jpg", "/images/projects/ra-master-walnut-panel.jpg", "/images/projects/ra-walnut-arch-partition.jpg"],
  },
  {
    slug: "sainikpuri",
    name: "Sainikpuri",
    zone: "North & East Metro Corridor",
    pincode: "500094",
    homeTypes: "Independent Villas, Duplexes & Family Apartments",
    communities: "AS Rao Nagar, Yapral, Kapra, Defence Colony, Ecil Belt",
    distanceFromHub: "35 mins from our Borabanda hub",
    summary:
      "Warm, enduring residential interiors for Sainikpuri, Yapral & AS Rao Nagar homes—pairing generous kitchens, elegant pooja spaces, and full-height bedroom storage.",
    popularWorks: ["Family-Size Modular Kitchens", "Full-Height Wardrobes", "Dining Crockery Displays", "Complete Painting & Ceilings"],
    faqs: [
      { q: "Do you cover Yapral and AS Rao Nagar?", a: "Yes, we serve Sainikpuri, Yapral, AS Rao Nagar, Alwal, and ECIL." },
      { q: "Is on-site dust kept minimal?", a: "Yes, modular units are pre-finished before delivery so site installation is fast and clean." },
    ],
    galleryImages: ["/images/projects/ra-sage-crockery-unit.jpg", "/images/projects/ra-beige-gloss-wardrobe.jpg", "/images/projects/ra-bay-window-seating.jpg"],
  },
  {
    slug: "uppal",
    name: "Uppal",
    zone: "East Hyderabad",
    pincode: "500039",
    homeTypes: "2BHK, 3BHK Apartments & Independent Homes",
    communities: "Nagole, Habsiguda, Nacharam, Boduppal, Peerzadiguda",
    distanceFromHub: "35 mins from our Borabanda hub",
    summary:
      "Affordable, factory-finished home interiors for Uppal, Habsiguda & Nagole—combining moisture-resistant modular kitchens, smart wardrobes, and smooth painting finishes.",
    popularWorks: ["Modular Kitchens & Hardware", "Bedroom Wardrobes & Lofts", "False Ceiling & LED Profiles", "Putty, Primer & Painting"],
    faqs: [
      { q: "Do you cover Habsiguda, Nagole & Boduppal?", a: "Yes, our execution team serves the entire East Hyderabad metro corridor." },
      { q: "Do you give a written timeline before starting?", a: "Yes, every approved project includes a milestone schedule and 40-day handover target." },
    ],
    galleryImages: ["/images/projects/ra-navy-kitchen-ceiling.jpg", "/images/projects/ra-white-wardrobe-vanity.jpg", "/images/projects/ra-marble-tv-glass-tower.jpg"],
  },
  {
    slug: "lb-nagar",
    name: "LB Nagar",
    zone: "East & South Hyderabad",
    pincode: "500074",
    homeTypes: "2BHK, 3BHK Flats & Independent Houses",
    communities: "Kothapet, Dilsukhnagar, Vanasthalipuram, Hastinapuram, Hayathnagar",
    distanceFromHub: "40 mins from our Borabanda hub",
    summary:
      "Complete residential interiors across LB Nagar, Kothapet & Vanasthalipuram—offering durable BWP kitchens, custom bedroom wardrobes, electrical work, and luxury emulsion painting.",
    popularWorks: ["Durable Modular Kitchens", "Wardrobes & Study Units", "Crockery & TV Display Units", "Full-Home Painting & Electrical"],
    faqs: [
      { q: "Do you execute independent house interiors in Vanasthalipuram?", a: "Yes, we handle both gated-community apartments and independent houses across South-East Hyderabad." },
      { q: "How do I book a free consultation?", a: "Call +91 83748 97487 or click Free Estimate to schedule your site measurement." },
    ],
    galleryImages: ["/images/projects/ra-cove-wardrobe-suite.jpg", "/images/projects/ra-ushape-gloss-kitchen.jpg", "/images/projects/ra-led-marble-vanity.jpg"],
  },
];
