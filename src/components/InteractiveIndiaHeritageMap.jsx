import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Sparkles, 
  Landmark, 
  Music, 
  PartyPopper, 
  Palette, 
  ArrowRight, 
  Compass, 
  Check,
  MapPin,
  Compass as CompassIcon,
  Layers,
  ChevronDown
} from 'lucide-react';
import { statesData } from '../data/statesData';
import './InteractiveIndiaHeritageMap.css';

// Approximate normalized geographic coordinates (x%, y%) on India map canvas
const STATE_COORDINATES = {
  'tamil-nadu': { x: 42, y: 83, region: 'South India' },
  'kerala': { x: 34, y: 85, region: 'South India' },
  'karnataka': { x: 33, y: 70, region: 'South India' },
  'andhra-pradesh': { x: 46, y: 68, region: 'South India' },
  'telangana': { x: 44, y: 60, region: 'South India' },
  'goa': { x: 27, y: 72, region: 'West India' },
  'maharashtra': { x: 33, y: 55, region: 'West India' },
  'gujarat': { x: 19, y: 46, region: 'West India' },
  'rajasthan': { x: 26, y: 35, region: 'North India' },
  'punjab': { x: 31, y: 22, region: 'North India' },
  'haryana': { x: 33, y: 27, region: 'North India' },
  'himachal-pradesh': { x: 37, y: 18, region: 'North India' },
  'jammu-and-kashmir': { x: 32, y: 12, region: 'North India' },
  'ladakh': { x: 42, y: 8, region: 'North India' },
  'uttarakhand': { x: 41, y: 24, region: 'North India' },
  'uttar-pradesh': { x: 46, y: 34, region: 'North India' },
  'delhi': { x: 35, y: 29, region: 'North India' },
  'madhya-pradesh': { x: 40, y: 48, region: 'Central India' },
  'chhattisgarh': { x: 50, y: 52, region: 'Central India' },
  'bihar': { x: 60, y: 36, region: 'East India' },
  'jharkhand': { x: 58, y: 45, region: 'East India' },
  'west-bengal': { x: 65, y: 45, region: 'East India' },
  'odisha': { x: 57, y: 56, region: 'East India' },
  'sikkim': { x: 67, y: 30, region: 'North East' },
  'assam': { x: 79, y: 32, region: 'North East' },
  'meghalaya': { x: 76, y: 36, region: 'North East' },
  'arunachal-pradesh': { x: 86, y: 24, region: 'North East' },
  'nagaland': { x: 88, y: 32, region: 'North East' },
  'manipur': { x: 87, y: 38, region: 'North East' },
  'mizoram': { x: 84, y: 43, region: 'North East' },
  'tripura': { x: 79, y: 42, region: 'North East' },
  'andaman-and-nicobar-islands': { x: 78, y: 80, region: 'Union Territory' },
  'lakshadweep': { x: 24, y: 84, region: 'Union Territory' },
  'puducherry': { x: 45, y: 81, region: 'Union Territory' },
  'chandigarh': { x: 34, y: 23, region: 'Union Territory' },
  'dadra-and-nagar-haveli-and-daman-and-diu': { x: 23, y: 54, region: 'Union Territory' }
};

// Popular states for quick shortcut pills
const POPULAR_SHORTCUTS = [
  { name: 'Rajasthan', slug: 'rajasthan' },
  { name: 'Kerala', slug: 'kerala' },
  { name: 'Tamil Nadu', slug: 'tamil-nadu' },
  { name: 'Uttar Pradesh', slug: 'uttar-pradesh' },
  { name: 'Punjab', slug: 'punjab' },
  { name: 'Karnataka', slug: 'karnataka' },
  { name: 'West Bengal', slug: 'west-bengal' },
  { name: 'Odisha', slug: 'odisha' },
  { name: 'Goa', slug: 'goa' },
  { name: 'Himachal Pradesh', slug: 'himachal-pradesh' },
  { name: 'Assam', slug: 'assam' }
];

