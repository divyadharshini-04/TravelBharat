// Comprehensive Experiences Dataset for TravelBharat
// Recreating the Wanderly travel portal aesthetic:
// - 12 Complete Category Discoveries
// - 4 Featured Dark Forest Green Experiences
// - 3 Core Pillars (Adventure, Relaxation, Culture)
// - 8 Signature Editorial Experiences of India
// - Regional Experience Mappings

export const featuredExperiences = [
  {
    id: 'himalayan-adventures',
    title: 'Himalayan High Passes',
    category: 'High-Altitude Trekking',
    location: 'Ladakh & Himachal Pradesh',
    state: 'Ladakh',
    stateSlug: 'ladakh',
    description: 'Cross high mountain passes, walk seasonal river trails, and camp beside cold glacial lakes.',
    image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=900&q=85',
    tag: 'Adventure • Peaks',
    duration: '7 - 10 Days'
  },
  {
    id: 'kerala-backwater-escape',
    title: 'Kerala Backwater Cruise',
    category: 'Backwaters & Wellness',
    location: 'Alleppey & Kumarakom, Kerala',
    state: 'Kerala',
    stateSlug: 'kerala',
    description: 'Travel along palm-lined canals by wooden houseboat with regional coastal meals and quiet village stops.',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=85',
    tag: 'Relaxation • Waters',
    duration: '4 - 6 Days'
  },
  {
    id: 'rajasthan-desert-journey',
    title: 'Thar Desert Routes',
    category: 'Desert Forts & Camping',
    location: 'Jaisalmer & Jodhpur, Rajasthan',
    state: 'Rajasthan',
    stateSlug: 'rajasthan',
    description: 'Visit sandstone hill forts, ride camels over the dunes near Jaisalmer, and stay at desert camps.',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=85',
    tag: 'Heritage • Desert',
    duration: '5 - 7 Days'
  },
  {
    id: 'meghalaya-nature-trails',
    title: 'Living Root Bridges',
    category: 'Forests & Waterfalls',
    location: 'Cherrapunji & Nongriat, Meghalaya',
    state: 'Meghalaya',
    stateSlug: 'meghalaya',
    description: 'Climb down forested stone steps to Khasi living root bridges and clear river pools in Nongriat.',
    image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=900&q=85',
    tag: 'Nature • Rainforest',
    duration: '4 - 6 Days'
  }
];

export const threeExperiencePillars = [
  {
    id: 'adventure',
    type: 'ADVENTURE',
    tagline: 'Mountain Passes, Rivers & Trails',
    description: "Trek high Himalayan valleys, raft white-water gorges, or ride across desert terrain.",
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=85',
    buttonText: 'Explore Adventure',
    targetCategory: 'Adventure & Trekking',
    highlights: ['Himalayan Treks', 'White-Water Rafting', 'Desert Drives', 'High-Pass Routes']
  },
  {
    id: 'relaxation',
    type: 'RELAXATION',
    tagline: 'Coasts, Hills & Quiet Stays',
    description: "Spend time along quiet beaches, palm backwaters, and misty hill stations.",
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85',
    buttonText: 'Explore Relaxation',
    targetCategory: 'Beaches & Coastal Escapes',
    highlights: ['Ayurvedic Clinics', 'Houseboat Stays', 'Quiet Beaches', 'Hill Stations']
  },
  {
    id: 'culture',
    type: 'CULTURE',
    tagline: 'Living Traditions & Heritage',
    description: "Visit historic monuments, craft workshops, classical performances, and seasonal festivals.",
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=85',
    buttonText: 'Explore Culture',
    targetCategory: 'Heritage & Architecture',
    highlights: ['Historic Forts', 'Classical Dance', 'Silk Weaving', 'Riverfront Rituals']
  }
];

