import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const navLinks = [
  { href: '#story',    label: 'Our Beautiful Memories' },
  { href: '#gallery',  label: 'Gallery' },
  { href: '#birthday', label: 'Birthday' },
  { href: '#notes',    label: 'Love Notes' },
  { href: '#letter',   label: 'Surprise' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div id="scroll-progress" style={{ width: `${progress}%` }} />

      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        }`}
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.a
            href="#hero"
            className="flex items-center gap-2 font-dancing text-xl text-deep-rose"
            whileHover={{ scale: 1.04 }}
          >
            <Heart className="w-5 h-5 fill-rose text-rose heartbeat" />
            <span>Arthi &amp; Me</span>
          </motion.a>

          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <motion.a
                  href={href}
                  className="text-sm font-lato tracking-wide text-text-mid hover:text-rose transition-colors duration-200"
                  whileHover={{ y: -2 }}
                >
                  {label}
                </motion.a>
              </li>
            ))}
          </ul>

          <button
            className="md:hidden text-deep-rose"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1">
              <span
                className={`block w-6 h-0.5 bg-deep-rose transition-all duration-300 ${open ? 'rotate-45 translate-y-1.5' : ''}`}
              />
              <span
                className={`block w-6 h-0.5 bg-deep-rose transition-all duration-300 ${open ? 'opacity-0' : ''}`}
              />
              <span
                className={`block w-6 h-0.5 bg-deep-rose transition-all duration-300 ${open ? '-rotate-45 -translate-y-1.5' : ''}`}
              />
            </div>
          </button>
        </div>

        <AnimatePresence>
        {open && (
          <motion.div
            className="md:hidden bg-white/95 backdrop-blur-md border-t border-soft-pink/30 px-6 py-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
          >
            <ul className="flex flex-col gap-4">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <motion.a
                    href={href}
                    className="block text-text-mid font-lato hover:text-rose transition-colors"
                    onClick={() => setOpen(false)}
                    whileHover={{ x: 3 }}
                  >
                    {label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
