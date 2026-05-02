import { useInView } from '../hooks/useInView';
import { galleryPhotos } from '../data/content';
import { motion } from 'framer-motion';

function GalleryItem({
  photo,
  index,
}: {
  photo: { src: string; caption: string };
  index: number;
}) {
  const { ref, isInView } = useInView();

  return (
    <motion.div
      ref={ref}
      className="stack-card gallery-item romantic-gallery-item shadow-md"
      initial={{ opacity: 0, y: 35 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: 'easeOut' }}
      whileHover={{ y: -7 }}
    >
      <img src={photo.src} alt={photo.caption} loading="lazy" />
      <div className="gallery-caption">
        <p className="font-dancing text-base">{photo.caption}</p>
      </div>
    </motion.div>
  );
}

export default function PhotoGallery() {
  const { ref, isInView } = useInView();

  return (
    <section id="gallery" className="multi-layer-shell py-24 bg-cream relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute text-soft-pink/10 text-6xl sparkle"
            style={{
              top: `${15 + i * 15}%`,
              left: `${5 + i * 15}%`,
              animationDelay: `${i * 0.4}s`,
            }}
          >
            ✦
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="font-dancing text-rose text-xl mb-2">Captured moments</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-text-dark mb-4">
            Our Photo Gallery
          </h2>
          <div className="section-divider" />
          <p className="font-lato text-text-mid mt-6 max-w-lg mx-auto">
            A collection of beautiful moments — each one a treasure worth keeping forever.
          </p>
        </motion.div>

        <div className="gallery-masonry">
          {galleryPhotos.map((photo, i) => (
            <GalleryItem key={i} photo={photo} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
