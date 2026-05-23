import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';

const projectsData = [
  {
    id: 1,
    title: 'Thahoor Protein',
    category: 'Web App',
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=600&auto=format&fit=crop',
    tech: ['React', 'Firebase', 'Tailwind CSS', 'GoDaddy'],
    description: 'A premium halal meat delivery platform featuring real-time driver fleet management, online orders placement, and automated driver presence tracking.',
    demoUrl: 'https://github.com/safvan-n/thahoor-protein',
    codeUrl: 'https://github.com/safvan-n/thahoor-protein'
  },
  {
    id: 2,
    title: 'PowerFix Repairs',
    category: 'Web App',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=600&auto=format&fit=crop',
    tech: ['React', 'GSAP', 'Firebase', 'Tailwind CSS'],
    description: 'A professional electrical repair booking platform with custom slate-orange UI, fluid GSAP scroll interactions, and real-time alerts.',
    demoUrl: 'https://github.com/safvan-n/electric-repair-website',
    codeUrl: 'https://github.com/safvan-n/electric-repair-website'
  },
  {
    id: 3,
    title: 'Newie Fashion',
    category: 'Web App',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=600&auto=format&fit=crop',
    tech: ['React', 'Tailwind CSS', 'Redux'],
    description: 'A modern fashion eCommerce website with cart functionality, responsive UI, and stylish product pages.',
    demoUrl: 'https://github.com/safvan-n/newie-fashion',
    codeUrl: 'https://github.com/safvan-n/newie-fashion'
  },
  {
    id: 4,
    title: 'Speedy Rental',
    category: 'Web App',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=600&auto=format&fit=crop',
    tech: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    description: 'A sleek car rental website with modern booking interface and premium vehicle showcase.',
    demoUrl: 'https://github.com/safvan-n/speedy-rental',
    codeUrl: 'https://github.com/safvan-n/speedy-rental'
  },
  {
    id: 5,
    title: 'Clay & Craft',
    category: 'Web App',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=600&auto=format&fit=crop',
    tech: ['React', 'CSS Modules', 'Context API'],
    description: 'An elegant pottery-themed online store with artistic UI and handcrafted product presentation.',
    demoUrl: 'https://github.com/safvan-n/clay-craft',
    codeUrl: 'https://github.com/safvan-n/clay-craft'
  },
  {
    id: 6,
    title: 'AJIO Clone App',
    category: 'Mobile App',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=600&auto=format&fit=crop',
    tech: ['Flutter', 'Dart', 'REST API'],
    description: 'A modern Flutter-based fashion shopping app inspired by AJIO with clean UI and smooth navigation.',
    demoUrl: 'https://github.com/safvan-n/ajio-clone-app',
    codeUrl: 'https://github.com/safvan-n/ajio-clone-app'
  }
];

const categories = ['All', 'Web App', 'Mobile App'];

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = projectsData.filter(project =>
    filter === 'All' ? true : project.category === filter
  );

  return (
    <section id="projects" className="relative w-full py-32 overflow-hidden bg-gradient-to-b from-[#050914] via-[#0b132b] to-[#12091c]">
      {/* Background cyan/navy radial glow */}
      <div className="absolute right-[10%] top-1/3 w-[35vw] h-[35vw] rounded-full bg-[#38bdf8]/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute left-[5%] bottom-1/4 w-[25vw] h-[25vw] rounded-full bg-[#3b82f6]/5 blur-[120px] pointer-events-none z-0" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">

        {/* Mockup Navigation Tabs Bar */}
        <div className="flex justify-center gap-6 mb-20 font-mono">
          <a href="#about" className="px-6 py-2 rounded-full text-xs font-bold tracking-widest text-slate-400/60 hover:text-white glass-card border border-white/5 transition-all duration-300">
            PROFILE
          </a>
          <a href="#projects" className="px-6 py-2 rounded-full text-xs font-bold tracking-widest bg-gradient-to-r from-[#0284c7] to-[#38bdf8] text-white shadow-[0_0_15px_rgba(56,189,248,0.35)] border border-[#38bdf8]/30 transition-all duration-300">
            PROJECT
          </a>
          <a href="#contact" className="px-6 py-2 rounded-full text-xs font-bold tracking-widest text-slate-400/60 hover:text-white glass-card border border-white/5 transition-all duration-300">
            CONTACT PERSON
          </a>
        </div>

        {/* Section Heading: RECAP PROJECT 2026 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-4">
            <h2 className="text-4xl md:text-6xl font-black font-display tracking-tight text-white uppercase">
              RECAP PROJECT 2026
            </h2>
            <span className="px-3 py-1 rounded text-[10px] font-mono tracking-widest bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/20 font-bold">
              NO AI
            </span>
          </div>
          <p className="text-slate-400 max-w-xl mx-auto text-sm font-light">
            A comprehensive architectural index showing premium web and mobile development deployments, hand-built to client specifications.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-lg text-xs font-mono tracking-widest transition-all duration-300 cursor-pointer ${filter === cat
                ? 'bg-white text-black font-bold shadow-[0_5px_15px_rgba(255,255,255,0.2)]'
                : 'bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
                }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Grid of Posters (Mockup style) */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#061127]/30 backdrop-blur-xl flex flex-col h-full hover:border-[#38bdf8]/40 transition-all duration-500 hover:shadow-[0_15px_40px_rgba(56,189,248,0.15)]"
              >
                {/* Visual Cover Poster image */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-black">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500 z-10" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Floating labels / specs inside poster */}
                  <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded bg-black/60 border border-white/10 text-[9px] font-mono tracking-widest text-[#38bdf8] backdrop-blur-md uppercase font-bold">
                      {project.category}
                    </span>
                  </div>

                  {/* Absolute positioning of details overlay inside the poster to match graphic arts feel */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 z-20 flex flex-col justify-end">
                    <h3 className="text-2xl font-black text-white font-display uppercase tracking-tight mb-2 group-hover:text-[#38bdf8] transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-slate-300 text-xs font-light leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-all duration-300 max-h-0 group-hover:max-h-20 overflow-hidden">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded text-[9px] font-mono bg-white/10 border border-white/5 text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-6 border-t border-white/10 pt-4">
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-slate-300 hover:text-white transition-colors duration-300"
                      >
                        <Code size={12} />
                        CODE
                      </a>
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-[#38bdf8] hover:underline font-bold"
                      >
                        <span>LIVE</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
