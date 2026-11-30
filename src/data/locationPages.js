// src/data/locationPages.js
// One page per city/neighborhood at /locations/<slug>.
// (Replaces the old five-pages-per-city setup: security-integrator,
// access-control-integrator, security-system-supplier, verkada-installer,
// avigilon-dealer. Those URLs now 301 to /locations/<slug> — see vercel.json.)

// ---- Chicago Neighborhoods (no ", IL") ----
export const NEIGHBORHOODS = new Set([
  "Lincoln Park", "Lakeview", "Wicker Park", "Bucktown", "Logan Square",
  "River North", "Gold Coast", "South Loop", "West Loop", "Hyde Park",
  "Bridgeport", "Chinatown", "Pilsen", "Albany Park", "Edison Park",
  "Jefferson Park", "Irving Park", "Portage Park", "Avondale", "Edgewater",
  "Rogers Park",
])

// ---- MASTER CITY LIST (single source of truth — ServiceAreas.jsx imports this) ----
export const CITY_LIST = [
  // Chicagoland Cities & Villages
  "Chicago", "Arlington Heights", "Aurora", "Addison", "Algonquin", "Antioch",
  "Barrington", "Bartlett", "Batavia", "Bensenville", "Bloomingdale",
  "Bolingbrook", "Bridgeview", "Buffalo Grove", "Burr Ridge", "Carol Stream",
  "Carpentersville", "Cary", "Channahon", "Chicago Ridge", "Cicero",
  "Clarendon Hills", "Crystal Lake", "Darien", "Des Plaines", "Downers Grove",
  "East Dundee", "Elgin", "Elk Grove Village", "Elmhurst", "Elmwood Park",
  "Evanston", "Evergreen Park", "Fox Lake", "Fox River Grove", "Frankfort",
  "Geneva", "Glen Ellyn", "Glencoe", "Glendale Heights", "Glenview", "Golf",
  "Grayslake", "Gurnee", "Hainesville", "Hanover Park", "Harwood Heights",
  "Hawthorn Woods", "Highland Park", "Highwood", "Hinsdale",
  "Hoffman Estates", "Huntley", "Inverness", "Itasca", "Joliet", "Kildeer",
  "La Grange", "La Grange Park", "Lake Bluff", "Lake Forest",
  "Lake in the Hills", "Lake Villa", "Lake Zurich", "Lemont", "Libertyville",
  "Lincolnshire", "Lincolnwood", "Lisle", "Lombard", "Long Grove", "McHenry",
  "Medinah", "Melrose Park", "Mokena", "Mundelein", "Mount Prospect",
  "Naperville", "New Lenox", "Niles", "North Aurora", "North Barrington",
  "North Chicago", "Northbrook", "Northfield", "Northlake", "Oak Brook",
  "Oak Lawn", "Oak Park", "Orland Park", "Oswego", "Palatine",
  "Palos Heights", "Palos Hills", "Palos Park", "Park Ridge", "Plainfield",
  "Prospect Heights", "River Forest", "River Grove", "Riverwoods",
  "Riverside", "Rolling Meadows", "Romeoville", "Roselle", "Rosemont",
  "Round Lake", "St. Charles", "Schaumburg", "Schiller Park", "Skokie",
  "South Barrington", "South Elgin", "South Holland", "Streamwood",
  "Sugar Grove", "Tinley Park", "Vernon Hills", "Villa Park", "Warrenville",
  "Wauconda", "Waukegan", "West Chicago", "West Dundee", "Westchester",
  "Western Springs", "Wheaton", "Wheeling", "Willow Springs", "Willowbrook",
  "Wilmette", "Winfield", "Winnetka", "Wood Dale", "Woodridge", "Yorkville",

  // Chicago Neighborhoods
  "Lincoln Park", "Lakeview", "Wicker Park", "Bucktown", "Logan Square",
  "River North", "Gold Coast", "South Loop", "West Loop", "Hyde Park",
  "Bridgeport", "Chinatown", "Pilsen", "Albany Park", "Edison Park",
  "Jefferson Park", "Irving Park", "Portage Park", "Avondale", "Edgewater",
  "Rogers Park",
]

// ---- Optional local content, keyed by slug ----
// Pages with real local detail are far more likely to be indexed and rank.
// Add 1–3 short, true sentences per town: projects, the kinds of sites you've
// done there, response time from Elmhurst, etc. Only name a client if they've
// agreed to be named. Example:
//
//   "elmhurst": [
//     "Griffon's office is at 650 W. Grand Ave in Elmhurst — most Elmhurst sites are a 10-minute drive.",
//   ],
export const LOCAL_NOTES = {}

export const slugify = (name) =>
  name
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/\./g, "")
    .replace(/&/g, "and")
    .replace(/\s+/g, "-")

export const LOCATION_PAGES = {}
CITY_LIST.forEach((city) => {
  const slug = slugify(city)
  LOCATION_PAGES[slug] = {
    city,
    slug,
    label: NEIGHBORHOODS.has(city) ? city : `${city}, IL`,
    isNeighborhood: NEIGHBORHOODS.has(city),
    notes: LOCAL_NOTES[slug] || [],
  }
})

// Accepts old-style slugs too (e.g. "st.-charles").
export const findCity = (slug = "") => LOCATION_PAGES[slugify(slug)] || null
