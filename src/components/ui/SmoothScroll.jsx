"use client";
import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * THE OVERCLOCK - Precise Motion Controller
 * Adjusted for mechanical, high-performance scrolling physics.
 */
const SmoothScroll = ({ children }) => {
  useEffect(() => {
    const lenis = new Lenis({
      // Reduced duration for a snappier, "overclocked" response
      duration: 1.2,
      // Sharper easing curve to mimic mechanical acceleration/deceleration
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      // Precision multipliers for industrial control feel
      mouseMultiplier: 0.9, 
      smoothTouch: false, 
      touchMultiplier: 1.5,
      infinite: false,
    });

    // Integrated Request Animation Frame loop
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    // Terminal Cleanup Protocol
    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScroll;