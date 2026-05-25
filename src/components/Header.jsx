import React from 'react';
import { motion } from 'framer-motion';
import logoImg from '../assets/logo-emblem.png';

export const Header = ({ lang, setLang }) => {
  const navItems = lang === 'ar' ? [
    { label: '٠١ / عتبة البداية', href: '#threshold' },
    { label: '٠٢ / الجوهر', href: '#essence' },
    { label: '٠٣ / الحرفة', href: '#craft' },
    { label: '٠٤ / الارتقاء', href: '#ascent' }
  ] : [
    { label: '01 / THRESHOLD', href: '#threshold' },
    { label: '02 / ESSENCE', href: '#essence' },
    { label: '03 / CRAFT', href: '#craft' },
    { label: '04 / ASCENT', href: '#ascent' }
  ];

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="main-header"
    >
      {/* Brand Logo & Wordmark Layout (closer gap and aligned correctly) */}
      <div 
        style={{ 
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer'
        }}
        onClick={(e) => handleScrollTo(e, 'threshold')}
      >
        <img 
          src={logoImg} 
          alt="LUXE Logo Emblem" 
          style={{ 
            marginLeft: lang === 'ar' ? '0' : '-15px', 
            marginRight: lang === 'ar' ? '-15px' : '0' 
          }} // Offset transparent bounds depending on direction
        />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', lineHeight: 1.1 }}>
          <span className="brand-title">LUXE</span>
          <span className="brand-subtitle">by RUUMI</span>
          <span className="brand-arabic">لوكس رومي</span>
        </div>
      </div>

      {/* Right container: Nav + Language Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '32px', pointerEvents: 'auto' }}>
        {/* Navigation Links - Hidden on Mobile */}
        <nav style={{ display: 'flex', gap: '28px' }} className="nav-desktop">
          {navItems.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              onClick={(e) => handleScrollTo(e, item.href.slice(1))}
              whileHover={{ scale: 1.05 }}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.95rem',
                fontWeight: 400,
                letterSpacing: '0.12em',
                color: 'var(--color-text-light)',
                textDecoration: 'none',
                position: 'relative',
                padding: '6px 0',
                opacity: 0.8,
                transition: 'opacity 0.3s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.8'; }}
            >
              {item.label}
              <motion.span
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '100%',
                  height: '1px',
                  backgroundColor: 'var(--color-gold)',
                  scaleX: 0,
                  transformOrigin: lang === 'ar' ? 'left' : 'right',
                }}
                whileHover={{
                  scaleX: 1,
                  transformOrigin: lang === 'ar' ? 'right' : 'left',
                }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </motion.a>
          ))}
        </nav>

        {/* Luxury Language Toggle */}
        <button 
          onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--color-gold)',
            fontFamily: lang === 'ar' ? 'var(--font-sans)' : 'var(--font-serif)',
            fontSize: '0.95rem',
            fontWeight: 400,
            letterSpacing: '0.1em',
            cursor: 'pointer',
            padding: '8px 16px',
            borderBottom: '1px solid transparent',
            transition: 'var(--transition-fast)',
            whiteSpace: 'nowrap'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderBottom = '1px solid var(--color-gold)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderBottom = '1px solid transparent'; }}
        >
          {lang === 'en' ? 'العربية' : 'ENGLISH'}
        </button>
      </div>

      {/* Styled inline helper for desktop/mobile responsiveness */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 768px) {
          .nav-desktop {
            display: none !important;
          }
        }
      `}} />
    </motion.header>
  );
};
