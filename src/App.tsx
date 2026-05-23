import { useState, useRef } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import CustomCursor from './components/CustomCursor';
import ParticlesBackground from './components/ParticlesBackground';
import LoadingScreen from './components/LoadingScreen';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Services from './components/Services';
import Contact from './components/Contact';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const toggleAudio = () => {
    if (!audioContextRef.current) {
      // Initialize Audio Context on user click
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      audioContextRef.current = new AudioContextClass();
      
      // Create a super pleasant ambient synth pad
      const osc = audioContextRef.current.createOscillator();
      const gain = audioContextRef.current.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(110, audioContextRef.current.currentTime); // Low pleasant A2 tone
      
      // Add a lowpass filter to make it warmer and sci-fi
      const filter = audioContextRef.current.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(300, audioContextRef.current.currentTime);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioContextRef.current.destination);
      
      gain.gain.setValueAtTime(0, audioContextRef.current.currentTime);
      osc.start();
      
      oscillatorRef.current = osc;
      gainNodeRef.current = gain;
    }

    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }

    if (isMuted) {
      // Fade in
      gainNodeRef.current?.gain.exponentialRampToValueAtTime(0.08, audioContextRef.current.currentTime + 1.5);
      setIsMuted(false);
    } else {
      // Fade out
      gainNodeRef.current?.gain.exponentialRampToValueAtTime(0.0001, audioContextRef.current.currentTime + 0.5);
      setIsMuted(true);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="relative min-h-screen bg-[#020713] text-[#f8fafc] selection:bg-sky-500/30">
          <div className="noise-bg"></div>
          <CustomCursor />
          <ParticlesBackground />
          
          {/* Top progress bar */}
          <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0284c7] via-[#38bdf8] to-white origin-left z-50 shadow-[0_0_10px_rgba(56,189,248,0.5)]"
            style={{ scaleX }}
          />

          <nav className="fixed top-0 w-full z-40 glass border-b-0 py-4 px-6 md:px-12 flex justify-between items-center transition-all duration-300">
            {/* Custom Mockup Stylized Name Logo */}
            <div className="flex items-center gap-3 select-none cursor-pointer">
              <span className="text-lg font-black font-display tracking-widest text-white uppercase hover:text-[#38bdf8] transition-colors duration-300">
                SAFWAN
              </span>
            </div>

            <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
              <a href="#about" className="hover:text-[#38bdf8] hover:text-glow transition-all duration-300">About</a>
              <a href="#projects" className="hover:text-[#38bdf8] hover:text-glow transition-all duration-300">Projects</a>
              <a href="#experience" className="hover:text-[#38bdf8] hover:text-glow transition-all duration-300">Experience</a>
              <a href="#services" className="hover:text-[#38bdf8] hover:text-glow transition-all duration-300">Services</a>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Optional background music toggle */}
              <button 
                onClick={toggleAudio}
                className="w-10 h-10 rounded-full glass-card hover:box-glow border border-white/5 flex items-center justify-center text-slate-300 hover:text-white transition-all duration-300"
                title="Toggle Ambient Sound"
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} className="text-[#38bdf8] animate-pulse text-glow" />}
              </button>

              <a href="#contact" className="px-5 py-2 rounded-full glass-card hover:box-glow border border-white/5 text-white text-sm font-medium hover:border-[#38bdf8]/50 transition-all duration-300">
                Let's Talk
              </a>
            </div>
          </nav>

          <main className="relative z-10 flex flex-col items-center">
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Services />
            <Contact />
          </main>
          
          <footer className="relative z-10 glass border-t border-white/5 py-8 text-center text-slate-400 text-sm">
            <p>© {new Date().getFullYear()} Safwan. All rights reserved.</p>
            <p className="mt-2 text-xs opacity-50">Designed with premium anti-gravity styling & modern web technology.</p>
          </footer>
        </div>
      )}
    </>
  );
}

export default App;
