import FloatingHearts from './FloatingHearts';
import { motion } from 'framer-motion';

const HERO_IMAGE = '/arthi.romantic-bg.png';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-no-repeat bg-[center_45%] md:bg-[center_40%] lg:bg-center"
        style={{
          backgroundImage: `url(${HERO_IMAGE})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/65" />
      <div className="absolute inset-0 bg-gradient-to-t from-deep-rose/20 to-transparent" />

      <FloatingHearts count={22} />

      <motion.div
        className="relative z-20 text-center px-6 max-w-3xl mx-auto"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.18, delayChildren: 0.2 } },
        }}
      >
        <motion.p
          className="font-dancing text-soft-pink text-2xl md:text-3xl mb-4"
          variants={{
            hidden: { opacity: 0, y: 26 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
          }}
        >
          A gift made just for you
        </motion.p>

        <motion.h1
          className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 pulse-glow leading-tight"
          variants={{
            hidden: { opacity: 0, y: 36 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: 'easeOut' } },
          }}
        >
          For My Love<br />
          <span className="text-soft-pink italic">Arthi</span>
          <span className="text-rose"> ❤️</span>
        </motion.h1>

        <motion.p
          className="font-lato text-white/85 text-lg md:text-xl mb-10 tracking-wide"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
          }}
        >
          Every moment with you is something I never want to forget
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          variants={{
            hidden: { opacity: 0, y: 18 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
          }}
        >
          <motion.a
            href="#story"
            className="inline-block bg-rose hover:bg-deep-rose text-white font-lato font-semibold px-10 py-4 rounded-full text-base tracking-wider transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-rose/40"
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Start Our Journey
          </motion.a>
          <motion.a
            href="#birthday"
            className="inline-block bg-white/15 backdrop-blur-sm border border-white/40 text-white font-lato font-semibold px-10 py-4 rounded-full text-base tracking-wider transition-all duration-300 hover:bg-white/25 hover:scale-105"
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Birthday Surprise 🎉
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/60"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </section>
  );
}
