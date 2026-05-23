import { motion } from 'framer-motion';
import { PenTool, Terminal, Smartphone, Layout, Award } from 'lucide-react';

const services = [
  {
    icon: <PenTool size={30} />,
    title: 'Web Design',
    description: 'Immersive, dark-themed, futuristic web mockups and interface designs suited for high-growth tech startups.',
    color: 'from-[#22d3ee] to-[#4338ca]',
    delayClass: 'animation-delay-200'
  },
  {
    icon: <Terminal size={30} />,
    title: 'Frontend Development',
    description: 'Building high-performance, single page applications with highly-interactive React, Next.js, and solid styling.',
    color: 'from-[#a78bfa] to-[#4338ca]',
    delayClass: 'animation-delay-500'
  },
  {
    icon: <Smartphone size={30} />,
    title: 'Responsive Creation',
    description: 'Developing flawless viewport adaptions, ensuring your web experience feels luxurious and premium on any screen.',
    color: 'from-[#22d3ee] to-[#a78bfa]',
    delayClass: 'animation-delay-700'
  },
  {
    icon: <Layout size={30} />,
    title: 'UI/UX Design',
    description: 'Wireframing, modern spatial design layout, typography alignment, and clean interactive user experiences.',
    color: 'from-[#4338ca] to-[#2b1b3f]',
    delayClass: 'animation-delay-300'
  },
  {
    icon: <Award size={30} />,
    title: 'Portfolio Design',
    description: 'Creating stunning, bespoke personal brand showcases with smooth custom scrolling, custom particles, and loading indicators.',
    color: 'from-[#a78bfa] to-[#22d3ee]',
    delayClass: 'animation-delay-600'
  }
];

const Services = () => {
  return (
    <section id="services" className="relative w-full py-32 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Sticky left info column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/3 lg:sticky lg:top-32"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white font-display">
              Bespoke <span className="text-[#a78bfa] text-glow-purple">Services</span>
            </h2>
            <p className="text-purple-200/80 mb-8 leading-relaxed font-light">
              I provide end-to-end frontend and interactive design services, tailored specifically for clients and startups seeking an elite, futuristic visual footprint.
            </p>
            <a 
              href="#contact"
              className="px-8 py-3 rounded-full glass border border-white/10 text-white hover:bg-white/10 hover:border-[#22d3ee]/50 hover:box-glow transition-all duration-300 inline-block text-center font-medium"
            >
              Let's Discuss A Project
            </a>
          </motion.div>

          {/* Luxury Floating Service Grid */}
          <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#22d3ee]/5 to-[#a78bfa]/5 blur-[120px] -z-10 pointer-events-none" />
            
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative group p-[1px] rounded-3xl overflow-hidden animate-float-slow"
                style={{
                  animationDelay: `${index * 1.5}s`,
                  animationDuration: `${8 + index * 2}s`
                }}
              >
                {/* Neon interactive borders */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm`} />
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-20`} />
                
                <div className="relative h-full glass bg-[#2b1b3f]/25 p-8 rounded-3xl z-10 flex flex-col justify-between min-h-[250px]">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br ${service.color} bg-opacity-10 text-white shadow-lg shadow-black/10`}>
                    {service.icon}
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3 font-display">{service.title}</h3>
                    <p className="text-purple-200/70 text-sm leading-relaxed font-light">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;
