import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  ExternalLink, 
  ShieldCheck, 
  Heart,
  Globe
} from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      {/* Helpline Banner */}
      <div className="footer-helpline-banner">
        <div className="container helpline-banner-container">
          <div className="helpline-banner-left">
            <div className="helpline-icon-wrap">
              <Phone size={24} />
            </div>
            <div>
              <div className="helpline-banner-title">24x7 Tourist Helpline</div>
              <div className="helpline-banner-sub">
                Toll-free travel assistance in 12 languages including English and Hindi.
              </div>
            </div>
          </div>
          <div className="helpline-banner-right">
            <a href="tel:1363" className="helpline-dial-btn">
              <span>Call 1363</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="container footer-main-content">
        <div className="footer-grid">
          {/* Column 1: Brand & Mission */}
          <div className="footer-col brand-col">
            <div className="footer-brand">
              <div className="footer-emblem">
                <svg viewBox="0 0 44 44" fill="none" className="emblem-svg">
                  <circle cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
                  <path d="M22 6 C16 16 16 28 22 38 C28 28 28 16 22 6 Z" fill="currentColor" opacity="0.9" />
                  <circle cx="22" cy="22" r="4.5" fill="#FFFFFF" />
                  <circle cx="22" cy="22" r="2" fill="currentColor" />
                </svg>
              </div>
              <div>
                <span className="brand-name font-heading">TRAVELBHARAT</span>
                <span className="footer-tagline">INDIA TRAVEL GUIDE</span>
              </div>
            </div>

            <p className="footer-desc">
              TravelBharat is a practical guide to destinations, cultural heritage, and travel planning across India's 28 states and 8 union territories.
            </p>

            <div className="footer-pledge-badge">
              <ShieldCheck size={17} className="shield-icon" />
              <span>Supporting responsible and sustainable travel</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Navigation</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/destinations">Destinations</Link></li>
              <li><Link to="/destinations?tab=states">States &amp; UTs</Link></li>
              <li><Link to="/experiences">Experiences</Link></li>
              <li><Link to="/culture-heritage">Culture &amp; Heritage</Link></li>
              <li><Link to="/travel-guide">Travel Guide</Link></li>
              <li><Link to="/trip-planner">Trip Planner</Link></li>
              <li><Link to="/about">About Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Featured Destinations */}
          <div className="footer-col">
            <h4 className="footer-heading">Popular States</h4>
            <ul className="footer-links">
              <li><Link to="/destinations/state/rajasthan">Rajasthan</Link></li>
              <li><Link to="/destinations/state/kerala">Kerala</Link></li>
              <li><Link to="/destinations/state/goa">Goa</Link></li>
              <li><Link to="/destinations/state/ladakh">Ladakh</Link></li>
              <li><Link to="/destinations/state/uttar-pradesh">Uttar Pradesh</Link></li>
              <li><Link to="/destinations/state/tamil-nadu">Tamil Nadu</Link></li>
              <li><Link to="/destinations/state/himachal-pradesh">Himachal Pradesh</Link></li>
              <li><Link to="/destinations/state/meghalaya">Meghalaya</Link></li>
            </ul>
          </div>

          {/* Column 4: Official Travel Resources */}
          <div className="footer-col">
            <h4 className="footer-heading">Travel Resources</h4>
            <ul className="footer-links external">
              <li>
                <a href="https://indianvisaonline.gov.in" target="_blank" rel="noopener noreferrer">
                  Indian e-Visa Portal <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="https://asi.nic.in" target="_blank" rel="noopener noreferrer">
                  Archaeological Survey of India <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="https://www.irctc.co.in" target="_blank" rel="noopener noreferrer">
                  IRCTC Rail Booking <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="https://tourism.gov.in" target="_blank" rel="noopener noreferrer">
                  Ministry of Tourism <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <Link to="/travel-guide#faqs">
                  Travel FAQs
                </Link>
              </li>
              <li>
                <Link to="/travel-guide#seasons">
                  Seasons to Visit
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Tricolor Bottom Stripe */}
      <div className="gov-tricolor-stripe" />

      {/* Footer Bottom Bar */}
      <div className="footer-bottom-bar">
        <div className="container footer-bottom-container">
          <div className="footer-copy">
            © {new Date().getFullYear()} <strong>TravelBharat</strong>. India Travel &amp; Heritage Guide.
          </div>
          <div className="footer-meta-links">
            <Link to="/about">About Us</Link>
            <span className="dot">•</span>
            <Link to="/travel-guide">Travel Guide</Link>
            <span className="dot">•</span>
            <Link to="/travel-guide#emergency">Helplines (112 / 1363)</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
