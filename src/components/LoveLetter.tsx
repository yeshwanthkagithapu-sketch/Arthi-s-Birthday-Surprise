import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { AnimatePresence, motion } from 'framer-motion';

const LETTER_BG_IMAGE = '/letter-bg-romantic.png';

const LETTER_PARAGRAPHS = [
  "My dearest Arthi,",
  "Happy Birthday my dear💝. Cheers to 21 nanna ....",
  "It's the day may 8 th that my princess born day.... Happy Birthday to you my princess 💖.....",
  "This message purely only for my princess: Malli malli okatay sodi cheptha 😂 I still remember the day dec 20 th na life motham change ina day .... A oka roju lo ney change avvaledu le 😅 ... A roju nundi slowly i changed my self for my jabbali amma 🥰 na life ne motham change cheydaneke ochena dhevatha nv 🩷 actually ne bday Enduku antha estam antya nv na kosam puttav kabatti eh I am so excited for that day not even for my bday tooo nanna 🥹.....",
  "It doesn't a matter naku reapu anna roju enti ah ane Eroju ke na tho unav ade chalu naku ninnu happy ga chusukodam eh na pani 😚 .... I knew shocking ga chudaka while reading apudu Apudu eh ninnu happy ga chusukunta yepudu badha pedthu unta .... Guess why Enduku ala chestha ane .... Ninnu daily happy ga unchethay dhani value theledu kada so nv happyness ne baga feel avvali antya Ela ney better kada ane 😂....",
  "Hahaha 🤣 ... Jokes a part ... Ninnu badha petta I do really sorry for that .... And yepudu chepay laga eh epudu chepthuna ... I always tries to keep you happy and safe my dear cutie 💕....",
  "I am the person who always think about your safety and happiness 😊 ..... I luv you my princess 💖......",
  "And bondam guess what ..... E 21 st bday ke Neku spcl gift enti anukuntunav ..... Ninnu yepudu ke baga ardam chesukodam eh nanna 🥹... From the first nundi nenu ade Neku evvlekapothuna ........and na medha trust inka baga build chesukunta... Don't worry eve ane nijim ga ney chestha 😅...",
  "I am so happy that atleast ne 21 st bday kuda Nenu wish chesthuna .... I hope manam elaney prathi year jarupukovli ane korukuntuna ... I still remember that oka okapudu na tho mthadaytapudu ah excitement.... Na tho undali anna intention makes me much more happy moments in my life ...",
  "As I promised you last year chesana promise lo I hope chala varaku chesa and last year ne bday yedava kunda celebrate chesukunav ninnu yepudu baga chuskokapoena atleast a oka roju ina badha padakunda unav ade eh chalu naku...",
  "Thank you for being in my life nanna ... Na life lo the best moment ane ne tho e 2025 lo kalsi enjoy chesa ... Na life lo first time oka ammai ke call chesi thana kosam yedavadam ..",
  "And I do still remember the date 11 dec 2025 our trip to Araku ... A trip kuda Ne kosam eh Neku dedicate chedam ane eh nv nakosam chala change iyav chala chesthunav .... Ne principals ane pakkana pedthunav ... Naku beach antya estam ane chepi prathi sari even afternoon yenda lo kuda beach ke osthav... Alatede ne kosam Neku hill stations estam ane thelesaka yedo naku intha chesa ne happyness kosam .... ☺️",
  "I am really blessed that Neku na side nundi oka Apudu ochay antha pressure lekunda kuncham na tho happy ga free ga move avuthunav .... Mundu nundi eh nanu ardam chesukuntu ane sacrifice chesthu life ne lead chesthunav na tho na kosam .... Na kosam Araku ochav risk chesi mari 🥹 promise ga chepthuna your not only memory of my entire life ... You are my last 7 sec tooo .... Pakka ga Andhulo 6 sec nv eh untav .... 🥰",
  "Na life yevaru evvelni ane memories esthuna cutie ke chepthuna ede 🥹:",
  "• Hold my hand untill my last breath",
  "• Godava padu life antha godava padu antya kani nanu odelayka",
  "• Yepudu ina sare yevaru una lekapoena neku nenu una ane ithay marchepoku nanna ....",
  "• The reason for God gave me 2 eyes one is for watching World  and another is for to watch over my princess 💖",
  "• Yenthake ane aapanu na pranamni ... Em dhanachanu na hrudayamni ... ne tho chepani",
  "Puttena yenni years ina sare nenu life chuesndi nv na life lo ke ochenapudu nundi eh",
  "So finally what I say is ... Happy Birthday my dear cutie 💝 I love you my princess 💖",
  "Forever and always,",
  "Yours ❤️",
];

