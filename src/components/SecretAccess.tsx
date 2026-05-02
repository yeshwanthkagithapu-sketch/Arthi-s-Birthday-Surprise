import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Lock, KeyRound } from 'lucide-react';

interface SecretAccessProps {
  onSuccess: () => void;
}

const FloatingHeart = ({ delay, duration, size, left }: { delay: number, duration: number, size: number, left: string }) => (
  <motion.div
    className="absolute text-pink-400/50 pointer-events-none"
    initial={{ y: '100vh', x: 0, opacity: 0, rotate: 0 }}
    animate={{ 
      y: '-20vh', 
      x: Math.sin(delay) * 50,
      opacity: [0, 1, 0],
      rotate: 360
    }}
    transition={{ 
      duration: duration, 
      repeat: Infinity, 
      delay: delay,
      ease: 'linear'
    }}
    style={{ left, width: size, height: size }}
  >
    <Heart fill="currentColor" size={size} />
  </motion.div>
);

export default function SecretAccess({ onSuccess }: SecretAccessProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [hearts, setHearts] = useState<{id: number, left: string, delay: number, duration: number, size: number}[]>([]);

  useEffect(() => {
    // Generate hearts on client side to avoid hydration mismatch if SSR
    setHearts(Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 10,
      duration: 15 + Math.random() * 10,
      size: 20 + Math.random() * 30
    })));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === import.meta.env.VITE_SECRET_CODE) {
      onSuccess();
    } else {
      setError('Incorrect code, my love. Please try again. 💔');
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-pink-400 to-pink-600 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Decorative background circles */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
      <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDelay: '4s' }}></div>
      
      {/* Floating Background Hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {hearts.map(heart => (
          <FloatingHeart key={heart.id} {...heart} />
        ))}
      </div>
      
      <motion.div 
        className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="bg-white/30 backdrop-blur-2xl rounded-[2.5rem] p-8 sm:p-12 shadow-[0_8px_32px_rgba(236,72,153,0.5)] border border-white/40 text-center relative overflow-hidden">
          
          <motion.div
            animate={{ 
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-24 h-24 mx-auto bg-gradient-to-tr from-pink-500 to-pink-300 rounded-full flex items-center justify-center shadow-lg shadow-pink-400/40 mb-8 relative"
          >
            <AnimatePresence mode="wait">
              {!isHovered ? (
                <motion.div
                  key="lock"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  className="absolute"
                >
                  <Lock className="text-white w-10 h-10" strokeWidth={2.5} />
                </motion.div>
              ) : (
                <motion.div
                  key="heart"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  className="absolute"
                >
                  <Heart className="text-white w-10 h-10" fill="currentColor" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <h2 className="text-5xl font-serif text-pink-900 mb-4 drop-shadow-sm font-bold">For My Love</h2>
          <p className="text-pink-800 mb-8 text-lg font-bold italic flex items-center justify-center gap-2">
            <span>Enter the secret code to our memories</span>
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-pink-400 group-focus-within:text-pink-500 transition-colors">
                <KeyRound size={22} />
              </div>
              <input
                type="password"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter our secret code..."
                className="w-full pl-14 pr-5 py-4 rounded-2xl border-2 border-pink-300 focus:border-pink-500 focus:ring-4 focus:ring-pink-500/30 outline-none transition-all bg-white/90 text-center text-xl tracking-widest font-bold text-pink-900 shadow-inner placeholder:text-pink-400 placeholder:font-normal placeholder:tracking-normal"
                autoFocus
              />
            </div>
            
            <div className="h-6">
              <AnimatePresence>
                {error && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-red-500 text-sm font-medium"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            
            <motion.button
              type="submit"
              onHoverStart={() => setIsHovered(true)}
              onHoverEnd={() => setIsHovered(false)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-5 px-6 bg-gradient-to-r from-pink-500 via-pink-600 to-pink-500 bg-[length:200%_auto] hover:bg-right text-white rounded-2xl font-bold text-2xl shadow-[0_4px_20px_0_rgba(236,72,153,0.6)] hover:shadow-[0_8px_25px_rgba(236,72,153,0.5)] border border-pink-400/50 transition-all flex items-center justify-center gap-3 group"
            >
              <span className="tracking-wide uppercase">Enter</span>
              <Heart size={24} className="group-hover:animate-ping drop-shadow-md" fill="currentColor" />
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
