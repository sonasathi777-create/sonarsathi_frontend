import { indiaLocations } from './india-locations'

// Fictional store identities. New regional addresses and pins represent approximate neighbourhood locations.
type StoreProfile = {
  slug: string
  name: string
  area: string
  address: string
  phone?: string
  phoneIsDemo?: boolean
  lat: number
  lng: number
  initials: string
  specialty: string
  description: string
  city: string
}

const westBengalProfiles: StoreProfile[] = [
  {
    "slug": "bowbazar-gold-house",
    "phone": "+91 00000 00001",
    "phoneIsDemo": true,
    "name": "Bowbazar Gold House",
    "area": "Bowbazar",
    "address": "166, Bepin Behari Ganguly St, Baithakkhana, Chandni Chawk, Bowbazar, Kolkata, West Bengal 700014",
    "lat": 22.5685,
    "lng": 88.3659,
    "initials": "BG",
    "specialty": "Traditional gold",
    "description": "Discover traditional gold designs, intricate necklaces, and pieces for your family celebrations in the heart of Bowbazar.",
    "city": "Kolkata"
  },
  {
    "slug": "bhowanipore-jewel-studio",
    "phone": "+91 00000 00002",
    "phoneIsDemo": true,
    "name": "Bhowanipore Jewel Studio",
    "area": "Bhowanipore",
    "address": "3, Ashutosh Mukherjee Rd, Gaza Park, Sreepally, Bhowanipore, Kolkata, West Bengal 700020",
    "lat": 22.539,
    "lng": 88.3465,
    "initials": "BJ",
    "specialty": "Everyday diamonds",
    "description": "A neighbourhood studio for delicate diamonds and understated everyday pieces. Discover something meaningful for yourself or someone you love.",
    "city": "Kolkata"
  },
  {
    "slug": "salt-lake-gold-gallery",
    "phone": "+91 00000 00003",
    "phoneIsDemo": true,
    "name": "Salt Lake Gold Gallery",
    "area": "Salt Lake",
    "address": "BUS STOP, BA 54 SECTOR 1, behind Hariyana Vidya Mandir, BIDHAN NAGAR, Bidhannagar, Kolkata, West Bengal 700064",
    "lat": 22.5984,
    "lng": 88.4088,
    "initials": "SG",
    "specialty": "Contemporary gold",
    "description": "Modern silhouettes meet the warmth of gold. Browse a collection of wearable favourites for workdays, weekends, and everything in between.",
    "city": "Kolkata"
  },
  {
    "slug": "diamond-plaza-jewels",
    "phone": "+91 00000 00004",
    "phoneIsDemo": true,
    "name": "Diamond Plaza Jewels",
    "area": "Jessore Road",
    "address": "4th Floor, DIAMOND PLAZA MALL, 68, Jessore Rd, Kolkata, West Bengal 700055",
    "lat": 22.6155,
    "lng": 88.4122,
    "initials": "DP",
    "specialty": "Occasion jewellery",
    "description": "Make your milestones shine with an occasion collection of statement necklaces, diamond-inspired rings, and thoughtful gifts.",
    "city": "Kolkata"
  },
  {
    "slug": "baguiati-heritage-jewellers",
    "phone": "+91 00000 00005",
    "phoneIsDemo": true,
    "name": "Baguiati Heritage Jewellers",
    "area": "Baguiati",
    "address": "DC 1/12 Shastribagan, VIP Rd, opposite to Apex Nursing Home, beside To VIP Sweets, Desh Bandhu Nagar, Kolkata, West Bengal 700059",
    "lat": 22.6111,
    "lng": 88.4293,
    "initials": "BH",
    "specialty": "Bridal favourites",
    "description": "Celebrate a new chapter with classic bridal-inspired designs, warm gold bangles, and heirloom-style pieces to treasure.",
    "city": "Kolkata"
  },
  {
    "slug": "bardhaman-curzon-jewels",
    "phone": "+91 00000 00006",
    "phoneIsDemo": true,
    "name": "Bardhaman Curzon Jewels",
    "city": "Bardhaman",
    "area": "Curzon Gate",
    "address": "Curzon Gate area, B.C. Road, Bardhaman, Purba Bardhaman, West Bengal",
    "lat": 23.2326,
    "lng": 87.864,
    "initials": "BC",
    "specialty": "Traditional gold",
    "description": "Explore classic gold necklaces, occasion-ready earrings, and family gifting inspiration in our Curzon Gate neighbourhood demo collection."
  },
  {
    "slug": "golapbag-gold-studio",
    "phone": "+91 00000 00007",
    "phoneIsDemo": true,
    "name": "Golapbag Gold Studio",
    "city": "Bardhaman",
    "area": "Golapbag",
    "address": "Golapbag area, Bardhaman, Purba Bardhaman, West Bengal",
    "lat": 23.2559,
    "lng": 87.8466,
    "initials": "GG",
    "specialty": "Everyday elegance",
    "description": "Discover lightweight jewellery and contemporary details for everyday moments, with a thoughtfully selected sample collection for Bardhaman."
  },
  {
    "slug": "bankura-heritage-gold",
    "phone": "+91 00000 00008",
    "phoneIsDemo": true,
    "name": "Bankura Heritage Gold",
    "city": "Bankura",
    "area": "Machantala",
    "address": "Machantala area, Bankura, West Bengal",
    "lat": 23.2324,
    "lng": 87.0735,
    "initials": "BH",
    "specialty": "Heritage-inspired jewellery",
    "description": "Celebrate traditional craftsmanship with warm gold tones and heirloom-inspired designs in our Bankura neighbourhood demo collection."
  },
  {
    "slug": "lalbazar-jewel-house",
    "phone": "+91 00000 00009",
    "phoneIsDemo": true,
    "name": "Lalbazar Jewel House",
    "city": "Bankura",
    "area": "Lalbazar",
    "address": "Lalbazar area, Bankura, West Bengal",
    "lat": 23.2381,
    "lng": 87.0783,
    "initials": "LJ",
    "specialty": "Celebration favourites",
    "description": "Find jewellery inspiration for family celebrations, meaningful gifts, and new beginnings with this sample Lalbazar collection."
  },
  {
    "slug": "medinipur-gold-gallery",
    "phone": "+91 00000 00010",
    "phoneIsDemo": true,
    "name": "Medinipur Gold Gallery",
    "city": "Medinipur",
    "area": "Kotwali",
    "address": "Kotwali area, Medinipur, Paschim Medinipur, West Bengal",
    "lat": 22.4257,
    "lng": 87.3199,
    "initials": "MG",
    "specialty": "Classic gold collections",
    "description": "Browse timeless designs and subtle modern details for every occasion in this demo jewellery collection from the heart of Medinipur."
  },
  {
    "slug": "keranitola-jewel-studio",
    "phone": "+91 00000 00011",
    "phoneIsDemo": true,
    "name": "Keranitola Jewel Studio",
    "city": "Medinipur",
    "area": "Keranitola",
    "address": "Keranitola area, Medinipur, Paschim Medinipur, West Bengal",
    "lat": 22.4191,
    "lng": 87.321,
    "initials": "KJ",
    "specialty": "Contemporary gifting",
    "description": "Discover delicate details and wearable favourites for thoughtful gifting, with a sample selection inspired by everyday jewellery in Medinipur."
  },
  {
    "slug": "park-street-jewel-lounge",
    "phone": "+91 00000 00012",
    "phoneIsDemo": true,
    "name": "Park Street Jewel Lounge",
    "city": "Kolkata",
    "area": "Park Street",
    "address": "Park Street area, Kolkata, West Bengal",
    "lat": 22.5528,
    "lng": 88.3523,
    "initials": "PJ",
    "specialty": "Modern occasion jewellery",
    "description": "Explore elegant occasion pieces and contemporary jewellery inspiration with our Park Street demo collection in central Kolkata."
  }
,
{
  "slug": "kadamtala-gold-house",
  "name": "Kadamtala Gold House",
  "city": "Howrah",
  "area": "Kadamtala",
  "address": "Kadamtala area, Howrah, West Bengal",
  "lat": 22.5958,
  "lng": 88.2636,
  "initials": "KG",
  "specialty": "Traditional gold",
  "description": "Explore sample gold jewellery, everyday favourites, and celebration designs in our fictional Kadamtala collection in Howrah."
},
{
  "slug": "shibpur-jewel-studio",
  "name": "Shibpur Jewel Studio",
  "city": "Howrah",
  "area": "Shibpur",
  "address": "Shibpur area, Howrah, West Bengal",
  "lat": 22.6078,
  "lng": 88.27159999999999,
  "initials": "SJ",
  "specialty": "Everyday elegance",
  "description": "Explore sample gold jewellery, everyday favourites, and celebration designs in our fictional Shibpur collection in Howrah."
},
{
  "slug": "benachity-heritage-jewels",
  "name": "Benachity Heritage Jewels",
  "city": "Durgapur",
  "area": "Benachity",
  "address": "Benachity area, Durgapur, West Bengal",
  "lat": 23.5204,
  "lng": 87.3119,
  "initials": "BH",
  "specialty": "Traditional gold",
  "description": "Explore sample gold jewellery, everyday favourites, and celebration designs in our fictional Benachity collection in Durgapur."
},
{
  "slug": "city-centre-gold-studio",
  "name": "City Centre Gold Studio",
  "city": "Durgapur",
  "area": "City Centre",
  "address": "City Centre area, Durgapur, West Bengal",
  "lat": 23.5324,
  "lng": 87.31989999999999,
  "initials": "CC",
  "specialty": "Everyday elegance",
  "description": "Explore sample gold jewellery, everyday favourites, and celebration designs in our fictional City Centre collection in Durgapur."
},
{
  "slug": "asansol-gold-gallery",
  "name": "Asansol Gold Gallery",
  "city": "Asansol",
  "area": "G.T. Road",
  "address": "G.T. Road area, Asansol, West Bengal",
  "lat": 23.6739,
  "lng": 86.9524,
  "initials": "AG",
  "specialty": "Traditional gold",
  "description": "Explore sample gold jewellery, everyday favourites, and celebration designs in our fictional G.T. Road collection in Asansol."
},
{
  "slug": "burnpur-jewel-house",
  "name": "Burnpur Jewel House",
  "city": "Asansol",
  "area": "Burnpur",
  "address": "Burnpur area, Asansol, West Bengal",
  "lat": 23.6859,
  "lng": 86.96039999999999,
  "initials": "BJ",
  "specialty": "Everyday elegance",
  "description": "Explore sample gold jewellery, everyday favourites, and celebration designs in our fictional Burnpur collection in Asansol."
},
{
  "slug": "hill-cart-gold-house",
  "name": "Hill Cart Gold House",
  "city": "Siliguri",
  "area": "Hill Cart Road",
  "address": "Hill Cart Road area, Siliguri, West Bengal",
  "lat": 26.7271,
  "lng": 88.3953,
  "initials": "HC",
  "specialty": "Traditional gold",
  "description": "Explore sample gold jewellery, everyday favourites, and celebration designs in our fictional Hill Cart Road collection in Siliguri."
},
{
  "slug": "sevoke-jewel-studio",
  "name": "Sevoke Jewel Studio",
  "city": "Siliguri",
  "area": "Sevoke Road",
  "address": "Sevoke Road area, Siliguri, West Bengal",
  "lat": 26.7391,
  "lng": 88.4033,
  "initials": "SJ",
  "specialty": "Everyday elegance",
  "description": "Explore sample gold jewellery, everyday favourites, and celebration designs in our fictional Sevoke Road collection in Siliguri."
},
{
  "slug": "kharagpur-heritage-jewels",
  "name": "Kharagpur Heritage Jewels",
  "city": "Kharagpur",
  "area": "Golbazar",
  "address": "Golbazar area, Kharagpur, West Bengal",
  "lat": 22.346,
  "lng": 87.232,
  "initials": "KH",
  "specialty": "Traditional gold",
  "description": "Explore sample gold jewellery, everyday favourites, and celebration designs in our fictional Golbazar collection in Kharagpur."
},
{
  "slug": "inda-gold-studio",
  "name": "Inda Gold Studio",
  "city": "Kharagpur",
  "area": "Inda",
  "address": "Inda area, Kharagpur, West Bengal",
  "lat": 22.358,
  "lng": 87.24,
  "initials": "IG",
  "specialty": "Everyday elegance",
  "description": "Explore sample gold jewellery, everyday favourites, and celebration designs in our fictional Inda collection in Kharagpur."
},
{
  "slug": "malda-gold-gallery",
  "name": "Malda Gold Gallery",
  "city": "Malda",
  "area": "English Bazar",
  "address": "English Bazar area, Malda, West Bengal",
  "lat": 25.0108,
  "lng": 88.1411,
  "initials": "MG",
  "specialty": "Traditional gold",
  "description": "Explore sample gold jewellery, everyday favourites, and celebration designs in our fictional English Bazar collection in Malda."
},
{
  "slug": "mokdumpur-jewel-house",
  "name": "Mokdumpur Jewel House",
  "city": "Malda",
  "area": "Mokdumpur",
  "address": "Mokdumpur area, Malda, West Bengal",
  "lat": 25.0228,
  "lng": 88.14909999999999,
  "initials": "MJ",
  "specialty": "Everyday elegance",
  "description": "Explore sample gold jewellery, everyday favourites, and celebration designs in our fictional Mokdumpur collection in Malda."
}
]

