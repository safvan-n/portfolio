import { motion } from 'framer-motion';
import { BookOpen, Hammer, Smartphone, Palette, Milestone } from 'lucide-react';

const experienceData = [
  {
    id: 1,
    title: 'Began Learning Web Development',
    company: 'Self-Taught & BCA studies',
    date: 'Phase 01',
    description: 'Began studying web concepts. Mastered core layouts with HTML & CSS, and introduced custom scripting using vanilla JavaScript.',
    icon: <BookOpen size={20} />
  },
  {
    id: 2,
    title: 'Built Intermediate Projects',
    company: 'Creative Labs',
    date: 'Phase 02',
    description: 'Built fashion eCommerce platforms, rental services, and interactive catalog layouts. Focused on responsiveness, local states, and state containers.',
    icon: <Hammer size={20} />
  },
  {
    id: 3,
    title: 'Exploring Flutter Development',
    company: 'Mobile Engineering',
    date: 'Phase 03',
    description: 'Diving deep into Flutter & Dart. Re-creating high-performance interfaces inspired by premium brands like AJIO to master state management and responsive styling on mobile screens.',
    icon: <Smartphone size={20} />
  },
  {
    id: 4,
    title: 'Improving UI/UX Design Skills',
    company: 'Interactive Arts',
    date: 'Phase 04',
    description: 'Iterating on typography spacing, spatial balancing, dark tech palettes, and glassmorphic designs in Figma to marry beautiful design with performant frontends.',
    icon: <Palette size={20} />
  },
  {
    id: 5,
    title: 'Building Premium Experiences',
    company: '',
    date: 'Current',
    description: 'Publishing production-ready, ultra-high-end portfolio concepts utilizing modern framework features, scroll triggers, Web Audio APIs, and physics-based custom animations.',
    icon: <Milestone size={20} />
  }
];

const Experience = () => {
  return (
    <section id="experience" className="relative w-full py-32 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white font-display">
            My <span className="text-[#22d3ee] text-glow">Journey</span>
          </h2>
          <p className="text-purple-200/80 max-w-2xl mx-auto font-light leading-relaxed">
            A chronological visualization of how I evolved from learning core layout systems to building immersive, interactive, luxury-tech web applications.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Central Vertical timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#22d3ee]/40 via-[#a78bfa]/40 to-transparent md:-translate-x-1/2" />

          {experienceData.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row items-start mb-16 md:mb-24 ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'
                }`}
            >
              {/* Timeline Center Bullet Icon */}
              <div className="absolute left-4 md:left-1/2 w-12 h-12 rounded-full glass border border-white/10 bg-[#1e122b] flex items-center justify-center text-[#22d3ee] z-10 -translate-x-1/2 md:-translate-x-1/2 shadow-[0_0_20px_rgba(34,211,238,0.25)]">
                {exp.icon}
              </div>

              {/* Side Floating Box Content */}
              <div className={`w-full md:w-[45%] pl-16 md:pl-0 ${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                <div className="glass p-8 rounded-3xl border border-white/5 bg-[#2b1b3f]/10 backdrop-blur-md hover:border-[#22d3ee]/30 hover:shadow-[0_0_30px_rgba(34,211,238,0.08)] transition-all duration-300 group relative">
                  <div className="absolute top-0 left-0 w-8 h-[1px] bg-gradient-to-r from-[#22d3ee]/50 to-transparent" />

                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#22d3ee] group-hover:text-glow transition-all duration-300 font-display">
                      {exp.title}
                    </h3>
                    <span className="text-[10px] font-mono tracking-widest uppercase px-3 py-1 rounded-full bg-[#2b1b3f]/50 border border-white/10 text-purple-200 w-fit">
                      {exp.date}
                    </span>
                  </div>

                  <h4 className="text-[#a78bfa] text-sm font-semibold mb-4 tracking-wide">
                    {exp.company}
                  </h4>

                  <p className="text-purple-200/70 text-sm leading-relaxed font-light">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
