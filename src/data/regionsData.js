// Regions of India dataset for TravelBharat
// Comprehensive regional breakdowns

export const regionsData = [
  {
    id: "north-india",
    slug: "north-india",
    name: "North India",
    tagline: "Crown of the Himalayas, Royal Dynasties & Sacred Rivers",
    heroImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80",
    description: "North India is defined by the soaring Himalayas, the fertile Indo-Gangetic plains, the golden sands of the Thar desert, and the legendary Golden Triangle circuit. It encompasses centuries of Mughal, Rajput, and Sikh history.",
    states: [
      { name: "Delhi", slug: "delhi" },
      { name: "Haryana", slug: "haryana" },
      { name: "Himachal Pradesh", slug: "himachal-pradesh" },
      { name: "Jammu and Kashmir", slug: "jammu-and-kashmir" },
      { name: "Ladakh", slug: "ladakh" },
      { name: "Punjab", slug: "punjab" },
      { name: "Rajasthan", slug: "rajasthan" },
      { name: "Uttar Pradesh", slug: "uttar-pradesh" },
      { name: "Uttarakhand", slug: "uttarakhand" },
      { name: "Chandigarh", slug: "chandigarh" }
    ],
    highlights: ["Taj Mahal, Agra", "Jaipur Royal Forts", "Varanasi Ganga Ghats", "Golden Temple, Amritsar", "Pangong Lake, Ladakh", "Rishikesh Yoga"]
  },
  {
    id: "south-india",
    slug: "south-india",
    name: "South India",
    tagline: "Soaring Dravidian Temples, Backwaters & Verdant Ghats",
    heroImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=80",
    description: "Surrounded by the Arabian Sea, Indian Ocean, and Bay of Bengal, South India is a tropical haven of ancient Dravidian architecture, UNESCO ruins in Hampi, tranquil backwater lagoons in Kerala, and aromatic hill stations like Ooty and Coorg.",
    states: [
      { name: "Andhra Pradesh", slug: "andhra-pradesh" },
      { name: "Karnataka", slug: "karnataka" },
      { name: "Kerala", slug: "kerala" },
      { name: "Tamil Nadu", slug: "tamil-nadu" },
      { name: "Telangana", slug: "telangana" },
      { name: "Lakshadweep", slug: "lakshadweep" },
      { name: "Puducherry", slug: "puducherry" }
    ],
    highlights: ["Kerala Houseboat Backwaters", "Hampi Vijayanagara Ruins", "Meenakshi Temple, Madurai", "Ooty Toy Train", "Hyderabad Charminar", "Auroville, Puducherry"]
  },
  {
    id: "east-india",
    slug: "east-india",
    name: "East India",
    tagline: "Cradle of Buddhism, Terracotta Marvels & Bengal Tigers",
    heroImage: "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1600&q=80",
    description: "East India stretches from the Himalayan tea gardens of Darjeeling through the holy lands of Buddha's enlightenment in Bihar to the Kalinga stone temples of Odisha and the world's largest mangrove delta in the Sundarbans.",
    states: [
      { name: "Bihar", slug: "bihar" },
      { name: "Jharkhand", slug: "jharkhand" },
      { name: "Odisha", slug: "odisha" },
      { name: "West Bengal", slug: "west-bengal" },
      { name: "Andaman and Nicobar Islands", slug: "andaman-and-nicobar-islands" }
    ],
    highlights: ["Konark Sun Temple", "Mahabodhi Temple, Bodh Gaya", "Victoria Memorial, Kolkata", "Puri Jagannath Temple", "Darjeeling Himalayan Railway", "Havelock Island, Andamans"]
  },
  {
    id: "west-india",
    slug: "west-india",
    name: "West India",
    tagline: "Sunkissed Beaches, Asiatic Lions & White Salt Deserts",
    heroImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&q=80",
    description: "Flanked by the Arabian Sea, West India merges commercial vitality with natural wonders: the shimmering white desert of Kutch, the last sanctuary of Asiatic Lions in Gir, the rock-cut caves of Ajanta and Ellora, and the palm-lined beaches of Goa.",
    states: [
      { name: "Goa", slug: "goa" },
      { name: "Gujarat", slug: "gujarat" },
      { name: "Maharashtra", slug: "maharashtra" },
      { name: "Dadra and Nagar Haveli and Daman and Diu", slug: "dadra-and-nagar-haveli-and-daman-and-diu" }
    ],
    highlights: ["White Rann of Kutch", "Old Goa Basilicas & Beaches", "Ajanta & Ellora Caves", "Gateway of India, Mumbai", "Gir Asiatic Lion Safari", "Statue of Unity"]
  },
  {
    id: "central-india",
    slug: "central-india",
    name: "Central India",
    tagline: "The Tiger Heartland, Medieval Temples & Untamed Forests",
    heroImage: "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1600&q=80",
    description: "The forested heart of the country, boasting the world's highest density of wild Bengal Tigers in Bandhavgarh and Kanha, the UNESCO stone temples of Khajuraho, Sanchi's Great Buddhist Stupa, and the thundering Chitrakote Falls.",
    states: [
      { name: "Chhattisgarh", slug: "chhattisgarh" },
      { name: "Madhya Pradesh", slug: "madhya-pradesh" }
    ],
    highlights: ["Khajuraho UNESCO Temples", "Bandhavgarh & Kanha Tiger Reserves", "Sanchi Buddhist Stupa", "Chitrakote Horseshoe Falls", "Gwalior Fort", "Bastar Tribal Heritage"]
  },
  {
    id: "north-east-india",
    slug: "north-east-india",
    name: "North East India",
    tagline: "The Seven Sisters, Living Root Bridges & One-Horned Rhinos",
    heroImage: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1600&q=80",
    description: "Connected to mainland India by the Siliguri Corridor, Northeast India is an ecological wonderland of mist-draped hills, living root bridges, tea plantations, sacred Buddhist monasteries, and vibrant tribal festivals like Nagaland's Hornbill Festival.",
    states: [
      { name: "Arunachal Pradesh", slug: "arunachal-pradesh" },
      { name: "Assam", slug: "assam" },
      { name: "Manipur", slug: "manipur" },
      { name: "Meghalaya", slug: "meghalaya" },
      { name: "Mizoram", slug: "mizoram" },
      { name: "Nagaland", slug: "nagaland" },
      { name: "Sikkim", slug: "sikkim" },
      { name: "Tripura", slug: "tripura" }
    ],
    highlights: ["Kaziranga National Park Rhinos", "Cherrapunji Living Root Bridges", "Tawang Himalayan Monastery", "Hornbill Festival, Nagaland", "Loktak Floating Lake", "Kangchenjunga Views, Sikkim"]
  }
];

export const getAllRegions = () => regionsData;
export const getRegionBySlug = (slug) => regionsData.find((r) => r.slug === slug || r.id === slug);
