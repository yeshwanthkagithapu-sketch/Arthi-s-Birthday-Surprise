import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-text-dark text-white py-12 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-text-dark to-[#2a0d25]" />

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="float-heart absolute bottom-0 text-soft-pink/10"
            style={{
              left: `${15 + i * 18}%`,
              fontSize: `${18 + i * 4}px`,
              animationDuration: `${10 + i * 2}s`,
              animationDelay: `${i * 1.5}s`,
            }}
          >
            ♥
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <div className="heartbeat inline-block text-4xl mb-4">
          <Heart className="w-10 h-10 fill-rose text-rose" />
        </div>

        <h3 className="font-dancing text-3xl text-soft-pink mb-2">Arthi &amp; Me</h3>
        <p className="font-lato text-white/60 text-sm mb-6 tracking-wide">
          A digital love story, crafted with every beat of my heart.
        </p>

        <div className="flex justify-center gap-6 mb-8">
          {['#story', '#gallery', '#birthday', '#notes', '#letter'].map((href) => (
            <a
              key={href}
              href={href}
              className="text-white/40 hover:text-rose text-xs font-lato tracking-wider transition-colors duration-200 capitalize"
            >
              {href.replace('#', '')}
            </a>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6">
          <p className="font-lato text-white/40 text-xs">
            Made with{' '}
            <Heart className="w-3 h-3 inline fill-rose text-rose mx-0.5" />
            {' '}especially for you, Arthi.
          </p>
          <p className="font-dancing text-soft-pink/60 text-lg mt-2">
            Forever yours ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
