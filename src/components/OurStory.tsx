import { useInView } from '../hooks/useInView';
import { storyMilestones } from '../data/content';
import { motion } from 'framer-motion';

function Milestone({
  milestone,
  index,
}: {
  milestone: (typeof storyMilestones)[0];
  index: number;
}) {
  const { ref, isInView } = useInView();
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className={`flex items-center gap-4 md:gap-8 ${isEven ? 'flex-row' : 'flex-row-reverse'} max-w-4xl mx-auto`}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: 'easeOut' }}
    >
      <div
        className={`hidden md:flex flex-col items-center ${isEven ? 'items-end' : 'items-start'} w-1/2 gap-3`}
      >
        <span className="font-dancing text-rose text-lg">{milestone.date}</span>
        <h3 className="font-playfair text-3xl font-bold text-rose mb-1 capitalize leading-tight">
          {milestone.title}
        </h3>
        {milestone.actualDate && (
          <div className="bg-rose/10 px-4 py-1 rounded-full my-1">
            <span className="font-lato text-rose text-[0.8rem] font-bold tracking-wider uppercase">
              {milestone.actualDate}
            </span>
          </div>
        )}
        <p className="font-lato text-text-mid leading-relaxed text-sm max-w-xs text-center md:text-right">
          {isEven ? milestone.description : ''}
        </p>
        <p className="font-lato text-text-mid leading-relaxed text-sm max-w-xs text-center md:text-left">
          {!isEven ? milestone.description : ''}
        </p>
      </div>

      <div className="relative flex flex-col items-center">
        <div className="timeline-dot" />
      </div>

      <div className="w-full md:w-1/2">
        <motion.div
          className="stack-card group relative overflow-hidden rounded-2xl shadow-lg card-hover bg-white"
          whileHover={{ y: -8, rotate: isEven ? -0.3 : 0.3 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        >
          <div className="overflow-hidden bg-white/50 flex justify-center items-center w-full">
            <motion.img
              src={milestone.image}
              alt={milestone.alt}
              className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105"
              whileHover={{ scale: 1.05 }}
            />
          </div>
          <div className="md:hidden p-5 bg-white">
            <span className="font-dancing text-soft-pink text-lg block mb-1">
              {milestone.date}
            </span>
            <h3 className="font-playfair text-2xl font-bold text-rose mb-3 capitalize leading-snug">
              {milestone.title}
            </h3>
            {milestone.actualDate && (
              <div className="mb-4 inline-block bg-rose/10 px-3 py-1 rounded-full">
                <span className="font-lato text-rose text-[0.75rem] font-bold tracking-wider uppercase">
                  {milestone.actualDate}
                </span>
              </div>
            )}
            <p className="font-lato text-text-mid text-sm leading-relaxed">
              {milestone.description}
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function OurStory() {
  const { ref, isInView } = useInView();

  return (
    <section id="story" className="multi-layer-shell py-24 bg-blush relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-soft-pink to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-soft-pink to-transparent" />

      <div className="absolute top-10 left-10 text-soft-pink/20 text-8xl font-dancing pointer-events-none">
        love
      </div>
      <div className="absolute bottom-10 right-10 text-lavender/30 text-8xl font-dancing pointer-events-none">
        us
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="font-dancing text-rose text-xl mb-2">A love story</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-text-dark mb-4">
            Our Memories Together
          </h2>
          <div className="section-divider" />
          <p className="font-lato text-text-mid mt-6 max-w-lg mx-auto">
            Every great love story has beautiful chapters. Here are some of ours.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 timeline-line" />

          <div className="flex flex-col gap-16">
            {storyMilestones.map((m, i) => (
              <Milestone key={i} milestone={m} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