export const experienceCategories = [
  {
    id: 'adventure-trekking',
    title: 'Adventure & Trekking',
    subtitle: 'Mountain Passes, River Rafting & Coastal Dives',
    icon: 'Compass',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    count: '35+ Circuits',
    region: 'North India',
    desc: 'High-altitude trails in Ladakh, Garhwal Himalayan treks, white-water rafting in Rishikesh, and diving in the Andamans.'
  },
  {
    id: 'nature-wildlife',
    title: 'Nature & Wildlife',
    subtitle: 'Tiger Reserves & Grassland Sanctuaries',
    icon: 'Trees',
    image: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=800&q=80',
    count: '40+ Sanctuaries',
    region: 'Central India',
    desc: 'Morning and afternoon jeep safaris through Ranthambore, Kanha, Corbett, and Kaziranga national parks.'
  },
  {
    id: 'spiritual-journeys',
    title: 'Spiritual Journeys',
    subtitle: 'River Ghats, Ashrams & Monasteries',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
    count: '50+ Sites',
    region: 'North India',
    desc: 'Morning boats on the Ganges in Varanasi, Himalayan Buddhist monasteries, and the Golden Temple in Amritsar.'
  },
  {
    id: 'heritage-architecture',
    title: 'Heritage & Architecture',
    subtitle: 'Forts, Palaces & Rock-Cut Monuments',
    icon: 'Landmark',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
    count: '42 UNESCO Sites',
    region: 'North India',
    desc: 'Mughal monuments in Agra and Delhi, hilltop Rajput citadels, and carved South Indian temple complexes.'
  },
  {
    id: 'beaches-coastal',
    title: 'Beaches & Coastal Escapes',
    subtitle: 'Red Cliffs, Bays & Island Lagoons',
    icon: 'Sun',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
    count: '25+ Coastal Spots',
    region: 'West India',
    desc: 'Quiet coves in South Goa, laterite cliffs in Varkala, coral reefs in Lakshadweep, and Havelock’s white beaches.'
  },
  {
    id: 'food-gastronomy',
    title: 'Food & Gastronomy',
    subtitle: 'Regional Kitchens, Spices & Street Markets',
    icon: 'Utensils',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    count: '100+ Dishes',
    region: 'South India',
    desc: 'Awadhi biryanis in Lucknow, Chettinad spice roasts, Malabar seafood curries, and Rajasthani Dal Baati Churma.'
  },
  {
    id: 'arts-handicrafts',
    title: 'Arts & Handicrafts',
    subtitle: 'Handloom Weaving, Pottery & Folk Painting',
    icon: 'Palette',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
    count: '200+ Crafts',
    region: 'East India',
    desc: 'Banarasi and Kanchipuram silks, Kashmiri Pashmina weaving, Madhubani paintings, and Jaipur blue pottery.'
  },
  {
    id: 'festivals-celebrations',
    title: 'Festivals & Celebrations',
    subtitle: 'Seasonal Lights, Folk Arts & Fairs',
    icon: 'PartyPopper',
    image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=800&q=80',
    count: '30+ Major Fairs',
    region: 'North India',
    desc: 'Diwali lamps across northern cities, spring Holi in Braj, Durga Puja in Kolkata, and the Hornbill Festival in Nagaland.'
  },
  {
    id: 'wellness-ayurveda',
    title: 'Wellness & Ayurveda',
    subtitle: 'Ayurvedic Clinics, Yoga & Meditation',
    icon: 'Heart',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
    count: '20+ Retreat Centers',
    region: 'South India',
    desc: 'Traditional Ayurvedic therapies in Kerala, riverside yoga schools in Rishikesh, and quiet forest retreats.'
  },
  {
    id: 'rural-village-tourism',
    title: 'Rural & Village Tourism',
    subtitle: 'Community Homestays & Organic Farms',
    icon: 'MapPin',
    image: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=800&q=80',
    count: '30+ Eco Villages',
    region: 'North East India',
    desc: 'Community-led villages in Mawlynnong, Khonoma’s terraced farms in Nagaland, and rural homestays.'
  },
  {
    id: 'hill-station-retreats',
    title: 'Hill Station Retreats',
    subtitle: 'Mountain Railways, Pines & Tea Estates',
    icon: 'Cloud',
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=800&q=80',
    count: '45+ Hill Towns',
    region: 'North India',
    desc: 'Eucalyptus groves in Ooty, ridge walks in Shimla, and tea estates facing Kangchenjunga in Darjeeling.'
  },
  {
    id: 'waterfalls-lakes',
    title: 'Waterfalls & Lakes',
    subtitle: 'Plateau Falls & High-Altitude Lakes',
    icon: 'Droplets',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
    count: '50+ Scenic Falls',
    region: 'North East India',
    desc: 'Nohkalikai Falls in Cherrapunji, Chitrakote Falls in Bastar, and high-altitude Pangong Lake in Ladakh.'
  }
];

