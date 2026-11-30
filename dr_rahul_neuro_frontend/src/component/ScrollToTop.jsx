import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Automatically scroll to top on page route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  // Track scroll position for visibility and circular progress ring
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(progress);

      if (scrollTop > 250) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="fixed bottom-16 sm:bottom-6 right-4 sm:right-6 z-40">
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        className={`relative group w-11 h-11 sm:w-13 sm:h-13 rounded-full flex items-center justify-center bg-slate-900 text-white shadow-2xl transition-all duration-300 ease-out transform border border-slate-700/80 ${
          isVisible
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 translate-y-6 scale-75 pointer-events-none'
        } hover:scale-110 hover:bg-slate-800 hover:-translate-y-1 active:scale-95`}
      >
        {/* SVG Circular Scroll Progress Ring */}
        <svg
          className="absolute inset-0 w-full h-full -rotate-90 p-1 pointer-events-none"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="transparent"
            stroke="rgba(255, 255, 255, 0.15)"
            strokeWidth="5"
          />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="transparent"
            stroke="#0d9488"
            strokeWidth="5"
            strokeDasharray="264"
            strokeDashoffset={264 - (264 * Math.min(scrollProgress, 100)) / 100}
            strokeLinecap="round"
            className="transition-all duration-150"
          />
        </svg>

        {/* Upward Arrow Icon */}
        <ArrowUp className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5 text-teal-400" />
      </button>
    </div>
  );
};

export default ScrollToTop;
