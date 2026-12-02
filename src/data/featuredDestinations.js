// Curated Featured Destinations for Cinematic Hero Slider
// Exactly matching the 10 destinations required:
// 1. Varanasi – Uttar Pradesh
// 2. Kerala – Backwaters
// 3. Rajasthan – Jaipur and Thar Desert
// 4. Kashmir – Dal Lake
// 5. Meghalaya – Living Root Bridges
// 6. Tamil Nadu – Temple Heritage
// 7. Goa – Coastal Beaches
// 8. Ladakh – Himalayan Landscapes
// 9. Karnataka – Hampi and Western Ghats
// 10. Sikkim – Himalayan Monasteries

export const featuredDestinations = [
  {
    id: 'varanasi',
    index: '01',
    title: 'VARANASI',
    destName: 'Varanasi',
    state: 'Uttar Pradesh',
    stateSlug: 'uttar-pradesh',
    destinationSlug: 'varanasi-ghats',
    subtitle: 'UTTAR PRADESH • RIVER GHATS & HERITAGE',
    category: 'Ganga Ghats & Temple Culture',
    rating: 5.0,
    reviews: '3,560',
    description:
      'One of India’s oldest inhabited cities, known for its riverside stone ghats, evening Ganga aarti, silk weaving quarters, and nearby Buddhist monuments at Sarnath.',
    bgImage:
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=2000&q=85',
    cardImage:
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=900&q=85',
    highlights: ['Dashashwamedh Aarti', 'Sunrise River Boating', 'Kashi Vishwanath', 'Sarnath Stupa'],
    bestTime: 'October to March',
    route: '/destinations/uttar-pradesh',
    directDestRoute: '/destination/varanasi-ghats',
    accentColor: '#F97316'
  },
  {
    id: 'kerala',
    index: '02',
    title: 'KERALA',
    destName: 'Kerala',
    state: 'Kerala',
    stateSlug: 'kerala',
    destinationSlug: 'kerala-backwaters-alleppey',
    subtitle: 'SOUTH INDIA • BACKWATERS & TEA HILLS',
    category: 'Munnar Hills & Backwaters',
    rating: 4.9,
    reviews: '2,840',
    description:
      'Kerala pairs calm houseboat waterways in Alleppey with misty tea gardens in Munnar, spice estates in Thekkady, and red laterite cliffs along the coast.',
    bgImage:
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=2000&q=85',
    cardImage:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=85',
    highlights: ['Munnar Tea Gardens', 'Alleppey Houseboats', 'Varkala Sea Cliff', 'Wayanad Forests'],
    bestTime: 'September to March',
    route: '/destinations/kerala',
    directDestRoute: '/destination/kerala-backwaters-alleppey',
    accentColor: '#10B981'
  },
  {
    id: 'rajasthan',
    index: '03',
    title: 'RAJASTHAN',
    destName: 'Rajasthan',
    state: 'Rajasthan',
    stateSlug: 'rajasthan',
    destinationSlug: 'jaipur-pink-city',
    subtitle: 'NORTH WEST • FORTS & DESERT TOWNS',
    category: 'Jaipur Palaces & Thar Desert',
    rating: 4.9,
    reviews: '3,410',
    description:
      'Home to hill forts in Jaipur, the blue old quarter of Jodhpur, Udaipur’s lakefront palaces, and camel camps along the Thar Desert in Jaisalmer.',
    bgImage:
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=2000&q=85',
    cardImage:
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=85',
    highlights: ['Amer Fort Jaipur', 'Jaisalmer Sand Dunes', 'Udaipur City Palace', 'Mehrangarh Fort'],
    bestTime: 'October to March',
    route: '/destinations/rajasthan',
    directDestRoute: '/destination/jaipur-pink-city',
    accentColor: '#F59E0B'
  },
  {
    id: 'kashmir',
    index: '04',
    title: 'KASHMIR',
    destName: 'Kashmir',
    state: 'Jammu and Kashmir',
    stateSlug: 'jammu-and-kashmir',
    destinationSlug: 'kashmir-dal-lake-srinagar',
    subtitle: 'WESTERN HIMALAYAS • LAKES & MEADOWS',
    category: 'Dal Lake & Alpine Valleys',
    rating: 5.0,
    reviews: '2,680',
    description:
      'Known for Dal Lake’s cedar houseboats and shikaras, chinar-lined Mughal gardens in Srinagar, winter skiing in Gulmarg, and green valleys around Pahalgam.',
    bgImage:
      'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=2000&q=85',
    cardImage:
      'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=900&q=85',
    highlights: ['Dal Lake Shikaras', 'Gulmarg Gondola & Snow', 'Pahalgam Betaab Valley', 'Sonamarg Glaciers'],
    bestTime: 'March to October (Summer) / Dec to Feb (Snow)',
    route: '/destinations/jammu-and-kashmir',
    directDestRoute: '/destination/kashmir-dal-lake-srinagar',
    accentColor: '#38BDF8'
  },
  {
    id: 'meghalaya',
    index: '05',
    title: 'MEGHALAYA',
    destName: 'Meghalaya',
    state: 'Meghalaya',
    stateSlug: 'meghalaya',
    destinationSlug: 'meghalaya-root-bridges',
    subtitle: 'NORTH EAST • CLOUDS & WATERFALLS',
    category: 'Living Root Bridges & Waterfalls',
    rating: 4.8,
    reviews: '1,920',
    description:
      'Highland plateaus, deep limestone canyons, clear emerald rivers in Dawki, and Khasi living root bridges woven over forest streams.',
    bgImage:
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=2000&q=85',
    cardImage:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=85',
    highlights: ['Double Decker Root Bridge', 'Nohkalikai Falls', 'Dawki Umngot Waters', 'Cherrapunji Canyons'],
    bestTime: 'October to April',
    route: '/destinations/meghalaya',
    directDestRoute: '/destination/meghalaya-root-bridges',
    accentColor: '#059669'
  },
  {
    id: 'tamil-nadu',
    index: '06',
    title: 'TAMIL NADU',
    destName: 'Tamil Nadu',
    state: 'Tamil Nadu',
    stateSlug: 'tamil-nadu',
    destinationSlug: 'ooty-nilgiris-toy-train',
    subtitle: 'SOUTH INDIA • TEMPLES & NILGIRI HILLS',
    category: 'Ancient Temples & Nilgiri Hills',
    rating: 4.9,
    reviews: '2,150',
    description:
      'Chola and Pandya stone temples, Pallava rock carvings along the Coromandel coast, classical music halls in Chennai, and cool tea estates in Ooty and Kodaikanal.',
    bgImage:
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=2000&q=85',
    cardImage:
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=900&q=85',
    highlights: ['Meenakshi Amman Temple', 'Nilgiri Toy Train', 'Brihadeeswara Thanjavur', 'Mahabalipuram Shore'],
    bestTime: 'November to March',
    route: '/destinations/tamil-nadu',
    directDestRoute: '/destination/ooty-nilgiris-toy-train',
    accentColor: '#EF4444'
  },
  {
    id: 'goa',
    index: '07',
    title: 'GOA',
    destName: 'Goa',
    state: 'Goa',
    stateSlug: 'goa',
    destinationSlug: 'goa-beaches-heritage',
    subtitle: 'WEST COAST • BEACHES & OLD QUARTERS',
    category: 'Beaches & Coastal Heritage',
    rating: 4.8,
    reviews: '3,120',
    description:
      'Palm-lined beaches along the Arabian Sea, 16th-century churches in Old Goa, Panaji’s Fontainhas quarter, and lush spice farms inland.',
    bgImage:
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=2000&q=85',
    cardImage:
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=85',
    highlights: ['Palolem & Agonda Shores', 'Old Goa Basilicas', 'Dudhsagar Waterfalls', 'Fort Aguada'],
    bestTime: 'November to February',
    route: '/destinations/goa',
    directDestRoute: '/destination/goa-beaches-heritage',
    accentColor: '#0EA5E9'
  },
  {
    id: 'ladakh',
    index: '08',
    title: 'LADAKH',
    destName: 'Ladakh',
    state: 'Ladakh',
    stateSlug: 'ladakh',
    destinationSlug: 'ladakh-pangong-leh',
    subtitle: 'TRANS-HIMALAYAS • HIGH PASSES & LAKES',
    category: 'Pangong Lake & Mountain Passes',
    rating: 4.9,
    reviews: '2,980',
    description:
      'A high-altitude plateau of barren mountain ridges, clifftop Buddhist monasteries, Bactrian camels in Nubra Valley, and high-altitude lakes like Pangong Tso.',
    bgImage:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2000&q=85',
    cardImage:
      'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=900&q=85',
    highlights: ['Pangong Tso Lake', 'Nubra Sand Dunes', 'Thiksey Clifftop Gompa', 'Khardung La Pass'],
    bestTime: 'May to September',
    route: '/destinations/ladakh',
    directDestRoute: '/destination/ladakh-pangong-leh',
    accentColor: '#6366F1'
  },
  {
    id: 'karnataka',
    index: '09',
    title: 'KARNATAKA',
    destName: 'Karnataka',
    state: 'Karnataka',
    stateSlug: 'karnataka',
    destinationSlug: 'hampi-vijayanagara-ruins',
    subtitle: 'SOUTH INDIA • HERITAGE RUINS & COFFEE HILLS',
    category: 'Hampi Ruins & Western Ghats',
    rating: 4.8,
    reviews: '2,430',
    description:
      'Explore the boulder-strewn 14th-century ruins of Hampi, Mysore’s royal palace, misty coffee plantations in Coorg, and Gokarna’s quiet beaches.',
    bgImage:
      '/images/destinations/mysore-palace.jpg',
    cardImage:
      '/images/destinations/mysore-palace.jpg',
    highlights: ['Hampi Stone Chariot', 'Coorg Coffee Estates', 'Mysore Grand Palace', 'Gokarna Sacred Beach'],
    bestTime: 'October to March',
    route: '/destinations/karnataka',
    directDestRoute: '/destination/hampi-vijayanagara-ruins',
    accentColor: '#D97706'
  },
  {
    id: 'sikkim',
    index: '10',
    title: 'SIKKIM',
    destName: 'Sikkim',
    state: 'Sikkim',
    stateSlug: 'sikkim',
    destinationSlug: 'sikkim-monasteries-himalayas',
    subtitle: 'EASTERN HIMALAYAS • MONASTERIES & PEAKS',
    category: 'Kangchenjunga & Monasteries',
    rating: 4.9,
    reviews: '1,870',
    description:
      'Set beneath Mount Kangchenjunga, Sikkim features forested valleys, Tibetan Buddhist monasteries, glacial lakes, and organic mountain villages.',
    bgImage:
      'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=2000&q=85',
    cardImage:
      'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=900&q=85',
    highlights: ['Kangchenjunga Views', 'Rumtek Buddhist Monastery', 'Tsomgo Glacial Lake', 'Yumthang Valley'],
    bestTime: 'March to May & October to mid-December',
    route: '/destinations/sikkim',
    directDestRoute: '/destination/sikkim-monasteries-himalayas',
    accentColor: '#14B8A6'
  }
];
