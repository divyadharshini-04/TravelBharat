import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight, Sparkles, Palette, Landmark, PartyPopper, Scissors, Utensils } from 'lucide-react';
import SectionTitle from './SectionTitle';
import './CultureSection.css';

const CULTURE_PILLARS = [
  {
    id: 'architecture',
    title: 'Monumental Architecture',
    subtitle: 'From Dravidian Gopurams to Rajput Forts',
    tag: 'Heritage Marvels',
    icon: Landmark,
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
    description: 'Explore UNESCO rock-cut cave sanctuaries of Ajanta & Ellora, towering temple gopurams of Madurai, and impenetrable Rajput hill fortresses of Rajasthan.',
    linkText: 'Explore Architecture'
  },
  {
    id: 'dances',
    title: 'Classical Dances & Arts',
    subtitle: 'Living Traditions of Spiritual Storytelling',
    tag: 'Traditional Arts',
    icon: Palette,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
    description: 'Eight recognized classical dance traditions including Bharatanatyam, Kathakali, Kathak, and Odissi that blend intricate mudras, rhythm, and devotion.',
    linkText: 'Explore Dance Forms'
  },
  {
    id: 'festivals',
    title: 'Festivals of Bharat',
    subtitle: 'Kaleidoscopic Expressions of Joy & Faith',
    tag: 'Celebrations',
    icon: PartyPopper,
    image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=800&q=80',
    description: 'Bask in the golden glow of Diwali, rhythmic colors of Holi, artistry of Durga Puja, and the cultural warrior rhythm of Nagaland’s Hornbill Festival.',
    linkText: 'Explore Festivals'
  },
  {
    id: 'crafts',
    title: 'Handicrafts & Textiles',
    subtitle: 'Master Weaving & Artisanal Heritage',
    tag: 'Living Crafts',
    icon: Scissors,
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
    description: 'Heirloom Banarasi and Kanchipuram silks, Pashmina shawls from Kashmir, intricate Madhubani folk paintings, and blue pottery from Jaipur.',
    linkText: 'Explore Crafts'
  },
  {
    id: 'cuisine',
    title: 'Regional Gastronomy',
    subtitle: 'A Symphony of Spices & Regional Flavors',
    tag: 'Culinary Journey',
    icon: Utensils,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    description: 'From slow-cooked Awadhi biryanis and fiery Chettinad curries to comforting Malabar seafood and royal Rajasthani Dal Baati Churma.',
    linkText: 'Explore Indian Flavors'
  }
];

const CultureSection = () => {
  return (
    <section className="culture-section section-padding" id="culture">
      <div className="container">
        <div className="culture-header-wrap">
          <SectionTitle
            align="left"
            eyebrow="Living Civilization"
            title="Discover Indian Culture & Heritage"
            description="Bharat’s timeless cultural tapestry unites over 5,000 years of profound philosophical heritage, magnificent architecture, vibrant festivals, and artisanal mastery."
          />
          <div className="culture-header-cta">
            <Link to="/culture-heritage" className="btn-primary">
              <span>Explore Cultural Panorama</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="culture-grid-5">
          {CULTURE_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="culture-pillar-card">
                <div className="culture-card-media">
                  <img src={item.image} alt={item.title} className="culture-media-img" loading="lazy" />
                  <div className="culture-media-overlay" />
                  <span className="culture-tag-pill">{item.tag}</span>
                  <div className="culture-icon-floating">
                    <Icon size={18} />
                  </div>
                </div>

                <div className="culture-card-info">
                  <h4 className="culture-item-title">{item.title}</h4>
                  <p className="culture-item-subtitle">{item.subtitle}</p>
                  <p className="culture-item-desc">{item.description}</p>
                  
                  <Link to="/culture-heritage" className="culture-item-link">
                    <span>{item.linkText}</span>
                    <ChevronRight size={15} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CultureSection;
