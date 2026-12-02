// Travel Guide dataset for TravelBharat
// Practical information, logistics, safety, seasons, tips, styles, checklist, and FAQs

export const travelGuideData = {
  hero: {
    title: "India Travel Guide",
    subtitle: "Practical information on seasons, transport, visas, payments, and local etiquette.",
    label: "PRACTICAL INFORMATION",
    image: "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=1920&q=85"
  },

  // 4 Essential Travel Guides
  essentialGuides: [
    {
      id: "best-time",
      title: "Best Time to Visit",
      icon: "Calendar",
      tag: "Climate & Seasons",
      description: "Seasonal weather patterns across plains, mountains, and coastal regions.",
      targetSection: "seasons-detail",
      quickFact: "Oct – Mar is ideal across most of India",
      summary: "Plan by region: pleasant winter months in the plains and South, mild summer in the Himalayas, and monsoon greenery along the coast."
    },
    {
      id: "getting-around",
      title: "Getting Around India",
      icon: "Train",
      tag: "Trains, Flights & Roads",
      description: "Overview of domestic flights, express rail, city metros, and regional taxis.",
      targetSection: "transit-detail",
      quickFact: "IRCTC rail & domestic flight networks",
      summary: "Travel between cities using domestic flights and express trains, and use city metros or app-based cabs locally."
    },
    {
      id: "travel-essentials",
      title: "Travel Essentials",
      icon: "FileText",
      tag: "Visas, Currency & Connectivity",
      description: "e-Visa applications, local SIM cards, UPI payments, and power adapters.",
      targetSection: "essentials-detail",
      quickFact: "Apply e-Visa online 4–7 days before travel",
      summary: "Checklist for e-Visa approval, airport SIM/eSIM setup, UPI One World visitor wallets, and power plugs."
    },
    {
      id: "safety-tips",
      title: "Safety & Travel Tips",
      icon: "ShieldCheck",
      tag: "Helplines & Health",
      description: "Verified transport, drinking water guidance, and official helpline numbers.",
      targetSection: "safety-detail",
      quickFact: "24x7 Tourist Helpline: 1363 (12 languages)",
      summary: "Key emergency numbers, authorized prepaid taxi counters, bottled water advice, and local customs."
    }
  ],

  // 4 Editorial Travel Tips & Inspiration Cards
  travelTipsAndInspiration: [
    {
      id: "first-time",
      title: "First Time in India?",
      eyebrow: "FIRST-TIME GUIDE",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=85",
      summary: "Pacing your itinerary, arriving smoothly at major airports, and everyday etiquette.",
      keyPoints: [
        "Keep the first two days light to adjust to local time and pace.",
        "A polite 'Namaste' with palms together works warmly across regions.",
        "Hire licensed tour guides with official state or Ministry of Tourism IDs.",
        "Avoid packing too many cities into one week; allow travel buffer days."
      ],
      fullContent: {
        lead: "India rewards slower itineraries. Focusing on one or two regions per trip leaves room for local markets, transit delays, and unhurried sightseeing.",
        sections: [
          {
            heading: "Pacing Your Route",
            body: "Trying to cover ten cities in twelve days leads to travel fatigue. Balance busy heritage circuits like Delhi, Agra, and Jaipur with slower stops such as Kerala’s backwaters, Udaipur, or a quiet hill town."
          },
          {
            heading: "Airport Arrival",
            body: "At major international airports (Delhi, Mumbai, Bengaluru, Chennai), use authorized prepaid taxi counters or Uber/Ola pickup zones. Pick up a local SIM or activate an eSIM at airport kiosks before leaving the terminal."
          },
          {
            heading: "Local Hospitality",
            body: "Locals are generally approachable and happy to point travellers in the right direction. Simple courtesy and patience go a long way in busy stations and markets."
          }
        ]
      }
    },
    {
      id: "budget-travel",
      title: "Smart Budget Travel",
      eyebrow: "VALUE & PLANNING",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=85",
      summary: "Travel well on a sensible budget with sleeper trains, homestays, and state emporiums.",
      keyPoints: [
        "Book 2AC or 3AC trains on IRCTC for comfortable overnight routes.",
        "Look for family-run homestays and state tourism lodges for good value.",
        "Eat at busy local restaurants where dishes turn over quickly and stay fresh.",
        "Compare fixed prices at state craft emporiums before shopping in bazaars."
      ],
      fullContent: {
        lead: "Good travel in India does not require luxury hotel budgets. Trains, regional homestays, and everyday neighbourhood eateries often offer the most reliable experience.",
        sections: [
          {
            heading: "Indian Railways",
            body: "Air-conditioned 2-tier (2AC) and 3-tier (3AC) coaches provide clean bedding, reserved berths, and straightforward city-centre arrivals without airport transfer times."
          },
          {
            heading: "Homestays & Heritage Lodges",
            body: "Family-run havelis in Rajasthan and estate homestays in Coorg or Wayanad often cost less than chain hotels while offering home-cooked regional meals and local advice."
          },
          {
            heading: "Markets & Craft Emporiums",
            body: "Government-run state emporiums (such as Central Cottage Industries in Delhi) carry fixed, clearly labelled prices. In open bazaars, polite negotiation is normal—keep it respectful."
          }
        ]
      }
    },
    {
      id: "packing-checklist",
      title: "Packing Checklist",
      eyebrow: "GEAR & CLOTHING",
      readTime: "3 min read",
      image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=900&q=85",
      summary: "Practical clothing, footwear for temple visits, adapters, and basic medical items.",
      keyPoints: [
        "Slip-on shoes or sandals make removing footwear at shrines easy.",
        "Light cotton or linen layers that cover shoulders and knees.",
        "Universal adapter (Types C, D & M) and a portable power bank.",
        "Small medical kit with ORS packets, basic painkillers, and insect repellent."
      ],
      fullContent: {
        lead: "Breathable fabrics, easy-off shoes, and a small health kit cover almost every climate from Rajasthan’s desert afternoons to cool mountain mornings.",
        sections: [
          {
            heading: "Temple-Friendly Clothing",
            body: "Keep a light cotton scarf or shawl in your day bag. It protects against midday sun and works for covering shoulders or your head at gurdwaras and shrines."
          },
          {
            heading: "Footwear",
            body: "Shoes come off at temples, mosques, gurdwaras, and many heritage homes. Slip-on sandals save time, and a pair of clean socks helps on warm stone courtyards."
          },
          {
            heading: "Power & Electronics",
            body: "India uses 230V / 50Hz power and mostly Type C and D round-pin sockets. Carry a multi-port adapter and power bank for long train or road journeys."
          }
        ]
      }
    },
    {
      id: "culture-etiquette",
      title: "Culture & Etiquette",
      eyebrow: "LOCAL CUSTOMS",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=85",
      summary: "Everyday customs at places of worship, dining norms, and photography manners.",
      keyPoints: [
        "Remove shoes before entering temples, mosques, or gurdwaras; use attended shoe stands.",
        "Use your right hand for eating, passing food, or handing over cash.",
        "Ask permission before taking close-up photos of people or religious rituals.",
        "Wear modest clothing in rural towns and religious neighbourhoods."
      ],
      fullContent: {
        lead: "Basic awareness of local customs makes interactions smoother and shows respect in neighbourhoods, markets, and places of worship.",
        sections: [
          {
            heading: "Places of Worship",
            body: "Leave footwear at the entrance counter. Walk clockwise around inner Hindu temple shrines and Buddhist stupas, and cover your head inside Sikh gurdwaras."
          },
          {
            heading: "Dining Norms",
            body: "Traditional meals like thalis and banana-leaf sadhyas are often eaten with the right hand. Washing hands before and after meals is standard at every eatery."
          },
          {
            heading: "Photography",
            body: "Most monuments allow cameras, though photography inside active inner sanctums is usually restricted. Look for posted signs or check with staff before shooting."
          }
        ]
      }
    }
  ],

  // 6 Travel Styles (Horizontal image-card section)
  travelStyles: [
    {
      id: "solo-travel",
      title: "Solo Travel",
      subtitle: "Travel at Your Own Pace",
      location: "Rishikesh & Himachal Pradesh",
      tag: "Yoga • Hostels • Cafes",
      duration: "5 - 10 Days",
      image: "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=800&q=85",
      description: "Well-connected mountain towns, backpacker hostels, and riverside trails.",
      query: "Solo"
    },
    {
      id: "family-travel",
      title: "Family Travel",
      subtitle: "Easygoing Multi-Day Routes",
      location: "Kerala Backwaters & Rajasthan",
      tag: "Resorts • Forts • Boating",
      duration: "7 - 12 Days",
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=85",
      description: "Calm houseboat stays, palace tours, national parks, and comfortable private cars.",
      query: "Family"
    },
    {
      id: "adventure",
      title: "Adventure",
      subtitle: "High Passes & Treks",
      location: "Ladakh & Spiti Valley",
      tag: "Passes • Rafting • Treks",
      duration: "8 - 14 Days",
      image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=800&q=85",
      description: "High-altitude road trips, river rafting on the Zanskar, and Himalayan treks.",
      query: "Adventure"
    },
    {
      id: "romantic-getaways",
      title: "Couple Getaways",
      subtitle: "Lakes, Hills & Quiet Stays",
      location: "Udaipur & Munnar Tea Hills",
      tag: "Lake Palaces • Tea Estates",
      duration: "4 - 7 Days",
      image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=85",
      description: "Evening boat rides on Lake Pichola, heritage havelis, and tea estate cottages.",
      query: "Romantic"
    },
    {
      id: "spiritual-journeys",
      title: "Spiritual Circuits",
      subtitle: "Historic Ghats & Shrines",
      location: "Varanasi, Amritsar & Tirupati",
      tag: "Ghats • Temples • Ashrams",
      duration: "5 - 8 Days",
      image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=85",
      description: "Morning boats on the Ganges, the Golden Temple community kitchen, and temple towns.",
      query: "Spiritual"
    },
    {
      id: "weekend-escapes",
      title: "Weekend Trips",
      subtitle: "Short 2–3 Day Breaks",
      location: "Coorg, Jaipur & Goa",
      tag: "2 - 3 Days • Short Breaks",
      duration: "2 - 3 Days",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=85",
      description: "Short trips near major cities—coffee estates, heritage towns, and quiet beaches.",
      query: "Weekend"
    }
  ],

  // 5 Checklist Items for Interactive Checklist
  defaultChecklistItems: [
    {
      id: "weather",
      label: "Check the weather.",
      hint: "Check regional seasonal variations (Winter Oct-Mar, Summer Apr-Jun, Monsoon Jul-Sep) for your destination."
    },
    {
      id: "documents",
      label: "Keep travel documents ready.",
      hint: "Valid passport with 6+ months validity, printed e-Visa confirmation, and comprehensive travel insurance."
    },
    {
      id: "transport",
      label: "Plan transportation.",
      hint: "Book IRCTC express trains (Vande Bharat/Shatabdi) or domestic flights between key travel hubs in advance."
    },
    {
      id: "destinations",
      label: "Save important destinations.",
      hint: "Explore and bookmark must-see monuments, forts, temples, and culinary trails into your TravelBharat wishlist."
    },
    {
      id: "essentials",
      label: "Prepare essential items.",
      hint: "Pack universal plug adapters (Types C & D), temple-friendly slip-on shoes, and essential personal medicines."
    }
  ],

  emergencyHelplines: [
    { service: "24x7 Multi-Lingual Tourist Helpline (Toll Free)", number: "1363", desc: "Available in 12 languages (English, Hindi, French, German, Japanese, Spanish, Italian, Russian, Arabic, Korean, Chinese, Portuguese)" },
    { service: "National Emergency Number", number: "112", desc: "Police, Fire, and Ambulance unified emergency response across India" },
    { service: "Medical Emergency & Ambulance", number: "108 / 102", desc: "Government emergency medical and ambulance dispatch" },
    { service: "Women Helpline", number: "1091 / 181", desc: "Dedicated round-the-clock safety and assistance for women travelers" },
    { service: "Railway Passenger Security", number: "139", desc: "24x7 Railway Protection Force (RPF) assistance and rail queries" }
  ],

  visaInformation: {
    title: "Indian Visa & e-Visa Guidelines",
    summary: "Citizens of over 160 eligible countries can conveniently apply for an electronic tourist visa (e-Visa) completely online prior to arrival.",
    points: [
      "e-Tourist Visa categories are available for 30 Days (double entry), 1 Year (multiple entries), and 5 Years (multiple entries).",
      "Apply exclusively through the official government portal: https://indianvisaonline.gov.in at least 4 to 7 days before your intended travel date.",
      "Your passport must be valid for at least 6 months beyond the date of arrival in India and contain at least two blank pages.",
      "Visa-on-Arrival is currently extended to nationals of Japan, South Korea, and the UAE (subject to specific eligibility criteria)."
    ]
  },

  seasonsAndClimate: [
    {
      season: "Winter (October to March)",
      verdict: "Peak Tourist Season (Ideal for most of India)",
      desc: "Delightful pleasant days with cool nights across Rajasthan, the Golden Triangle, Central India, Goa, and South India. Ideal for sightseeing, wildlife safaris, and beach holidays. The northern plains may experience morning fog in late December and January.",
      recommendedRegions: ["Rajasthan", "Kerala", "Golden Triangle (Delhi-Agra-Jaipur)", "Goa", "Tamil Nadu", "Gujarat Rann of Kutch"]
    },
    {
      season: "Summer (April to June)",
      verdict: "Ideal for the High Himalayas & Mountain Escapes",
      desc: "While the central and northern plains experience high temperatures (35°C - 45°C), the Himalayan hill stations of Himachal Pradesh, Uttarakhand, Kashmir, and Ladakh offer crisp mountain air and clear skies.",
      recommendedRegions: ["Ladakh & Spiti Valley", "Himachal Pradesh (Manali, Shimla)", "Uttarakhand (Rishikesh, Nainital)", "Sikkim & Darjeeling", "Kashmir Valley"]
    },
    {
      season: "Monsoon (July to September)",
      verdict: "Lush Greenery, Waterfalls & Ayurvedic Rejuvenation",
      desc: "The southwest monsoon transforms India into an emerald wonderland. Waterfalls in the Western Ghats and Meghalaya swell to thunderous peaks. Traditional Ayurveda considers the monsoon the optimal season for body purification and Panchakarma.",
      recommendedRegions: ["Kerala (Ayurveda season)", "Meghalaya (Waterfalls)", "Goa (Quiet green countryside)", "Udaipur (Lakes at peak)", "Valley of Flowers"]
    }
  ],

  seasonalGuides: [
    {
      id: "winter",
      title: "Winter & Post-Monsoon",
      months: "October to March",
      verdict: "Peak Season Across Most Plains, Coasts & Deserts",
      summary: "Cool mornings, mild daytime sunshine (15°C – 28°C across much of central and southern India), and low humidity create comfortable conditions for heritage circuits, beaches, and wildlife reserves.",
      activities: [
        "Heritage walks across Agra, Jaipur, Hampi, and Khajuraho",
        "Winter desert festivals and fort circuits in Rajasthan & Gujarat",
        "Backwater houseboats in Kerala and coastal stays in Goa & Andaman",
        "Morning and afternoon jeep safaris across Central Indian national parks"
      ],
      precautions: [
        "Expect early-morning fog in late December and January across Delhi, Agra, and North Indian rail corridors—allow buffer time.",
        "Pack layered woollens for cold desert nights in Rajasthan and sub-zero temperatures across Ladakh, Himachal, and Kashmir.",
        "Book heritage accommodations and Vande Bharat rail berths early during December–January holiday weeks."
      ],
      bestStates: [
        { name: "Rajasthan", slug: "rajasthan", note: "Palaces, Thar Desert & winter fairs" },
        { name: "Kerala", slug: "kerala", note: "Calm backwaters, tea hills & coast" },
        { name: "Goa", slug: "goa", note: "Clear coastal skies & quiet heritage lanes" },
        { name: "Uttar Pradesh", slug: "uttar-pradesh", note: "Taj Mahal & Varanasi riverfront ghats" },
        { name: "Tamil Nadu", slug: "tamil-nadu", note: "Cooler temple architecture & Chettinad" },
        { name: "Gujarat", slug: "gujarat", note: "Rann of Kutch winter salt pans & Gir" }
      ]
    },
    {
      id: "summer",
      title: "Summer",
      months: "April to June",
      verdict: "Best Suited for the Himalayas & Southern Hill Stations",
      summary: "While the northern and central plains turn hot (frequently above 38°C), high-altitude valleys in Ladakh, Himachal Pradesh, Uttarakhand, Kashmir, Sikkim, and Nilgiri/Western Ghats hill towns stay cool and accessible.",
      activities: [
        "High mountain passes and Pangong/Nubra circuits as Ladakh roads open (late May–June)",
        "Forest trails and historic toy trains in Shimla, Ooty, and Darjeeling",
        "River rafting on snow-fed Himalayan stretches in Rishikesh before monsoon closure",
        "Early-morning wildlife sightings near park waterholes in warm-weather sanctuaries"
      ],
      precautions: [
        "Avoid midday outdoor sightseeing in plains cities (Delhi, Agra, Jaipur) between 11:30 AM and 4:00 PM.",
        "Hydrate regularly with sealed or filtered water plus electrolytes, and wear UV-protective headgear.",
        "Acclimatize gradually for 24–48 hours when flying directly into high-altitude Leh (3,500m)."
      ],
      bestStates: [
        { name: "Ladakh", slug: "ladakh", note: "Clear mountain passes & monasteries" },
        { name: "Himachal Pradesh", slug: "himachal-pradesh", note: "Spiti, Manali & Kinnaur valleys" },
        { name: "Uttarakhand", slug: "uttarakhand", note: "Highland meadows & Garhwal hills" },
        { name: "Jammu and Kashmir", slug: "jammu-and-kashmir", note: "Pahalgam, Gulmarg & Dal Lake bloom" },
        { name: "Sikkim", slug: "sikkim", note: "Rhododendron trails & alpine lakes" },
        { name: "Tamil Nadu", slug: "tamil-nadu", note: "Ooty, Coonoor & Kodaikanal cool escapes" }
      ]
    },
    {
      id: "monsoon",
      title: "Monsoon",
      months: "July to September",
      verdict: "Lush Western Ghats, Waterfalls & Rain-Shadow Valleys",
      summary: "Heavy southwest rains turn the Sahyadris, Konkan coast, Kerala, and Meghalaya emerald green. Meanwhile, rain-shadow Ladakh stays largely dry and bright until September.",
      activities: [
        "Authentic Ayurvedic Panchakarma and monsoon wellness retreats in Kerala",
        "Waterfall circuits across Meghalaya's Sohra plateau and Mawsynram",
        "Scenic lake views in Udaipur and misty coffee estates in Coorg & Wayanad",
        "Summer-to-early-autumn Ladakhi trekking in the dry trans-Himalayan rain shadow"
      ],
      precautions: [
        "Expect sudden rain showers, slippery stone steps, and occasional landslide delays on mountain roads (Himachal, Uttarakhand, Northeast).",
        "Core zones of many central Indian tiger reserves remain closed during July–September.",
        "Carry quick-dry clothing, waterproof footwear, insect repellent, and sealed electronics pouches."
      ],
      bestStates: [
        { name: "Kerala", slug: "kerala", note: "Traditional Karkidakam Ayurveda season" },
        { name: "Meghalaya", slug: "meghalaya", note: "Waterfalls & living root bridges" },
        { name: "Karnataka", slug: "karnataka", note: "Western Ghats mist in Coorg & Chikkamagaluru" },
        { name: "Maharashtra", slug: "maharashtra", note: "Sahyadri forts & coastal plateaus" },
        { name: "Ladakh", slug: "ladakh", note: "Dry rain-shadow valleys & clear skies" },
        { name: "Rajasthan", slug: "rajasthan", note: "Udaipur & Mount Abu monsoon lakes" }
      ]
    }
  ],

  monthlyRecommendations: [
    {
      short: "Jan",
      month: "January",
      seasonId: "winter",
      climate: "Crisp winter days across North and Central India (morning fog in the Gangetic plains) and pleasant dry weather across South India and islands.",
      recommendedStates: [
        { name: "Rajasthan", slug: "rajasthan" },
        { name: "Kerala", slug: "kerala" },
        { name: "Gujarat", slug: "gujarat" },
        { name: "Andaman and Nicobar Islands", slug: "andaman-and-nicobar-islands" }
      ],
      precautions: "Allow extra connection time for early trains and flights out of Delhi/Agra due to winter fog."
    },
    {
      short: "Feb",
      month: "February",
      seasonId: "winter",
      climate: "Mild, clear sunshine nationwide before spring warmth builds; ideal visibility across heritage monuments and wildlife parks.",
      recommendedStates: [
        { name: "Uttar Pradesh", slug: "uttar-pradesh" },
        { name: "Karnataka", slug: "karnataka" },
        { name: "Goa", slug: "goa" },
        { name: "Assam", slug: "assam" }
      ],
      precautions: "Carry a light jacket for cool evenings in North India and warm mornings in coastal hubs."
    },
    {
      short: "Mar",
      month: "March",
      seasonId: "winter",
      climate: "Spring warmth rises across the plains, while northern foothills, Sikkim, and eastern heritage sites stay comfortable.",
      recommendedStates: [
        { name: "Sikkim", slug: "sikkim" },
        { name: "Uttarakhand", slug: "uttarakhand" },
        { name: "Madhya Pradesh", slug: "madhya-pradesh" },
        { name: "Odisha", slug: "odisha" }
      ],
      precautions: "Schedule forts and open ruins earlier in the morning as daytime temperatures climb above 30°C."
    },
    {
      short: "Apr",
      month: "April",
      seasonId: "summer",
      climate: "Plains grow hot, making Himalayan foothills, tea hills in Darjeeling/Sikkim, and southern mountain towns the most comfortable picks.",
      recommendedStates: [
        { name: "Jammu and Kashmir", slug: "jammu-and-kashmir" },
        { name: "Himachal Pradesh", slug: "himachal-pradesh" },
        { name: "Sikkim", slug: "sikkim" },
        { name: "Meghalaya", slug: "meghalaya" }
      ],
      precautions: "Stay hydrated and avoid peak afternoon heat if transiting through lowland airports or rail hubs."
    },
    {
      short: "May",
      month: "May",
      seasonId: "summer",
      climate: "Peak summer heat in central and northern plains; mountain passes in Himachal, Uttarakhand, and Nilgiris remain pleasantly cool.",
      recommendedStates: [
        { name: "Himachal Pradesh", slug: "himachal-pradesh" },
        { name: "Uttarakhand", slug: "uttarakhand" },
        { name: "Ladakh", slug: "ladakh" },
        { name: "Tamil Nadu", slug: "tamil-nadu" }
      ],
      precautions: "Mountain towns experience domestic holiday crowds in May—reserve hill-station stays ahead of time."
    },
    {
      short: "Jun",
      month: "June",
      seasonId: "summer",
      climate: "Southwest monsoon arrives on the Kerala and Konkan coasts by early June, while Ladakh, Spiti, and Kashmir enjoy long sunny days.",
      recommendedStates: [
        { name: "Ladakh", slug: "ladakh" },
        { name: "Jammu and Kashmir", slug: "jammu-and-kashmir" },
        { name: "Himachal Pradesh", slug: "himachal-pradesh" },
        { name: "Kerala", slug: "kerala" }
      ],
      precautions: "Check local pass status on Manali–Leh or Rohtang highways and expect coastal showers in the south."
    },
    {
      short: "Jul",
      month: "July",
      seasonId: "monsoon",
      climate: "Peak monsoon brings dramatic clouds and waterfalls to the Western Ghats and Northeast, while Ladakh sits clear in the rain shadow.",
      recommendedStates: [
        { name: "Meghalaya", slug: "meghalaya" },
        { name: "Kerala", slug: "kerala" },
        { name: "Ladakh", slug: "ladakh" },
        { name: "Maharashtra", slug: "maharashtra" }
      ],
      precautions: "Avoid slippery cliff edges, verify river/road flood advisories, and keep waterproof rain gear ready."
    },
    {
      short: "Aug",
      month: "August",
      seasonId: "monsoon",
      climate: "Emerald hills across Coorg, Wayanad, and Maharashtra; Valley of Flowers blooms in Uttarakhand; Udaipur's lakes fill.",
      recommendedStates: [
        { name: "Karnataka", slug: "karnataka" },
        { name: "Uttarakhand", slug: "uttarakhand" },
        { name: "Rajasthan", slug: "rajasthan" },
        { name: "Ladakh", slug: "ladakh" }
      ],
      precautions: "Confirm road conditions in Himalayan river valleys before planning intercity highway drives."
    },
    {
      short: "Sep",
      month: "September",
      seasonId: "monsoon",
      climate: "Late monsoon retreats with clean post-rain air, lush greenery, and quieter monument sites before peak tourist arrivals.",
      recommendedStates: [
        { name: "Ladakh", slug: "ladakh" },
        { name: "Himachal Pradesh", slug: "himachal-pradesh" },
        { name: "Karnataka", slug: "karnataka" },
        { name: "Kerala", slug: "kerala" }
      ],
      precautions: "Expect occasional afternoon cloudbursts in foothills; carry an umbrella alongside light cottons."
    },
    {
      short: "Oct",
      month: "October",
      seasonId: "winter",
      climate: "Crisp autumn skies return across North, East, and West India; festive season energizes Bengal, Mysore, and Rajasthan.",
      recommendedStates: [
        { name: "West Bengal", slug: "west-bengal" },
        { name: "Rajasthan", slug: "rajasthan" },
        { name: "Sikkim", slug: "sikkim" },
        { name: "Karnataka", slug: "karnataka" }
      ],
      precautions: "Book train and air travel early around October festival dates (Durga Puja, Dussehra, Diwali)."
    },
    {
      short: "Nov",
      month: "November",
      seasonId: "winter",
      climate: "Mild humidity and blue skies across the Golden Triangle, Varanasi, Hampi, and Konkan coast—widely one of India's smoothest travel months.",
      recommendedStates: [
        { name: "Uttar Pradesh", slug: "uttar-pradesh" },
        { name: "Punjab", slug: "punjab" },
        { name: "Goa", slug: "goa" },
        { name: "Madhya Pradesh", slug: "madhya-pradesh" }
      ],
      precautions: "High-altitude passes into Ladakh begin closing for winter; check northern air quality masks in Delhi."
    },
    {
      short: "Dec",
      month: "December",
      seasonId: "winter",
      climate: "Cool winter days across beaches, deserts, and southern temples; snowfall blankets Kashmir, Auli, and upper Himachal.",
      recommendedStates: [
        { name: "Goa", slug: "goa" },
        { name: "Kerala", slug: "kerala" },
        { name: "Rajasthan", slug: "rajasthan" },
        { name: "Nagaland", slug: "nagaland" }
      ],
      precautions: "Peak winter tariff period in coastal hubs and safaris; reserve rail/hotel inventory months ahead."
    }
  ],

  transportation: [
    {
      mode: "Indian Railways & Vande Bharat",
      badge: "The Lifeline of India",
      desc: "One of the world's largest rail networks, connecting virtually every city and town. The semi-high-speed Vande Bharat Express and premium Shatabdi/Rajdhani express trains offer fast, comfortable, air-conditioned journeys between major tourism hubs. Book tickets through the official IRCTC portal.",
      tip: "Foreign tourists can utilize the Foreign Tourist Quota (FTQ) for last-minute reserved berths at major railway stations."
    },
    {
      mode: "Domestic Aviation Network",
      badge: "Fast Point-to-Point Transit",
      desc: "India has a booming domestic aviation network served by modern carriers connecting tier-1, tier-2, and remote tourism airstrips under the UDAN regional connectivity scheme. Major hubs include Delhi, Mumbai, Bengaluru, Chennai, Hyderabad, and Kolkata.",
      tip: "Arrive at least 2 hours before domestic departures for smooth security checks."
    },
    {
      mode: "Heritage & Luxury Tourist Trains",
      badge: "Royal Living on Wheels",
      desc: "Experience royal luxury reminiscent of Maharajas aboard celebrated tourist trains like the Palace on Wheels (Rajasthan), The Maharajas' Express, and the Golden Chariot (Karnataka). UNESCO toy trains in Darjeeling, Kalka-Shimla, and the Nilgiris offer nostalgic historic charm.",
      tip: "Book luxury train itineraries 3 to 6 months in advance for peak winter months."
    },
    {
      mode: "Intercity Expressways & Car Rentals",
      badge: "Flexible Road Tripping",
      desc: "India's national expressway infrastructure (e.g. Yamuna Expressway, Delhi-Mumbai Expressway, Bangalore-Mysore Expressway) offers world-class driving surfaces. Chauffeur-driven tourist cabs are convenient, economical, and readily booked through verified operators.",
      tip: "Always insist on registered commercial tourist vehicles bearing yellow license plates."
    }
  ],

  responsibleTourismPledge: [
    "Respect Local Customs & Sacred Sites: Remove footwear and dress modestly with covered shoulders and knees when visiting temples, mosques, and gurdwaras.",
    "Say No to Single-Use Plastic: Carry reusable water bottles with personal purification filters and avoid littering along delicate mountain trails and beaches.",
    "Support Local Artisans & Communities: Purchase handicrafts directly from cooperatives and master artisans to ensure your tourism spend directly benefits local families.",
    "Conserve Heritage Monuments: Do not touch ancient frescoes, carve graffiti on stonework, or fly unauthorized drones over protected ASI monuments.",
    "Practice Ethical Wildlife Viewing: Maintain quiet distance in national parks, adhere strictly to safari trail rules, and never feed wild animals."
  ],

  faqs: [
    {
      q: "What is the official currency, and can foreign visitors use digital payments like UPI?",
      a: "The currency is the Indian Rupee (INR ₹). Cash is widely accepted, and international debit/credit cards (Visa/Mastercard) work in all hotels and major stores. The Reserve Bank of India has also introduced UPI One World for foreign tourists, allowing you to use India's instant QR-code payment system via authorized prepaid digital wallets."
    },
    {
      q: "Is it easy to obtain a local SIM card with 4G/5G mobile data?",
      a: "Yes. International airports in Delhi, Mumbai, Bengaluru, and other major hubs have authorized Airtel and Jio kiosks where foreign tourists can purchase a pre-activated prepaid SIM card by presenting their passport and visa copy. High-speed 5G data is affordable and widely available."
    },
    {
      q: "What are the dress codes for visiting religious and spiritual places in India?",
      a: "In Hindu temples, Buddhist monasteries, Sikh gurdwaras, and mosques, modest clothing covering the shoulders and knees is mandatory. Remove your footwear at the designated storage counters (Joota Ghar) outside. At Sikh gurdwaras, covering your head with a scarf or bandana is required for both men and women."
    },
    {
      q: "Is tap water safe to drink in India?",
      a: "It is strongly recommended for travelers to drink bottled sealed mineral water (such as Kinley, Aquafina, or Bisleri) or use personal UV/filtered water bottles. Major hotels and restaurants use industrial reverse osmosis (RO) purified water, which is completely safe."
    },
    {
      q: "What permits are required for restricted or border states?",
      a: "Indian citizens require an Inner Line Permit (ILP) to visit Arunachal Pradesh, Nagaland, Mizoram, and Manipur (easily obtainable online). Foreign visitors require a Protected Area Permit (PAP) for certain border areas in Ladakh (Nubra, Pangong), Sikkim (North & Nathu La), and Arunachal Pradesh, which are arranged through registered travel agents."
    },
    {
      q: "How can I book monument tickets without standing in long queues?",
      a: "The Archaeological Survey of India (ASI) operates a digital ticketing platform (https://asi.payumoney.com) and QR-code kiosks at monument entry gates. Booking online beforehand guarantees instant entry and often provides a discount compared to physical cash counters."
    }
  ]
};
