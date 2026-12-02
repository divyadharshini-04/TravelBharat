import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import CinematicImageTransition from '../components/CinematicImageTransition';
import { getDestinationBySlug } from '../data/destinationsData';

const CinematicTransitionContext = createContext(null);

export const CinematicTransitionProvider = ({ children }) => {
  const [transitionState, setTransitionState] = useState({
    isActive: false,
    phase: 'idle', // 'idle' | 'expanding' | 'handing-off'
    sourceRect: null,
    target: null
  });

  const navigate = useNavigate();
  const timerRef = useRef(null);
  const fadeTimerRef = useRef(null);

  /**
   * Start the seamless cinematic image expansion transition
   * @param {Object} options - Destination metadata { slug, name, state, image, category, ... }
   * @param {HTMLElement|DOMRect} [sourceElementOrRect] - The DOM element or bounding rect of the clicked card
   */
  const startTransition = useCallback((options, sourceElementOrRect) => {
    // Respect reduced motion accessibility
    const prefersReducedMotion = window.matchMedia && 
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const {
      slug,
      destinationName,
      name,
      stateName,
      state,
      stateSlug,
      image,
      heroImage,
      category,
      city,
      district,
      tagline,
      overview
    } = options || {};

    const resolvedSlug = slug || 
      (name || destinationName ? (name || destinationName).toLowerCase().replace(/\s+/g, '-') : 'destination');

    const resolvedDest = getDestinationBySlug(resolvedSlug);

    const target = {
      slug: resolvedSlug,
      name: name || destinationName || resolvedDest?.name || 'Incredible Destination',
      state: state || stateName || resolvedDest?.state || 'India',
      stateSlug: stateSlug || resolvedDest?.stateSlug || '',
      city: city || district || resolvedDest?.city || '',
      category: category || resolvedDest?.category || 'Heritage & Culture',
      heroImage: image || heroImage || resolvedDest?.heroImage || 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1600&q=80',
      tagline: tagline || resolvedDest?.tagline || `${name || destinationName || 'Destination'}, ${state || stateName || 'India'}`,
      overview: overview || resolvedDest?.overview || resolvedDest?.shortDesc || ''
    };

    if (prefersReducedMotion) {
      navigate(`/destination/${target.slug}`);
      return;
    }

    // Determine initial bounding rectangle of the clicked card image
    let sourceRect = null;
    if (sourceElementOrRect) {
      if (typeof sourceElementOrRect.getBoundingClientRect === 'function') {
        const domRect = sourceElementOrRect.getBoundingClientRect();
        sourceRect = {
          top: domRect.top,
          left: domRect.left,
          width: domRect.width,
          height: domRect.height
        };
      } else if (typeof sourceElementOrRect.top === 'number') {
        sourceRect = {
          top: sourceElementOrRect.top,
          left: sourceElementOrRect.left,
          width: sourceElementOrRect.width,
          height: sourceElementOrRect.height
        };
      }
    }

    // Fallback coordinates if no element passed (e.g. keyboard navigation)
    if (!sourceRect || sourceRect.width === 0 || sourceRect.height === 0) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      sourceRect = {
        top: vh * 0.28,
        left: vw * 0.25,
        width: Math.min(vw * 0.5, 520),
        height: Math.min(vh * 0.45, 420)
      };
    }

    // Clear any pending timers
    if (timerRef.current) clearTimeout(timerRef.current);
    if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);

    // Launch phase 1: Expanding image
    setTransitionState({
      isActive: true,
      phase: 'expanding',
      sourceRect,
      target
    });

    // Schedule navigation once the expansion reaches full screen (~720ms)
    timerRef.current = setTimeout(() => {
      navigate(`/destination/${target.slug}`, { state: { fromCinematicTransition: true } });
      setTransitionState(prev => ({ ...prev, phase: 'handing-off' }));

      // Complete transition handoff and unmount overlay (~1100ms)
      fadeTimerRef.current = setTimeout(() => {
        setTransitionState({
          isActive: false,
          phase: 'idle',
          sourceRect: null,
          target: null
        });
      }, 350);
    }, 720);
  }, [navigate]);

  const cancelTransition = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    setTransitionState({
      isActive: false,
      phase: 'idle',
      sourceRect: null,
      target: null
    });
  }, []);

  // Backwards compatibility alias for startJourney
  const startJourney = useCallback((options, el) => {
    startTransition(options, el);
  }, [startTransition]);

  return (
    <CinematicTransitionContext.Provider value={{
      startTransition,
      startJourney,
      cancelTransition,
      isActive: transitionState.isActive,
      transitionState
    }}>
      {children}

      {/* Fullscreen Cinematic Image-to-Page Shared Element Transition */}
      {transitionState.isActive && transitionState.target && (
        <CinematicImageTransition
          target={transitionState.target}
          sourceRect={transitionState.sourceRect}
          phase={transitionState.phase}
          onCancel={cancelTransition}
        />
      )}
    </CinematicTransitionContext.Provider>
  );
};

export const useCinematicTransition = () => {
  const context = useContext(CinematicTransitionContext);
  if (!context) {
    throw new Error('useCinematicTransition must be used within a CinematicTransitionProvider');
  }
  return context;
};

// Aliased hook for any existing components referencing useGeographicalJourney
export const useGeographicalJourney = useCinematicTransition;

export default CinematicTransitionContext;
