import { useInView } from '../hooks/useInView';
import { loveNotes } from '../data/content';
import { motion } from 'framer-motion';

const NOTE_STYLES = [
  { bg: 'bg-white', border: 'border-soft-pink', shadow: 'shadow-soft-pink/30', delay: '0s', rotateCls: '-rotate-1', animDur: '3s' },
  { bg: 'bg-blush', border: 'border-rose/30', shadow: 'shadow-rose/30', delay: '0.3s', rotateCls: 'rotate-1', animDur: '3.5s' },
  { bg: 'bg-lavender-mist', border: 'border-lavender/40', shadow: 'shadow-lavender/40', delay: '0.6s', rotateCls: '-rotate-2', animDur: '4s' },
  { bg: 'bg-white', border: 'border-soft-pink', shadow: 'shadow-soft-pink/30', delay: '0.2s', rotateCls: 'rotate-2', animDur: '3.2s' },
  { bg: 'bg-blush', border: 'border-rose/30', shadow: 'shadow-rose/30', delay: '0.5s', rotateCls: '-rotate-1', animDur: '2.8s' },
  { bg: 'bg-lavender-mist', border: 'border-lavender/40', shadow: 'shadow-lavender/40', delay: '0.4s', rotateCls: 'rotate-1', animDur: '3.8s' },
  { bg: 'bg-white', border: 'border-soft-pink', shadow: 'shadow-soft-pink/30', delay: '0.1s', rotateCls: 'rotate-2', animDur: '4.2s' },
  { bg: 'bg-blush', border: 'border-rose/30', shadow: 'shadow-rose/30', delay: '0.7s', rotateCls: '-rotate-2', animDur: '3s' },
  { bg: 'bg-lavender-mist', border: 'border-lavender/40', shadow: 'shadow-lavender/40', delay: '0.3s', rotateCls: 'rotate-1', animDur: '3.6s' },
];

function NoteCard({
  note,
  index,
}: {
  note: { message: string; icon: string };
  index: number;
}) {
  const { ref, isInView } = useInView();
  const style = NOTE_STYLES[index % NOTE_STYLES.length];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.95 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="h-full"
    >
      <motion.div
        className={`stack-card float-note h-full flex flex-col justify-between ${style.bg} border ${style.border} ${style.rotateCls} rounded-2xl p-7 shadow-xl ${style.shadow} hover:shadow-2xl transition-all duration-300 card-hover cursor-default relative overflow-hidden`}
        style={{ animationDelay: style.delay, animationDuration: style.animDur }}
        whileHover={{ y: -8, scale: 1.03, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {/* Subtle background decorations */}
        <div className="absolute -top-6 -right-6 text-rose/10 text-9xl font-serif leading-none select-none pointer-events-none">"</div>
        <div className="absolute -bottom-10 -left-6 text-lavender/20 text-9xl font-serif leading-none select-none rotate-180 pointer-events-none">"</div>

        <div className="relative z-10 flex-grow flex flex-col justify-center">
          <div className="text-4xl mb-4 text-center filter drop-shadow-md">{note.icon}</div>
          <p className="font-playfair text-text-dark text-center italic leading-relaxed text-[1.1rem] whitespace-pre-line font-medium tracking-wide">
            {note.message}
          </p>
        </div>
        
        <div className="mt-6 flex justify-center gap-2 relative z-10">
          {[...Array(3)].map((_, i) => (
            <motion.span 
              key={i} 
              className="text-rose text-sm drop-shadow-sm"
              animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            >
              ♥
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function LoveNotes() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="notes"
      className="multi-layer-shell py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FFFBF7 0%, #FFF0F3 50%, #FFFBF7 100%)' }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-soft-pink to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-soft-pink to-transparent" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-rose/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="font-dancing text-rose text-xl mb-2">From my heart to yours</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-text-dark mb-4">
            Love Notes for You
          </h2>
          <div className="section-divider" />
          <p className="font-lato text-text-mid mt-6 max-w-lg mx-auto">
            Little pieces of my heart, written down so you always know how I feel.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loveNotes.map((note, i) => (
            <NoteCard key={i} note={note} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