export const signatureExperiences = [
  {
    id: 'sig-kerala-houseboat',
    title: 'Kerala Backwaters by Houseboat',
    location: 'Alleppey & Kumarakom, Kerala',
    region: 'South India',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85',
    lead: 'Travel across Vembanad Lake and its canals aboard a traditional wooden Kettuvallam.',
    desc: 'Spend one or two nights cruising past rice paddies and coconut groves on a converted rice barge. Meals feature fresh local fish and Kerala dishes cooked on board while you anchor near quiet villages at dusk.',
    highlights: ['On-board chef', 'Sunset canal cruise', 'Canoe side trips', 'Village walks']
  },
  {
    id: 'sig-taj-sunrise',
    title: 'Taj Mahal at First Light',
    location: 'Agra, Uttar Pradesh',
    region: 'North India',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=85',
    lead: 'Arrive at the eastern gate as morning light reaches the white marble facade.',
    desc: 'Early entry avoids midday heat and heavy crowds, giving clear views along the reflecting pools and fine stone inlay work inside the mausoleum.',
    highlights: ['Early morning entry', 'Local architectural guide', 'Mehtab Bagh view', 'Inlay workshop visit']
  },
  {
    id: 'sig-jaisalmer-desert',
    title: 'Jaisalmer & the Thar Desert',
    location: 'Jaisalmer, Rajasthan',
    region: 'West India',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85',
    lead: 'Visit sandstone forts by day and stay in desert tented camps at dusk.',
    desc: 'Ride camels into the dunes outside Jaisalmer for sunset, followed by a quiet dinner around campfires with local folk musicians under clear desert skies.',
    highlights: ['Camel ride at sunset', 'Dune drives', 'Rajasthani folk music', 'Night sky viewing']
  },
  {
    id: 'sig-himalayan-trek',
    title: 'Himalayan Valley Treks',
    location: 'Ladakh & Himachal Pradesh',
    region: 'North India',
    image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=1200&q=85',
    lead: 'Cross high passes between Ladakh’s valleys and Spiti’s cold-desert villages.',
    desc: 'Routes such as Markha Valley and Hampta Pass link green pine ridges, stone monasteries, and high mountain camps with wide views of snow peaks.',
    highlights: ['Certified guides', 'Monastery stops', 'Alpine campsites', 'Glacier views']
  },
  {
    id: 'sig-living-roots',
    title: 'Living Root Bridges of Meghalaya',
    location: 'Nongriat, Cherrapunji, Meghalaya',
    region: 'North East India',
    image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=85',
    lead: 'Hike to footbridges grown from living rubber-fig roots across forest streams.',
    desc: 'Guided by Khasi villagers over decades, aerial fig roots lock across monsoon rivers to form sturdy double-decked bridges leading to clear swimming pools.',
    highlights: ['Double Decker Bridge hike', 'Clear river pools', 'Rainbow Falls trail', 'Village homestays']
  },
  {
    id: 'sig-tiger-safari',
    title: 'National Park Tiger Safaris',
    location: 'Rajasthan & Madhya Pradesh',
    region: 'Central India',
    image: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=85',
    lead: 'Early-morning jeep drives through sal and dry deciduous tiger reserves.',
    desc: 'Follow naturalists and forest trackers in Ranthambore and Kanha across ruins, grasslands, and forest lakes to spot tigers, deer, leopards, and birds.',
    highlights: ['4x4 jeep drives', 'Trained naturalists', 'Forest lodges', 'Rich birdlife']
  },
  {
    id: 'sig-tamil-food-walk',
    title: 'Tamil Nadu Culinary Trail',
    location: 'Madurai & Chettinad, Tamil Nadu',
    region: 'South India',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=85',
    lead: 'Sample street dishes in Madurai and traditional meals in Chettinad mansions.',
    desc: 'Walk evening food stalls for soft idlis, crisp dosas, and chilled Jigarthanda, then visit Karaikudi for spice-roasted regional specialties.',
    highlights: ['Evening market walk', 'Home cooking demo', 'Chettinad lunch', 'Flower market visit']
  },
  {
    id: 'sig-varanasi-ghats',
    title: 'Morning & Evening on the Varanasi Ghats',
    location: 'Varanasi, Uttar Pradesh',
    region: 'North India',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=85',
    lead: 'See daily life along stone riverfront steps from dawn boat rides to evening aarti.',
    desc: 'Take a wooden rowboat past the ghats at sunrise, walk the narrow lanes of the old city, and watch the evening oil-lamp ceremony from the water.',
    highlights: ['Evening boat for Aarti', 'Sunrise river row', 'Old-city lane walk', 'Sarnath visit']
  }
];

