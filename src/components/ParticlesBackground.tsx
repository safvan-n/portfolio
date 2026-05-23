import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const ParticlesBackground = () => {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; duration: number }[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles = Array.from({ length: 45 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 20 + 10,
      }));
      setParticles(newParticles);
    };
    
    generateParticles();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Massive soft glowing atmospheric navy/cyan orbs mimicking mockup */}
      <motion.div 
        className="aurora-orb absolute top-[-10%] left-[-5%] w-[45vw] h-[45vw] rounded-full bg-[#0a1e3f]/40 blur-[140px]"
        animate={{
          x: [0, 50, -20, 0],
          y: [0, 30, 60, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div 
        className="aurora-orb absolute bottom-[-15%] right-[-10%] w-[55vw] h-[55vw] rounded-full bg-[#07132a]/50 blur-[150px]"
        animate={{
          x: [0, -30, 20, 0],
          y: [0, -50, -10, 0],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div 
        className="aurora-orb absolute top-[25%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-[#38bdf8]/5 blur-[120px]"
        animate={{
          x: [0, -40, 15, 0],
          y: [0, 40, -30, 0],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* Tiny soft floating stardust particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white/20 shadow-[0_0_8px_rgba(255,255,255,0.2)]"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default ParticlesBackground;
