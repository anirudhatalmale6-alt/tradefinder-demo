// Sample data for the TradeFinder demo.
// In the real MVP this comes from a PostgreSQL API (categories, tradesperson_profiles, reviews tables).

const CATEGORIES = [
  { slug: "plumbing",     name: "Plumbing",        icon: "🔧" },
  { slug: "electrical",   name: "Electrical",      icon: "⚡" },
  { slug: "carpentry",    name: "Carpentry",       icon: "🪚" },
  { slug: "painting",     name: "Painting & Dec",  icon: "🎨" },
  { slug: "roofing",      name: "Roofing",         icon: "🏠" },
  { slug: "heating",      name: "Heating & Gas",   icon: "🔥" },
  { slug: "gardening",    name: "Gardening",       icon: "🌿" },
  { slug: "tiling",       name: "Tiling",          icon: "🧱" },
];

const CITIES = ["London", "Manchester", "Birmingham", "Leeds", "Bristol", "Liverpool", "Glasgow"];

const TRADIES = [
  {
    id: 1, name: "Anderson Plumbing & Heating", trade: "plumbing", city: "London",
    owner: "James Anderson", rating: 4.9, reviews: 187, years: 12, verified: true, response: "within 1 hour",
    tagline: "Emergency & general plumbing, 24/7 callouts across Greater London.",
    services: ["Leak repairs", "Boiler servicing", "Bathroom installs", "Blocked drains"],
    areas: ["London", "Croydon", "Bromley"],
    color: "#1f6feb",
    portfolio: ["Bathroom refit — Clapham", "New boiler — Ealing", "Kitchen sink & waste"],
    reviewList: [
      { by: "Sarah M.", stars: 5, text: "Turned up on time, fixed our leak in under an hour. Tidy and polite." },
      { by: "David R.", stars: 5, text: "Fitted a new bathroom for us. Excellent finish, fair price." },
      { by: "Priya K.", stars: 4, text: "Good work on the boiler, would use again." },
    ],
  },
  {
    id: 2, name: "BrightSpark Electrical", trade: "electrical", city: "London",
    owner: "Michael Owusu", rating: 4.8, reviews: 142, years: 9, verified: true, response: "within 2 hours",
    tagline: "NICEIC-registered electricians. Rewires, EV chargers, fault finding.",
    services: ["Full rewires", "EV charger install", "Fuse boards", "Lighting"],
    areas: ["London", "Watford", "Enfield"],
    color: "#e08a1e",
    portfolio: ["EV charger — Islington", "Consumer unit upgrade", "Garden lighting"],
    reviewList: [
      { by: "Tom H.", stars: 5, text: "Installed our EV charger next day. Clean, professional job." },
      { by: "Ella F.", stars: 5, text: "Sorted a tricky fault two other electricians couldn't find." },
    ],
  },
  {
    id: 3, name: "Craft & Co Carpentry", trade: "carpentry", city: "Manchester",
    owner: "Daniel White", rating: 4.9, reviews: 96, years: 15, verified: true, response: "same day",
    tagline: "Bespoke joinery, fitted wardrobes, and kitchen fitting.",
    services: ["Fitted wardrobes", "Kitchen fitting", "Doors & skirting", "Bespoke shelving"],
    areas: ["Manchester", "Salford", "Stockport"],
    color: "#8a5a2b",
    portfolio: ["Walk-in wardrobe — Didsbury", "Oak staircase", "Kitchen install — Sale"],
    reviewList: [
      { by: "Rachel B.", stars: 5, text: "Beautiful fitted wardrobes, exactly what we wanted." },
      { by: "Mark T.", stars: 5, text: "Proper craftsman. Worth every penny." },
    ],
  },
  {
    id: 4, name: "Perfect Finish Decorators", trade: "painting", city: "London",
    owner: "Sofia Rossi", rating: 4.7, reviews: 113, years: 8, verified: true, response: "within 3 hours",
    tagline: "Interior & exterior painting, wallpapering and plaster repairs.",
    services: ["Interior painting", "Exterior painting", "Wallpapering", "Plaster repair"],
    areas: ["London", "Richmond", "Kingston"],
    color: "#b23a6f",
    portfolio: ["Full house repaint — Putney", "Feature wall", "Victorian exterior"],
    reviewList: [
      { by: "Nina P.", stars: 5, text: "Immaculate work, no mess left behind." },
      { by: "Greg L.", stars: 4, text: "Great job on the exterior, slight delay but kept me updated." },
    ],
  },
  {
    id: 5, name: "SummitTop Roofing", trade: "roofing", city: "Birmingham",
    owner: "Kevin Doyle", rating: 4.8, reviews: 78, years: 20, verified: true, response: "within 1 day",
    tagline: "Roof repairs, re-roofs, flat roofs and guttering. Fully insured.",
    services: ["Roof repairs", "Full re-roof", "Flat roofs", "Guttering"],
    areas: ["Birmingham", "Solihull", "Dudley"],
    color: "#3a7d5d",
    portfolio: ["Full re-roof — Edgbaston", "Chimney repointing", "Flat roof — garage"],
    reviewList: [
      { by: "Alan W.", stars: 5, text: "Fixed storm damage quickly and fairly priced." },
      { by: "Carol D.", stars: 5, text: "Honest and reliable, explained everything clearly." },
    ],
  },
  {
    id: 6, name: "WarmHome Heating & Gas", trade: "heating", city: "Manchester",
    owner: "Robert Shaw", rating: 4.9, reviews: 154, years: 11, verified: true, response: "within 2 hours",
    tagline: "Gas Safe engineers. Boiler installs, servicing and central heating.",
    services: ["Boiler installation", "Annual servicing", "Radiators", "Power flushing"],
    areas: ["Manchester", "Bolton", "Bury"],
    color: "#c0492b",
    portfolio: ["Combi boiler swap — Bury", "Full CH system", "Smart thermostat"],
    reviewList: [
      { by: "Helen G.", stars: 5, text: "New boiler fitted in a day, no fuss. Highly recommend." },
      { by: "Ian M.", stars: 5, text: "Great service, very knowledgeable." },
    ],
  },
  {
    id: 7, name: "GreenLeaf Gardens", trade: "gardening", city: "Bristol",
    owner: "Emma Clarke", rating: 4.7, reviews: 64, years: 7, verified: true, response: "within 4 hours",
    tagline: "Garden design, landscaping, fencing and regular maintenance.",
    services: ["Landscaping", "Fencing", "Turfing", "Maintenance"],
    areas: ["Bristol", "Bath", "Portishead"],
    color: "#4a8f3c",
    portfolio: ["Full garden makeover", "New patio & fence", "Front garden redesign"],
    reviewList: [
      { by: "Peter S.", stars: 5, text: "Transformed our overgrown garden. Delighted." },
      { by: "Lucy A.", stars: 4, text: "Lovely patio, tidy team." },
    ],
  },
  {
    id: 8, name: "AceTile Studio", trade: "tiling", city: "Leeds",
    owner: "Hassan Ali", rating: 4.8, reviews: 89, years: 10, verified: true, response: "same day",
    tagline: "Wall & floor tiling, wet rooms and natural stone.",
    services: ["Bathroom tiling", "Kitchen splashbacks", "Wet rooms", "Floor tiling"],
    areas: ["Leeds", "Wakefield", "Bradford"],
    color: "#5a5aa0",
    portfolio: ["Marble bathroom", "Herringbone floor", "Wet room — Horsforth"],
    reviewList: [
      { by: "Jane C.", stars: 5, text: "Precision tiling, beautiful bathroom." },
      { by: "Omar F.", stars: 5, text: "Neat, fast and great value." },
    ],
  },
  {
    id: 9, name: "CityFlow Plumbers", trade: "plumbing", city: "Manchester",
    owner: "Grace Bennett", rating: 4.6, reviews: 71, years: 6, verified: true, response: "within 3 hours",
    tagline: "Friendly local plumbers for repairs, installs and emergencies.",
    services: ["Tap & toilet repairs", "Radiator installs", "Emergency callouts"],
    areas: ["Manchester", "Trafford", "Oldham"],
    color: "#1f6feb",
    portfolio: ["Ensuite install", "Kitchen tap swap", "Burst pipe repair"],
    reviewList: [
      { by: "Sam K.", stars: 5, text: "Came out fast for a burst pipe. Lifesaver." },
      { by: "Beth O.", stars: 4, text: "Reliable and reasonably priced." },
    ],
  },
  {
    id: 10, name: "Voltage Pro Electrical", trade: "electrical", city: "Birmingham",
    owner: "Nathan Reed", rating: 4.7, reviews: 58, years: 8, verified: true, response: "within 2 hours",
    tagline: "Domestic & commercial electrical work. Certified and insured.",
    services: ["Rewires", "Sockets & switches", "Inspections", "Smart home"],
    areas: ["Birmingham", "Wolverhampton", "Walsall"],
    color: "#e08a1e",
    portfolio: ["Office rewire", "Smart lighting", "EICR inspection"],
    reviewList: [
      { by: "Diane H.", stars: 5, text: "Thorough inspection, clear report." },
      { by: "Chris P.", stars: 4, text: "Good work, fair quote." },
    ],
  },
];
