import { useEffect, useState, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import PhotoGallery from './components/PhotoGallery';
import BirthdayWishes from './components/BirthdayWishes';
import LoveNotes from './components/LoveNotes';
import LoveLetter from './components/LoveLetter';
import Footer from './components/Footer';
import SecretAccess from './components/SecretAccess';

export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState(false);

  useEffect(() => {
    // Clean up old storage so it always asks for password again
    localStorage.removeItem('site_unlocked');
    sessionStorage.removeItem('site_unlocked');
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;

    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isUnlocked]);

  const handleUnlock = () => {
    setIsUnlocked(true);
  };

  if (!isUnlocked) {
    return <SecretAccess onSuccess={handleUnlock} />;
  }

  const parallaxStyle = {
    '--parallax-slow': `${scrollY * 0.08}px`,
    '--parallax-mid': `${scrollY * 0.16}px`,
    '--parallax-fast': `${scrollY * 0.24}px`,
  } as CSSProperties;

  return (
    <div className="min-h-screen layered-page" style={parallaxStyle}>
      <div className="layered-page__bg layered-page__bg--one" aria-hidden="true" />
      <div className="layered-page__bg layered-page__bg--two" aria-hidden="true" />
      <div className="layered-page__bg layered-page__bg--three" aria-hidden="true" />
      <Navigation />
      <main className="relative z-10">
        <Hero />
        <motion.div
          className="layered-section layered-section--rose"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <OurStory />
        </motion.div>
        <motion.div
          className="layered-section layered-section--lavender"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <PhotoGallery />
        </motion.div>
        <motion.div
          className="layered-section layered-section--cream"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <BirthdayWishes />
        </motion.div>
        <motion.div
          className="layered-section layered-section--rose"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <LoveNotes />
        </motion.div>
        <motion.div
          className="layered-section layered-section--lavender"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <LoveLetter />
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
