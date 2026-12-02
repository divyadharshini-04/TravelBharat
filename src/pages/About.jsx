import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Heart, 
  Globe, 
  Award, 
  Phone, 
  Mail, 
  MapPin, 
  Compass, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero-wrap">
        {/* Subtle Editorial Travel Backdrop (Map Outline, Topographic Contours & Dotted Routes) */}
        <div className="about-hero-backdrop" aria-hidden="true">
          <svg
            className="about-backdrop-svg"
            viewBox="0 0 1440 760"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Delicate Topographic Contour Curves (Top Left) */}
            <g fill="none" stroke="rgba(148, 163, 184, 0.07)" strokeWidth="1">
              <path d="M-80 120 C 90 100, 210 190, 170 330 C 135 450, 10 510, -90 480" />
              <path d="M-90 75 C 120 45, 275 160, 230 350 C 185 520, 25 575, -100 540" />
              <path d="M-100 25 C 160 -15, 345 135, 295 370 C 245 585, 45 645, -110 605" />
              <path d="M-110 -25 C 205 -75, 420 110, 365 390" strokeDasharray="4 6" />
            </g>

            {/* Delicate Topographic Contour Curves (Bottom Right) */}
            <g fill="none" stroke="rgba(148, 163, 184, 0.065)" strokeWidth="1">
              <path d="M 1020 790 C 1060 640, 1210 560, 1360 590 C 1450 610, 1510 660, 1520 770" />
              <path d="M 945 800 C 995 595, 1185 495, 1385 535 C 1490 555, 1540 620, 1550 780" />
              <path d="M 870 810 C 930 550, 1160 430, 1410 475" strokeDasharray="3 6" />
            </g>

            {/* Oversized Subtle Outline of India Map */}
            <g transform="translate(340, 15) scale(1.22)">
              <path
                d="M 192 22 L 224 14 L 254 24 L 278 46 L 266 68 L 244 84 L 252 108 L 278 128 L 314 148 L 354 162 L 382 158 L 392 134 L 408 134 L 414 156 L 444 152 L 478 134 L 518 112 L 548 126 L 560 156 L 542 182 L 526 202 L 534 226 L 520 250 L 502 246 L 492 216 L 472 218 L 456 204 L 434 214 L 418 202 L 402 224 L 420 252 L 412 276 L 394 274 L 380 294 L 362 318 L 336 346 L 312 372 L 296 408 L 292 448 L 274 494 L 254 536 L 236 566 L 222 572 L 208 544 L 194 498 L 182 444 L 166 392 L 154 344 L 148 312 L 128 320 L 96 312 L 74 288 L 96 270 L 72 252 L 82 232 L 116 226 L 130 202 L 112 174 L 134 146 L 160 124 L 166 96 L 154 74 L 172 48 Z"
                fill="rgba(255, 255, 255, 0.018)"
                stroke="rgba(226, 232, 240, 0.065)"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
            </g>

            {/* Extremely Subtle Dotted Travel-Route Curves */}
            <g fill="none">
              <path
                d="M 552 136 Q 640 245, 610 470"
                stroke="rgba(253, 186, 140, 0.14)"
                strokeWidth="1.2"
                strokeDasharray="2 7"
                strokeLinecap="round"
              />
              <path
                d="M 465 340 Q 645 270, 845 242"
                stroke="rgba(147, 197, 253, 0.12)"
                strokeWidth="1.1"
                strokeDasharray="2 7"
                strokeLinecap="round"
              />
              <path
                d="M 552 136 Q 485 235, 465 340"
                stroke="rgba(253, 186, 140, 0.1)"
                strokeWidth="1"
                strokeDasharray="2 7"
                strokeLinecap="round"
              />
              {/* Quiet Waypoint Dots */}
              <circle cx="552" cy="136" r="2.5" fill="rgba(253, 186, 140, 0.24)" />
              <circle cx="465" cy="340" r="2.5" fill="rgba(147, 197, 253, 0.22)" />
              <circle cx="610" cy="470" r="2.5" fill="rgba(253, 186, 140, 0.22)" />
              <circle cx="845" cy="242" r="2.2" fill="rgba(147, 197, 253, 0.2)" />
            </g>
          </svg>
        </div>

        <div className="container about-hero-grid">
          <div className="about-hero-content">
            <span className="dest-page-eyebrow">About TravelBharat</span>
            <h1 className="about-hero-title">About Us</h1>
            <p className="about-hero-subtitle">
              A practical travel reference covering all 28 Indian states and 8 union territories with seasonal guidance, cultural context, and route planning.
            </p>
            <div className="about-hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => document.getElementById('about-mission')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span>Our Mission</span>
                <ArrowRight size={15} />
              </button>
              <Link to="/destinations" className="btn-outline-white">
                <span>Browse Destinations</span>
              </Link>
            </div>
          </div>

          <div className="about-hero-panel">
            <div className="about-panel-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=80"
                alt="Historic architecture in India"
                className="about-panel-img"
              />
            </div>
            <div className="about-panel-stats">
              <div>
                <strong>36</strong>
                <span>States &amp; UTs</span>
              </div>
              <div>
                <strong>42</strong>
                <span>UNESCO Sites</span>
              </div>
              <div>
                <strong>1363</strong>
                <span>24x7 Helpline</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="about-mission" className="container section-padding">
        {/* Mission & Vision */}
        <div className="about-mission-grid">
          <div className="mission-card card-hover">
            <div className="mission-icon-wrap">
              <Compass size={22} />
            </div>
            <h3>Our Purpose</h3>
            <p>
              To provide clear, reliable destination guides, seasonal advice, and route planning across every Indian state and union territory.
            </p>
          </div>

          <div className="mission-card card-hover">
            <div className="mission-icon-wrap">
              <Heart size={22} />
            </div>
            <h3>Atithi Devo Bhava</h3>
            <p>
              Guided by the principle of welcoming guests with care, we highlight local customs, regional cuisines, and community hospitality.
            </p>
          </div>

          <div className="mission-card card-hover">
            <div className="mission-icon-wrap">
              <ShieldCheck size={22} />
            </div>
            <h3>Responsible Travel</h3>
            <p>
              Encouraging low-waste travel, respect for sacred and historic sites, and direct support for local artisans and guides.
            </p>
          </div>
        </div>

        {/* The Essence of Bharat Story */}
        <section className="about-story-section">
          <div className="story-split-grid">
            <div className="story-image-column img-zoom-container">
              <img 
                src="https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80" 
                alt="Amer Fort, Rajasthan" 
                className="story-main-img"
              />
              <div className="story-badge-floating">
                <span className="floating-num">36</span>
                <span className="floating-text">States &amp; Union Territories</span>
              </div>
            </div>

            <div className="story-text-column">
              <span className="section-eyebrow">Overview</span>
              <h2 className="story-heading">Geography, Heritage, and Culture</h2>
              <p>
                From the Himalayan passes of Ladakh and Sikkim to the backwaters of Kerala and coastal towns of Goa, India brings together diverse climates, languages, and architectural traditions.
              </p>
              <p>
                TravelBharat organizes destination notes, best seasons to visit, transit details, and local food guides across all 28 states and 8 union territories in one place.
              </p>

              <div className="about-stats-row">
                <div className="ab-stat">
                  <span className="ab-num">42</span>
                  <span className="ab-lbl">UNESCO Heritage Sites</span>
                </div>
                <div className="ab-stat">
                  <span className="ab-num">7,516 km</span>
                  <span className="ab-lbl">Coastline</span>
                </div>
                <div className="ab-stat">
                  <span className="ab-num">36</span>
                  <span className="ab-lbl">States &amp; UTs</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="pillars-section">
          <SectionTitle
            eyebrow="Principles"
            title="What We Focus On"
            description="Practical standards behind every state and destination guide."
          />

          <div className="pillars-grid">
            <div className="pillar-box">
              <Award size={22} className="pillar-icon" />
              <h4>Accurate Details</h4>
              <p>Clear information on monument hours, seasons, and transport connections.</p>
            </div>
            <div className="pillar-box">
              <Globe size={22} className="pillar-icon" />
              <h4>Wide Coverage</h4>
              <p>Guides spanning major cities, hill stations, wildlife reserves, and island territories.</p>
            </div>
            <div className="pillar-box">
              <ShieldCheck size={22} className="pillar-icon" />
              <h4>Responsible Visits</h4>
              <p>Guidance on local dress codes, plastic reduction, and wildlife etiquette.</p>
            </div>
            <div className="pillar-box">
              <Sparkles size={22} className="pillar-icon" />
              <h4>Local Crafts</h4>
              <p>Highlighting regional handlooms, pottery, and state-certified craft cooperatives.</p>
            </div>
          </div>
        </section>

        {/* Tourist Helpline & Assistance Callout */}
        <section className="about-helpline-box">
          <div className="helpline-box-inner">
            <div className="helpline-left">
              <Phone size={32} className="helpline-icon-large" />
              <div>
                <h3>Need Travel Assistance?</h3>
                <p>
                  Call the 24x7 toll-free tourist helpline at <strong>1363</strong>, available across India in 12 languages.
                </p>
              </div>
            </div>
            <div className="helpline-right">
              <a href="tel:1363" className="btn-primary">
                <span>Call 1363</span>
              </a>
              <Link to="/travel-guide" className="btn-outline">
                <span>Travel Guide</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
