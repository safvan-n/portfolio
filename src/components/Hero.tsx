import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section 
      id="home" 
      className="relative w-full min-h-screen flex flex-col justify-center bg-gradient-to-b from-[#020713] via-[#051126] to-[#01030a] overflow-hidden py-20 px-6 md:px-16"
    >
      {/* Background cyan radial glow on the right matching mockup */}
      <div className="absolute right-0 top-1/4 w-[45vw] h-[45vw] rounded-full bg-[#38bdf8]/8 blur-[120px] pointer-events-none" />
      <div className="absolute left-[10%] bottom-10 w-[30vw] h-[30vw] rounded-full bg-[#3b82f6]/5 blur-[120px] pointer-events-none" />

      {/* Futuristic Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:5rem_5rem] pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
        
        {/* Left Side: Custom Red Burgundy Capsule Badge */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full lg:w-fit flex justify-start"
        >
          {/* Burgundy Capsule Shape */}
          <div className="bg-gradient-to-r from-[#6e0f1b] via-[#8f1224] to-[#b81d33] pl-20 pr-10 py-6 rounded-r-[5rem] flex items-center shadow-[0_15px_40px_rgba(110,15,27,0.35)] border-y border-r border-white/10 relative -left-20">
            {/* Circular Profile Container inside capsule */}
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white/95 shadow-2xl relative">
              <img 
                src="/safwan.jpg" 
                alt="Safwan" 
                className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Side: Mockup Title & Menu Stack */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left font-display">
          
          {/* Main Title: PORTFOLIO 2026 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col md:flex-row items-baseline justify-center lg:justify-start gap-4 mb-4"
          >
            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-white uppercase select-none">
              PORTFOLIO
            </h1>
            <span className="text-4xl md:text-5xl font-light text-slate-400 select-none">
              2026
            </span>
          </motion.div>

          {/* Subtitle Badge: CONTENT CREATOR */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-3 px-5 py-2 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md mb-12"
          >
            <span className="w-2.5 h-2.5 bg-white rounded-sm animate-pulse shadow-[0_0_8px_#fff]" />
            <span className="text-xs md:text-sm font-mono tracking-widest text-[#f8fafc] uppercase font-bold">
              Creative Developer & Creator
            </span>
          </motion.div>

          {/* Video Game-like Interactive Menu Options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col gap-5 w-48 font-mono"
          >
            <a 
              href="#about"
              className="group text-center lg:text-left text-sm py-2 px-4 rounded-lg tracking-widest text-[#f8fafc]/70 hover:text-white hover:bg-white/5 transition-all duration-300 border border-transparent hover:border-white/10 hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.05)] cursor-pointer"
            >
              <span className="inline-block group-hover:translate-x-1.5 transition-transform duration-300 mr-2">▶</span>
              START
            </a>

            <a 
              href="#projects"
              className="group text-center lg:text-left text-sm py-2 px-4 rounded-lg tracking-widest text-[#f8fafc]/70 hover:text-[#38bdf8] hover:bg-[#38bdf8]/5 transition-all duration-300 border border-transparent hover:border-[#38bdf8]/20 hover:shadow-[inset_0_0_10px_rgba(56,189,248,0.05)] cursor-pointer"
            >
              <span className="inline-block group-hover:translate-x-1.5 transition-transform duration-300 mr-2">▶</span>
              OPTIONS
            </a>

            <a 
              href="#contact"
              className="group text-center lg:text-left text-sm py-2 px-4 rounded-lg tracking-widest text-[#f8fafc]/70 hover:text-[#38bdf8] hover:bg-white/5 transition-all duration-300 border border-transparent hover:border-white/10 hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.05)] cursor-pointer"
            >
              <span className="inline-block group-hover:translate-x-1.5 transition-transform duration-300 mr-2">▶</span>
              EXIT
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