export const regionalExperiences = {
  'North India': [
    { 
      id: 'reg-north-1',
      title: 'Himalayan High-Pass Drives', 
      location: 'Ladakh & Himachal', 
      stateSlug: 'ladakh',
      image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=800&q=80',
      category: 'Adventure',
      duration: '7 - 10 Days',
      desc: 'High mountain roads, Buddhist monasteries, and alpine valleys.' 
    },
    { 
      id: 'reg-north-2',
      title: 'Ganga Ghats & Evening Aarti', 
      location: 'Varanasi & Rishikesh', 
      stateSlug: 'uttar-pradesh',
      image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
      category: 'Spiritual',
      duration: '3 - 5 Days',
      desc: 'Dawn river boats and evening oil-lamp ceremonies at Dashashwamedh Ghat.' 
    },
    { 
      id: 'reg-north-3',
      title: 'Golden Temple & Amritsar Food Walk', 
      location: 'Amritsar, Punjab', 
      stateSlug: 'punjab',
      image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=800&q=80',
      category: 'Culture & Food',
      duration: '2 - 3 Days',
      desc: 'Community kitchen at the Golden Temple and old-city Amritsari eateries.' 
    },
    { 
      id: 'reg-north-4',
      title: 'Valley of Flowers Trek', 
      location: 'Garhwal, Uttarakhand', 
      stateSlug: 'uttarakhand',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      category: 'Nature & Trekking',
      duration: '5 - 6 Days',
      desc: 'Seasonal alpine meadow trail lined with native Himalayan wildflowers.' 
    }
  ],
  'South India': [
    { 
      id: 'reg-south-1',
      title: 'Kerala Houseboat & Ayurveda Stay', 
      location: 'Alleppey & Kumarakom, Kerala', 
      stateSlug: 'kerala',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
      category: 'Relaxation & Wellness',
      duration: '4 - 5 Days',
      desc: 'Backwater canals, wooden houseboats, and traditional Ayurvedic treatments.' 
    },
    { 
      id: 'reg-south-2',
      title: 'Dravidian Temple Towns', 
      location: 'Madurai & Thanjavur, Tamil Nadu', 
      stateSlug: 'tamil-nadu',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
      category: 'Heritage',
      duration: '4 - 6 Days',
      desc: 'Carved stone gopurams, pillared halls, and centuries-old living temples.' 
    },
    { 
      id: 'reg-south-3',
      title: 'Coorg Coffee & Forest Walks', 
      location: 'Coorg, Karnataka', 
      stateSlug: 'karnataka',
      image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=800&q=80',
      category: 'Nature',
      duration: '3 - 4 Days',
      desc: 'Shaded coffee plantations, waterfalls, estate stays, and spice walks.' 
    },
    { 
      id: 'reg-south-4',
      title: 'Hampi Vijayanagara Ruins', 
      location: 'Hampi, Karnataka', 
      stateSlug: 'karnataka',
      image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80',
      category: 'Heritage & Ruins',
      duration: '3 - 4 Days',
      desc: 'Stone chariot courtyard, Tungabhadra coracle crossings, and 14th-century ruins.' 
    }
  ],
  'East India': [
    { 
      id: 'reg-east-1',
      title: 'Kolkata Heritage & Tram Routes', 
      location: 'Kolkata, West Bengal', 
      stateSlug: 'west-bengal',
      image: 'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=800&q=80',
      category: 'Festivals & Culture',
      duration: '3 - 5 Days',
      desc: 'Kumartuli clay workshops, Durga Puja pandals, and vintage city trams.' 
    },
    { 
      id: 'reg-east-2',
      title: 'Konark Sun Temple & Puri Coast', 
      location: 'Konark & Puri, Odisha', 
      stateSlug: 'odisha',
      image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=800&q=80',
      category: 'Heritage & Coast',
      duration: '3 - 4 Days',
      desc: '13th-century stone temple wheels along the Bay of Bengal and temple town of Puri.' 
    },
    { 
      id: 'reg-east-3',
      title: 'Bodh Gaya Monastic Circuit', 
      location: 'Bodh Gaya, Bihar', 
      stateSlug: 'bihar',
      image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80',
      category: 'Spiritual',
      duration: '2 - 3 Days',
      desc: 'Mahabodhi Temple complex, international monasteries, and quiet meditation parks.' 
    },
    { 
      id: 'reg-east-4',
      title: 'Darjeeling Toy Train & Tea Hills', 
      location: 'Darjeeling, West Bengal', 
      stateSlug: 'west-bengal',
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
      category: 'Hill Stations',
      duration: '3 - 4 Days',
      desc: 'Narrow-gauge mountain railway passing tea gardens with views of Kangchenjunga.' 
    }
  ],
  'West India': [
    { 
      id: 'reg-west-1',
      title: 'Thar Desert Dunes & Camping', 
      location: 'Jaisalmer, Rajasthan', 
      stateSlug: 'rajasthan',
      image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80',
      category: 'Desert & Glamping',
      duration: '3 - 5 Days',
      desc: 'Sandstone fortresses, desert camps, and evening Kalbelia folk performances.' 
    },
    { 
      id: 'reg-west-2',
      title: 'White Rann of Kutch', 
      location: 'Kutch, Gujarat', 
      stateSlug: 'gujarat',
      image: 'https://images.unsplash.com/photo-1578922746465-3a80a228f223?auto=format&fit=crop&w=800&q=80',
      category: 'Culture & Nature',
      duration: '3 - 4 Days',
      desc: 'Seasonal white salt flats, mirror-work embroidery villages, and winter cultural fairs.' 
    },
    { 
      id: 'reg-west-3',
      title: 'Goa Coast & Latin Quarters', 
      location: 'North & South Goa', 
      stateSlug: 'goa',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
      category: 'Beaches & Heritage',
      duration: '4 - 6 Days',
      desc: 'Palm beaches, painted houses in Fontainhas, and Konkani coastal food.' 
    },
    { 
      id: 'reg-west-4',
      title: 'Ajanta & Ellora Caves', 
      location: 'Chhatrapati Sambhajinagar, Maharashtra', 
      stateSlug: 'maharashtra',
      image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80',
      category: 'Heritage',
      duration: '2 - 3 Days',
      desc: 'Basalt rock-cut Kailasa temple and ancient Buddhist murals inside Ajanta’s canyon.' 
    }
  ],
  'Central India': [
    { 
      id: 'reg-central-1',
      title: 'Kanha & Bandhavgarh Safaris', 
      location: 'Kanha & Bandhavgarh, MP', 
      stateSlug: 'madhya-pradesh',
      image: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=800&q=80',
      category: 'Wildlife Safari',
      duration: '4 - 5 Days',
      desc: 'Open-jeep tiger safaris through sal forests and central Indian meadows.' 
    },
    { 
      id: 'reg-central-2',
      title: 'Khajuraho Temple Group', 
      location: 'Khajuraho, Madhya Pradesh', 
      stateSlug: 'madhya-pradesh',
      image: 'https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&w=800&q=80',
      category: 'Heritage & Art',
      duration: '2 - 3 Days',
      desc: '10th-century sandstone temples noted for balanced proportions and relief carvings.' 
    },
    { 
      id: 'reg-central-3',
      title: 'Chitrakote Falls & Bastar Crafts', 
      location: 'Bastar, Chhattisgarh', 
      stateSlug: 'chhattisgarh',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
      category: 'Nature & Crafts',
      duration: '3 - 4 Days',
      desc: 'Broad waterfall on the Indravati River and Dhokra brass craft workshops.' 
    },
    { 
      id: 'reg-central-4',
      title: 'Bhedaghat Marble Rocks', 
      location: 'Jabalpur, Madhya Pradesh', 
      stateSlug: 'madhya-pradesh',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      category: 'Nature & Boating',
      duration: '2 Days',
      desc: 'River boating between tall white marble gorges along the Narmada.' 
    }
  ],
  'North East India': [
    { 
      id: 'reg-ne-1',
      title: 'Living Root Bridges & Falls', 
      location: 'Cherrapunji & Nongriat, Meghalaya', 
      stateSlug: 'meghalaya',
      image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
      category: 'Nature & Trekking',
      duration: '4 - 6 Days',
      desc: 'Forest trails to hand-guided fig root bridges and clear mountain streams.' 
    },
    { 
      id: 'reg-ne-2',
      title: 'Kaziranga Rhino Safari', 
      location: 'Kaziranga, Assam', 
      stateSlug: 'assam',
      image: 'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=800&q=80',
      category: 'Wildlife',
      duration: '3 - 4 Days',
      desc: 'Guided drives to spot one-horned rhinoceroses across Brahmaputra floodplains.' 
    },
    { 
      id: 'reg-ne-3',
      title: 'Hornbill Festival & Villages', 
      location: 'Kohima & Kisama, Nagaland', 
      stateSlug: 'nagaland',
      image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=800&q=80',
      category: 'Festivals & Culture',
      duration: '4 - 5 Days',
      desc: 'Annual December gathering featuring Naga folk music, weaving, and local food.' 
    },
    { 
      id: 'reg-ne-4',
      title: 'Tsomgo Lake & East Sikkim', 
      location: 'Gangtok & East Sikkim', 
      stateSlug: 'sikkim',
      image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80',
      category: 'Lakes & Mountains',
      duration: '3 - 4 Days',
      desc: 'High-altitude glacial lake, mountain passes, and views of Kangchenjunga.' 
    }
  ]
};

// Legacy array for backward compatibility
export const experiencesData = experienceCategories;
