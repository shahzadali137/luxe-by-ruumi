import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Compass, Award, Cpu, ShieldCheck } from 'lucide-react';

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.25,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
  },
};

const content = {
  en: {
    hero: {
      tagline: 'LUXE by RUUMI // FINE JEWELRY',
      title: <>Aesthetic <span className="text-gold glow-text">Minimalism</span></>,
      desc: 'Experience the pure beauty of suspension and reflection. Discover our signature collection of minimal solid gold bands, interlocking platinum sets, and flawless diamonds, designed to move in dynamic, weightless harmony.',
      btn: 'View Collection',
      scroll: 'SCROLL DESCENT',
    },
    essence: {
      tagline: '01 // THE ESSENCE',
      title: <>Timeless <span className="text-gold">Simplicity</span></>,
      desc: 'We believe luxury should be felt in details. By focusing on minimal structures and pure proportions, each ring and solitaire setting highlights the inherent beauty of the metal and stone.',
      cardTitle: 'LUXURY SYMMETRY',
      cardDesc: 'Each piece of jewelry is meticulously aligned in a 3D coordinate field. As you scroll, the light-reflection points shift continuously along the curves of the band, simulating the exact behavior of physical specular glints.',
    },
    craft: {
      tagline: '02 // SPECIFICATIONS',
      title: <>Curated <span className="text-gold">Materials</span></>,
      specs: [
        {
          title: '18K SOLID GOLD',
          desc: 'Polished yellow and platinum white gold bands, engineered for absolute reflection and durability, providing a warm, signature metallic glow.',
        },
        {
          title: 'FLAWLESS DIAMONDS',
          desc: 'Hand-selected diamonds with high-dispersion cuts and clear refraction properties, mirroring brilliance across faceted paths.',
        },
        {
          title: 'MINIMAL DIMENSIONS',
          desc: 'Delicate, balanced proportions that rest gracefully. Built to layer together or stand alone as a quiet statement.',
        }
      ]
    },
    ascent: {
      tagline: '03 // BESPOKE SERVICES',
      title: <>Begin Your <span className="text-gold glow-text">Commission</span></>,
      desc: 'We take a limited number of bespoke jewelry commissions each season. Select your bandwidth, band metal type, and diamond parameters to begin creating a custom heirloom with RUUMI.',
      btn: 'Request Consultation',
    }
  },
  ar: {
    hero: {
      tagline: 'لوكس رومي // مجوهرات راقية',
      title: <>جمال البساطة <span className="text-gold glow-text">المتناهية</span></>,
      desc: 'اختبر الجمال النقي للقطع المعلقة والانعكاسات البراقة. اكتشف مجموعتنا الحصرية من الخواتم الذهبية البسيطة، وأطقم البلاتين المتداخلة، والألماس الخالي من الشوائب، والمصممة لتتحرك في تناغم ديناميكي خفيف الوزن.',
      btn: 'اكتشف المجموعة',
      scroll: 'التمرير للأسفل',
    },
    essence: {
      tagline: '٠١ // جوهر التصميم',
      title: <>بساطة تتجاوز <span className="text-gold">الزمن</span></>,
      desc: 'نحن نؤمن بأن الفخامة الحقيقية تكمن في أدق التفاصيل. من خلال التركيز على الهياكل البسيطة والنسب المتناسقة، تبرز كل قطعة من الذهب والألماس الجمال الكامن في طبيعة المعادن والأحجار الكريمة.',
      cardTitle: 'تناسق فاخر ومتوازن',
      cardDesc: 'كل قطعة مجوهرات محاذية بدقة متناهية في حقل إحداثيات ثلاثي الأبعاد. مع تمرير الصفحة، تتغير نقاط انعكاس الضوء باستمرار على منحنيات القطعة، مما يحاكي بريق المجوهرات الفعلي بدقة متناهية.',
    },
    craft: {
      tagline: '٠٢ // تفاصيل الصياغة',
      title: <>معادن وأحجار <span className="text-gold">منتقاة</span></>,
      specs: [
        {
          title: 'ذهب خالص عيار ١٨',
          desc: 'صياغة متقنة من الذهب الأصفر والأبيض البلاتيني، مصممة لعكس الضوء بأعلى درجات النقاء والمتانة لتمنحك توهجاً معدنياً دافئاً وفريداً.',
        },
        {
          title: 'أعرق أنواع الألماس',
          desc: 'قطع ألماس منتقاة يدوياً بنقاء خالٍ من الشوائب وقدرة عالية على تشتيت وعكس الضوء، لتجسد التألق من كل زاوية.',
        },
        {
          title: 'أبعاد ناعمة وبسيطة',
          desc: 'نسب متوازنة ودقيقة تلتف بنعومة فائقة. مصممة لتوضع بمفردها كبصمة هادئة أو لتتناسق مع قطع أخرى في تناغم رائع.',
        }
      ]
    },
    ascent: {
      tagline: '٠٣ // خدمات التصميم الخاص',
      title: <>ابدأ تصميمك <span className="text-gold glow-text">الخاص</span></>,
      desc: 'نستقبل عدداً محدوداً من طلبات تصميم المجوهرات الخاصة في كل موسم. اختر عرض الخاتم، نوع المعدن، وتفاصيل الألماس لتبدأ في ابتكار قطعة متوارثة فريدة بالتعاون مع روحي.',
      btn: 'طلب استشارة خاصة',
    }
  }
};

