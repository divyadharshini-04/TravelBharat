// =========================================================================
// TRAVELBHARAT – CULTURE & HERITAGE COMPREHENSIVE DATASET
// Authentic documentation of Indian living traditions, architecture,
// classical arts, crafts, seasonal festivals, and curated heritage trails.
// =========================================================================

export const cultureData = {
  hero: {
    eyebrow: "CULTURE & HERITAGE",
    title: "The Soul of Incredible India",
    subtitle: "Discover the stories behind India's timeless traditions, magnificent architecture, vibrant festivals and rich cultural heritage.",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=2000&q=90"
  },

  culturalCategories: [
    {
      id: 'architecture-monuments',
      title: 'Architecture & Monuments',
      desc: 'Marble mausoleums, hill citadels, monolithic rock-cut temples, and carved sandstone sanctuaries.',
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=85',
      targetSection: 'stories-in-stone'
    },
    {
      id: 'classical-dance-music',
      title: 'Classical Dance & Music',
      desc: 'Temple percussion, Kathakali dance-drama, Benares classical music, and lyrical stage traditions.',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=85',
      targetSection: 'living-traditions'
    },
    {
      id: 'arts-handicrafts',
      title: 'Arts & Handicrafts',
      desc: 'Pure silk handlooms, Madhubani paintings, Patola double-ikat textiles, and Dhokra bronze crafts.',
      image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=85',
      targetSection: 'living-traditions'
    },
    {
      id: 'festivals-celebrations',
      title: 'Festivals & Celebrations',
      desc: 'Seasonal harvest parades, coastal boat races, winter desert gatherings, and riverfront illuminations.',
      image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=900&q=85',
      targetSection: 'celebrate-colours'
    },
    {
      id: 'food-traditions',
      title: 'Food & Traditions',
      desc: 'Slow-cooked Awadhi hearths, banana-leaf Sadya feasts, Chettinad spice blends, and regional recipes.',
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=85',
      targetSection: 'living-traditions'
    },
    {
      id: 'folk-art-culture',
      title: 'Folk Art & Culture',
      desc: 'Community bamboo dances, Himalayan monastic traditions, village murals, and oral storytelling guilds.',
      image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=900&q=85',
      targetSection: 'living-traditions'
    }
  ],

  livingTraditions: [
    {
      id: 'ganga-aarti',
      title: 'Evening Ganga Aarti',
      category: 'River Ritual',
      culturalCategory: 'Architecture & Monuments',
      location: 'Varanasi & Haridwar',
      state: 'Uttar Pradesh',
      stateSlug: 'uttar-pradesh',
      image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80',
      desc: 'Priests perform the evening oil-lamp ritual on stone river steps as conch shells sound and small lamps float along the Ganges.',
      tag: 'Evening Ritual',
      link: '/destination/varanasi-ghats',
      featured: true
    },
    {
      id: 'kathakali-night',
      title: 'Kathakali Dance-Drama',
      category: 'Classical Theatre',
      culturalCategory: 'Classical Dance & Music',
      location: 'Kochi & Central Kerala',
      state: 'Kerala',
      stateSlug: 'kerala',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80',
      desc: 'All-night classical performance featuring hand-painted masks, silk costumes, chenda drums, and epic storytelling lit by a brass lamp.',
      tag: 'Stage Art',
      link: '/destinations/state/kerala',
      featured: true
    },
    {
      id: 'handloom-cooperatives',
      title: 'Handloom Weaving Workshops',
      category: 'Craft Guilds',
      culturalCategory: 'Arts & Handicrafts',
      location: 'Kanchipuram & Varanasi',
      state: 'Tamil Nadu',
      stateSlug: 'tamil-nadu',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=900&q=80',
      desc: 'Family-run pit-loom workshops where weavers combine pure mulberry silk and metallic zari threads into heirloom sarees.',
      tag: 'Textiles & Weaving',
      link: '/destinations/state/tamil-nadu',
      featured: false
    },
    {
      id: 'temple-heritage-walks',
      title: 'Morning Temple & Pillar Walks',
      category: 'Living Architecture',
      culturalCategory: 'Architecture & Monuments',
      location: 'Madurai, Tamil Nadu',
      state: 'Tamil Nadu',
      stateSlug: 'tamil-nadu',
      image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=900&q=80',
      desc: 'Guided early-morning walks through carved stone corridors, jasmine markets, and thousand-pillar halls as daily worship begins.',
      tag: 'Temple Walk',
      link: '/destination/madurai-meenakshi-temple',
      featured: false
    },
    {
      id: 'culinary-traditions',
      title: 'Regional Kitchens & Spices',
      category: 'Food Heritage',
      culturalCategory: 'Food & Traditions',
      location: 'Lucknow & Coastal India',
      state: 'Uttar Pradesh',
      stateSlug: 'uttar-pradesh',
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80',
      desc: 'Culinary lineages built around sealed-pot Awadhi cooking, hand-roasted Chettinad spice blends, and seasonal regional grains.',
      tag: 'Regional Cuisine',
      link: '/destinations/state/uttar-pradesh',
      featured: false
    },
    {
      id: 'tribal-folk-festivals',
      title: 'Community Folk & Harvest Rituals',
      category: 'Community Heritage',
      culturalCategory: 'Folk Art & Culture',
      location: 'Kohima & Nongriat',
      state: 'Nagaland',
      stateSlug: 'nagaland',
      image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=900&q=80',
      desc: 'Seasonal gatherings featuring folk music, woodcarving, bamboo architecture, and indigenous stewardship across eastern hills.',
      tag: 'Folk Culture',
      link: '/destinations/state/nagaland',
      featured: false
    },
    {
      id: 'madhubani-dhokra-crafts',
      title: 'Madhubani Murals & Silk Art',
      category: 'Folk Painting',
      culturalCategory: 'Arts & Handicrafts',
      location: 'Mithila Region, Bihar',
      state: 'Bihar',
      stateSlug: 'bihar',
      image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=900&q=80',
      desc: 'Fine natural-pigment geometric and mythological paintings created with bamboo nibs and passed across generations in Bihar.',
      tag: 'Mithila Art',
      link: '/destinations/state/bihar',
      featured: false
    },
    {
      id: 'benares-music-festivals',
      title: 'Sanctuary Chants & Classical Ragas',
      category: 'Festivals & Music',
      culturalCategory: 'Festivals & Celebrations',
      location: 'Amritsar & Varanasi',
      state: 'Punjab',
      stateSlug: 'punjab',
      image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=900&q=80',
      desc: 'Devotional Gurbani hymns over sacred water, Benares Gharana sitar recitals, and lamp-lit evening celebrations.',
      tag: 'Sacred Sound',
      link: '/destination/amritsar-golden-temple',
      featured: false
    }
  ],

  festivalsShowcase: [
    {
      id: 'fest-hornbill',
      name: 'Hornbill Festival',
      state: 'Nagaland',
      region: 'North East India',
      stateSlug: 'nagaland',
      timing: 'December 1 – 10',
      image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=900&q=80',
      desc: "Celebrated as the 'Festival of Festivals' at Kisama near Kohima with Naga folk songs, traditional dances, and handloom crafts."
    },
    {
      id: 'fest-durga-puja',
      name: 'Durga Puja',
      state: 'West Bengal',
      region: 'East India',
      stateSlug: 'west-bengal',
      timing: 'Autumn',
      image: 'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=900&q=80',
      desc: 'Kolkata transforms into an open-air gallery of sculpted clay idols from Kumartuli, themed pandals, dhak drums, and community feasts.'
    },
    {
      id: 'fest-rann-utsav',
      name: 'Rann Utsav & Navratri Garba',
      state: 'Gujarat',
      region: 'West India',
      stateSlug: 'gujarat',
      timing: 'Dec – Feb (Rann Utsav)',
      image: 'https://images.unsplash.com/photo-1578922746465-3a80a228f223?auto=format&fit=crop&w=900&q=80',
      desc: 'Winter cultural celebration across the white salt flats of Kutch alongside Gujarat’s iconic nine-night Garba dance heritage.'
    },
    {
      id: 'fest-onam-pooram',
      name: 'Onam & Thrissur Pooram',
      state: 'Kerala',
      region: 'South India',
      stateSlug: 'kerala',
      timing: null,
      image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=900&q=80',
      desc: 'Floral Pookalam carpets, Vallam Kali snake-boat races on lush backwaters, banana-leaf Sadya feasts, and grand temple percussion ensembles.'
    },
    {
      id: 'fest-pushkar-fair',
      name: 'Pushkar Camel Fair',
      state: 'Rajasthan',
      region: 'North India',
      stateSlug: 'rajasthan',
      timing: null,
      image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80',
      desc: 'One of the world’s largest desert fairs gathering camel traders, Rajasthani folk musicians, puppeteers, and pilgrims along Pushkar Lake.'
    },
    {
      id: 'fest-bastar-dussehra',
      name: 'Bastar Dussehra',
      state: 'Chhattisgarh',
      region: 'Central India',
      stateSlug: 'chhattisgarh',
      timing: '75-Day Celebration',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80',
      desc: 'A 75-day community celebration in Jagdalpur showcasing wooden chariots, ancestral folk rituals, and traditional Dhokra metalwork.'
    }
  ],

  heritageTrails: [
    {
      id: 'tamil-nadu-temple-trail',
      title: 'Tamil Nadu Temple Circuit',
      destinationsCount: '4 Historic Cities',
      region: 'Tamil Nadu',
      stateSlug: 'tamil-nadu',
      duration: '7 Days / 6 Nights',
      route: 'Chennai → Mahabalipuram → Thanjavur → Madurai',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=900&q=80',
      intro: 'Follow Pallava, Chola, and Pandya architecture from seaside rock reliefs in Mahabalipuram to Madurai’s active temple complex.',
      highlights: ['Shore Temple & Five Rathas', 'Brihadeeswarar Big Temple', 'Meenakshi Amman Temple']
    },
    {
      id: 'rajasthan-royal-heritage-trail',
      title: 'Rajasthan Forts & Palaces',
      destinationsCount: '4 Historic Cities',
      region: 'Rajasthan',
      stateSlug: 'rajasthan',
      duration: '8 Days / 7 Nights',
      route: 'Jaipur → Jodhpur → Udaipur → Jaisalmer',
      image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80',
      intro: 'Connect hilltop Rajput forts, painted havelis, Udaipur’s palace lakes, and sandstone desert towns across Rajasthan.',
      highlights: ['Amer Fort & Sheesh Mahal', 'Mehrangarh Fort', 'City Palace & Lake Pichola']
    },
    {
      id: 'delhi-historical-trail',
      title: 'Delhi & Uttar Pradesh Circuit',
      destinationsCount: '4 Historic Cities',
      region: 'Uttar Pradesh',
      stateSlug: 'uttar-pradesh',
      duration: '5 Days / 4 Nights',
      route: 'Old Delhi → Agra → Fatehpur Sikri → Varanasi',
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=80',
      intro: 'Pair Mughal-era monuments in Delhi, Agra, and Fatehpur Sikri with the riverfront ghats of Varanasi.',
      highlights: ['Red Fort & Jama Masjid', 'Taj Mahal at Sunrise', 'Varanasi Ghats']
    },
    {
      id: 'karnataka-hampi-trail',
      title: 'Karnataka Architecture Trail',
      destinationsCount: '4 Heritage Sites',
      region: 'Karnataka',
      stateSlug: 'karnataka',
      duration: '6 Days / 5 Nights',
      route: 'Hampi → Badami → Pattadakal → Aihole',
      image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=900&q=80',
      intro: 'Visit the rock-cut cave temples of Badami, early Chalukya shrines at Aihole and Pattadakal, and the ruins of Vijayanagara in Hampi.',
      highlights: ['Vittala Stone Chariot', 'Badami Cave Temples', 'Pattadakal Temple Group']
    }
  ]
};
