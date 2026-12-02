import React from 'react';

const SectionTitle = ({ eyebrow, title, description, align = 'center', className = '' }) => {
  return (
    <div className={`section-header ${align === 'left' ? 'text-left' : ''} ${className}`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      {title && <h2 className="section-title">{title}</h2>}
      {description && <p className="section-description">{description}</p>}
    </div>
  );
};

export default SectionTitle;
