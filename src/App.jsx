import React, { useEffect, useState } from 'react';
import { ScrollProvider } from './components/ScrollManager';
import { Scene } from './components/Scene';
import { Header } from './components/Header';
import { OverlayContent } from './components/OverlayContent';
import Lenis from 'lenis';

function App() {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    // Initialize Lenis smooth scroll to eliminate mouse wheel stepping jank and make scrolling completely smooth
    const lenis = new Lenis({
      duration: 0.9, // Shorter, crisper duration to eliminate sluggishness
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9, // Balanced scroll multiplier
      touchMultiplier: 0.95, // Smooth but responsive touch tracking
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <ScrollProvider>
      <div className={`main-wrapper ${lang === 'ar' ? 'ar-lang' : ''}`}>
        {/* Fixed background R3F 3D Scene */}
        <Scene />

        {/* Brand Header */}
        <Header lang={lang} setLang={setLang} />

        {/* Smooth Scroll Content Overlays */}
        <OverlayContent lang={lang} />
      </div>
    </ScrollProvider>
  );
}

export default App;
