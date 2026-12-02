// Curated destinations dataset for TravelBharat
// Rich metadata for detailed views, filtering, search, and trip planning
import { statesData } from './statesData.js';
import { stateExplorationDetails } from './stateExplorationData.js';

export const destinationsData = [
  {
    id: "taj-mahal-agra",
    slug: "taj-mahal-agra",
    name: "Taj Mahal",
    city: "Agra",
    state: "Uttar Pradesh",
    stateSlug: "uttar-pradesh",
    region: "North India",
    category: "Heritage",
    tagline: "An Eternal Monument of Love in Pristine White Marble",
    heroImage: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.9,
    reviewsCount: 14200,
    bestTimeToVisit: "October to March",
    idealDuration: "1 - 2 Days",
    nearestAirport: "Agra Kheria (AGR) / Delhi IGI (210 km)",
    nearestRailway: "Agra Cantt (AGC)",
    shortDesc: "Commissioned in 1631 by Mughal Emperor Shah Jahan for his empress Mumtaz Mahal, the Taj Mahal is a UNESCO World Heritage site and an undisputed wonder of the world.",
    overview: "Standing majestically on the south bank of the Yamuna River, the Taj Mahal is widely considered the supreme achievement of Mughal architecture. Crafted from translucent white Makrana marble inlaid with semi-precious stones (pietra dura), the central dome is flanked by four minarets that tilt slightly outward as an architectural safety marvel. The monument reveals changing hues through the day—soft blush pink at dawn, brilliant milk-white at noon, and shimmering silver gold under the full moon.",
    history: "Construction began in 1632 under an international corps of 20,000 artisans led by chief architect Ustad Ahmad Lahori. Master calligraphers, stone cutters, and mosaicists came from Persia, Syria, and Central Asia. Completed in 1648 (with outlying buildings in 1653), the tomb represents paradise on earth with its classic Charbagh four-quartered paradise garden design.",
    keyAttractions: [
      { title: "Main Mausoleum & Central Dome", desc: "The double-domed marble marvel housing the cenotaphs of Mumtaz Mahal and Shah Jahan behind intricate marble jali screens." },
      { title: "Mehtab Bagh (Moonlight Garden)", desc: "Directly across the Yamuna River, offering panoramic sunset and reflective views away from crowds." },
      { title: "Agra Fort", desc: "Mighty red sandstone stronghold from where Shah Jahan gazed upon the Taj Mahal in his final days of captivity." },
      { title: "Fatehpur Sikri", desc: "Emperor Akbar's abandoned red sandstone imperial capital featuring the towering Buland Darwaza." }
    ],
    thingsToExperience: [
      "Witness sunrise over the marble dome as morning mist lifts from the Yamuna",
      "Observe master craftsmen practicing ancestral Pietra Dura marble inlay in Agra's old bazaars",
      "Explore the secret passages, Diwan-i-Khas, and Sheesh Mahal inside Agra Fort",
      "Sample authentic Agra Petha in varied aromatic flavors like Kesar and Angoori"
    ],
    localCuisine: [
      "Agra Petha (traditional candied ash gourd sweet)",
      "Bedmi Puri with spicy Aloo Sabzi and Methi chutney",
      "Mughlai Dum Murgh and Shahi Paneer",
      "Dalmoth (crunchy spiced lentil snack)"
    ],
    culturalSignificance: "Recognized as a UNESCO World Heritage Site in 1983 and voted one of the New 7 Wonders of the World, the Taj Mahal is a timeless symbol of devotion, artistic harmony, and India's syncretic heritage.",
    travelTips: [
      "Closed on Fridays for prayers; tickets are booked online through the official ASI portal.",
      "Sunrise slots (opening 30 minutes before sunrise) offer the coolest weather and thinnest crowds.",
      "Drone photography, tripods, and external large bags are strictly prohibited inside the complex.",
      "Electric golf carts and battery rickshaws transport visitors from the parking zones to the main gates."
    ]
  },
  {
    id: "jaipur-pink-city",
    slug: "jaipur-pink-city",
    name: "Jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    stateSlug: "rajasthan",
    region: "North India",
    category: "Heritage",
    tagline: "The Royal Pink City of Palaces, Forts & Living Heritage",
    heroImage: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.8,
    reviewsCount: 11800,
    bestTimeToVisit: "October to March",
    idealDuration: "3 - 4 Days",
    nearestAirport: "Jaipur International Airport (JAI)",
    nearestRailway: "Jaipur Junction (JP)",
    shortDesc: "Rajasthan's capital, Jaipur is a UNESCO World Heritage city famed for the honeycomb facade of Hawa Mahal, Amer Fort, and vibrant artisanal bazaars.",
    overview: "Founded in 1727 by Maharaja Sawai Jai Singh II, Jaipur is India's first planned city, arranged according to ancient Vastu Shastra principles. In 1876, the entire walled city was painted in terracotta pink—the color of hospitality—to welcome the Prince of Wales, a tradition meticulously maintained today. Jaipur forms the celebrated Golden Triangle tourist circuit alongside Delhi and Agra.",
    history: "Moving his capital from Amer to the open plains, Sawai Jai Singh consulted master Bengali architect Vidyadhar Bhattacharya to create wide avenues and designated merchant squares. The city flourished as a royal center for astronomy (Jantar Mantar), gem cutting, block printing, and regal courtly music.",
    keyAttractions: [
      { title: "Amer Fort (Amber Palace)", desc: "Imposing hilltop fortress featuring Sheesh Mahal (Mirror Palace) where candlelight creates a starlit illusion." },
      { title: "Hawa Mahal (Palace of Winds)", desc: "Iconic five-story pink sandstone honeycomb facade with 953 jharokha latticed windows." },
      { title: "City Palace & Museum", desc: "Resplendent royal residence containing the famous Peacock Gate and ancestral weapons and costumes." },
      { title: "Jantar Mantar", desc: "UNESCO World Heritage 18th-century stone astronomical observatory with the world's largest sundial." }
    ],
    thingsToExperience: [
      "Ascend to Amer Fort ramparts at sunrise overlooking Maota Lake",
      "Watch sunset from Nahargarh Fort with panoramic views of the illuminated Pink City",
      "Shop for authentic Blue Pottery, Jaipuri quilts, and Kundan jewelry in Johari and Bapu Bazaars",
      "Take an early morning hot air balloon flight drifting gently over Aravali hill forts"
    ],
    localCuisine: [
      "Dal Baati Churma served with generous desi ghee",
      "Pyaaz ki Kachori and Mirchi Vada at Rawat Mishthan Bhandar",
      "Laal Maas (traditional royal spicy mutton)",
      "Ghevar sweet drenched in saffron syrup and rabri"
    ],
    culturalSignificance: "UNESCO World Heritage City status recognizes Jaipur's living historic urban fabric, where craft guilds have continuously practiced miniature painting, gem cutting, and block printing for over three centuries.",
    travelTips: [
      "Purchase the Composite Ticket from the Rajasthan Tourism Department for discounted multi-monument entry.",
      "Explore the old walled city using battery e-rickshaws to navigate historic gates comfortably.",
      "Dress respectfully when visiting working temples within the City Palace and Govind Dev Ji shrine."
    ]
  },
  {
    id: "kerala-backwaters-alleppey",
    slug: "kerala-backwaters-alleppey",
    name: "Kerala Backwaters",
    city: "Alappuzha (Alleppey)",
    state: "Kerala",
    stateSlug: "kerala",
    region: "South India",
    category: "Nature",
    tagline: "Tranquil Waterways, Thatched Kettuvallams & Palm Lagoons",
    heroImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.9,
    reviewsCount: 9600,
    bestTimeToVisit: "September to March",
    idealDuration: "2 - 3 Days",
    nearestAirport: "Cochin International Airport (COK - 75 km)",
    nearestRailway: "Alappuzha Railway Station (ALLP)",
    shortDesc: "A labyrinth of palm-shaded lagoons, lakes, and canals where traditional kettuvallam houseboats cruise past serene coastal villages.",
    overview: "The Kerala Backwaters constitute an interconnected network of over 900 kilometers of brackish canals, lakes, and rivers running parallel to the Arabian Sea coast. Centered around Lake Vembanad and the waterways of Alleppey and Kumarakom, this unique ecosystem supports duck farming, coir weaving, and floating markets. An overnight cruise on a converted rice barge (Kettuvallam) offers supreme peace, authentic Keralan meals, and glowing tropical sunsets.",
    history: "Originally constructed as Kettuvallams (boats tied with coir ropes and coated in fish oil) to carry harvested paddy and spices from Kuttanad to Kochi port, these sturdy wooden barges were ingeniously repurposed in the 1990s as eco-friendly luxury houseboats, sparking Kerala's global tourism identity.",
    keyAttractions: [
      { title: "Vembanad Lake", desc: "India's longest lake, venue for the exhilarating Nehru Trophy Snake Boat Race." },
      { title: "Kuttanad Region", desc: "The 'Rice Bowl of Kerala', one of the few places in the world where farming is practiced below sea level." },
      { title: "Kumarakom Bird Sanctuary", desc: "A 14-acre mangrove haven on the eastern shores sheltering Siberian storks, egrets, and kingfishers." },
      { title: "Marari Beach", desc: "A quiet, idyllic fishing village beach with swaying coconut palms just 15 km from Alleppey." }
    ],
    thingsToExperience: [
      "Cruise quietly through narrow canals on an eco-friendly shikkara or wooden canoe",
      "Stay overnight on a private luxury houseboat with fresh Karimeen fish prepared on board",
      "Experience a traditional herbal oil Abhyanga Ayurvedic massage at a riverside wellness resort",
      "Witness the thunderous 100-oarsmen Vallam Kali snake boat races in August and September"
    ],
    localCuisine: [
      "Karimeen Pollichathu (pearl spot fish marinated in shallots and wrapped in charred banana leaf)",
      "Appam with fragrant coconut milk Vegetable Ishtu",
      "Kerala Red Rice Sadya served on fresh banana leaf",
      "Pazham Pori (crispy sweet ripe plantain fritters) with evening spiced chai"
    ],
    culturalSignificance: "The backwaters embody Kerala's sustainable relationship with water, where transport, trade, and community social life have flourished along water channels for centuries.",
    travelTips: [
      "Always verify houseboats certified with the 'Green Palm' or 'Gold Star' safety seals from Kerala Tourism.",
      "Opt for an early morning canoe ride through narrow residential canals to observe authentic village life.",
      "Carry mosquito repellent and light breathable cotton garments."
    ]
  },
  {
    id: "goa-beaches-heritage",
    slug: "goa-beaches-heritage",
    name: "Goa",
    city: "Panaji & Coastal Goa",
    state: "Goa",
    stateSlug: "goa",
    region: "West India",
    category: "Beach",
    tagline: "Sunkissed Shores, Latin Quarters & Portuguese Heritage",
    heroImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.8,
    reviewsCount: 15400,
    bestTimeToVisit: "November to March",
    idealDuration: "4 - 6 Days",
    nearestAirport: "Dabolim (GOI) / Manohar International Mopa (GOX)",
    nearestRailway: "Madgaon (MAO) / Thivim (THVM)",
    shortDesc: "Sandy Arabian Sea beaches, 16th-century churches in Old Goa, Fontainhas lanes, and water sports.",
    overview: "Goa was ruled by Portugal for 450 years until 1961, creating a distinct cultural identity known as 'susegad'—a relaxed, contented state of mind. North Goa buzzes with lively beach shacks, night markets, and cliffside sunsets at Chapora and Vagator, while South Goa is celebrated for pristine white-sand sanctuaries like Palolem, Agonda, and Benaulim alongside aromatic spice plantations.",
    history: "Conquered by Afonso de Albuquerque in 1510, Old Goa became the administrative seat of the Portuguese empire in Asia, known as the 'Rome of the East'. Magnificent basilicas and cathedrals were built to spread Christianity, standing today as UNESCO World Heritage monuments.",
    keyAttractions: [
      { title: "Basilica of Bom Jesus", desc: "UNESCO 16th-century baroque masterpiece enshrining the sacred relics of St. Francis Xavier." },
      { title: "Palolem & Agonda Beaches", desc: "Picturesque crescent-shaped bays in South Goa ideal for swimming, dolphin trips, and serene yoga." },
      { title: "Fontainhas Latin Quarter", desc: "Heritage enclave in Panaji with terracotta roofs, projecting wooden balconies, and Portuguese art galleries." },
      { title: "Dudhsagar Waterfalls", desc: "Four-tiered 310-meter cascade roaring through dense Western Ghats jungle on the railway boundary." }
    ],
    thingsToExperience: [
      "Stroll the vibrant narrow streets of Fontainhas and taste freshly baked poee bread",
      "Enjoy a sunset catamaran sail or dolphin cruise on the Arabian Sea",
      "Visit an organic spice plantation in Ponda and learn about vanilla, nutmeg, and cardamom cultivation",
      "Scuba dive or snorkel around coral beds at Grande Island"
    ],
    localCuisine: [
      "Goan Fish Curry Rice with fresh Kingfish or Pomfret",
      "Pork Vindaloo prepared with palm vinegar and Kashmiri chillies",
      "Prawn Balchão and Crab Xec Xec",
      "Bebinca (traditional seven-layer coconut milk cake)"
    ],
    culturalSignificance: "A UNESCO-inscribed heritage landscape celebrating Indo-Portuguese architecture, Konkani music, carnival parades, and cross-cultural religious harmony.",
    travelTips: [
      "Rent a two-wheeler with an official yellow license plate (commercial permit) to explore coastal roads at your own pace.",
      "Respect swimming flags on beaches; red flags denote dangerous rip currents.",
      "Visit Old Goa churches early in the morning before tourist tour buses arrive."
    ]
  },
  {
    id: "varanasi-ghats",
    slug: "varanasi-ghats",
    name: "Varanasi",
    city: "Varanasi (Kashi)",
    state: "Uttar Pradesh",
    stateSlug: "uttar-pradesh",
    region: "North India",
    category: "Spiritual",
    tagline: "The Sacred Eternal City on the Banks of the Holy Ganges",
    heroImage: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.9,
    reviewsCount: 16100,
    bestTimeToVisit: "October to March",
    idealDuration: "3 - 4 Days",
    nearestAirport: "Lal Bahadur Shastri International Airport (VNS)",
    nearestRailway: "Varanasi Junction (BSB) / Banaras (BSBS)",
    shortDesc: "One of the world's oldest continually inhabited cities, sacred to Hinduism and Jainism, famed for 84 stone Ghats and the mesmerizing evening Ganga Aarti.",
    overview: "Varanasi, or Kashi ('City of Light'), sits on the crescent bend of the holy River Ganga. Mark Twain wrote: 'Benares is older than history, older than tradition, older even than legend, and looks twice as old as all of them put together.' Pilgrims flock here to take purifying dips at Dashashwamedh and Assi Ghats, offer prayers at the golden Kashi Vishwanath Temple, and seek liberation (Moksha).",
    history: "Documented since at least the 2nd millennium BCE, Varanasi was the ancient capital of the Kashi kingdom. Gautama Buddha delivered his first sermon setting the Wheel of Dhamma in motion at nearby Sarnath in 528 BCE. The city survived multiple historical eras, continually rebuilding its sacred temples and riverside ghats.",
    keyAttractions: [
      { title: "Dashashwamedh Ghat", desc: "The main and most vibrant ghat, host to the theatrical and deeply spiritual evening Maha Aarti ceremony." },
      { title: "Kashi Vishwanath Corridor", desc: "Sacred Golden Temple dedicated to Lord Shiva, newly transformed with an expansive riverfront corridor." },
      { title: "Assi Ghat", desc: "Southernmost ghat famous for morning Subah-e-Banaras classical music, yoga, and aarti at dawn." },
      { title: "Sarnath Deer Park & Museum", desc: "Where Buddha gave his first sermon; home to the Lion Capital of Ashoka (India's national emblem)." }
    ],
    thingsToExperience: [
      "Take a sunrise wooden rowing boat along the 84 ghats as morning rituals unfold on the river steps",
      "Attend the evening Ganga Aarti with synchronized brass lamps, blowing conch shells, and Vedic chants",
      "Walk the atmospheric narrow alleys (galis) behind the ghats to discover hidden shrines and sweet shops",
      "Explore the ancient weaving clusters creating pure silk Banarasi Brocade sarees"
    ],
    localCuisine: [
      "Banarasi Paan garnished with gulkand and silver vark",
      "Kachori Sabzi with Jalebi for breakfast",
      "Tamatar Chaat and Palak Patta Chaat at Kashi Chaat Bhandar",
      "Creamy Malaiyo (winter saffron milk froth served in earthen kulhads)"
    ],
    culturalSignificance: "The spiritual heart of Indian philosophical thought, classical music (Benares Gharana), Sanskrit scholarship, and the sacred quest for spiritual enlightenment.",
    travelTips: [
      "Pre-book government-registered boats at Assi or Dashashwamedh Ghat to ensure standard pricing.",
      "Wear comfortable walking shoes with grip; the cobblestone alleys are best explored entirely on foot.",
      "Respect photography restrictions at cremation ghats like Manikarnika and Harishchandra."
    ]
  },
  {
    id: "ladakh-pangong-leh",
    slug: "ladakh-pangong-leh",
    name: "Ladakh",
    city: "Leh",
    state: "Ladakh",
    stateSlug: "ladakh",
    region: "North India",
    category: "Adventure",
    tagline: "The Roof of the World, Monasteries & Azure Lakes",
    heroImage: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.9,
    reviewsCount: 8900,
    bestTimeToVisit: "May to September",
    idealDuration: "6 - 9 Days",
    nearestAirport: "Kushok Bakula Rimpochee Airport (IXL - Leh)",
    nearestRailway: "Jammu Tawi (700 km) / Chandigarh",
    shortDesc: "High-altitude desert wonderland featuring the color-shifting waters of Pangong Tso, high mountain passes, and historic Tibetan monasteries.",
    overview: "Nestled between the Himalayan and Karakoram mountain ranges at over 11,000 feet, Ladakh is a landscape of stark contrasts: snow-dusted jagged peaks, emerald oasis valleys, ancient gompas perched precariously on limestone crags, and high-altitude lakes glowing in shades of sapphire and turquoise. Travelers experience unique cultural richness and thrilling motorcycling across some of the planet's highest motorable passes.",
    history: "A strategic crossroads on the ancient Silk Route connecting India with Tibet, Central Asia, and China. King Sengge Namgyal built the nine-story Leh Palace in the 17th century, modeled after Lhasa's Potala Palace.",
    keyAttractions: [
      { title: "Pangong Tso Lake", desc: "A 134-kilometer saline lake at 14,270 feet that reflects changing turquoise colors throughout the day." },
      { title: "Nubra Valley & Hunder", desc: "Cold desert dunes where rare double-humped Bactrian camels roam against snow-peaked backdrops." },
      { title: "Thiksey Monastery", desc: "Twelve-story Tibetan Buddhist complex housing a magnificent 49-foot statue of Maitreya Buddha." },
      { title: "Khardung La Pass", desc: "Fabled mountain pass at 17,982 feet offering sweeping vistas of the Zanskar and Karakoram ranges." }
    ],
    thingsToExperience: [
      "Stargaze under crystal clear, unpolluted night skies at Hanle Dark Sky Reserve",
      "Ride a double-humped Bactrian camel across the cold white sand dunes of Hunder",
      "Witness early morning monastic prayer chants with deep horns and cymbals at Thiksey Gompa",
      "Experience the phenomenon of Magnetic Hill, where vehicles appear to roll uphill"
    ],
    localCuisine: [
      "Steamed Ladakhi Momos stuffed with yak cheese or spiced vegetables",
      "Thukpa (warm hand-pulled noodle soup with broth)",
      "Skyu (traditional wheat pasta stew with root vegetables)",
      "Butter Tea (Gur Gur Chai) churned with yak butter and salt"
    ],
    culturalSignificance: "A living bastion of Mahayana Vajrayana Buddhism, celebrated for monastic festivals, Sacred Cham dances, and peaceful coexistence with nature.",
    travelTips: [
      "Mandatory 48-hour rest upon arrival in Leh is essential for high-altitude acclimatization (AMS prevention).",
      "Drink plenty of water (3-4 liters daily) and avoid alcohol during the initial days.",
      "Obtain the Protected Area Permit (PAP) online or through registered Leh travel operators for Pangong, Nubra, and Tso Moriri."
    ]
  },
  {
    id: "ooty-nilgiris-toy-train",
    slug: "ooty-nilgiris-toy-train",
    name: "Ooty & Nilgiris",
    city: "Udhagamandalam (Ooty)",
    state: "Tamil Nadu",
    stateSlug: "tamil-nadu",
    region: "South India",
    category: "Nature",
    tagline: "The Queen of Hill Stations in the Blue Mountains",
    heroImage: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.7,
    reviewsCount: 7800,
    bestTimeToVisit: "October to June",
    idealDuration: "3 - 4 Days",
    nearestAirport: "Coimbatore International Airport (CJB - 88 km)",
    nearestRailway: "Udhagamandalam (UAM) / Mettupalayam (MTP)",
    shortDesc: "Nestled in the Blue Mountains of Tamil Nadu, famous for the UNESCO Nilgiri Mountain Railway, fragrant tea estates, and colonial cottages.",
    overview: "Udhagamandalam (Ooty), situated at 7,350 feet in the Nilgiri Hills, was established by the British as the summer capital of the Madras Presidency. The landscape is blanketed by aromatic eucalyptus forests, terraced tea plantations, botanical gardens with rare flora, and tranquil lakes. The journey on the UNESCO-recognized steam rack railway from Mettupalayam to Ooty is one of the world's most romantic train journeys.",
    history: "Inhabited for millennia by the indigenous Toda and Kota tribes, John Sullivan (Collector of Coimbatore) visited in 1819 and built the first European house ('Stonehouse'). The British established botanical gardens, tea cultivation, and the Nilgiri Mountain Railway completed in 1908.",
    keyAttractions: [
      { title: "Nilgiri Mountain Railway (Toy Train)", desc: "UNESCO World Heritage steam engine climbing through 16 tunnels and 250 bridges across misty valleys." },
      { title: "Government Botanical Garden", desc: "Spread over 55 acres on the lower Doddabetta peak, housing over a thousand exotic plant species." },
      { title: "Doddabetta Peak", desc: "The highest mountain in the Nilgiri Hills (8,652 ft) offering sweeping 360-degree views across Mysore plateau." },
      { title: "Pykara Falls & Lake", desc: "Sacred river of the Toda people cascading into roaring falls surrounded by pine forests." }
    ],
    thingsToExperience: [
      "Ride the historic Swiss-engineered rack-and-pinion steam train from Coonoor to Ooty",
      "Tour an operational tea factory and taste fresh Orthodox Nilgiri black and white tea",
      "Row a wooden boat on the serene waters of Ooty Lake",
      "Pick homemade artisanal chocolates and fresh eucalyptus oil from local plantation shops"
    ],
    localCuisine: [
      "Nilgiri Tea & fresh homemade dark chocolates",
      "South Indian crisp Dosas with coconut and tomato chutneys",
      "Toda buffalo milk sweets",
      "Hot vegetable cutlets and bajji on misty afternoons"
    ],
    culturalSignificance: "A UNESCO World Heritage engineering landmark preserving indigenous Toda tribal culture, sacred shola forests, and colonial mountain architecture.",
    travelTips: [
      "Book the Nilgiri Mountain Railway tickets several weeks in advance on the IRCTC portal due to very high demand.",
      "Carry warm jackets and shawls; evenings remain chilly year-round even in summer.",
      "Visit Coonoor's Sim's Park for a quieter, scenic alternative to downtown Ooty."
    ]
  },
  {
    id: "meghalaya-root-bridges",
    slug: "meghalaya-root-bridges",
    name: "Meghalaya & Cherrapunji",
    city: "Cherrapunji & Shillong",
    state: "Meghalaya",
    stateSlug: "meghalaya",
    region: "North East India",
    category: "Adventure",
    tagline: "Double Decker Living Root Bridges & The Abode of Clouds",
    heroImage: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.9,
    reviewsCount: 6700,
    bestTimeToVisit: "September to May",
    idealDuration: "4 - 6 Days",
    nearestAirport: "Shillong Umroi (SHL) / Guwahati (GAU - 120 km)",
    nearestRailway: "Guwahati Railway Station (GHY)",
    shortDesc: "Double Decker Living Root Bridges bio-engineered by the Khasi tribe, crystal-clear Dawki river, roaring waterfalls, and misty canyons.",
    overview: "Meghalaya, the 'Abode of Clouds', is a lush green wonderland atop the Shillong Plateau. It holds the wettest spots on earth (Mawsynram and Cherrapunji/Sohra). The indigenous Khasi and Jaintia tribes have perfected the ancient bio-engineering art of guiding the aerial roots of Ficus elastica trees across roaring mountain rivers, creating living suspension bridges that grow stronger with age over centuries.",
    history: "Practiced for over 500 years, root bridge training is passed down through generations in Khasi communities. Hollowed betel nut trunks guide tender rubber fig roots until they anchor into opposite river banks, withstanding torrential monsoon floods that destroy steel or timber bridges.",
    keyAttractions: [
      { title: "Nongriat Double Decker Root Bridge", desc: "World-famous two-tier living suspension bridge reached via a scenic 3,500-step trek down tropical valleys." },
      { title: "Dawki & Umngot River", desc: "Crystal emerald waters on the Indo-Bangladesh border so clear that boats appear suspended mid-air." },
      { title: "Nohkalikai Falls", desc: "India's tallest plunge waterfall (1,115 feet), cascading into an emerald pool from misty cliffs." },
      { title: "Mawlynnong Village", desc: "Acclaimed as 'Asia's Cleanest Village', maintained entirely through community-led sanitation." }
    ],
    thingsToExperience: [
      "Descend the rainforest steps to Nongriat and take a natural plunge in the Rainbow Waterfall pools",
      "Glide on a wooden canoe across the transparent Umngot River in Shnongpdeng",
      "Explore the limestone formations and prehistoric fossils inside Mawsmai Cave",
      "Stand on the edge of the world at Laitlum Canyons overlooking lush river valleys"
    ],
    localCuisine: [
      "Jadoh (fragrant rice cooked with delicate meat stock and herbs)",
      "Dohkhlieh (herbed pork and fresh onion salad)",
      "Pukhlein (deep-fried jaggery rice flour bread)",
      "Warm red tea (Sha Saw) served in village bamboo homestays"
    ],
    culturalSignificance: "Demonstrates indigenous ecological wisdom recognized on UNESCO's Tentative World Heritage list, alongside matrilineal Khasi traditions of environmental guardianship.",
    travelTips: [
      "The trek to the Nongriat Double Decker bridge involves descending and ascending 3,500 steep stone steps; trekking poles and sturdy walking shoes are indispensable.",
      "Stay overnight at a homestay in Nongriat or Tyrna to experience the tranquility of the rainforest at dawn.",
      "Carry waterproof bags for electronics; sudden showers can occur year-round."
    ]
  },
  {
    id: "amritsar-golden-temple",
    slug: "amritsar-golden-temple",
    name: "Golden Temple",
    city: "Amritsar",
    state: "Punjab",
    stateSlug: "punjab",
    region: "North India",
    category: "Spiritual",
    tagline: "The Golden Beacon of Universal Peace & Seva",
    heroImage: "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 5.0,
    reviewsCount: 18200,
    bestTimeToVisit: "October to March",
    idealDuration: "2 - 3 Days",
    nearestAirport: "Sri Guru Ram Dass Jee International Airport (ATQ)",
    nearestRailway: "Amritsar Junction (ASR)",
    shortDesc: "Sri Harmandir Sahib, the spiritual home of Sikhism, bathed in gold foil in the center of the sacred Amrit Sarovar pool, open to people of all faiths.",
    overview: "Sri Harmandir Sahib (The Golden Temple) in Amritsar is one of humanity's most revered sanctuaries. Designed with four entrances facing north, south, east, and west, it symbolizes universal brotherhood and welcomes people of every caste, creed, and nationality. The sanctum sanctorum sits surrounded by the holy Amrit Sarovar (Pool of Nectar), connected by a marble causeway. The temple runs the world's largest free community kitchen (Guru ka Langar), feeding up to 100,000 visitors daily with selfless devotion.",
    history: "Founded in 1577 by Guru Ram Das, the fourth Sikh Guru, who excavated the sacred tank. Guru Arjan Dev installed the sacred Adi Granth here in 1604 and requested Muslim Sufi saint Hazrat Mian Mir to lay the temple's foundation stone. In the early 19th century, Maharaja Ranjit Singh overlaid the upper sanctum with 750 kg of pure gold leaf.",
    keyAttractions: [
      { title: "Sanctum Sanctorum & Akal Takht", desc: "The gold-plated inner shrine resonant with continuous live Gurbani hymns, and the seat of Sikh temporal authority." },
      { title: "Guru ka Langar", desc: "The legendary mega-kitchen serving hot vegetarian meals 24 hours a day, operated entirely by volunteer seva." },
      { title: "Jallianwala Bagh Memorial", desc: "Solemn historic garden preserving bullet marks and the Martyr's Well from the poignant 1919 tragedy." },
      { title: "Attari-Wagah Border", desc: "Electrifying daily evening flag-lowering military ceremony between Indian BSF and Pakistan Rangers." }
    ],
    thingsToExperience: [
      "Sit in contemplative silence on the marble parikrama listening to live devotional Gurbani kirtan",
      "Participate in community service (seva) by rolling chapatis or washing dishes in the Langar hall",
      "Experience the Sukhasan ceremony at night when the holy Guru Granth Sahib is carried in a palanquin to the Akal Takht",
      "Cheer with thousands of spectators at the Wagah Border parade just 30 km from town"
    ],
    localCuisine: [
      "Amritsari Stuffed Kulcha baked in clay tandoor and drenched in melting butter",
      "Dal Makhani slow-simmered overnight",
      "Tall brass tumblers of thick sweet Amritsari Lassi with cream layers",
      "Pinni and hot Gulab Jamuns in heritage bazaar lanes"
    ],
    culturalSignificance: "The supreme spiritual sanctuary of the Sikh religion, exemplifying egalitarianism, selfless service, spiritual purity, and universal love.",
    travelTips: [
      "Cover your head at all times inside the complex (headscarves are provided free at all entrance gates).",
      "Remove shoes and socks and wash your feet in the running water trough before stepping onto the marble parikrama.",
      "Visiting late at night (10 PM to 2 AM) provides a peaceful, illuminated, and magical experience."
    ]
  },
  {
    id: "hampi-vijayanagara-ruins",
    slug: "hampi-vijayanagara-ruins",
    name: "Hampi",
    city: "Vijayanagara / Hospet",
    state: "Karnataka",
    stateSlug: "karnataka",
    region: "South India",
    category: "Heritage",
    tagline: "The Colossal Stone Empire Frozen in Time",
    heroImage: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.9,
    reviewsCount: 7100,
    bestTimeToVisit: "October to March",
    idealDuration: "3 - 4 Days",
    nearestAirport: "Jindal Vijayanagar Vidyanagar Airport (VDY - 35 km) / Hubballi (HBX)",
    nearestRailway: "Hosapete Junction (HPT - 13 km)",
    shortDesc: "UNESCO World Heritage site amidst a boulder-strewn moonscape, preserving the glorious temples, stone chariots, and palaces of the 14th-century Vijayanagara Empire.",
    overview: "Hampi was the capital of the Vijayanagara Empire from 1336 to 1565. At its height, European chroniclers described it as one of the world's richest metropolises, bustling with international traders exchanging rubies, diamonds, and Arab stallions. Today, over 1,600 surviving monuments—monolithic stone chariots, musical pillars, royal elephant stables, and the actively worshiped Virupaksha Temple—stand scattered dramatically across a landscape of surreal ochre granite boulders and banana plantations along the Tungabhadra River.",
    history: "Founded by brothers Harihara and Bukka, the empire reached its zenith under Emperor Krishnadevaraya. Despite its sack in 1565 following the Battle of Talikota, Hampi's remarkable granite masonry and urban water networks have withstood centuries of weathering.",
    keyAttractions: [
      { title: "Vittala Temple & Stone Chariot", desc: "Architectural masterpiece famed for its iconic monolithic stone chariot and 56 musical pillars that chime notes when tapped." },
      { title: "Virupaksha Temple", desc: "Seventh-century living Dravidian temple with a soaring 160-foot gopuram dedicated to Lord Shiva." },
      { title: "Royal Enclosure & Lotus Mahal", desc: "Mughal-influenced zenana palace pavilion with lotus bud domes and multi-storied royal elephant stables." },
      { title: "Matanga Hill", desc: "The highest vantage point in Hampi, offering wide 360-degree sunrise and sunset views over the boulder-strewn hills." }
    ],
    thingsToExperience: [
      "Climb Matanga Hill before daybreak to watch morning golden light illuminate ancient temple towers and boulders",
      "Cross the Tungabhadra River in a traditional circular woven coracle boat",
      "Rent a bicycle or scooter to explore the sprawling 41-square-kilometer archaeological park",
      "Visit the Hippie Island (Anegundi) across the river for rock bouldering and relaxed cafe vibes"
    ],
    localCuisine: [
      "Crispy Benne Dosa (butter dosa) with coconut chutney",
      "Bisi Bele Bath served with ghee and papad",
      "South Indian full thali on fresh banana leaf",
      "Fresh tender coconut water and sugarcane juice"
    ],
    culturalSignificance: "UNESCO World Heritage Group of Monuments representing the apogee of Dravidian art, military town planning, and stone engineering.",
    travelTips: [
      "Hampi is vast and exposed to the sun; start excursions early in the morning and carry sun hats and water.",
      "Hire an ASI-certified local guide at the Virupaksha or Vittala complexes to understand the rich historical narratives.",
      "Wear sturdy shoes with good tread for walking across smooth granite boulders."
    ]
  },
  {
    id: "khajuraho-temples",
    slug: "khajuraho-temples",
    name: "Khajuraho",
    city: "Khajuraho",
    state: "Madhya Pradesh",
    stateSlug: "madhya-pradesh",
    region: "Central India",
    category: "Heritage",
    tagline: "UNESCO Masterpieces of Nagara Stone Architecture & Sculptural Brilliance",
    heroImage: "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.8,
    reviewsCount: 5400,
    bestTimeToVisit: "October to March",
    idealDuration: "2 - 3 Days",
    nearestAirport: "Khajuraho Airport (HJR)",
    nearestRailway: "Khajuraho Railway Station (KURJ)",
    shortDesc: "UNESCO World Heritage medieval temples built by the Chandela dynasty, celebrated for intricate sandstone carvings depicting love, life, spirituality, and cosmic energy.",
    overview: "Built between 950 and 1050 CE by the Chandela rulers, the Khajuraho Group of Monuments represents one of the finest artistic achievements in medieval India. Out of the original 85 temples, 22 survive across Western, Eastern, and Southern groups. The sandstone carvings depict celestial nymphs (apsaras), deities, musicians, daily medieval life, and intricate erotic postures celebrating Kama as an integral pillar of holistic human existence alongside Dharma, Artha, and Moksha.",
    history: "Rediscovered in the 1830s by British army engineer T.S. Burt hidden deep in dense forests, the temples survived largely intact from medieval invasions thanks to their secluded location in the Bundelkhand wilderness.",
    keyAttractions: [
      { title: "Kandariya Mahadeva Temple", desc: "The grandest temple in the Western Group, soaring 31 meters with 872 sculpted figures replicating Mount Kailash." },
      { title: "Lakshmana Temple", desc: "Exquisitely preserved temple dedicated to Lord Vishnu with intricate friezes of royal processions and divine legends." },
      { title: "Eastern Group of Jain Temples", desc: "Featuring Parsvanatha and Adinatha temples famous for refined sculptures of women applying makeup and tying anklets." },
      { title: "Raneh Falls & Canyon", desc: "Dramatic multi-colored pure crystalline granite canyon and roaring waterfalls on the Ken River just 20 km away." }
    ],
    thingsToExperience: [
      "Attend the world-renowned Khajuraho Dance Festival in February with classical performances before illuminated temples",
      "Witness the evening Sound and Light Show narrated in the voice of Amitabh Bachchan",
      "Combine the visit with a tiger safari in neighboring Panna National Park",
      "Rent a bicycle to explore peaceful surrounding tribal villages and ancient stepwells"
    ],
    localCuisine: [
      "Dal Bafla with pure desi ghee and spicy chutney",
      "Bundelkhandi Kadhi Pakora",
      "Mawa Bati (rich milk dumpling sweet filled with nuts)",
      "Bhutte ka Kees (spiced grated corn delicacy)"
    ],
    culturalSignificance: "UNESCO World Heritage Site recognized for achieving unprecedented harmony between architecture and sculpture, celebrating spiritual transcendance through human joy.",
    travelTips: [
      "The Western Group of temples is the largest and best preserved; dedicate half a day with an audio guide or official guide.",
      "Panna Tiger Reserve is just 40 minutes away, making it an easy combo wildlife-heritage excursion."
    ]
  },
  {
    id: "rishikesh-himalayan-yoga",
    slug: "rishikesh-himalayan-yoga",
    name: "Rishikesh & Haridwar",
    city: "Rishikesh",
    state: "Uttarakhand",
    stateSlug: "uttarakhand",
    region: "North India",
    category: "Spiritual",
    tagline: "Yoga Capital of the World on the Sacred Himalayan Ganges",
    heroImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.8,
    reviewsCount: 11200,
    bestTimeToVisit: "September to November & March to May",
    idealDuration: "3 - 5 Days",
    nearestAirport: "Jolly Grant Airport Dehradun (DED - 21 km)",
    nearestRailway: "Yog Nagari Rishikesh (YNRK) / Haridwar (HW)",
    shortDesc: "Where the turquoise holy Ganges emerges from the Himalayas into the plains, known worldwide for ancient yoga ashrams, Ganga Aarti, and thrill-seeking river rafting.",
    overview: "Perched where the sacred River Ganga descends from the high Garhwal Himalayas, Rishikesh is internationally celebrated as the Yoga Capital of the World. From seeker retreats at Parmarth Niketan and Sivananda Ashram to adrenaline rushes on Grade III and IV rapids, bungee jumping at Mohan Chatti, and peaceful walks across iconic suspension bridges, Rishikesh offers a rare synthesis of inner serenity and outdoor adventure.",
    history: "Revered since Vedic antiquity as a sacred meditation ground for sages and rishis. The town achieved global fame in 1968 when The Beatles stayed at Maharishi Mahesh Yogi's Chaurasi Kutia ashram, composing nearly 48 songs including most of the White Album.",
    keyAttractions: [
      { title: "Triveni Ghat Evening Aarti", desc: "The most sacred bathing ghat in Rishikesh where Vedic priests perform a moving prayer ceremony with lamps set adrift." },
      { title: "Ram Jhula & Laxman Jhula", desc: "Historic iron suspension bridges spanning the turquoise Ganga connecting bustling ashrams and cafes." },
      { title: "The Beatles Ashram (Chaurasi Kutia)", desc: "Forest retreat covered in graffiti art and meditation domes where the Fab Four studied Transcendental Meditation." },
      { title: "Har Ki Pauri Haridwar", desc: "Ancient ghat 25 km downstream where thousands gather daily for the historic Haridwar Maha Aarti." }
    ],
    thingsToExperience: [
      "White-water river rafting over rapids named 'Roller Coaster' and 'Golf Course' from Shivpuri to Rishikesh",
      "Join morning meditation and Hatha yoga classes at an authentic riverside ashram",
      "Leap from India's highest bungee platform (83 meters) at Mohan Chatti",
      "Camp overnight on pristine white sand riverbanks under starry Himalayan skies"
    ],
    localCuisine: [
      "Organic Ayurvedic satvik thali",
      "Crispy Aloo Poori at Chotiwala Restaurant",
      "Ayurvedic herbal teas and freshly made almond milks in rooftop cafes",
      "Garhwali Kafuli and Mandua (finger millet) rotis"
    ],
    culturalSignificance: "Gateway to the high Himalayan Char Dham pilgrimage and the global epicenter for authentic yogic sciences and Vedic meditation.",
    travelTips: [
      "Rishikesh is an entirely vegetarian and alcohol-free sacred holy city by law.",
      "River rafting is closed during the peak monsoon season (July to mid-September) for safety.",
      "Take comfortable slip-on footwear as shoes must be removed before entering all ashrams and river ghats."
    ]
  },
  {
    id: "kashmir-dal-lake-srinagar",
    slug: "kashmir-dal-lake-srinagar",
    name: "Kashmir & Dal Lake",
    city: "Srinagar",
    state: "Jammu and Kashmir",
    stateSlug: "jammu-and-kashmir",
    region: "North India",
    category: "Nature & Landscapes",
    tagline: "Dal Lake houseboats, Mughal gardens, and Himalayan meadows",
    heroImage: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 5.0,
    reviewsCount: 16800,
    bestTimeToVisit: "April to October (Gardens & Lakes) / December to February (Snow & Skiing)",
    idealDuration: "5 - 7 Days",
    nearestAirport: "Sheikh ul-Alam International Airport Srinagar (SXR)",
    nearestRailway: "Jammu Tawi (JAT) / Udhampur / Srinagar (under expansion)",
    shortDesc: "Known for painted wooden shikaras on Dal Lake, terraced Mughal gardens, and winter snow slopes in Gulmarg.",
    overview: "Set between the Pir Panjal and Greater Himalayan ranges, Kashmir combines Srinagar’s lakeside heritage with pine valleys and alpine passes. Central Dal and Nigeen Lakes host cedar houseboats alongside lotus gardens, while Gulmarg, Pahalgam, and Sonamarg lie within a day’s drive.",
    history: "Celebrated by Mughal Emperor Jahangir who declared: 'Agar firdaus bar roo-e zameen ast, hameen ast-o hameen ast-o hameen ast' (If there is a paradise on earth, it is here, it is here, it is here). The Mughals built terraced pleasure gardens like Shalimar Bagh and Nishat Bagh in the 17th century.",
    keyAttractions: [
      { title: "Dal Lake & Shikara Rides", desc: "Iconic water expanse with floating vegetable markets, lotus gardens, and wooden houseboats." },
      { title: "Gulmarg Gondola", desc: "One of the world's highest cable cars rising to 3,980 meters on Mount Apharwat." },
      { title: "Mughal Terraced Gardens", desc: "Nishat Bagh, Shalimar Bagh, and Chashme Shahi featuring cascading fountains and aged chinar trees." },
      { title: "Betaab Valley Pahalgam", desc: "Surreal alpine river valley flanked by dense deodar pine forests and snow peaks." }
    ],
    thingsToExperience: [
      "Stay overnight in an antique hand-carved walnut wood houseboat on Nigeen Lake",
      "Glide on a floral shikara at sunrise to witness the floating vegetable market",
      "Ride the Gulmarg Gondola Phase II into deep powder snow",
      "Sip traditional fragrant Kashmiri Kahwa brewed with saffron and crushed almonds",
      "Shop for authentic GI-tagged Pashmina shawls and hand-knotted silk carpets"
    ],
    localCuisine: [
      "Traditional 36-course royal Wazwan (Rogan Josh, Rista, Gushtaba)",
      "Kashmiri Dum Aloo cooked in fennel and yogurt gravy",
      "Nadru Yakhni (lotus stem in aromatic cardamom yogurt)",
      "Kashmiri Saffron Kahwa and Sheermal breads"
    ],
    culturalSignificance: "A historic melting pot of Sufi mysticism, Kashmir Shaivism, intricate Persian papier-mâché craftsmanship, and world-renowned Pashmina weaving.",
    travelTips: [
      "Pre-book gondola tickets online well in advance during peak summer and winter seasons.",
      "Always verify the GI tag hologram when purchasing high-end Pashmina shawls in Srinagar.",
      "Carry thermal innerwear even during summer evenings as mountain temperatures drop swiftly."
    ]
  },
  {
    id: "sikkim-monasteries-himalayas",
    slug: "sikkim-monasteries-himalayas",
    name: "Sikkim & Kangchenjunga",
    city: "Gangtok",
    state: "Sikkim",
    stateSlug: "sikkim",
    region: "North East India",
    category: "Nature & Landscapes",
    tagline: "Sacred Glacial Lakes, Ancient Monasteries & Kangchenjunga Massif",
    heroImage: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.9,
    reviewsCount: 9800,
    bestTimeToVisit: "March to May (Rhododendrons) & October to December (Clear Himalayan Views)",
    idealDuration: "5 - 7 Days",
    nearestAirport: "Pakyong Airport (PYG - 30 km) / Bagdogra Airport (IXB - 125 km)",
    nearestRailway: "New Jalpaiguri (NJP - 120 km) / Siliguri",
    shortDesc: "Guarded by the majestic Mount Kangchenjunga, Sikkim is India's first 100% organic state, rich in Tibetan Buddhist gompas, glacial lakes, and rhododendron valleys.",
    overview: "Perched dramatically in the Eastern Himalayas, Sikkim is a serene mountainous haven where clouds drift past colorful prayer flags and ancient gilded monasteries. From the bustling hill-station capital Gangtok to the sacred, frozen waters of Tsomgo Lake at 12,400 feet and the blooming meadows of Yumthang Valley, Sikkim enchants with pristine ecological preservation and deep Buddhist peace.",
    history: "Ruled by the Namgyal dynasty Chogyals from 1642 until 1975 when it joined the Indian Union as its 22nd state. Padmasambhava (Guru Rinpoche) blessed Sikkim in the 8th century, designating it as a sacred Beyul (hidden sacred valley) of Tibetan Buddhism.",
    keyAttractions: [
      { title: "Rumtek Monastery", desc: "The seat of the Karma Kagyu lineage in exile, housing rare thangkas, golden stupas, and sacred murals." },
      { title: "Tsomgo Lake & Baba Mandir", desc: "A sacred high-altitude glacial lake at 12,400 ft surrounded by snow peaks and yak rides." },
      { title: "Yumthang Valley of Flowers", desc: "Known as the Valley of Flowers of the East, home to over 24 species of wild rhododendrons." },
      { title: "Nathula Pass", desc: "Historic Silk Route mountain pass at 14,140 ft on the Indo-China frontier." }
    ],
    thingsToExperience: [
      "Spin giant prayer wheels at Rumtek and Enchey monasteries while monks chant morning sutras",
      "Ride a colorfully decorated yak along the snowy shoreline of sacred Tsomgo Lake",
      "Take a dip in the natural sulfur hot springs of Reshi and Yumthang",
      "Sample authentic steamed Tibetan momos with spicy drakpa cherry pepper chutney",
      "Drive to zero point in Lachung for year-round snow landscapes"
    ],
    localCuisine: [
      "Traditional Sikkimese Momos and Thukpa noodle broth",
      "Gundruk and Sinki fermented vegetable soups",
      "Chhurpi cheese stew with wild ferns (Ningro)",
      "Tongba (warm fermented millet beverage served in bamboo tumblers)"
    ],
    culturalSignificance: "Home to the revered Lepcha, Bhutia, and Nepalese communities living in harmonious ecological stewardship; globally recognized for becoming the world's first fully organic agricultural state.",
    travelTips: [
      "Protected Area Permits (PAP) and Inner Line Permits are required for Nathula Pass and North Sikkim.",
      "Acclimatize in Gangtok before heading to higher elevations in Lachen, Lachung, and Tsomgo.",
      "Plastic water bottles are strictly prohibited in North Sikkim to protect fragile ecology."
    ]
  },
  {
    id: "madurai-meenakshi-temple",
    slug: "madurai-meenakshi-temple",
    name: "Madurai Meenakshi Temple",
    city: "Madurai",
    state: "Tamil Nadu",
    stateSlug: "tamil-nadu",
    region: "South India",
    category: "Heritage",
    tagline: "The Crown Jewel of Dravidian Architecture and Millennium-Old Devotion",
    heroImage: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.9,
    reviewsCount: 13400,
    bestTimeToVisit: "October to March",
    idealDuration: "2 - 3 Days",
    nearestAirport: "Madurai Airport (IXM - 12 km)",
    nearestRailway: "Madurai Junction (MDU)",
    shortDesc: "Anchoring the 2,500-year-old city of Madurai, Meenakshi Amman Temple is a towering masterpiece of Dravidian art with 14 sculpted gopurams and a thousand-pillar stone hall.",
    overview: "Madurai is often called the Athens of the East, structured in concentric rings around the magnificent Meenakshi Sundareswarar Temple complex. Spanning 14 acres, the temple features 14 monumental gateway towers (gopurams) covered in over 33,000 multi-colored stucco sculptures of deities, warriors, and mythical beasts. Inside, stone corridors echo with centuries of devotional singing, fragrant jasmine garlands, and the rhythmic footfalls of temple elephants.",
    history: "Mentions date back to Sangam literature from the 6th century BCE. The current monumental stone structure was largely built under the Nayak rulers between the 16th and 17th centuries, particularly under King Tirumala Nayak.",
    keyAttractions: [
      { title: "Hall of Thousand Pillars (Ayiram Kaal Mandapam)", desc: "Featuring 985 exquisitely carved monolithic stone pillars and the iconic musical pillars." },
      { title: "Golden Lotus Tank (Potramarai Kulam)", desc: "Sacred courtyard pond where ancient poets gathered to judge literary manuscripts." },
      { title: "Thirumalai Nayakkar Palace", desc: "Indo-Saracenic palace celebrated for giant white stucco pillars and evening light-and-sound shows." },
      { title: "Madurai Night Flower Market", desc: "Aromatic bazaar trading tons of fragrant Madurai Malli (GI-tagged jasmine flowers) daily." }
    ],
    thingsToExperience: [
      "Witness the moving Night Ceremony where Lord Shiva's idol is carried to Goddess Meenakshi's shrine in a silver palanquin",
      "Test the tones of the monolithic musical stone pillars inside the temple corridor",
      "Sip legendary chilled Jigarthanda at Madurai's famous street parlors",
      "Explore the traditional handloom weavers creating fine Madurai Sungudi cotton sarees",
      "Visit the Gandhi Memorial Museum located inside the historic Rani Mangammal Palace"
    ],
    localCuisine: [
      "Madurai Famous Jigarthanda (almond gum, nannari syrup, and thickened milk ice cream)",
      "Crispy Madurai Kari Dosa (layered mutton egg dosa)",
      "Fluffy Idlis with five varieties of spicy chutneys at Murugan Idli Shop",
      "Kothu Parotta tossed vigorously on iron griddles with spices"
    ],
    culturalSignificance: "One of the most active living temples on the planet, exemplifying the zenith of Dravidian structural engineering, temple festival culture, and Tamil literary tradition.",
    travelTips: [
      "Strict traditional dress code applies: dhoti/pants and shirt for men; saree or salwar kameez for women.",
      "Mobile phones and leather items are not permitted inside the inner temple sanctum.",
      "Visit early in the morning (6 AM) or late evening (7 PM) to experience quiet darshan and the palanquin procession."
    ]
  }
];

