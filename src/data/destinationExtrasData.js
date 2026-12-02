// Verified geographic coordinates, indicative per-person daily budgets (INR),
// real nearby attractions with approximate road distances, and related experience category IDs.
// Budget figures are indicative mid-range estimates only, not confirmed prices.

export const destinationExtrasData = {
  'taj-mahal-agra': {
    lat: 27.1751,
    lng: 78.0421,
    indicativeDailyBudgetInr: 4200,
    budgetBreakdown: { transport: 900, stay: 1800, food: 800, activities: 700 },
    experienceCategories: ['heritage-architecture', 'food-gastronomy', 'arts-handicrafts'],
    nearbyPlaces: [
      {
        name: 'Agra Fort',
        distance: '~2.5 km',
        desc: '16th-century red sandstone Mughal fortress with marble pavilions facing the Yamuna.',
        stateSlug: 'uttar-pradesh'
      },
      {
        name: 'Mehtab Bagh',
        distance: '~7 km',
        desc: 'Riverfront garden laid out directly north of the Taj Mahal across the Yamuna.'
      },
      {
        name: 'Fatehpur Sikri',
        distance: '~37 km',
        desc: 'Akbar’s fortified 16th-century sandstone capital featuring Buland Darwaza.'
      }
    ]
  },
  'jaipur-pink-city': {
    lat: 26.9124,
    lng: 75.7873,
    indicativeDailyBudgetInr: 4500,
    budgetBreakdown: { transport: 900, stay: 2000, food: 900, activities: 700 },
    experienceCategories: ['heritage-architecture', 'arts-handicrafts', 'food-gastronomy'],
    nearbyPlaces: [
      {
        name: 'Amer Fort',
        distance: '~11 km',
        desc: 'Hilltop Rajput fort above Maota Lake known for its mirrored Sheesh Mahal.'
      },
      {
        name: 'Nahargarh Fort',
        distance: '~16 km',
        desc: 'Aravalli ridge fort offering wide views over Jaipur’s old city.'
      },
      {
        name: 'Ajmer & Pushkar',
        distance: '~145 km',
        desc: 'Historic pilgrimage towns set around Pushkar Lake and Aravalli hills.'
      }
    ]
  },
  'kerala-backwaters-alleppey': {
    lat: 9.4981,
    lng: 76.3388,
    indicativeDailyBudgetInr: 5200,
    budgetBreakdown: { transport: 800, stay: 2700, food: 1000, activities: 700 },
    experienceCategories: ['wellness-ayurveda', 'nature-wildlife', 'food-gastronomy'],
    nearbyPlaces: [
      {
        name: 'Kumarakom Bird Sanctuary',
        distance: '~33 km',
        desc: 'Wetland reserve on the eastern shore of Vembanad Lake known for resident and migratory birds.'
      },
      {
        name: 'Fort Kochi',
        distance: '~53 km',
        desc: 'Coastal heritage quarter noted for Chinese fishing nets, spice warehouses, and early churches.'
      },
      {
        name: 'Varkala Cliff',
        distance: '~115 km',
        desc: 'Red laterite sea cliff overlooking Papanasam Beach along the Arabian Sea.'
      }
    ]
  },
  'goa-beaches-heritage': {
    lat: 15.2993,
    lng: 74.124,
    indicativeDailyBudgetInr: 4800,
    budgetBreakdown: { transport: 900, stay: 2200, food: 1100, activities: 600 },
    experienceCategories: ['beaches-coastal', 'food-gastronomy', 'heritage-architecture'],
    nearbyPlaces: [
      {
        name: 'Old Goa & Basilica of Bom Jesus',
        distance: '~10 km from Panaji',
        desc: '16th-century UNESCO churches and convents preserving early Indo-Portuguese architecture.'
      },
      {
        name: 'Fort Aguada',
        distance: '~16 km from Panaji',
        desc: '17th-century coastal fort and lighthouse overlooking the Mandovi river estuary.'
      },
      {
        name: 'Dudhsagar Waterfalls',
        distance: '~60 km from Panaji',
        desc: 'Four-tiered waterfall on the Mandovi River inside Bhagwan Mahaveer Sanctuary.'
      }
    ]
  },
  'varanasi-ghats': {
    lat: 25.3176,
    lng: 82.9739,
    indicativeDailyBudgetInr: 3600,
    budgetBreakdown: { transport: 700, stay: 1600, food: 750, activities: 550 },
    experienceCategories: ['spiritual-journeys', 'heritage-architecture', 'arts-handicrafts'],
    nearbyPlaces: [
      {
        name: 'Sarnath',
        distance: '~10 km',
        desc: 'Important Buddhist complex housing Dhamek Stupa and the Ashokan Lion Capital museum.'
      },
      {
        name: 'Ramnagar Fort',
        distance: '~14 km',
        desc: '18th-century sandstone fort and museum on the eastern bank of the Ganges.'
      },
      {
        name: 'Prayagraj Sangam',
        distance: '~120 km',
        desc: 'Confluence of the Ganga, Yamuna, and historic Akbar Fort along the riverfront.'
      }
    ]
  },
  'ladakh-pangong-leh': {
    lat: 34.1526,
    lng: 77.5771,
    indicativeDailyBudgetInr: 5800,
    budgetBreakdown: { transport: 1800, stay: 2200, food: 1000, activities: 800 },
    experienceCategories: ['adventure-trekking', 'waterfalls-lakes', 'spiritual-journeys'],
    nearbyPlaces: [
      {
        name: 'Thiksey Monastery',
        distance: '~19 km from Leh',
        desc: 'Hillside 12-story Tibetan Buddhist monastery overlooking the Indus Valley.'
      },
      {
        name: 'Khardung La Pass',
        distance: '~39 km from Leh',
        desc: 'High Himalayan mountain pass connecting Leh with the Shyok and Nubra valleys.'
      },
      {
        name: 'Pangong Tso',
        distance: '~160 km from Leh',
        desc: 'High-altitude brackish lake at 4,225 meters shared along the eastern Ladakh plateau.'
      }
    ]
  },
  'ooty-nilgiris-toy-train': {
    lat: 11.4102,
    lng: 76.695,
    indicativeDailyBudgetInr: 4000,
    budgetBreakdown: { transport: 800, stay: 1900, food: 750, activities: 550 },
    experienceCategories: ['hill-station-retreats', 'nature-wildlife', 'rural-village-tourism'],
    nearbyPlaces: [
      {
        name: 'Doddabetta Peak',
        distance: '~9 km',
        desc: 'Highest summit in the Nilgiri Hills at 2,637 meters with panoramic views.'
      },
      {
        name: 'Coonoor & Sim’s Park',
        distance: '~20 km',
        desc: 'Tea-estate hill town along the UNESCO Nilgiri Mountain Railway.'
      },
      {
        name: 'Mudumalai Tiger Reserve',
        distance: '~36 km',
        desc: 'Deciduous forest sanctuary bordering Karnataka and Kerala in the Nilgiri Biosphere.'
      }
    ]
  },
  'meghalaya-root-bridges': {
    lat: 25.2702,
    lng: 91.7323,
    indicativeDailyBudgetInr: 4600,
    budgetBreakdown: { transport: 1400, stay: 1800, food: 800, activities: 600 },
    experienceCategories: ['waterfalls-lakes', 'adventure-trekking', 'rural-village-tourism'],
    nearbyPlaces: [
      {
        name: 'Nohkalikai Falls',
        distance: '~7 km from Sohra',
        desc: 'Tall plunge waterfall dropping over the forested Sohra limestone escarpment.'
      },
      {
        name: 'Mawlynnong Village',
        distance: '~80 km from Shillong',
        desc: 'Community-maintained Khasi village noted for bamboo walkways and living root paths.'
      },
      {
        name: 'Dawki & Umngot River',
        distance: '~82 km from Shillong',
        desc: 'Clear mountain river where wooden country boats operate during dry winter months.'
      }
    ]
  },
  'amritsar-golden-temple': {
    lat: 31.62,
    lng: 74.8765,
    indicativeDailyBudgetInr: 3500,
    budgetBreakdown: { transport: 700, stay: 1600, food: 700, activities: 500 },
    experienceCategories: ['spiritual-journeys', 'food-gastronomy', 'heritage-architecture'],
    nearbyPlaces: [
      {
        name: 'Jallianwala Bagh',
        distance: '~0.4 km',
        desc: 'National memorial garden adjacent to the Golden Temple complex.'
      },
      {
        name: 'Partition Museum',
        distance: '~1 km',
        desc: 'Historic Town Hall museum documenting the 1947 Partition through oral archives and artifacts.'
      },
      {
        name: 'Attari-Wagah Border',
        distance: '~30 km',
        desc: 'Daily sunset flag-lowering retreat ceremony along Grand Trunk Road.'
      }
    ]
  },
  'hampi-vijayanagara-ruins': {
    lat: 15.335,
    lng: 76.46,
    indicativeDailyBudgetInr: 3600,
    budgetBreakdown: { transport: 800, stay: 1600, food: 700, activities: 500 },
    experienceCategories: ['heritage-architecture', 'rural-village-tourism', 'waterfalls-lakes'],
    nearbyPlaces: [
      {
        name: 'Daroji Sloth Bear Sanctuary',
        distance: '~15 km',
        desc: 'Scrub forest reserve created specifically for Indian sloth bear conservation.'
      },
      {
        name: 'Anegundi Village',
        distance: '~5 km via river',
        desc: 'Historic rural settlement north of the Tungabhadra River with banana-fiber crafts.'
      },
      {
        name: 'Badami, Pattadakal & Aihole',
        distance: '~140 km',
        desc: 'Early Chalukya sandstone cave temples and UNESCO shrine complexes.'
      }
    ]
  },
  'khajuraho-temples': {
    lat: 24.8318,
    lng: 79.9199,
    indicativeDailyBudgetInr: 3800,
    budgetBreakdown: { transport: 900, stay: 1700, food: 700, activities: 500 },
    experienceCategories: ['heritage-architecture', 'nature-wildlife', 'arts-handicrafts'],
    nearbyPlaces: [
      {
        name: 'Raneh Falls Canyon',
        distance: '~20 km',
        desc: 'Crystalline granite canyon along the Ken River outside Khajuraho.'
      },
      {
        name: 'Panna National Park',
        distance: '~25 km',
        desc: 'Ken river tiger reserve and gharial sanctuary near the Vindhya hills.'
      },
      {
        name: 'Orchha',
        distance: '~175 km',
        desc: 'Bundela-era riverside forts, cenotaphs, and Betwa river ghats.'
      }
    ]
  },
  'rishikesh-himalayan-yoga': {
    lat: 30.1033,
    lng: 78.2948,
    indicativeDailyBudgetInr: 3700,
    budgetBreakdown: { transport: 800, stay: 1600, food: 750, activities: 550 },
    experienceCategories: ['wellness-ayurveda', 'adventure-trekking', 'spiritual-journeys'],
    nearbyPlaces: [
      {
        name: 'Har Ki Pauri, Haridwar',
        distance: '~24 km',
        desc: 'Major Ganga bathing ghat downstream of Rishikesh hosting the evening aarti.'
      },
      {
        name: 'Rajaji National Park',
        distance: '~18 km',
        desc: 'Shivalik foothill reserve inhabited by Asian elephants, leopards, and birdlife.'
      },
      {
        name: 'Mussoorie',
        distance: '~77 km',
        desc: 'Garhwal hill ridge overlooking Doon Valley and the upper Himalayan range.'
      }
    ]
  },
  'kashmir-dal-lake-srinagar': {
    lat: 34.1106,
    lng: 74.8683,
    indicativeDailyBudgetInr: 5400,
    budgetBreakdown: { transport: 1200, stay: 2500, food: 950, activities: 750 },
    experienceCategories: ['hill-station-retreats', 'waterfalls-lakes', 'arts-handicrafts'],
    nearbyPlaces: [
      {
        name: 'Shalimar & Nishat Bagh',
        distance: '~11–15 km from Srinagar',
        desc: '17th-century terraced Mughal gardens bordering Dal Lake against Zabarwan hills.'
      },
      {
        name: 'Gulmarg Gondola',
        distance: '~50 km from Srinagar',
        desc: 'Alpine meadow and high-altitude cable car ascending toward Mount Apharwat.'
      },
      {
        name: 'Sonamarg',
        distance: '~80 km from Srinagar',
        desc: 'Sindh Valley glacier meadow along the route toward Zoji La.'
      }
    ]
  },
  'sikkim-monasteries-himalayas': {
    lat: 27.3389,
    lng: 88.6065,
    indicativeDailyBudgetInr: 4900,
    budgetBreakdown: { transport: 1400, stay: 2000, food: 850, activities: 650 },
    experienceCategories: ['hill-station-retreats', 'spiritual-journeys', 'waterfalls-lakes'],
    nearbyPlaces: [
      {
        name: 'Rumtek Monastery',
        distance: '~23 km from Gangtok',
        desc: 'Key Karma Kagyu Tibetan Buddhist monastery set across green hillsides.'
      },
      {
        name: 'Tsomgo Lake',
        distance: '~40 km from Gangtok',
        desc: 'High-altitude glacial lake along the historic trade route in East Sikkim.'
      },
      {
        name: 'Namchi',
        distance: '~78 km from Gangtok',
        desc: 'South Sikkim hill town with clear views toward Kangchenjunga and tea gardens.'
      }
    ]
  },
  'madurai-meenakshi-temple': {
    lat: 9.9195,
    lng: 78.1193,
    indicativeDailyBudgetInr: 3500,
    budgetBreakdown: { transport: 750, stay: 1550, food: 700, activities: 500 },
    experienceCategories: ['heritage-architecture', 'food-gastronomy', 'spiritual-journeys'],
    nearbyPlaces: [
      {
        name: 'Thirumalai Nayakkar Mahal',
        distance: '~1.5 km',
        desc: '17th-century Indo-Saracenic palace courtyard known for tall stucco pillars.'
      },
      {
        name: 'Gandhi Memorial Museum',
        distance: '~3.5 km',
        desc: 'Museum housed in the historic Tamukkam Palace across the Vaigai River.'
      },
      {
        name: 'Chettinad (Karaikudi)',
        distance: '~85 km',
        desc: 'Cluster of heritage merchant towns famed for tiled mansions, woodcraft, and cuisine.'
      }
    ]
  }
};

export function getDestinationExtras(destination) {
  if (!destination) return null;
  if (destinationExtrasData[destination.slug]) {
    return destinationExtrasData[destination.slug];
  }
  return {
    lat: null,
    lng: null,
    indicativeDailyBudgetInr: 4200,
    budgetBreakdown: { transport: 950, stay: 1850, food: 800, activities: 600 },
    experienceCategories: ['heritage-architecture', 'nature-wildlife'],
    nearbyPlaces: []
  };
}