export default function LoveLetter() {
  const { ref, isInView } = useInView();
  const [revealed, setRevealed] = useState(false);

  return (
    <section
      id="letter"
      className="multi-layer-shell py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #F5F0FF 0%, #FFF0F3 50%, #F5F0FF 100%)',
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lavender to-transparent" />

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute float-heart text-soft-pink/15"
            style={{
              left: `${10 + i * 12}%`,
              bottom: 0,
              fontSize: `${20 + i * 4}px`,
              animationDuration: `${8 + i * 1.5}s`,
              animationDelay: `${i * 1.2}s`,
            }}
          >
            ♥
          </div>
        ))}
      </div>

      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          ref={ref}
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="font-dancing text-rose text-xl mb-2">A special surprise</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-text-dark mb-4">
            A Letter For You
          </h2>
          <div className="section-divider" />
          <p className="font-lato text-text-mid mt-6">
            Something I wrote from the deepest part of my heart.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div
              key="closed"
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
            >
              <motion.div
                className="stack-card inline-flex flex-col items-center gap-4 bg-white/80 backdrop-blur-sm border border-soft-pink/50 rounded-3xl p-10 shadow-xl glow-border max-w-sm mx-auto card-hover"
                onClick={() => setRevealed(true)}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="text-6xl heartbeat">💌</div>
                <p className="font-dancing text-rose text-2xl">Open Your Letter</p>
                <p className="font-lato text-text-mid text-sm">Click to reveal a message written just for you</p>
                <button className="mt-2 bg-rose text-white font-lato font-semibold px-8 py-3 rounded-full hover:bg-deep-rose transition-all duration-300 hover:scale-105 shadow-md">
                  Open ❤️
                </button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="open"
              className="stack-card rounded-3xl shadow-2xl glow-border overflow-hidden border border-white/30"
              style={{
                backgroundColor: '#1a0b19',
                backgroundImage: `linear-gradient(to bottom, rgba(26, 11, 25, 0.2) 0%, rgba(26, 11, 25, 0.75) 20%, rgba(26, 11, 25, 0.98) 40%, #1a0b19 100%), url(${LETTER_BG_IMAGE})`,
                backgroundSize: '100% auto',
                backgroundPosition: 'top center',
                backgroundRepeat: 'no-repeat',
              }}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              <div
                className="h-3"
                style={{ background: 'linear-gradient(90deg, var(--rose), var(--lavender), var(--rose))' }}
              />

              <div className="p-8 md:p-14">
                <div className="text-center mb-8">
                  <span className="text-4xl">💌</span>
                </div>

                <div className="space-y-5">
                  {LETTER_PARAGRAPHS.map((para, i) => (
                    <p
                      key={i}
                      className={`letter-line font-lato leading-relaxed ${i === 0
                        ? 'font-playfair text-xl text-soft-pink font-semibold'
                        : i >= LETTER_PARAGRAPHS.length - 2
                          ? 'font-dancing text-soft-pink text-xl'
                          : 'text-white/95 text-base md:text-lg'
                        }`}
                      style={{ animationDelay: `${i * 0.15}s` }}
                    >
                      {para}
                    </p>
                  ))}
                </div>

                <div className="mt-10 pt-8 border-t border-soft-pink/50 text-center">
                  <div className="flex justify-center gap-3 text-2xl">
                    {['💕', '🌸', '💕', '🌸', '💕'].map((e, i) => (
                      <span
                        key={i}
                        className="sparkle"
                        style={{ animationDelay: `${i * 0.3}s` }}
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