const nationalProfiles = indiaLocations.flatMap(region => region.cities.flatMap(city =>
  ['Heritage Gold House', 'Everyday Jewel Studio'].map((label, index) => ({
    slug: `${region.state}-${city.name}-${index + 1}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name: `${city.name} ${label}`,
    state: region.state,
    city: city.name,
    area: index === 0 ? 'Central market (demo)' : 'Market district (demo)',
    address: `${city.name}, ${region.state}, India (approximate demo location)`,
    lat: city.lat + index * .005,
    lng: city.lng + index * .005,
    initials: index === 0 ? 'HG' : 'EJ',
    specialty: index === 0 ? 'Traditional gold' : 'Everyday jewellery',
    description: `A fictional ${city.name} jeweller with sample gold collections for everyday moments, gifting, and celebrations.`,
  }))
))
export const storeProfiles: (StoreProfile & { state: string })[] = [...westBengalProfiles.map(store => ({ ...store, state: 'West Bengal' })), ...nationalProfiles]
export const popularStates = [...new Set(storeProfiles.map(store => store.state))].sort()
export const popularCities = [...new Set(storeProfiles.map(store => store.city))].sort()
export const citiesInState = (state: string) => [...new Set(storeProfiles.filter(store => state === 'all' || store.state === state).map(store => store.city))].sort()
export function matchesLocation(item: { state?: string; city?: string }, state: string, city: string) {
  return (state === 'all' || item.state === state) && (city === 'all' || item.city === city)
}
