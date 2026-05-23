import { motion } from 'framer-motion';

const About = () => {
  const skills = [
    { name: 'React', label: 'Re', color: 'bg-gradient-to-br from-[#38bdf8] to-[#0284c7]' },
    { name: 'Flutter', label: 'Fl', color: 'bg-gradient-to-br from-blue-600 to-blue-900' },
    { name: 'Figma', label: 'Fi', color: 'bg-gradient-to-br from-[#38bdf8] to-indigo-950' },
    { name: 'VS Code', label: 'Vs', color: 'bg-gradient-to-br from-sky-500 to-blue-700' },
    { name: 'NodeJS', label: 'Node', color: 'bg-gradient-to-br from-[#38bdf8] to-slate-800' },
    { name: 'CSS', label: 'Css', color: 'bg-gradient-to-br from-blue-700 to-[#020713]' },
  ];

  return (
    <section id="about" className="relative w-full py-32 overflow-hidden bg-gradient-to-b from-[#020713] via-[#051126] to-[#01030a]">
      {/* Background circular glowing aura behind the left side portrait */}
      <div className="absolute left-[15%] top-1/3 w-[30vw] h-[30vw] rounded-full bg-[#38bdf8]/8 blur-[100px] pointer-events-none z-0" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">

        {/* Mockup Top Navigation Tabs Bar */}
        <div className="flex justify-center gap-6 mb-20 font-mono">
          <a href="#about" className="px-6 py-2 rounded-full text-xs font-bold tracking-widest bg-gradient-to-r from-[#0284c7] to-[#38bdf8] text-white shadow-[0_0_15px_rgba(56,189,248,0.35)] border border-[#38bdf8]/30 transition-all duration-300">
            PROFILE
          </a>
          <a href="#projects" className="px-6 py-2 rounded-full text-xs font-bold tracking-widest text-slate-300/60 hover:text-white glass-card border border-white/5 transition-all duration-300">
            PROJECT
          </a>
          <a href="#contact" className="px-6 py-2 rounded-full text-xs font-bold tracking-widest text-slate-300/60 hover:text-white glass-card border border-white/5 transition-all duration-300">
            CONTACT PERSON
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* Left Column: Portrait & Title */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 text-center lg:text-left"
            >
              <span className="text-xs font-mono tracking-widest text-slate-400 uppercase">HELLO, I AM</span>
              <h2 className="text-4xl md:text-5xl font-black font-display tracking-tight text-white uppercase mt-1">
                SAFWAN N
              </h2>
            </motion.div>

            {/* vertical portrait of the developer standing with a circular glow behind */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-72 h-96 rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] z-10"
            >
              <img
                src="src/components/WhatsApp Image 2026-03-22 at 9.19.40 PM.jpeg"
                alt="Safwan standing portrait"
                className="w-full h-full object-cover scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020713] via-transparent to-transparent opacity-60" />
            </motion.div>
          </div>

          {/* Right Column: About Details (Bio, Software Skills, Edu, Exp, Language) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col gap-10 text-left"
          >
            {/* ABOUT ME section */}
            <div>
              <h3 className="text-lg font-bold font-display text-white tracking-widest uppercase mb-4 border-l-4 border-[#38bdf8] pl-3">
                ABOUT ME
              </h3>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed font-light font-sans">
                Hi, I’m SAFVAN N, a BCA student passionate about graphic design, branding, and front-end development. I enjoy creating modern visual designs, professional logos, posters, and responsive web interfaces that combine creativity with functionality. I have experience working with tools such as Adobe Illustrator, Photoshop, Canva, HTML, CSS, JavaScript, React, and TailwindCSS. I am constantly learning and improving my skills through personal projects, design practice, and web development works. I am highly interested in building creative digital experiences and contributing to innovative projects in design and technology.
              </p>
            </div>

            {/* Software Skills section with square icons */}
            <div>
              <h3 className="text-sm font-bold font-display text-slate-300 tracking-widest uppercase mb-6">
                SOFTWARE SKILLS
              </h3>
              <div className="flex flex-wrap gap-4">
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-black font-display text-sm relative group cursor-default shadow-lg"
                  >
                    {/* Glowing active outline border on hover */}
                    <div className="absolute inset-0 rounded-xl bg-white/5 opacity-100 border border-white/10 group-hover:border-[#38bdf8]/40 transition-colors duration-300" />

                    <div className={`w-11 h-11 rounded-lg ${skill.color} flex items-center justify-center font-bold text-xs uppercase shadow-[0_5px_15px_rgba(0,0,0,0.4)]`}>
                      {skill.label}
                    </div>

                    {/* Tooltip on hover */}
                    <span className="absolute bottom-full mb-2 bg-black text-[#f8fafc] text-[10px] font-mono py-1 px-2.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/15 backdrop-blur-md">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education and Experience split */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-white/5">
              <div>
                <h3 className="text-xs font-bold font-mono tracking-widest text-[#38bdf8] uppercase mb-4">
                  EDUCATION
                </h3>
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] font-mono text-slate-400">● CURRENTLY PURSUING</span>
                  <h4 className="text-sm font-bold text-white font-display">Bachelor of Computer Applications (BCA)</h4>
                  <span className="text-xs font-medium text-slate-300 font-mono">APJ Abdul Kalam Technological University</span>
                  <p className="text-xs text-slate-400 font-light leading-relaxed mb-1 font-sans">
                    Currently pursuing BCA with a focus on programming, web development, and software technologies.
                  </p>

                  {/* Relevant Areas of Study */}
                  <div className="flex flex-col gap-1.5 mt-1">
                    <span className="text-[9px] font-mono tracking-wider text-[#38bdf8]/80 uppercase font-bold">RELEVANT AREAS OF STUDY:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[10px] font-mono text-slate-300/80">
                      <div className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-[#38bdf8]" />
                        <span>OOP using Java</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-[#38bdf8]" />
                        <span>Python Programming</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-[#38bdf8]" />
                        <span>Web Development</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-[#38bdf8]" />
                        <span>Computer Networks</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-[#38bdf8]" />
                        <span>Database Management (DBMS)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-[#38bdf8]" />
                        <span>Computer Org & Architecture</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold font-mono tracking-widest text-[#38bdf8] uppercase mb-4">
                  EXPERIENCE
                </h3>
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-mono text-slate-400">● CREATOR LABS</span>
                  <h4 className="text-sm font-bold text-white font-display">Digital Creative & Dev</h4>
                  <p className="text-xs text-slate-400 font-light font-sans">Building luxury tech web layouts, interactive widgets, and clean flutter applications.</p>
                </div>
              </div>
            </div>

            {/* Language stats section */}
            <div className="pt-4 border-t border-white/5">
              <h3 className="text-xs font-bold font-mono tracking-widest text-slate-300 uppercase mb-4">
                LANGUAGE (COMMUNICATION)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>ENGLISH</span>
                    <span>80%</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#01030a] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#0284c7] to-[#38bdf8] w-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>MALAYALAM (NATIVE)</span>
                    <span>100%</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#01030a] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#0284c7] to-[#38bdf8] w-full" />
                  </div>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