// Rich curated cultural spotlights for major states
const CULTURAL_SPOTLIGHTS = {
  'tamil-nadu': {
    monuments: 'Meenakshi Temple, Brihadeeswarar (Big Temple), Shore Temple Mahabalipuram',
    arts: 'Bharatanatyam Classical Dance, Carnatic Vocal, Nadaswaram temple music',
    festivals: 'Pongal Harvest, Karthigai Deepam, Natyanjali Dance Festival',
    crafts: 'Kanchipuram Zari Silk Weaving, Thanjavur Gold Leaf Art, Swamimalai Bronzes'
  },
  'rajasthan': {
    monuments: 'Amer Fort, Mehrangarh Citadel, Hawa Mahal, Jaisalmer Golden Fort',
    arts: 'Ghoomar & Kalbelia Dance, Manganiyar & Langa folk vocals, Kathputli puppetry',
    festivals: 'Pushkar Camel Fair, Desert Festival Jaisalmer, Teej & Gangaur',
    crafts: 'Jaipur Blue Pottery, Bagru Block Printing, Bandhani Tie-Dye textiles'
  },
  'uttar-pradesh': {
    monuments: 'Taj Mahal, Varanasi Kashi Vishwanath Ghats, Fatehpur Sikri, Sarnath Stupa',
    arts: 'Kathak Classical Dance, Brij Raas Leela, Lucknow Gharana Thumri, Sufi Qawwali',
    festivals: 'Dev Deepawali Varanasi, Kumbh Mela Prayagraj, Braj Holi Barsana',
    crafts: 'Banarasi Brocade Zari Sarees, Lucknow Chikankari Embroidery, Moradabad Brass'
  },
  'kerala': {
    monuments: 'Padmanabhaswamy Temple, Bekal Fort, Dutch Palace Mattancherry',
    arts: 'Kathakali Dance Drama, Theyyam Shamanic Rituals, Mohiniyattam, Kalaripayattu',
    festivals: 'Onam & Vallam Kali Snake Boat Races, Thrissur Pooram Elephant Pageant',
    crafts: 'Aranmula Metal Mirrors, Bell Metal Nilavilakku Lamps, Coir Carvings'
  },
  'punjab': {
    monuments: 'Sri Harmandir Sahib (Golden Temple), Jallianwala Bagh, Qila Mubarak',
    arts: 'Bhangra, Giddha, Tappe, Sufi Qawwali, Gatka Martial Weapon Arts',
    festivals: 'Baisakhi Harvest, Hola Mohalla Anandpur Sahib, Lohri Festival',
    crafts: 'Phulkari Silk Embroidery, Jandiala Guru Brass/Copper Guilds, Punjabi Juttis'
  },
  'karnataka': {
    monuments: 'Hampi Vijayanagara Ruins, Mysore Palace, Badami Cave Temples, Gol Gumbaz',
    arts: 'Yakshagana Folk Theatre, Carnatic Music, Dollu Kunitha Drum Dance',
    festivals: 'Mysuru Dasara Grand Torchlight Parade, Hampi Utsav, Kambala Races',
    crafts: 'Mysore Pure Mulberry Silks, Channapatna Wooden Toys, Bidriware Silver Inlay'
  },
  'west-bengal': {
    monuments: 'Victoria Memorial, Dakshineswar Kali Temple, Bishnupur Terracotta Temples',
    arts: 'Rabindra Sangeet, Baul Mystic Minstrels, Gaudiya Nritya, Chhau masked dance',
    festivals: 'Durga Puja (UNESCO Intangible Heritage), Poila Boishakh, Poush Mela',
    crafts: 'Bankura Terracotta Horses, Jamdani & Baluchari Sarees, Kantha Stitch'
  },
  'odisha': {
    monuments: 'Konark Sun Temple Chariot, Jagannath Temple Puri, Lingaraja Temple',
    arts: 'Odissi Classical Dance, Gotipua acrobatics, Mardala percussion',
    festivals: 'Rath Yatra Puri (Chariot Festival), Konark Dance Festival, Bali Jatra',
    crafts: 'Raghurajpur Pattachitra Palm Leaf Art, Cuttack Silver Filigree (Tarakasi)'
  },
  'goa': {
    monuments: 'Basilica of Bom Jesus, Se Cathedral, Aguada Fort, Tambdi Surla Temple',
    arts: 'Fado & Mando Folk Music, Dekhnni & Fugdi Temple Dances, Zagor Theatre',
    festivals: 'Goa Carnival Pageant, Feast of St. Francis Xavier, Shigmo Spring Fest',
    crafts: 'Goan Terracotta Pottery, Azulejos Hand-Painted Glazed Tiles, Shell Crafts'
  },
  'himachal-pradesh': {
    monuments: 'Kangra Fort, Hidimba Devi Wooden Temple Manali, Tabo 10th-Century Gompa',
    arts: 'Nati Folk Dance (Guinness Record), Chamba Folk Melodies, Pahari Ballads',
    festivals: 'Kullu Dussehra Grand Procession, Minjar Fair Chamba, Mandi Shivratri',
    crafts: 'Kullu & Kinnauri Geometric Shawls, Chamba Rumal Silk Embroidery'
  },
  'assam': {
    monuments: 'Kamakhya Temple Nilachal Hill, Rang Ghar Ahom Amphitheatre, Sivasagar Dol',
    arts: 'Sattriya Classical Dance, Bihu Folk Dance & Pepa Horn, Ankiya Naat',
    festivals: 'Rongali Bihu Spring Festival, Ambubachi Mela Kamakhya, Majuli Raas',
    crafts: 'Assam Golden Muga Silk & Eri Silk, Bamboo & Cane Crafts, Bell Metal'
  },
  'delhi': {
    monuments: 'Red Fort, Qutub Minar, Humayun’s Tomb, Jama Masjid, Lotus Temple',
    arts: 'Dilli Gharana Classical Music, Urdu Ghazal Poetry, Sufi Qawwali at Nizamuddin',
    festivals: 'Phool Walon Ki Sair, Dilli Haat Cultural Festivals, International Mango Fest',
    crafts: 'Zardozi Gold Embroidery, Meenakari Enamelling, Handcrafted Blue Pottery'
  },
  'maharashtra': {
    monuments: 'Ajanta & Ellora Rock-Cut Caves, Raigad Chhatrapati Shivaji Fort, Elephanta',
    arts: 'Lavani Folk Dance, Powada Ballads, Tamasha Theatre, Koli Fisherfolk Dance',
    festivals: 'Ganesh Chaturthi Spectacular Immersions, Gudi Padwa, Banganga Music Fest',
    crafts: 'Paithani Gold Brocade Sarees, Kolhapuri Chappals, Warli Tribal Paintings'
  },
  'gujarat': {
    monuments: 'Rani ki Vav Stepwell, Sun Temple Modhera, Somnath Temple, Champaner',
    arts: 'Garba & Dandiya Raas (UNESCO Heritage), Bhavai Folk Theatre, Sugam Sangeet',
    festivals: 'Navratri Nine-Night Garba, Rann Utsav Kutch, International Kite Festival',
    crafts: 'Patan Patola Double-Ikat, Kutch Rogan Art, Mirror Embroidery'
  },
  'madhya-pradesh': {
    monuments: 'Khajuraho Nagara Temples, Sanchi Great Stupa, Gwalior Fort, Orchha Chhatris',
    arts: 'Dhrupad Classical Singing, Pandavani Epics, Karma & Grida tribal dances',
    festivals: 'Khajuraho Dance Festival, Tansen Music Samaroh Gwalior, Mandu Festival',
    crafts: 'Chanderi & Maheshwari Handloom Weaving, Gond Tribal Art, Bell Metal Dhokra'
  }
};

