import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  X, 
  Sparkles, 
  List, 
  Compass, 
  RotateCcw,
  Check,
  Maximize2
} from 'lucide-react';
import { livingBookPages } from '../../data/livingBookData';
import MagazinePage from './MagazinePage';
import './LivingBook.css';

const TOTAL_PAGES = livingBookPages.length; // 36
const TOTAL_SPREADS = Math.ceil(TOTAL_PAGES / 2); // 18

const REGIONS_LIST = [
  'All Regions',
  'North India',
  'South India',
  'West India',
  'East India',
  'Central India',
  'North East India',
  'Union Territory'
];

const LivingBook = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentSpread, setCurrentSpread] = useState(0); // 0 to 17
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState('next');
  const [showTOC, setShowTOC] = useState(false);
  const [tocSearch, setTocSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All Regions');

  // Prevent background scrolling while fullscreen book is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow || 'unset';
      };
    }
  }, [isOpen]);

  // Left & Right page objects for current spread
  const leftPageIndex = currentSpread * 2;
  const rightPageIndex = currentSpread * 2 + 1;
  const leftPage = livingBookPages[leftPageIndex];
  const rightPage = livingBookPages[rightPageIndex];

  // Turn to Next Spread
  const handleNextSpread = () => {
    if (isFlipping) return;
    if (currentSpread < TOTAL_SPREADS - 1) {
      setIsFlipping(true);
      setFlipDirection('next');
      setTimeout(() => {
        setCurrentSpread(prev => prev + 1);
        setIsFlipping(false);
      }, 520);
    }
  };

  // Turn to Previous Spread
  const handlePrevSpread = () => {
    if (isFlipping) return;
    if (currentSpread > 0) {
      setIsFlipping(true);
      setFlipDirection('prev');
      setTimeout(() => {
        setCurrentSpread(prev => prev - 1);
        setIsFlipping(false);
      }, 520);
    }
  };

  // Jump directly to a state's spread
  const handleJumpToState = (pageNumber) => {
    const targetSpread = Math.floor((pageNumber - 1) / 2);
    setFlipDirection(targetSpread > currentSpread ? 'next' : 'prev');
    setCurrentSpread(targetSpread);
    setShowTOC(false);
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        handleNextSpread();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        handlePrevSpread();
      } else if (e.key === 'Escape') {
        if (showTOC) {
          setShowTOC(false);
        } else {
          setIsOpen(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentSpread, isFlipping, showTOC]);

  // Filtered states for Table of Contents
  const filteredTOC = livingBookPages.filter(page => {
    const matchesSearch = page.name.toLowerCase().includes(tocSearch.toLowerCase()) ||
                          page.region.toLowerCase().includes(tocSearch.toLowerCase());
    const matchesRegion = selectedRegion === 'All Regions' || 
                          page.region.toLowerCase() === selectedRegion.toLowerCase() ||
                          (selectedRegion === 'Union Territory' && page.type === 'Union Territory');
    return matchesSearch && matchesRegion;
  });

  const progressPercentage = Math.round(((currentSpread + 1) / TOTAL_SPREADS) * 100);

  return (
    <section className="living-book-section" id="living-book-experience">
      <div className="living-book-ambient-backdrop">
        <div className="ambient-radial-glow" />
      </div>

      <div className="container living-book-outer-container">
        
        {/* =========================================================================
            IN-PAGE INTRO: CLEAN 2-COLUMN HORIZONTAL LAYOUT (MATCHING REFERENCE)
            ========================================================================= */}
        <div className="living-book-hero-layout">
          {/* LEFT COLUMN: Heading, Description, CTA Button and Subtext */}
          <div className="living-book-content-col">
            <h2 className="living-book-main-title">
              The Living Book of India
            </h2>

            <p className="living-book-main-desc">
              A 36-region guide to local traditions, architecture, and regional food across India.
            </p>

            <div className="living-book-cta-box">
              <button 
                type="button"
                onClick={() => setIsOpen(true)}
                className="living-book-open-btn"
                aria-label="Open The Living Book of India in Fullscreen"
              >
                <BookOpen size={17} className="living-book-btn-icon" />
                <span>Open Book</span>
              </button>

              <p className="living-book-subtext">
                36-region interactive reader
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Realistic Hardcover Book Presentation */}
          <div className="living-book-cover-col">
            <div 
              className="hardcover-3d-stage"
              onClick={() => setIsOpen(true)}
              role="button"
              tabIndex={0}
              aria-label="Click to Open The Living Book of India in Fullscreen"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setIsOpen(true);
              }}
            >
              <div className="hardcover-book-assembly">
                
                {/* Thick Leather Spine Left */}
                <div className="book-spine-assembly">
                  <div className="spine-rib rib-1" />
                  <div className="spine-rib rib-2" />
                  <div className="spine-rib rib-3" />
                  <div className="spine-rib rib-4" />
                  <span className="spine-gold-text">THE LIVING BOOK OF INDIA</span>
                </div>

                {/* Front Hardcover with Embossed Foil Detailing */}
                <div className="hardcover-front-panel">
                  {/* Outer Embossed Gold Border */}
                  <div className="cover-gold-filigree-frame">
                    <div className="frame-corner top-left" />
                    <div className="frame-corner top-right" />
                    <div className="frame-corner bottom-left" />
                    <div className="frame-corner bottom-right" />
                  </div>

                  {/* Centered Mandala Foil Emblem */}
                  <div className="cover-mandala-emblem">
                    <div className="mandala-ring outer" />
                    <div className="mandala-ring middle" />
                    <div className="mandala-center-star">
                      <Sparkles size={24} className="gold-icon" />
                    </div>
                  </div>

                  {/* Embossed Typography */}
                  <div className="cover-title-group">
                    <span className="cover-pre-title">NATIONAL CULTURAL HERITAGE ARCHIVE</span>
                    <h2 className="cover-main-title font-serif">
                      THE LIVING BOOK <br />
                      <span className="title-of-india">OF INDIA</span>
                    </h2>
                    <div className="cover-ornament-divider">
                      <span className="divider-diamond" />
                    </div>
                    <p className="cover-subtitle font-serif">
                      A Journey Through 28 States & 8 Union Territories
                    </p>
                  </div>

                  {/* Cover Bottom Gold Seal */}
                  <div className="cover-bottom-seal">
                    <span className="seal-text">TRAVELBHARAT OFFICIAL HERITAGE PUBLICATION</span>
                  </div>

                  {/* Book Thickness & Edge Gilt Layers */}
                  <div className="book-pages-stack right-stack" />
                  <div className="book-pages-stack bottom-stack" />

                  {/* Red Silk Ribbon Bookmark */}
                  <div className="silk-bookmark-ribbon" />
                </div>

                {/* Realistic Ground Contact Shadow */}
                <div className="book-ground-shadow" />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* =========================================================================
          FULLSCREEN IMMERSIVE BOOK OVERLAY (BLURRED BACKGROUND & FULL VISIBILITY)
          ========================================================================= */}
      <AnimatePresence>
        {isOpen && (
          <div className="book-fullscreen-overlay">
            
            {/* Cinematic Blurred Dark Backdrop */}
            <motion.div 
              className="fullscreen-dark-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Ambient Spotlight Glow Centered Behind Book */}
            <div className="fullscreen-spotlight-glow" />

            {/* Centered Fullscreen Container */}
            <motion.div 
              className="fullscreen-content-wrapper"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.38, ease: [0.2, 0.8, 0.25, 1] }}
            >
              
              {/* TOP SLIM CONTROL BAR (NEVER OVERLAPS THE BOOK) */}
              <header className="fullscreen-top-bar">
                <div className="bar-left-actions">
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="fs-control-btn close-btn"
                    title="Close Fullscreen Book (Esc)"
                  >
                    <X size={16} />
                    <span>Close Book</span>
                  </button>

                  <button 
                    onClick={() => setShowTOC(true)}
                    className="fs-control-btn toc-btn"
                    title="View Table of Contents"
                  >
                    <List size={16} />
                    <span>Table of Contents</span>
                  </button>
                </div>

                {/* Center Title & Spread Progress */}
                <div className="bar-center-info">
                  <div className="spread-text-row">
                    <span className="spread-num-badge">
                      Spread <strong>{currentSpread + 1}</strong> of {TOTAL_SPREADS}
                    </span>
                    <span className="spread-dot">•</span>
                    <span className="spread-state-names font-serif">
                      {leftPage?.name} {rightPage ? `& ${rightPage.name}` : ''}
                    </span>
                  </div>

                  <div className="spread-progress-line">
                    <div 
                      className="spread-progress-indicator" 
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                </div>

                {/* Right Navigation Arrows */}
                <div className="bar-right-actions">
                  <button 
                    onClick={handlePrevSpread}
                    disabled={currentSpread === 0 || isFlipping}
                    className="fs-nav-arrow-btn"
                    title="Previous Spread (Left Arrow)"
                    aria-label="Previous Spread"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <span className="pages-label-pill">
                    Pages {leftPage?.pageNumber}–{rightPage?.pageNumber || leftPage?.pageNumber} of {TOTAL_PAGES}
                  </span>

                  <button 
                    onClick={handleNextSpread}
                    disabled={currentSpread === TOTAL_SPREADS - 1 || isFlipping}
                    className="fs-nav-arrow-btn"
                    title="Next Spread (Right Arrow)"
                    aria-label="Next Spread"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </header>

              {/* BOOK VISIBILITY STAGE – 100% CONTAINED WITHIN VIEWPORT HEIGHT */}
              <div className="fullscreen-book-stage">
                <div className={`fullscreen-double-spread ${isFlipping ? `flipping-${flipDirection}` : ''}`}>
                  
                  {/* Left Outer Cover Trim */}
                  <div className="open-book-left-trim" />

                  {/* LEFT MAGAZINE PAGE */}
                  <div className="page-slot slot-left">
                    <MagazinePage 
                      page={leftPage} 
                      side="left"
                      onTurnPage={handlePrevSpread}
                    />
                  </div>

                  {/* Central Spine Fold / Gutter */}
                  <div className="book-spine-crease-gutter">
                    <div className="crease-line" />
                    <div className="crease-shadow-left" />
                    <div className="crease-shadow-right" />
                  </div>

                  {/* RIGHT MAGAZINE PAGE */}
                  <div className="page-slot slot-right">
                    <MagazinePage 
                      page={rightPage} 
                      side="right"
                      onTurnPage={handleNextSpread}
                    />
                  </div>

                  {/* Right Outer Cover Trim */}
                  <div className="open-book-right-trim" />

                  {/* 3D Animated Flipping Leaf */}
                  <AnimatePresence>
                    {isFlipping && (
                      <motion.div 
                        className={`flipping-leaf-3d leaf-${flipDirection}`}
                        initial={{ rotateY: flipDirection === 'next' ? 0 : -180 }}
                        animate={{ rotateY: flipDirection === 'next' ? -180 : 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.4, 0.0, 0.2, 1] }}
                      >
                        <div className="leaf-face leaf-front" />
                        <div className="leaf-face leaf-back" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Ambient Spread Shadow */}
                  <div className="open-book-table-shadow" />
                </div>
              </div>

              {/* BOTTOM SUBTLE NAVIGATION HINT */}
              <footer className="fullscreen-bottom-hints">
                <span className="nav-hint-chip">
                  <span className="key-cap">←</span> Prev Page
                </span>
                <span className="nav-hint-divider">•</span>
                <span className="nav-hint-chip">
                  Click page corners or drag to flip
                </span>
                <span className="nav-hint-divider">•</span>
                <span className="nav-hint-chip">
                  Next Page <span className="key-cap">→</span>
                </span>
                <span className="nav-hint-divider">•</span>
                <span className="nav-hint-chip">
                  <span className="key-cap">Esc</span> to Close
                </span>
              </footer>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          TABLE OF CONTENTS MODAL (SEARCH & JUMP TO ANY OF THE 36 REGIONS)
          ========================================================================= */}
      <AnimatePresence>
        {showTOC && (
          <div className="toc-modal-backdrop" onClick={() => setShowTOC(false)}>
            <motion.div 
              className="toc-drawer-window"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            >
              {/* Drawer Header */}
              <div className="toc-drawer-header">
                <div className="toc-header-title-box">
                  <BookOpen size={18} className="toc-book-icon" />
                  <h3 className="toc-title font-serif">Table of Contents</h3>
                </div>
                <button 
                  onClick={() => setShowTOC(false)}
                  className="toc-close-btn"
                  aria-label="Close Table of Contents"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Search Box */}
              <div className="toc-search-wrap">
                <Search size={16} className="toc-search-icon" />
                <input 
                  type="text" 
                  placeholder="Search a state or territory..." 
                  value={tocSearch}
                  onChange={(e) => setTocSearch(e.target.value)}
                  className="toc-search-field"
                  autoFocus
                />
                {tocSearch && (
                  <button 
                    onClick={() => setTocSearch('')}
                    className="toc-clear-search"
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Region Filter Chips */}
              <div className="toc-region-chips">
                {REGIONS_LIST.map(reg => (
                  <button
                    key={reg}
                    className={`toc-reg-chip ${selectedRegion === reg ? 'active' : ''}`}
                    onClick={() => setSelectedRegion(reg)}
                  >
                    {reg}
                  </button>
                ))}
              </div>

              {/* 36 States & UTs List */}
              <div className="toc-states-list">
                <span className="toc-count-label">
                  Showing {filteredTOC.length} of {TOTAL_PAGES} Indian Regions:
                </span>

                <div className="toc-items-grid">
                  {filteredTOC.map((st) => {
                    const isCurrent = Math.floor((st.pageNumber - 1) / 2) === currentSpread;
                    return (
                      <div 
                        key={st.id}
                        className={`toc-state-item ${isCurrent ? 'current-active' : ''}`}
                        onClick={() => handleJumpToState(st.pageNumber)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleJumpToState(st.pageNumber);
                        }}
                      >
                        <div className="toc-item-thumb">
                          <img src={st.heroImage} alt={st.name} loading="lazy" />
                          <span className="toc-item-page-num">p.{st.pageNumber}</span>
                        </div>

                        <div className="toc-item-details">
                          <h4 className="toc-item-name font-serif">{st.name}</h4>
                          <span className="toc-item-meta">{st.region} • {st.type}</span>
                          <p className="toc-item-tagline">"{st.tagline}"</p>
                        </div>

                        <div className="toc-item-jump-action">
                          {isCurrent ? (
                            <span className="reading-now-badge">Reading Now</span>
                          ) : (
                            <span className="jump-page-arrow">Go ›</span>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {filteredTOC.length === 0 && (
                    <div className="toc-empty-notice">
                      No matching state or territory found.
                    </div>
                  )}
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default LivingBook;