// Query helper functions with fallback slug aliases
export const getAllDestinations = () => destinationsData;

export const getDestinationBySlug = (slug) => {
  if (!slug) return undefined;
  const s = slug.toLowerCase().trim();

  // Direct match
  const direct = destinationsData.find((d) => d.slug === s || d.id === s);
  if (direct) return direct;

  // Slugs aliases mapping
  const aliases = {
    'golden-temple': 'amritsar-golden-temple',
    'harmandir-sahib': 'amritsar-golden-temple',
    'amritsar': 'amritsar-golden-temple',
    'punjab': 'amritsar-golden-temple',
    'meenakshi-amman-temple': 'madurai-meenakshi-temple',
    'meenakshi-temple': 'madurai-meenakshi-temple',
    'madurai': 'madurai-meenakshi-temple',
    'tamil-nadu': 'madurai-meenakshi-temple',
    'alleppey-backwaters': 'kerala-backwaters-alleppey',
    'alleppey': 'kerala-backwaters-alleppey',
    'alappuzha': 'kerala-backwaters-alleppey',
    'kerala': 'kerala-backwaters-alleppey',
    'munnar': 'kerala-backwaters-alleppey',
    'hawa-mahal': 'jaipur-pink-city',
    'amer-fort': 'jaipur-pink-city',
    'jaipur': 'jaipur-pink-city',
    'rajasthan': 'jaipur-pink-city',
    'living-root-bridges': 'meghalaya-root-bridges',
    'root-bridges': 'meghalaya-root-bridges',
    'meghalaya': 'meghalaya-root-bridges',
    'cherrapunji': 'meghalaya-root-bridges',
    'baga-beach': 'goa-beaches-heritage',
    'baga': 'goa-beaches-heritage',
    'calangute': 'goa-beaches-heritage',
    'goa': 'goa-beaches-heritage',
    'hampi': 'hampi-vijayanagara-ruins',
    'hampi-ruins': 'hampi-vijayanagara-ruins',
    'karnataka': 'hampi-vijayanagara-ruins',
    'kashmir': 'kashmir-dal-lake-srinagar',
    'kashmir-dal-lake': 'kashmir-dal-lake-srinagar',
    'srinagar': 'kashmir-dal-lake-srinagar',
    'sikkim': 'sikkim-monasteries-himalayas',
    'sikkim-monasteries': 'sikkim-monasteries-himalayas',
    'gangtok': 'sikkim-monasteries-himalayas',
    'ooty': 'ooty-nilgiris-toy-train',
    'nilgiris': 'ooty-nilgiris-toy-train',
    'ladakh': 'ladakh-pangong-leh',
    'leh': 'ladakh-pangong-leh',
    'pangong-tso': 'ladakh-pangong-leh',
    'varanasi': 'varanasi-ghats',
    'kashi': 'varanasi-ghats',
    'agra': 'taj-mahal-agra',
    'taj-mahal': 'taj-mahal-agra',
    'rishikesh': 'rishikesh-himalayan-yoga',
    'khajuraho': 'khajuraho-temples'
  };

  if (aliases[s]) {
    const aliased = destinationsData.find((d) => d.slug === aliases[s] || d.id === aliases[s]);
    if (aliased) return aliased;
  }

  // Partial match in static dataset
  const partial = destinationsData.find((d) => 
    d.slug.includes(s) || 
    d.name.toLowerCase().includes(s) || 
    d.stateSlug === s ||
    d.state.toLowerCase() === s
  );
  if (partial) return partial;

  // DYNAMIC LOOKUP ACROSS ALL 28 STATES & 8 UTs
  // Search state exploration details and statesData
  for (const [stKey, stDetail] of Object.entries(stateExplorationDetails)) {
    if (stDetail.destinations) {
      const match = stDetail.destinations.find(dest => 
        dest.name.toLowerCase().includes(s) || 
        s.includes(dest.name.toLowerCase().replace(/\s+/g, '-')) ||
        (dest.district && dest.district.toLowerCase().includes(s))
      );
      if (match) {
        const stateObj = statesData.find(st => st.slug === stKey);
        return {
          id: s,
          slug: s,
          name: match.name,
          city: match.district || stateObj?.capital || stateObj?.name,
          state: stateObj?.name || 'India',
          stateSlug: stKey,
          region: stateObj?.region || 'India',
          category: match.category || 'Heritage & Nature',
          tagline: `Explore ${match.name}, ${stateObj?.name}`,
          heroImage: match.image || stateObj?.heroImage,
          gallery: [
            match.image,
            stateObj?.heroImage,
            stateObj?.popularDestinations?.[1]?.image || match.image
          ].filter(Boolean),
          rating: 4.8,
          reviewsCount: 4200,
          bestTimeToVisit: match.bestTime || stateObj?.bestTimeToVisit || 'October to March',
          idealDuration: '2 - 3 Days',
          nearestAirport: stateObj?.majorAirports || 'Regional Airport',
          nearestRailway: 'State Rail Network',
          shortDesc: match.desc,
          overview: `${match.name} in ${stateObj?.name} is known for ${match.desc.toLowerCase()}`,
          history: `Part of the regional heritage of ${stateObj?.name}, ${match.name} preserves local architectural traditions and historic landmarks.`,
          keyAttractions: (match.highlights || []).map((h, i) => ({
            title: h,
            desc: `Key signature landmark of ${match.name} offering panoramic vistas, guided heritage walks, and photo opportunities.`
          })),
          thingsToExperience: [
            `Explore the historic quarter and scenic viewpoints around ${match.name}`,
            `Sample authentic regional recipes and delicacies of ${stateObj?.name}`,
            `Take guided walks led by accredited local heritage specialists`,
            `Photograph the vibrant morning and sunset light across the landscape`
          ],
          localCuisine: stateObj?.famousFood || [
            'Traditional Thali', 'Regional Breads & Curries', 'Aromatic Spiced Sweets', 'Heritage Teas'
          ],
          culturalSignificance: `A living symbol of ${stateObj?.name}’s distinctive heritage, reflecting the centuries-old cultural traditions of the region.`,
          travelTips: [
            `Best photographed during early morning golden hours between 6:00 AM and 8:30 AM.`,
            `Certified guides and local transport are readily accessible near the main entrance.`,
            `Wear comfortable walking footwear and carry light sun protection during daytime excursions.`,
            `Official 24x7 tourist guidance is available by dialing 1363 toll-free.`
          ]
        };
      }
    }
  }

  // Final fallback to statesData
  for (const st of statesData) {
    if (st.popularDestinations) {
      const match = st.popularDestinations.find(dest => 
        dest.name.toLowerCase().includes(s) || 
        s.includes(dest.name.toLowerCase().replace(/\s+/g, '-'))
      );
      if (match) {
        return {
          id: s,
          slug: s,
          name: match.name,
          city: st.capital || st.name,
          state: st.name,
          stateSlug: st.slug,
          region: st.region,
          category: 'Cultural Destination',
          tagline: `Visit ${match.name}`,
          heroImage: match.image || st.heroImage,
          gallery: [
            match.image || st.heroImage,
            st.heroImage,
            st.popularDestinations?.[0]?.image
          ].filter(Boolean),
          rating: 4.8,
          reviewsCount: 3800,
          bestTimeToVisit: st.bestTimeToVisit,
          idealDuration: '2 - 3 Days',
          nearestAirport: st.majorAirports,
          nearestRailway: 'State Central Junction',
          shortDesc: match.desc,
          overview: `${match.name} is one of the most celebrated landmarks in ${st.name}. ${match.desc}`,
          history: `${st.name} boasts a rich civilizational legacy. ${st.about}`,
          keyAttractions: (st.famousAttractions || []).slice(0, 4).map(attr => ({
            title: attr,
            desc: `Iconic attraction near ${match.name} celebrated for its cultural resonance.`
          })),
          thingsToExperience: st.adventureActivities || [
            `Watch early morning light across ${match.name}`,
            `Discover local artisanal crafts and handlooms in nearby bazaars`,
            `Enjoy traditional music and folk performances`,
            `Taste celebrated regional cuisines`
          ],
          localCuisine: st.famousFood || ['Regional Feast', 'Local Sweets'],
          culturalSignificance: st.cultureHeritage,
          travelTips: [
            `Book local entry slots early to avoid long queues during peak travel months.`,
            `Follow local cultural etiquette and respectful monument attire guidelines.`,
            `Dial 1363 for 24x7 toll-free official tourist support.`
          ]
        };
      }
    }
  }

  // If state slug itself is provided, return rich state showcase destination
  const matchedState = statesData.find(st => st.slug === s || st.name.toLowerCase() === s);
  if (matchedState) {
    const firstDest = matchedState.popularDestinations?.[0];
    return {
      id: matchedState.slug,
      slug: matchedState.slug,
      name: firstDest ? `${firstDest.name}` : `${matchedState.name} Heritage`,
      city: matchedState.capital,
      state: matchedState.name,
      stateSlug: matchedState.slug,
      region: matchedState.region,
      category: 'State Journey',
      tagline: matchedState.tagline,
      heroImage: matchedState.heroImage,
      gallery: [
        matchedState.heroImage,
        firstDest?.image,
        matchedState.popularDestinations?.[1]?.image
      ].filter(Boolean),
      rating: 4.9,
      reviewsCount: 7800,
      bestTimeToVisit: matchedState.bestTimeToVisit,
      idealDuration: matchedState.idealDuration,
      nearestAirport: matchedState.majorAirports,
      nearestRailway: 'State Rail Network',
      shortDesc: matchedState.intro,
      overview: matchedState.about,
      history: matchedState.cultureHeritage,
      keyAttractions: (matchedState.famousAttractions || []).slice(0, 4).map(attr => ({
        title: attr,
        desc: `Must-visit highlight in ${matchedState.name}.`
      })),
      thingsToExperience: matchedState.adventureActivities || [
        `Cultural sightseeing across ${matchedState.name}`,
        `Photography and nature excursions`
      ],
      localCuisine: matchedState.famousFood || ['Traditional Specialties'],
      culturalSignificance: matchedState.cultureHeritage,
      travelTips: [
        `Plan around ${matchedState.bestTimeToVisit} for ideal climatic comfort.`,
        `Multi-lingual helpline 1363 is available 24x7.`
      ]
    };
  }

  return undefined;
};

export const getDestinationsByCategory = (category) => destinationsData.filter((d) => d.category.toLowerCase() === category.toLowerCase());
export const getDestinationsByState = (stateSlug) => destinationsData.filter((d) => d.stateSlug === stateSlug);
export const getDestinationsByRegion = (region) => destinationsData.filter((d) => d.region.toLowerCase().includes(region.toLowerCase()));