const InteractiveIndiaHeritageMap = () => {
  const [selectedSlug, setSelectedSlug] = useState('rajasthan');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  // Selected state object
  const selectedState = useMemo(() => {
    return statesData.find(s => s.slug === selectedSlug) || statesData[0];
  }, [selectedSlug]);

  // Search filtered states
  const filteredStates = useMemo(() => {
    if (!searchQuery.trim()) return statesData;
    const q = searchQuery.toLowerCase().trim();
    return statesData.filter(s => 
      s.name.toLowerCase().includes(q) || 
      (s.region && s.region.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  // Cultural spotlight metadata
  const spotlight = useMemo(() => {
    if (CULTURAL_SPOTLIGHTS[selectedSlug]) {
      return CULTURAL_SPOTLIGHTS[selectedSlug];
    }
    return {
      monuments: selectedState.popularDestinations?.map(d => d.name).slice(0, 3).join(', ') || 'Historic Forts, Temples & Shrines',
      arts: selectedState.cultureHeritage || 'Traditional Regional Folk Music & Dances',
      festivals: Array.isArray(selectedState.famousFestivals) ? selectedState.famousFestivals.slice(0, 3).join(', ') : (selectedState.famousFestivals || 'Celebrated Harvest & Spiritual Festivals'),
      crafts: selectedState.traditionalCrafts || 'Traditional Handlooms, Woodcraft & Folk Arts'
    };
  }, [selectedSlug, selectedState]);

  const handleSelectState = (slug) => {
    setSelectedSlug(slug);
    setSearchQuery('');
    setShowSearchDropdown(false);
  };

  return (
    <section className="state-discovery-section" id="state-discovery-section">
      <div className="container">
        
        {/* Section Heading */}
        <div className="state-section-header">
          <span className="state-eyebrow">
            <CompassIcon size={14} className="eyebrow-icon" />
            PAN-BHARAT DISCOVERY
          </span>
          <h2 className="state-heading font-serif">Every State Has a Story</h2>
          <p className="state-lead">
            Select any state or union territory from the map, use the search selector, or click a popular shortcut to discover its monuments, arts, festivals and living heritage.
          </p>
        </div>

        {/* Search & Popular State Shortcuts Bar */}
        <div className="state-selector-bar">
          
          {/* Search Input with Live Autocomplete Dropdown */}
          <div className="state-search-box-wrap">
            <Search size={18} className="search-box-icon" />
            <input 
              type="text"
              placeholder="Search a state or union territory..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchDropdown(true);
              }}
              onFocus={() => setShowSearchDropdown(true)}
              className="state-search-field"
            />
            {searchQuery && (
              <button 
                className="search-reset-btn"
                onClick={() => {
                  setSearchQuery('');
                  setShowSearchDropdown(false);
                }}
                aria-label="Clear search"
              >
                ×
              </button>
            )}

            {/* Live Autocomplete Results Dropdown */}
            {showSearchDropdown && (
              <div className="state-dropdown-menu">
                <div className="dropdown-header">
                  <span>{filteredStates.length} Results Found</span>
                  <button 
                    onClick={() => setShowSearchDropdown(false)}
                    className="dropdown-close-btn"
                  >
                    Close
                  </button>
                </div>
                <div className="dropdown-items-list">
                  {filteredStates.map(st => (
                    <button
                      key={st.slug}
                      className={`dropdown-state-item ${st.slug === selectedSlug ? 'selected' : ''}`}
                      onClick={() => handleSelectState(st.slug)}
                    >
                      <span className="state-item-name">{st.name}</span>
                      <span className="state-item-region">{st.region}</span>
                    </button>
                  ))}
                  {filteredStates.length === 0 && (
                    <div className="dropdown-empty-state">
                      No matching state or territory found.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Quick Dropdown Selector for All 36 States & UTs (Immediate One-Click Selection) */}
          <div className="state-select-dropdown-wrap">
            <select
              value={selectedSlug}
              onChange={(e) => handleSelectState(e.target.value)}
              className="state-native-select"
              aria-label="Select state or territory"
            >
              <optgroup label="All 28 States & 8 Union Territories">
                {statesData.map(st => (
                  <option key={st.slug} value={st.slug}>
                    {st.name} ({st.region})
                  </option>
                ))}
              </optgroup>
            </select>
            <ChevronDown size={16} className="select-arrow-icon" />
          </div>

        </div>

        {/* Popular States Shortcuts */}
        <div className="popular-shortcuts-row">
          <span className="shortcuts-label">Popular Shortcuts:</span>
          <div className="shortcuts-pills-list">
            {POPULAR_SHORTCUTS.map(sc => (
              <button
                key={sc.slug}
                className={`shortcut-chip ${sc.slug === selectedSlug ? 'active' : ''}`}
                onClick={() => handleSelectState(sc.slug)}
              >
                {sc.name}
              </button>
            ))}
          </div>
        </div>

        {/* Main 2-Column Split: Interactive Vector Map + Rich State Cultural Showcase Card */}
        <div className="state-interactive-layout">
          
          {/* LEFT: VISUAL INTERACTIVE MAP (With Map Nodes & Radar Pulse) */}
          <div className="state-map-wrapper">
            <div className="map-card-surface">
              <div className="map-badge-header">
                <span className="map-live-dot" />
                <span className="map-current-focus">
                  Targeted: <strong>{selectedState.name}</strong> ({selectedState.region})
                </span>
              </div>

              <svg 
                className="india-svg-viewport" 
                viewBox="0 0 100 100" 
                preserveAspectRatio="xMidYMid meet"
                aria-label="Interactive Cultural Geography Map of India"
              >
                <defs>
                  {/* Glowing Filter for Active State Node */}
                  <filter id="beacon-glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Gradient for Sub-continental Silhouette */}
                  <linearGradient id="map-land-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#123D32" stopOpacity="0.14" />
                    <stop offset="50%" stopColor="#092C25" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#123D32" stopOpacity="0.28" />
                  </linearGradient>

                  <pattern id="map-grid-mesh" width="8" height="8" patternUnits="userSpaceOnUse">
                    <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#E85B24" strokeWidth="0.12" strokeOpacity="0.16" />
                  </pattern>
                </defs>

                {/* Grid Mesh */}
                <rect x="0" y="0" width="100" height="100" fill="url(#map-grid-mesh)" />

                {/* Peninsular Outline of India */}
                <path
                  d="M 33 8 L 44 6 L 47 12 L 40 18 L 42 24 L 52 28 L 65 28 L 74 32 L 88 24 L 92 34 L 84 44 L 74 44 L 66 48 L 62 55 L 56 62 L 48 76 L 42 88 L 38 88 L 32 82 L 26 72 L 26 58 L 18 46 L 22 38 L 26 34 L 30 20 Z"
                  fill="url(#map-land-gradient)"
                  stroke="#123D32"
                  strokeWidth="0.85"
                  strokeDasharray="1.5 1"
                />

                {/* Island territories */}
                <circle cx="78" cy="80" r="2.2" fill="#123D32" fillOpacity="0.3" stroke="#123D32" strokeWidth="0.4" />
                <circle cx="24" cy="84" r="1.6" fill="#123D32" fillOpacity="0.3" stroke="#123D32" strokeWidth="0.4" />

                {/* Radar Sonar Pulse reticle targeting selected state */}
                {STATE_COORDINATES[selectedSlug] && (
                  <g className="map-radar-pulse">
                    <circle 
                      cx={STATE_COORDINATES[selectedSlug].x} 
                      cy={STATE_COORDINATES[selectedSlug].y} 
                      r="8" 
                      fill="none" 
                      stroke="#E85B24" 
                      strokeWidth="0.6" 
                      strokeDasharray="1.2 1.2"
                      className="radar-ring-pulse"
                    />
                    <circle 
                      cx={STATE_COORDINATES[selectedSlug].x} 
                      cy={STATE_COORDINATES[selectedSlug].y} 
                      r="4" 
                      fill="none" 
                      stroke="#E85B24" 
                      strokeWidth="0.8" 
                    />
                  </g>
                )}

                {/* All Interactive State Nodes */}
                {Object.entries(STATE_COORDINATES).map(([slug, coord]) => {
                  const isSelected = selectedSlug === slug;
                  const st = statesData.find(s => s.slug === slug);

                  return (
                    <g 
                      key={slug} 
                      className={`map-node-element ${isSelected ? 'active' : ''}`}
                      onClick={() => handleSelectState(slug)}
                      tabIndex={0}
                      role="button"
                      aria-label={`Select ${st?.name || slug}`}
                    >
                      <circle 
                        cx={coord.x} 
                        cy={coord.y} 
                        r="3.6" 
                        fill="transparent" 
                        className="node-hit-area" 
                      />

                      <circle 
                        cx={coord.x} 
                        cy={coord.y} 
                        r={isSelected ? 2.6 : 1.3} 
                        fill={isSelected ? "#E85B24" : "#123D32"} 
                        stroke="#FFFFFF" 
                        strokeWidth={isSelected ? 0.9 : 0.4}
                        filter={isSelected ? "url(#beacon-glow)" : undefined}
                      />

                      {isSelected && (
                        <text
                          x={coord.x > 70 ? coord.x - 4 : coord.x + 4}
                          y={coord.y + 1}
                          textAnchor={coord.x > 70 ? "end" : "start"}
                          fontSize="3.6"
                          fontWeight="700"
                          fill="#C9471D"
                          className="map-node-label font-serif"
                        >
                          {st?.name}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>

              <div className="map-hint-footer">
                <span>Click any point on the map or select from the search bar above</span>
              </div>
            </div>
          </div>

          {/* RIGHT: RICH STATE PREVIEW & CULTURAL IDENTITY SHOWCASE CARD */}
          <div className="state-showcase-wrapper">
            <AnimatePresence mode="wait">
              <motion.div 
                key={selectedState.slug}
                className="state-preview-card"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                {/* Banner Photo with Gradient Overlay */}
                <div className="preview-media-banner">
                  <img 
                    src={selectedState.heroImage} 
                    alt={selectedState.name} 
                    className="preview-hero-img"
                  />
                  <div className="preview-scrim-overlay" />
                  
                  <div className="preview-banner-text">
                    <div className="preview-badges-row">
                      <span className="badge-region-tag">{selectedState.region}</span>
                      <span className="badge-type-tag">{selectedState.type}</span>
                    </div>

                    <h3 className="preview-state-name font-serif">
                      {selectedState.name}
                    </h3>

                    <p className="preview-state-tagline">
                      "{selectedState.tagline}"
                    </p>
                  </div>
                </div>

                {/* Cultural Pillars Bento 4-Box Grid */}
                <div className="preview-pillars-grid">
                  
                  {/* 1. Monuments & Architecture */}
                  <div className="pillar-info-box">
                    <div className="pillar-info-header">
                      <div className="pillar-mini-icon orange-tint">
                        <Landmark size={15} />
                      </div>
                      <span className="pillar-info-title">Famous Monuments</span>
                    </div>
                    <p className="pillar-info-text">{spotlight.monuments}</p>
                  </div>

                  {/* 2. Performing Arts & Music */}
                  <div className="pillar-info-box">
                    <div className="pillar-info-header">
                      <div className="pillar-mini-icon green-tint">
                        <Music size={15} />
                      </div>
                      <span className="pillar-info-title">Dance & Performing Arts</span>
                    </div>
                    <p className="pillar-info-text">{spotlight.arts}</p>
                  </div>

                  {/* 3. Celebrated Festivals */}
                  <div className="pillar-info-box">
                    <div className="pillar-info-header">
                      <div className="pillar-mini-icon orange-tint">
                        <PartyPopper size={15} />
                      </div>
                      <span className="pillar-info-title">Celebrated Festivals</span>
                    </div>
                    <p className="pillar-info-text">{spotlight.festivals}</p>
                  </div>

                  {/* 4. Heirloom Handicrafts */}
                  <div className="pillar-info-box">
                    <div className="pillar-info-header">
                      <div className="pillar-mini-icon green-tint">
                        <Palette size={15} />
                      </div>
                      <span className="pillar-info-title">Traditional Arts & Crafts</span>
                    </div>
                    <p className="pillar-info-text">{spotlight.crafts}</p>
                  </div>

                </div>

                {/* Short Cultural Narrative */}
                <div className="preview-cultural-narrative">
                  <span className="narrative-badge">Cultural Essence:</span>
                  <p className="narrative-body">
                    {selectedState.about || selectedState.intro}
                  </p>
                </div>

                {/* PROMINENT PRIMARY EXPLORE BUTTON */}
                <div className="preview-cta-row">
                  <Link 
                    to={`/destinations/state/${selectedState.slug}`}
                    className="btn-primary state-primary-explore-btn"
                  >
                    <span>Explore {selectedState.name} Heritage</span>
                    <ArrowRight size={17} />
                  </Link>

                  <Link 
                    to={`/trip-planner?state=${encodeURIComponent(selectedState.name)}&interest=Culture`}
                    className="btn-outline-green state-secondary-plan-btn"
                  >
                    <Compass size={15} />
                    <span>Plan Custom Trail</span>
                  </Link>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};

export default InteractiveIndiaHeritageMap;