import React, { createContext, useContext, useEffect, useRef } from 'react';

const ScrollContext = createContext(null);

export const ScrollProvider = ({ children }) => {
  const scrollData = useRef({
    current: 0,          // Current smoothly lerped scroll progress (0 to 1)
    target: 0,           // Target scroll progress based on scroll position (0 to 1)
    scrollDirection: 0,  // -1 for up, 1 for down, 0 for stationary
    lastY: 0,            // Last scroll Y in pixels
    yPixels: 0,          // Current scroll Y in pixels
  });

  useEffect(() => {
    let scrollHeight = 0;

    const updateHeight = () => {
      scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    };

    const handleScroll = () => {
      // If scroll height is not calculated yet, do it now
      if (scrollHeight <= 0) {
        updateHeight();
      }
      if (scrollHeight <= 0) return;
      
      const scrollTop = window.scrollY;
      const targetScroll = Math.max(0, Math.min(1, scrollTop / scrollHeight));
      
      scrollData.current.target = targetScroll;
      scrollData.current.yPixels = scrollTop;
      
      if (scrollTop > scrollData.current.lastY) {
        scrollData.current.scrollDirection = 1;
      } else if (scrollTop < scrollData.current.lastY) {
        scrollData.current.scrollDirection = -1;
      } else {
        scrollData.current.scrollDirection = 0;
      }
      
      scrollData.current.lastY = scrollTop;
    };

    // Calculate initial height and set listener
    updateHeight();
    
    // Add load and resize listeners
    window.addEventListener('resize', updateHeight, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Run once on load to sync initial positions
    handleScroll();
    
    return () => {
      window.removeEventListener('resize', updateHeight);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <ScrollContext.Provider value={scrollData}>
      {children}
    </ScrollContext.Provider>
  );
};

export const useScroll = () => {
  const context = useContext(ScrollContext);
  if (!context) {
    throw new Error('useScroll must be used within a ScrollProvider');
  }
  return context;
};
