// =========================================================================
// TRAVELBHARAT – THE LIVING BOOK OF INDIA
// Comprehensive Magazine-Style Dataset for All 28 States & 8 Union Territories
// =========================================================================

import { statesData } from './statesData.js';

// Tailored magazine editorial enhancements for each state
const MAGAZINE_ENHANCEMENTS = {
  'andhra-pradesh': {
    pullQuote: "Where Kuchipudi mudras echo through sea-lashed shore temples and aromatic red chilli spice hearths.",
    specialFact: "Home to Tirumala Venkateswara Temple, one of the world's most sacred pilgrimage sites, and the 400-year-old Lepakshi monolithic Nandi bull.",
    topAttractions: ["Tirupati Balaji Sanctum", "Borra Ancient Caves", "Lepakshi Veerabhadra Temple"],
    traditionalArts: "Kuchipudi Classical Dance, Kalamkari Pen-Art, Tholu Bommalata Shadow Puppetry",
    signatureDishes: ["Hyderabadi-Andhra Dum Biryani", "Gongura Pachadi", "Pootharekulu Rice Paper Sweet"]
  },
  'arunachal-pradesh': {
    pullQuote: "The Land of Dawn-Lit Mountains where Himalayan Buddhist chants drift above cloud-hung fir valleys.",
    specialFact: "Tawang Monastery, founded in 1680, is the largest Buddhist monastery in India and second largest in the world after the Potala Palace.",
    topAttractions: ["Tawang Buddhist Monastery", "Sela Mountain Pass (13,700 ft)", "Ziro Valley Pine Meadows"],
    traditionalArts: "Aji Lhamu Masked Dance, Monpa Thangka Painting, Wancho Wood Carving",
    signatureDishes: ["Thukpa Mountain Noodle Soup", "Zan Millet Porridge", "Bamboo Shoot Fish Roast"]
  },
  'assam': {
    pullQuote: "Where the mighty Brahmaputra river nourishes emerald tea gardens and golden wild silk guilds.",
    specialFact: "Kaziranga National Park shelters over two-thirds of the world's remaining Great One-Horned Rhinoceroses.",
    topAttractions: ["Kaziranga Rhino Sanctuary", "Kamakhya Tantric Shrine", "Majuli World's Largest River Island"],
    traditionalArts: "Sattriya Classical Dance, Bihu Spring Celebrations, Assam Golden Muga Silk",
    signatureDishes: ["Masor Tenga (Tangy Fish Curry)", "Khaar with Raw Papaya", "Pitha Rice Cake"]
  },
  'bihar': {
    pullQuote: "The cradle of world enlightenment where Gautama Buddha meditated under the sacred Bodhi tree.",
    specialFact: "Nalanda Mahavihara was the world's first residential university, educating over 10,000 international scholars in the 5th century CE.",
    topAttractions: ["Mahabodhi Temple Bodh Gaya", "Ancient Nalanda University Ruins", "Rajgir Hot Springs & Gridhrakuta"],
    traditionalArts: "Madhubani (Mithila) Folk Painting, Sujani Silk Quilt Embroidery, Tikuli Glass Art",
    signatureDishes: ["Litti Chokha with Sattu & Ghee", "Sattu Paratha", "Tilkut Sesame Sweet"]
  },
  'chhattisgarh': {
    pullQuote: "Heartland of ancient tribal civilizations, roaring jungle cataracts, and sacred sal forest sanctuaries.",
    specialFact: "Chitrakote Waterfalls on the Indravati river is celebrated as the 'Niagara of India' for its colossal 300-meter horse-shoe expanse.",
    topAttractions: ["Chitrakote Horseshoe Falls", "Bastar Tribal Guild Villages", "Sirpur 7th-Century Brick Temples"],
    traditionalArts: "Lost-Wax Dhokra Bell Metal, Bastar Iron Craft, Rawat Nacha Tribal Dance",
    signatureDishes: ["Chila Rice Pancakes", "Muthia Steamed Dumplings", "Aamat Mixed Vegetable Curry"]
  },
  'goa': {
    pullQuote: "A sun-drenched coastal mosaic of Portuguese Baroque cathedrals, emerald coconut groves, and festive music.",
    specialFact: "The Basilica of Bom Jesus, a UNESCO World Heritage site, holds the preserved 470-year-old relics of St. Francis Xavier.",
    topAttractions: ["Basilica of Bom Jesus", "Dudhsagar Cascading Falls", "Aguada 17th-Century Fortress"],
    traditionalArts: "Fado & Mando Folk Melodies, Dekhnni Temple Dance, Azulejos Hand-Painted Tiles",
    signatureDishes: ["Goan Fish Curry with Kokum", "Traditional Pork/Mushroom Vindaloo", "Bebinca Multi-Layered Dessert"]
  },
  'gujarat': {
    pullQuote: "Land of vibrant nine-night Garba rhythms, white salt deserts, and architectural stepwell masterworks.",
    specialFact: "Rani ki Vav in Patan is an inverted subterranean temple stepwell showcasing over 500 principal carved sandstone sculptures.",
    topAttractions: ["Rani ki Vav Stepwell", "Rann of Kutch White Desert", "Gir Asiatic Lion Sanctuary"],
    traditionalArts: "Garba & Dandiya Raas (UNESCO Heritage), Patan Patola Double-Ikat, Kutch Rogan Art",
    signatureDishes: ["Dhokla & Khandvi Steamed Snacks", "Gujarati Thali with Dal & Kadhi", "Undhiyu Winter Claypot Stew"]
  },
  'haryana': {
    pullQuote: "Kurukshetra’s sacred tanks and brick shrines sit alongside Harappan archaeological mounds in Haryana.",
    specialFact: "Rakhigarhi in Hisar district represents one of the largest and oldest settlements of the ancient Indus Valley Civilization (c. 6500 BCE).",
    topAttractions: ["Kurukshetra Brahma Sarovar", "Surajkund International Crafts Fair", "Pinjore Mughal Terraced Gardens"],
    traditionalArts: "Dhamal & Phag Folk Dances, Handloom Wool Panja Durries, Brass Metal Vessels",
    signatureDishes: ["Bajra Khichdi with White Butter", "Hara Dhania Cholia", "Ghevar & Malpua"]
  },
  'himachal-pradesh': {
    pullQuote: "The realm of snowy Himalayan peaks, ancient cedar forests, and vibrant folk fairs.",
    specialFact: "The 120-year-old Kalka-Shimla Toy Train traverses 102 tunnels and 864 bridges to climb 4,600 feet into the Himalayas.",
    topAttractions: ["Spiti Valley High-Altitude Desert", "Manali Rohtang Alpine Pass", "Shimla Ridge & Viceregal Lodge"],
    traditionalArts: "Nati Folk Dance (Guinness World Record), Kullu Geometric Shawls, Kangra Miniatures",
    signatureDishes: ["Himachali Dham Festive Feast", "Siddu Steamed Wheat Cake with Ghee", "Chha Gosht Lamb Curry"]
  },
  'jharkhand': {
    pullQuote: "The Land of Forests blessed with sacred tribal groves, roaring cascades, and ancient rock sanctuaries.",
    specialFact: "Baidyanath Dham in Deoghar is one of the 12 sacred Jyotirlingas, drawing millions during the Shravani Mela barefoot pilgrimage.",
    topAttractions: ["Baidyanath Jyotirlinga Shrine", "Hundru & Dassam Falls", "Betla Tiger & Elephant Reserve"],
    traditionalArts: "Sohrai & Khovar Murals, Chhau Masked War Dance, Dokra Metal Craft",
    signatureDishes: ["Dhuska with Chana Aloo Curry", "Rugra Wild Forest Mushroom Stew", "Pitha with Jaggery"]
  },
  'karnataka': {
    pullQuote: "A grand civilization spanning monolithic Hoysala temples, Vijayanagara ruins, and aromatic coffee peaks.",
    specialFact: "The Vijayanagara Empire capital at Hampi was the second-largest city in the medieval world after Beijing in the 15th century.",
    topAttractions: ["Hampi Vijayanagara Stone Chariot", "Mysore Royal Palace", "Badami Red Sandstone Caves"],
    traditionalArts: "Yakshagana Dance-Theatre, Mysore Pure Silk Sarees, Channapatna Wooden Toys",
    signatureDishes: ["Bisi Bele Bath Spiced Rice", "Mysore Pak Melt-in-Mouth Sweet", "Mangalore Neer Dosa with Fish Curry"]
  },
  'kerala': {
    pullQuote: "God's Own Country where tranquil emerald backwaters meet Kathakali temple drums and spice hills.",
    specialFact: "Padmanabhaswamy Temple in Thiruvananthapuram is revered as one of the richest temples in human history with subterranean vaults of treasure.",
    topAttractions: ["Alleppey Houseboat Backwaters", "Munnar Rolling Tea Estates", "Fort Kochi Colonial Waterfront"],
    traditionalArts: "Kathakali All-Night Temple Drama, Theyyam Shamanic Rituals, Kalaripayattu Martial Art",
    signatureDishes: ["Kerala Sadya Banana Leaf Feast", "Appam with Vegetable/Chicken Stew", "Malabar Parotta with Beef/Paneer Roast"]
  },
  'madhya-pradesh': {
    pullQuote: "The heart of India where Khajuraho erotic stone carvings, Sanchi stupas, and royal Bengal tigers reign.",
    specialFact: "Bhimbetka rock shelters house prehistoric cave paintings dating back over 30,000 years into the Upper Paleolithic era.",
    topAttractions: ["Khajuraho UNESCO Temple Group", "Sanchi 3rd-Century Buddhist Stupa", "Bandhavgarh & Kanha Tiger Reserves"],
    traditionalArts: "Dhrupad Ancient Classical Singing, Gond Tribal Murals, Chanderi & Maheshwari Weaving",
    signatureDishes: ["Poha Jalebi Morning Classic", "Bhopali Gosht Korma", "Dal Bafla with Mint Chutney"]
  },
  'maharashtra': {
    pullQuote: "A warrior realm of impregnable Sahyadri cliff forts, sacred cave temples, and bustling coastal energy.",
    specialFact: "Ajanta Caves feature 30 rock-cut Buddhist monument caves preserving India's greatest classical fresco murals from the 2nd century BCE.",
    topAttractions: ["Ajanta & Ellora Cave Monoliths", "Chhatrapati Shivaji Western Ghat Forts", "Gateway of India Mumbai"],
    traditionalArts: "Lavani Folk Dance, Warli Tribal Rice Paintings, Paithani Gold Zari Sarees",
    signatureDishes: ["Misal Pav with Fiery Rassa", "Puran Poli Sweet Stuffed Flatbread", "Vada Pav Street Icon"]
  },
  'manipur': {
    pullQuote: "The Jewel of India renowned for classical Ras Leela dances, floating lake islands, and polo heritage.",
    specialFact: "Loktak Lake is the world's only floating lake, distinguished by circular floating biomass islands called 'phumdis'.",
    topAttractions: ["Loktak Floating Lake & Keibul Lamjao", "Kangla Ancient Royal Palace", "Ima Keithel (All-Women Market)"],
    traditionalArts: "Manipuri Classical Raas Dance, Thang-Ta Martial Sword Art, Kauna Reed Weaving",
    signatureDishes: ["Kangshoi Vegetable Stew", "Chak-Hao Black Rice Kheer", "Eromba Mashed Fish & Veggies"]
  },
  'meghalaya': {
    pullQuote: "The Abode of Clouds where indigenous Khasi tribes guide living tree roots across misty jungle gorges.",
    specialFact: "Cherrapunji and Mawsynram hold the global record for the highest recorded annual rainfall on planet Earth.",
    topAttractions: ["Cherrapunji Living Root Bridges", "Dawki Crystal Clear Umngot River", "Nohkalikai 1,115-ft Waterfalls"],
    traditionalArts: "Shad Suk Mynsiem Harvest Dance, Khasi & Garo Bamboo Weaving, Endi Silk Spinning",
    signatureDishes: ["Jadoh Rice with Spiced Meat", "Dohneiiong Pork with Black Sesame", "Pukhlein Fried Rice Cake"]
  },
  'mizoram': {
    pullQuote: "The rolling blue hills of bamboo forests, vibrant Cheraw dance rhythms, and communal warmth.",
    specialFact: "Mizoram has one of India's highest literacy rates (over 91%) and preserves the 'Tlawmngaina' code of selfless communal service.",
    topAttractions: ["Reiek Mountain Peak", "Vantawng 750-ft Waterfalls", "Phawngpui Blue Mountain Peak"],
    traditionalArts: "Cheraw Bamboo Dance, Puan Handloom Weaving, Solakia Warrior Dance",
    signatureDishes: ["Bai Steamed Pork & Veggies", "Sawhchiar Rice & Meat Porridge", "Koat Pitha Banana Fritters"]
  },
  'nagaland': {
    pullQuote: "Land of sixteen warrior tribes, vibrant headdresses, and the legendary Hornbill Festival.",
    specialFact: "The Hornbill Festival unites all 16 major indigenous Naga tribes in December at Kisama Heritage Village to celebrate tribal song and lore.",
    topAttractions: ["Kisama Naga Heritage Village", "Dzukou Valley Lily Meadows", "Kohima WWII War Cemetery"],
    traditionalArts: "Naga Warrior Dances, Intricate Tribal Shawl Weaving, Wood & Bone Carving",
    signatureDishes: ["Smoked Pork with Fermented Bamboo", "Axone Soya Bean Stew", "Zutho Rice Beer"]
  },
  'odisha': {
    pullQuote: "Where the cosmic chariot of Konark Sun Temple meets sacred ocean waves and classical Odissi grace.",
    specialFact: "The 800-year-old Rath Yatra at Puri Jagannath Temple features three colossal wooden chariots hand-pulled by over a million pilgrims.",
    topAttractions: ["Konark Sun Temple Astronomical Chariot", "Puri Jagannath Grand Shrine", "Chilika Dolphin Coastal Lagoon"],
    traditionalArts: "Odissi Classical Dance, Raghurajpur Pattachitra Art, Cuttack Silver Filigree",
    signatureDishes: ["Chhena Poda Baked Cheese Dessert", "Dalma Lentil & Veggie Stew", "Pakhala Fermented Rice"]
  },
  'punjab': {
    pullQuote: "The fertile land of five rivers, golden wheat fields, heartfelt hospitality, and resonant Bhangra beats.",
    specialFact: "Sri Harmandir Sahib (Golden Temple) in Amritsar serves free community meals (Langar) to over 100,000 visitors every day regardless of faith.",
    topAttractions: ["Amritsar Golden Temple Sanctum", "Wagah Border Patriotic Ceremony", "Anandpur Sahib Khalsa Citadel"],
    traditionalArts: "Bhangra & Giddha Energy Dances, Phulkari Silk Thread Embroidery, Sufi Qawwali",
    signatureDishes: ["Makki di Roti with Sarson ka Saag", "Amritsari Kulcha with Chole", "Creamy Butter Chicken with Lassi"]
  },
  'rajasthan': {
    pullQuote: "The Land of Kings where golden desert forts rise like mirages above royal palaces and folk melodies.",
    specialFact: "Mehrangarh Fort in Jodhpur towers 400 feet above the blue city on a sheer cliff, with impregnable walls bearing 17th-century cannon scars.",
    topAttractions: ["Amer Fort & Sheesh Mahal Jaipur", "Udaipur Lake Pichola Palace", "Jaisalmer Golden Sandstone Citadel"],
    traditionalArts: "Ghoomar & Kalbelia Dances, Jaipur Blue Pottery, Bagru Natural Block Printing",
    signatureDishes: ["Dal Baati Churma with Pure Ghee", "Laal Maas Fiery Lamb Curry", "Ker Sangri Desert Bean Stew"]
  },
  'sikkim': {
    pullQuote: "A pristine Himalayan sanctuary guarded by Kangchenjunga, glacial lakes, and sacred Buddhist monasteries.",
    specialFact: "Sikkim became the world's first 100% certified organic state in 2016, eliminating synthetic pesticides across all farmlands.",
    topAttractions: ["Rumtek Monastery & Stupa", "Tsomgo Sacred Glacial Lake (12,400 ft)", "Nathula Pass Indo-China Border"],
    traditionalArts: "Singhi Cham Snow Lion Masked Dance, Thangka Painting, Choktse Wooden Carving",
    signatureDishes: ["Steamed Momos with Fire Chutney", "Gundruk Fermented Leaf Soup", "Kinema Fermented Soya Curry"]
  },
  'tamil-nadu': {
    pullQuote: "Where 33,000 sculpted stone gopurams chant ancient Tamil hymns beneath the southern sun.",
    specialFact: "Brihadeeswarar Temple in Thanjavur, built in 1010 CE by Rajaraja Chola I, features an 80-tonne monolithic granite dome hoisted 216 feet high.",
    topAttractions: ["Madurai Meenakshi Amman Temple", "Thanjavur Brihadeeswarar Big Temple", "Mahabalipuram Shore Monoliths"],
    traditionalArts: "Bharatanatyam Classical Dance, Kanchipuram Mulberry Silk Weaving, Thanjavur Gold Paintings",
    signatureDishes: ["Crisp Masala Dosa with Sambar", "Chettinad Pepper Chicken Curry", "Filter Kaapi & Sweet Pongal"]
  },
  'telangana': {
    pullQuote: "Where the iconic Charminar stands sentinel over historic pearl bazaars, Kakatiya arches, and royal banquets.",
    specialFact: "Ramappa Temple in Mulugu district, a UNESCO World Heritage site, is constructed with floating lightweight clay bricks from 1213 CE.",
    topAttractions: ["Charminar & Mecca Masjid", "Golconda Hilltop Diamond Fortress", "Ramappa UNESCO Temple"],
    traditionalArts: "Perini Shivatandavam Warrior Dance, Bidriware Silver Inlay, Pochampally Ikat Silks",
    signatureDishes: ["Authentic Hyderabadi Dum Biryani", "Mirchi ka Salan", "Hyderabadi Haleem Stew"]
  },
  'tripura': {
    pullQuote: "A green northeastern gem of gleaming white water palaces, rock-carved hills, and tribal weaving.",
    specialFact: "Ujjayanta Palace in Agartala was built in 1901 by Maharaja Radha Kishore Manikya and served as the royal seat of the Manikya dynasty.",
    topAttractions: ["Neermahal Water Lake Palace", "Unakoti Colossal Rock-Cut Sculptures", "Ujjayanta Royal Palace"],
    traditionalArts: "Hojagiri Balancing Folk Dance, Tripura Bamboo & Cane Crafts, Rignai Handloom Weaving",
    signatureDishes: ["Mui Borok Fermented Fish Stew", "Chakhwi Bamboo Shoot Stew", "Mosdeng Serma Tomato Chutney"]
  },
  'uttar-pradesh': {
    pullQuote: "The spiritual heartland where the Taj Mahal reflects eternal love and ancient Varanasi ghats glow at dawn.",
    specialFact: "Varanasi (Kashi) is recognized by historians as one of the oldest continuously inhabited cities on Earth, dating back over 3,000 years.",
    topAttractions: ["Taj Mahal Makrana Marble Wonder", "Varanasi Kashi Vishwanath Ghats", "Fatehpur Sikri Imperial Capital"],
    traditionalArts: "Kathak Classical Dance, Banarasi Brocade Zari Weaving, Lucknow Chikankari Needlework",
    signatureDishes: ["Awadhi Dum Biryani & Galouti Kebabs", "Banarasi Paan & Malaiyo", "Bedmi Puri with Aloo Sabzi"]
  },
  'uttarakhand': {
    pullQuote: "Devbhoomi — the Abode of the Gods where sacred Himalayan rivers emerge from towering snow peaks.",
    specialFact: "The Valley of Flowers National Park is a UNESCO World Heritage alpine valley blanketed with over 500 species of rare sub-alpine wildflowers.",
    topAttractions: ["Kedarnath & Badrinath Sanctuaries", "Rishikesh Yoga Capital on Ganges", "Valley of Flowers Alpine Meadows"],
    traditionalArts: "Chholiya Sword Dance, Aipan Traditional Sacred Floor Art, Garhwali & Kumaoni Folk Singing",
    signatureDishes: ["Kafuli Spinach & Fenugreek Stew", "Chainsoo Roasted Black Gram Curry", "Bal Mithai Sweet with Sugar Beads"]
  },
  'west-bengal': {
    pullQuote: "The intellectual and cultural soul where Durga Puja pageantry meets Rabindra Sangeet melodies.",
    specialFact: "Durga Puja of Kolkata is inscribed on UNESCO's Representative List of the Intangible Cultural Heritage of Humanity.",
    topAttractions: ["Victoria Memorial & Howrah Bridge", "Darjeeling Himalayan Toy Train & Tea Hills", "Sundarbans Royal Bengal Mangrove Delta"],
    traditionalArts: "Rabindra Sangeet, Baul Mystic Minstrel Songs, Bishnupur Terracotta & Baluchari Sarees",
    signatureDishes: ["Macher Jhol (Mustard Fish Curry)", "Kosha Mangsho with Luchi", "Rasgulla & Mishti Doi Desserts"]
  },
  'andaman-and-nicobar-islands': {
    pullQuote: "An emerald archipelago of turquoise coral reefs, virgin rainforests, and historic freedom struggles.",
    specialFact: "The Cellular Jail in Port Blair, constructed by the British in 1906, once exiled India's bravest freedom fighters across the 'Kala Pani'.",
    topAttractions: ["Cellular Jail National Memorial", "Radhanagar Beach Havelock Island", "Baratang Limestone Caves"],
    traditionalArts: "Indigenous Shell & Coconut Crafts, Wood Carvings, Island Tribal Folk Lore",
    signatureDishes: ["Fresh Island Seafood Curry", "Grilled Lobster with Coconut Milk", "Tandoori Crab"]
  },
  'chandigarh': {
    pullQuote: "The City Beautiful where Le Corbusier's modernist geometry meets Nek Chand's enchanting Rock Garden.",
    specialFact: "Nek Chand built the 25-acre Rock Garden in secret for 18 years entirely from industrial waste, discarded porcelain, and glass bangles.",
    topAttractions: ["Nek Chand's Rock Garden", "Sukhna Lake Promenade", "Le Corbusier Capitol Complex (UNESCO)"],
    traditionalArts: "Modernist Architectural Heritage, Terracotta Garden Art, Punjabi Folk Fusions",
    signatureDishes: ["Amritsari Fish Fry", "Stuffed Butter Naan with Paneer", "Rich Dry-Fruit Kulfi"]
  },
  'dadra-and-nagar-haveli-and-daman-and-diu': {
    pullQuote: "A sunlit coastal haven of Portuguese ramparts, sea-facing chapels, and golden sandy coves.",
    specialFact: "Diu Fort is an imposing 1535 CE Portuguese sea fortress surrounded on three sides by the Arabian Sea with authentic bronze cannons.",
    topAttractions: ["Diu Sea-Facing Fortress", "Nagoa Horseshoe Beach", "Moti Daman 16th-Century Citadel"],
    traditionalArts: "Portuguese-Gujarati Folk Fusions, Warli Tribal Art, Tortoise Shell Carvings",
    signatureDishes: ["Goan-Portuguese Style Crab Curry", "Diu Prawns Balchão", "Fresh Coconut Fritters"]
  },
  'delhi': {
    pullQuote: "The imperial capital where eight historic empires built soaring minarets, massive stone forts, and aromatic alleys.",
    specialFact: "Qutub Minar, standing 72.5 meters tall, is the world's tallest unreinforced brick minaret, begun in 1199 CE by Qutb-ud-din Aibak.",
    topAttractions: ["Red Fort & Chandni Chowk", "Qutub Minar & Iron Pillar", "Humayun's Garden Tomb (UNESCO)"],
    traditionalArts: "Dilli Gharana Classical Music, Urdu Ghazal Poetry, Zardozi Gold Thread Embroidery",
    signatureDishes: ["Old Delhi Butter Chicken", "Chandni Chowk Stuffed Parathas", "Chole Bhature with Pickled Chillies"]
  },
  'jammu-and-kashmir': {
    pullQuote: "Cedar houseboats on Dal Lake, Mughal terraced gardens, and snow-covered ridges across the Kashmir Valley.",
    specialFact: "Dal Lake features a centuries-old floating vegetable and flower market where traders conduct transactions exclusively from wooden shikara boats at dawn.",
    topAttractions: ["Dal Lake Houseboats & Shikaras", "Gulmarg Alpine Gondola (14,000 ft)", "Pahalgam Valley of Shepherds"],
    traditionalArts: "Sufiana Kalam & Santoor Music, Pashmina Cashmere Weaving, Walnut Wood Carving",
    signatureDishes: ["Kashmiri Wazwan Multi-Course Feast", "Rogan Josh Lamb Curry", "Saffron Kehwa Tea with Almonds"]
  },
  'ladakh': {
    pullQuote: "The Land of High Mountain Passes where whitewashed gompas cling to Martian cliffs beneath azure skies.",
    specialFact: "Umling La Pass in Ladakh at 19,024 feet is officially certified by Guinness World Records as the highest motorable road in the world.",
    topAttractions: ["Thiksey & Hemis Monasteries", "Pangong Tso Color-Changing Lake (14,270 ft)", "Nubra Valley Double-Humped Camels"],
    traditionalArts: "Cham Sacred Masked Monastic Dances, Thangka Buddhist Scroll Art, Copper Metalwork",
    signatureDishes: ["Thukpa Noodle Soup with Yak Cheese", "Steamed Tingmo Buns", "Salty Butter Tea (Gur Gur Chai)"]
  },
  'lakshadweep': {
    pullQuote: "Thirty-six coral atolls ringed by clear shallow lagoons off the Malabar coast.",
    specialFact: "Bangaram and Agatti atolls feature pristine coral reef lagoons with 100% natural marine bioluminescence on moonless nights.",
    topAttractions: ["Agatti Island Coral Atoll", "Bangaram Secluded Lagoon", "Kavaratti Marine Aquarium"],
    traditionalArts: "Lava Folk Dance with Drums, Coconut Shell Filigree, Coral Stone Architecture",
    signatureDishes: ["Mus Kavaab Spiced Bonito Tuna", "Rayereha Red Coconut Fish Curry", "Kadlakka Sweet Pulse Cake"]
  },
  'puducherry': {
    pullQuote: "The French Riviera of the East where mustard-yellow colonial villas meet spiritual ashram shores.",
    specialFact: "Auroville, founded in 1968 near Puducherry, is an experimental universal township with citizens from over 50 nations living in spiritual unity.",
    topAttractions: ["French Quarter White Town Promenade", "Auroville Matrimandir Golden Sphere", "Sri Aurobindo Ashram"],
    traditionalArts: "Franco-Tamil Fusion Architecture, Handmade Marbled Paper, Hand-Rolled Aromatherapy Incense",
    signatureDishes: ["Franco-Tamil Seafood Bouillabaisse", "Fresh Baguettes & Croissants", "Creole Fish Curry with Coconut"]
  }
};

