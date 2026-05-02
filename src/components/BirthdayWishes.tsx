import { useMemo } from 'react';
import { useInView } from '../hooks/useInView';
import { motion } from 'framer-motion';

interface ConfettiPiece {
  id: number;
  left: string;
  width: string;
  height: string;
  color: string;
  duration: string;
  delay: string;
  borderRadius: string;
}

const CONFETTI_COLORS = [
  '#FF6B9D', '#FFAFC5', '#C4ABFF', '#FFD700', '#FF1493',
  '#87CEEB', '#98FB98', '#FFA07A', '#DDA0DD', '#F0E68C',
];

function Confetti() {
  const pieces: ConfettiPiece[] = useMemo(() =>
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 8 + 5}px`,
      height: `${Math.random() * 12 + 6}px`,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      duration: `${Math.random() * 4 + 4}s`,
      delay: `${Math.random() * 6}s`,
      borderRadius: Math.random() > 0.5 ? '50%' : '2px',
    })),
  []);

  return (
    <>
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            width: p.width,
            height: p.height,
            backgroundColor: p.color,
            animationDuration: p.duration,
            animationDelay: p.delay,
            borderRadius: p.borderRadius,
          }}
        />
      ))}
    </>
  );
}

function SparkleStars() {
  return (
    <>
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute text-yellow-300 sparkle pointer-events-none"
          style={{
            top: `${10 + Math.floor(i / 4) * 35}%`,
            left: `${5 + (i % 4) * 25}%`,
            fontSize: `${Math.random() * 16 + 12}px`,
            animationDelay: `${i * 0.25}s`,
          }}
        >
          ✦
        </div>
      ))}
    </>
  );
}

export default function BirthdayWishes() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="birthday"
      className="multi-layer-shell relative py-28 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FFF0F3 0%, #F5F0FF 40%, #FFF0F3 70%, #FFECF0 100%)',
      }}
    >
      <Confetti />
      <SparkleStars />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,107,157,0.08)_0%,transparent_70%)]" />

      <motion.div
        ref={ref}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        initial={{ opacity: 0, y: 28 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
      >
        <div className="mb-4">
          <span className="text-5xl bobble inline-block" style={{ animationDuration: '2s' }}>
            🎂
          </span>
        </div>

        <p className="font-dancing text-rose text-2xl mb-3 fade-in">
          Wishing you the most magical day
        </p>

        <h2
          className="font-playfair text-5xl md:text-7xl font-bold mb-3 shimmer-text"
          style={{ lineHeight: 1.15 }}
        >
          Happy Birthday
        </h2>
        <h2 className="font-playfair text-5xl md:text-7xl font-bold text-deep-rose mb-8 pulse-glow">
          Arthi 🎉
        </h2>

        <div className="section-divider mb-10" />

        <motion.div
          className="stack-card bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl glow-border max-w-3xl mx-auto"
          whileHover={{ y: -6, scale: 1.01 }}
          transition={{ type: 'spring', stiffness: 230, damping: 20 }}
        >
          <p className="font-dancing text-rose text-2xl mb-6">With all my heart...</p>

          <p className="font-playfair text-text-dark text-lg md:text-xl leading-relaxed mb-6 italic">
            "Today the world got a little more beautiful, a little more kind, and a little more full of light — because it is the day you were born."
          </p>

          <p className="font-lato text-text-mid leading-relaxed mb-4">
            Arthi, on this special day, I want you to know how deeply you are loved. You bring so much joy to everyone around you — your warmth, your laughter, your beautiful soul. The world is genuinely a better place because of you.
          </p>

          <p className="font-lato text-text-mid leading-relaxed mb-6">
            May this birthday be the start of your most wonderful year yet — filled with everything that makes you happy, everything you deserve, and so much more. I am so proud of the incredible person you are, and I feel so lucky to be on this journey with you.
          </p>

          <p className="font-dancing text-rose text-xl">
            Happy Birthday, my love. Here's to you. 🥂❤️
          </p>
        </motion.div>

        <div className="mt-12 flex justify-center gap-6">
          {['🌸', '🎈', '💖', '🌟', '🎊', '💐', '🥳'].map((emoji, i) => (
            <span
              key={i}
              className="text-3xl bobble"
              style={{ animationDelay: `${i * 0.2}s`, animationDuration: `${2 + i * 0.1}s` }}
            >
              {emoji}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