export const OverlayContent = ({ lang }) => {
  const t = content[lang] || content.en;

  return (
    <div className="scroll-container">
      {/* SECTION 1: THE THRESHOLD (HERO) */}
      <section id="threshold" className="scroll-section" style={{ minHeight: '100vh', justifyContent: 'center' }}>
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          style={{ maxWidth: '900px', pointerEvents: 'auto' }}
        >
          <motion.span
            variants={itemVariants}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '1.0rem',
              fontWeight: 300,
              letterSpacing: lang === 'ar' ? '0.1em' : '0.4em',
              color: 'var(--color-gold)',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '16px',
            }}
          >
            {t.hero.tagline}
          </motion.span>
          <motion.h1
            variants={itemVariants}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.8rem, 6.5vw, 5.0rem)',
              fontWeight: 300,
              lineHeight: 1.2,
              letterSpacing: '0.05em',
              marginBottom: '24px',
              textTransform: 'uppercase',
            }}
          >
            {t.hero.title}
          </motion.h1>
          <motion.p
            variants={itemVariants}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1.1rem, 1.6vw, 1.3rem)',
              fontWeight: 200,
              lineHeight: 1.8,
              letterSpacing: '0.02em',
              color: 'var(--color-text-muted)',
              marginBottom: '40px',
              maxWidth: '750px',
            }}
          >
            {t.hero.desc}
          </motion.p>
          <motion.div variants={itemVariants}>
            <a href="#essence" className="btn-luxury" style={{ padding: '16px 36px', fontSize: '1.0rem' }} onClick={(e) => {
              e.preventDefault();
              document.getElementById('essence').scrollIntoView({ behavior: 'smooth' });
            }}>
              {t.hero.btn}
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            bottom: '40px',
            left: lang === 'ar' ? 'auto' : '8%',
            right: lang === 'ar' ? '8%' : 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            cursor: 'pointer',
            opacity: 0.6,
          }}
          onClick={() => document.getElementById('essence').scrollIntoView({ behavior: 'smooth' })}
        >
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', letterSpacing: '0.2em' }}>{t.hero.scroll}</span>
          <ArrowDown size={14} color="#B89E66" />
        </motion.div>
      </section>

      {/* SECTION 2: THE ESSENCE (PHILOSOPHY) */}
      <section id="essence" className="scroll-section" style={{ minHeight: '100vh', justifyContent: 'center' }}>
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '60px', width: '100%', pointerEvents: 'auto' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <motion.span
              variants={itemVariants}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '1.0rem',
                fontWeight: 300,
                letterSpacing: lang === 'ar' ? '0.1em' : '0.4em',
                color: 'var(--color-gold)',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              {t.essence.tagline}
            </motion.span>
            <motion.h2
              variants={itemVariants}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)',
                fontWeight: 300,
                lineHeight: 1.2,
                marginBottom: '24px',
                textTransform: 'uppercase',
              }}
            >
              {t.essence.title}
            </motion.h2>
            <motion.p
              variants={itemVariants}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(1.05rem, 1.4vw, 1.2rem)',
                fontWeight: 200,
                lineHeight: 1.8,
                color: 'var(--color-text-muted)',
              }}
            >
              {t.essence.desc}
            </motion.p>
          </div>

          <motion.div 
            variants={itemVariants} 
            className="glass-card" 
            style={{ 
              padding: '48px', 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'center',
              borderLeft: lang === 'ar' ? 'none' : '4px solid var(--color-gold)',
              borderRight: lang === 'ar' ? '4px solid var(--color-gold)' : 'none'
            }}
          >
            <Compass size={32} color="#B89E66" style={{ marginBottom: '24px' }} />
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', fontWeight: 400, marginBottom: '16px', letterSpacing: '0.1em' }}>
              {t.essence.cardTitle}
            </h3>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.95rem, 1.3vw, 1.1rem)', fontWeight: 200, lineHeight: 1.7, color: 'var(--color-text-muted)' }}>
              {t.essence.cardDesc}
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 3: THE CRAFT (METRICS/SPECS) */}
      <section id="craft" className="scroll-section" style={{ minHeight: '100vh', justifyContent: 'center' }}>
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          style={{ width: '100%', pointerEvents: 'auto' }}
        >
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <motion.span
              variants={itemVariants}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '1.0rem',
                fontWeight: 300,
                letterSpacing: lang === 'ar' ? '0.1em' : '0.4em',
                color: 'var(--color-gold)',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '16px',
              }}
            >
              {t.craft.tagline}
            </motion.span>
            <motion.h2
              variants={itemVariants}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)',
                fontWeight: 300,
                textTransform: 'uppercase',
              }}
            >
              {t.craft.title}
            </motion.h2>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '30px' 
          }}>
            {t.craft.specs.map((spec, index) => {
              const icon = index === 0 ? <Cpu size={24} color="#B89E66" /> : index === 1 ? <Award size={24} color="#B89E66" /> : <ShieldCheck size={24} color="#B89E66" />;
              return (
                <motion.div
                  key={spec.title}
                  variants={itemVariants}
                  className="glass-card"
                  style={{ padding: '36px', display: 'flex', flexDirection: 'column', gap: '20px' }}
                  whileHover={{ y: -8 }}
                >
                  <div>{icon}</div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', fontWeight: 500, letterSpacing: '0.1em' }}>
                    {spec.title}
                  </h4>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(0.9rem, 1.2vw, 1.05rem)', fontWeight: 200, lineHeight: 1.7, color: 'var(--color-text-muted)' }}>
                    {spec.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* SECTION 4: THE ASCENT (CTA) */}
      <section id="ascent" className="scroll-section" style={{ minHeight: '100vh', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          style={{ maxWidth: '800px', pointerEvents: 'auto' }}
        >
          <motion.span
            variants={itemVariants}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '1.0rem',
              fontWeight: 300,
              letterSpacing: lang === 'ar' ? '0.1em' : '0.4em',
              color: 'var(--color-gold)',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '20px',
            }}
          >
            {t.ascent.tagline}
          </motion.span>
          <motion.h2
            variants={itemVariants}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)',
              fontWeight: 300,
              lineHeight: 1.2,
              marginBottom: '24px',
              textTransform: 'uppercase',
            }}
          >
            {t.ascent.title}
          </motion.h2>
          <motion.p
            variants={itemVariants}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(1.1rem, 1.5vw, 1.25rem)',
              fontWeight: 200,
              lineHeight: 1.8,
              color: 'var(--color-text-muted)',
              marginBottom: '40px',
            }}
          >
            {t.ascent.desc}
          </motion.p>
          <motion.div variants={itemVariants}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="btn-luxury"
              style={{ padding: '18px 48px', fontSize: '1.05rem' }}
              onClick={() => {
                import('canvas-confetti').then((module) => {
                  const confetti = module.default;
                  confetti({
                    particleCount: 80,
                    spread: 60,
                    origin: { y: 0.7 },
                    colors: ['#B89E66', '#ffffff', '#0a0033']
                  });
                });
              }}
            >
              {t.ascent.btn}
            </motion.button>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};