// Generate complete structured magazine pages for all 36 states and Union Territories
export const livingBookPages = statesData.map((state, index) => {
  const enh = MAGAZINE_ENHANCEMENTS[state.slug] || {};

  return {
    pageNumber: index + 1,
    id: state.slug,
    slug: state.slug,
    name: state.name,
    type: state.type || (index < 28 ? 'State' : 'Union Territory'),
    region: state.region || 'India',
    capital: state.capital || 'Capital',
    tagline: state.tagline || 'Incredible Region of India',
    heroImage: state.heroImage,
    supportingImage: state.popularDestinations?.[0]?.image || state.heroImage,
    editorialIntro: state.intro || state.about?.slice(0, 200) + '...',
    pullQuote: enh.pullQuote || `Key landmarks, crafts, and regional traditions across ${state.name}.`,
    topAttractions: enh.topAttractions || state.famousAttractions?.slice(0, 3) || ['Historic Citadels', 'Sacred Temples', 'Natural Sanctuaries'],
    cultureTraditions: enh.traditionalArts || state.cultureHeritage || 'Traditional Folk Arts, Music & Celebrated Festivals',
    signatureDishes: enh.signatureDishes || state.famousFood?.slice(0, 3) || ['Regional Speciality Curries', 'Traditional Breads', 'Heirloom Desserts'],
    whatMakesItSpecial: enh.specialFact || state.about?.slice(0, 220) || 'A distinctive cultural crossroad reflecting centuries of continuous civilizational legacy.',
    bestTimeToVisit: state.bestTimeToVisit || 'October to March',
    languages: state.languages || 'Regional & Hindi',
    accentColor: state.type === 'Union Territory' ? '#123D32' : '#E85B24'
  };
});
