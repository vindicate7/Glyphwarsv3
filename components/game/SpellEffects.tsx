import { motion } from 'motion/react';

interface SpellEffectProps {
  type: string;
  onComplete?: () => void;
  target: 'caster' | 'enemy';
}

export function SpellEffect({ type, onComplete, target }: SpellEffectProps) {
  const isCaster = target === 'caster';

  const renderEffect = () => {
    switch (type) {
      case 'circle':
        return (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Orbital rings */}
            <motion.div
              className="absolute w-32 h-32 border-4 border-neutral-400 rounded-full"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.5, opacity: [0, 1, 0] }}
              transition={{ duration: 0.8 }}
              onAnimationComplete={onComplete}
            />
            <motion.div
              className="absolute w-32 h-32 border-4 border-neutral-500 rounded-full"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.8, opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, delay: 0.1 }}
            />
            {/* Healing particles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-neutral-300 rounded-full"
                initial={{ 
                  x: Math.cos(i * 60 * Math.PI / 180) * 20,
                  y: Math.sin(i * 60 * Math.PI / 180) * 20,
                  opacity: 0
                }}
                animate={{ 
                  x: 0,
                  y: 0,
                  opacity: [0, 1, 0]
                }}
                transition={{ duration: 0.6, delay: 0.2 }}
              />
            ))}
          </div>
        );

      case 'triangle':
        return (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Pierce strike */}
            <motion.div
              className="absolute w-1 h-32 bg-neutral-200"
              style={{ 
                boxShadow: '0 0 10px rgba(255,255,255,0.5)',
                transformOrigin: 'center'
              }}
              initial={{ scaleY: 0, rotate: isCaster ? -45 : 45 }}
              animate={{ 
                scaleY: [0, 1.5, 0],
                x: isCaster ? 60 : -60
              }}
              transition={{ duration: 0.4 }}
              onAnimationComplete={onComplete}
            />
            {/* Impact burst */}
            <motion.div
              className="absolute"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-8 h-1 bg-neutral-400"
                  style={{ 
                    left: isCaster ? 60 : -60,
                    rotate: i * 45
                  }}
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.5, 0] }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                />
              ))}
            </motion.div>
          </div>
        );

      case 'square':
        return (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Stone wall forming */}
            <motion.div
              className="absolute w-24 h-24 border-8 border-neutral-500"
              initial={{ scale: 0, rotate: 0 }}
              animate={{ 
                scale: [0, 1.2, 1],
                rotate: [0, 10, 0]
              }}
              transition={{ duration: 0.5 }}
              onAnimationComplete={onComplete}
            />
            {/* Reflecting particles */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 bg-neutral-600"
                initial={{ 
                  x: isCaster ? -40 : 40,
                  y: (i - 1.5) * 20,
                  scale: 0
                }}
                animate={{ 
                  x: isCaster ? 40 : -40,
                  scale: [0, 1, 0]
                }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.05 }}
              />
            ))}
          </div>
        );

      case 'pentagon':
        return (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Harmonic pulse wave */}
            <motion.div
              className="absolute w-32 h-32"
              style={{
                background: 'radial-gradient(circle, rgba(163,163,163,0.4) 0%, transparent 70%)',
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: [0, 2, 1],
                opacity: [0, 0.8, 0]
              }}
              transition={{ duration: 0.8 }}
              onAnimationComplete={onComplete}
            />
            {/* Balanced orbs */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 bg-neutral-400 rounded-full"
                initial={{ 
                  x: Math.cos(i * 72 * Math.PI / 180) * 50,
                  y: Math.sin(i * 72 * Math.PI / 180) * 50,
                  scale: 0
                }}
                animate={{ 
                  scale: [0, 1.5, 1],
                  opacity: [0, 1, 0.5, 0]
                }}
                transition={{ duration: 0.8, delay: i * 0.05 }}
              />
            ))}
          </div>
        );

      case 'star':
        return (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Supernova explosion */}
            <motion.div
              className="absolute w-40 h-40 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(229,229,229,0.8) 0%, rgba(163,163,163,0.3) 50%, transparent 70%)',
              }}
              initial={{ scale: 0 }}
              animate={{ 
                scale: [0, 1.5, 2],
                opacity: [1, 0.5, 0]
              }}
              transition={{ duration: 0.6 }}
              onAnimationComplete={onComplete}
            />
            {/* Star burst rays */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-16 bg-neutral-300"
                style={{ 
                  transformOrigin: 'center',
                  rotate: i * 45,
                  boxShadow: '0 0 8px rgba(255,255,255,0.6)'
                }}
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ 
                  scaleY: [0, 1.5, 0],
                  opacity: [0, 1, 0]
                }}
                transition={{ duration: 0.5, delay: i * 0.02 }}
              />
            ))}
          </div>
        );

      case 'hexagon':
        return (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Honeycomb pattern */}
            <motion.div
              className="absolute"
              initial={{ scale: 0, rotate: 0 }}
              animate={{ 
                scale: [0, 1.2, 1],
                rotate: [0, 30, 0]
              }}
              transition={{ duration: 0.7 }}
              onAnimationComplete={onComplete}
            >
              {[...Array(7)].map((_, i) => {
                const angle = i === 0 ? 0 : ((i - 1) * 60 * Math.PI / 180);
                const radius = i === 0 ? 0 : 25;
                return (
                  <motion.div
                    key={i}
                    className="absolute w-10 h-10 border-4 border-neutral-400"
                    style={{
                      clipPath: 'polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)',
                      left: Math.cos(angle) * radius,
                      top: Math.sin(angle) * radius,
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: [0, 1, 0.5], scale: [0, 1, 1] }}
                    transition={{ duration: 0.6, delay: i * 0.05 }}
                  />
                );
              })}
            </motion.div>
            {/* Healing sparkles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={`sparkle-${i}`}
                className="absolute w-1.5 h-1.5 bg-neutral-200 rounded-full"
                style={{
                  left: Math.random() * 80 - 40,
                  top: Math.random() * 80 - 40,
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ 
                  opacity: [0, 1, 0],
                  y: [20, -20]
                }}
                transition={{ duration: 1, delay: Math.random() * 0.5 }}
              />
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return renderEffect();
}
