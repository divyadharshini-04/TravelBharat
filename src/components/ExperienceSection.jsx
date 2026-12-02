import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import SectionTitle from './SectionTitle';
import ExperienceCard from './ExperienceCard';
import { experiencesData } from '../data/experiencesData';
import './ExperienceSection.css';

const ExperienceSection = () => {
  return (
    <section className="experiences-section section-padding" id="experiences">
      <div className="container">
        <SectionTitle
          eyebrow="Curated Journeys"
          title="Experiences of a Lifetime"
          description="Immerse yourself in authentic Indian journeys tailored to your passion—from royal heritage forts to thrilling Himalayan treks and serene Ayurvedic retreats."
        />

        <div className="experiences-grid-3">
          {experiencesData.slice(0, 6).map((exp) => (
            <ExperienceCard key={exp.id || exp.slug} experience={exp} />
          ))}
        </div>

        <div className="experiences-bottom-action">
          <Link to="/experiences" className="btn-outline">
            <span>Discover All {experiencesData.length} Travel Themes</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
