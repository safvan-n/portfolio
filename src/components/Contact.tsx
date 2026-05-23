import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail } from 'lucide-react';

const Contact = () => {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;

    setIsSubmitting(true);
    // Simulate futuristic transmission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Auto close after 3 seconds
      setTimeout(() => {
        setIsFeedbackOpen(false);
        // Reset states
        setName('');
        setRole('');
        setMessage('');
        setRating(5);
        setIsSubmitted(false);
      }, 3500);
    }, 2000);
  };

  return (
    <section id="contact" className="relative w-full py-32 overflow-hidden bg-gradient-to-b from-[#020713] via-[#051126] to-[#01030a]">
      {/* Background cyan radial glow */}
      <div className="absolute right-[5%] bottom-[10%] w-[35vw] h-[35vw] rounded-full bg-[#38bdf8]/5 blur-[120px] pointer-events-none z-0" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">

        {/* Mockup Navigation Tabs Bar */}
        <div className="flex justify-center gap-6 mb-24 font-mono">
          <a href="#about" className="px-6 py-2 rounded-full text-xs font-bold tracking-widest text-slate-400/60 hover:text-white glass-card border border-white/5 transition-all duration-300">
            PROFILE
          </a>
          <a href="#projects" className="px-6 py-2 rounded-full text-xs font-bold tracking-widest text-slate-400/60 hover:text-white glass-card border border-white/5 transition-all duration-300">
            PROJECT
          </a>
          <a href="#contact" className="px-6 py-2 rounded-full text-xs font-bold tracking-widest bg-gradient-to-r from-[#0284c7] to-[#38bdf8] text-white shadow-[0_0_15px_rgba(56,189,248,0.35)] border border-[#38bdf8]/30 transition-all duration-300">
            CONTACT PERSON
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* Left Column: Contact details, Circle Profile, and Handles */}
          <div className="lg:col-span-6 flex flex-col md:flex-row items-center md:items-start gap-8 text-left">

            {/* Circle Profile Card */}
            <div className="flex flex-col items-center">
              <h3 className="text-xs font-bold font-mono tracking-widest text-slate-400 uppercase mb-4 text-center">
                CONTACT ME
              </h3>
              <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-white/80 shadow-[0_15px_40px_rgba(0,0,0,0.6)] mb-4">
                <img
                  src="/safwan.jpg"
                  alt="Safwan circular avatar"
                  className="w-full h-full object-cover scale-105"
                />
              </div>
              <span className="text-xs font-bold font-display text-white tracking-widest uppercase">
                SAFWAN
              </span>
              <span className="text-[10px] font-mono text-slate-400 mt-1">
                CREATOR
              </span>
            </div>

            {/* Social channels vertical list */}
            <div className="flex flex-col gap-4 justify-center py-4">
              <a
                href="https://www.instagram.com/s4fw4n.29"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 group px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#38bdf8]/40 hover:bg-white/10 transition-all duration-300 w-64"
              >
                <div className="w-9 h-9 rounded-full bg-[#38bdf8]/10 flex items-center justify-center text-[#38bdf8] group-hover:scale-110 transition-transform">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-400/50">INSTAGRAM</span>
                  <span className="text-xs font-bold text-[#f8fafc]">@s4fw4n.29</span>
                </div>
              </a>

              <a
                href="https://github.com/safvan-n"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 group px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#38bdf8]/40 hover:bg-white/10 transition-all duration-300 w-64"
              >
                <div className="w-9 h-9 rounded-full bg-blue-500/10 flex items-center justify-center text-[#38bdf8] group-hover:scale-110 transition-transform">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-400/50">GITHUB</span>
                  <span className="text-xs font-bold text-[#f8fafc]">@safvan-n</span>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/safvan-n-84ba17374/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 group px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#38bdf8]/40 hover:bg-white/10 transition-all duration-300 w-64"
              >
                <div className="w-9 h-9 rounded-full bg-sky-500/10 flex items-center justify-center text-[#38bdf8] group-hover:scale-110 transition-transform">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-400/50">LINKEDIN</span>
                  <span className="text-xs font-bold text-[#f8fafc]">Safvan N</span>
                </div>
              </a>

              <a
                href="mailto:safwansappu521@gmail.com"
                className="flex items-center gap-3.5 group px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#38bdf8]/40 hover:bg-white/10 transition-all duration-300 w-64 mb-2"
              >
                <div className="w-9 h-9 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <Mail size={16} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-400/50">EMAIL</span>
                  <span className="text-xs font-bold text-[#f8fafc]">safwansappu521@gmail.com</span>
                </div>
              </a>

              {/* Real Interactive Feedback Option Button */}
              <button
                onClick={() => setIsFeedbackOpen(true)}
                className="flex items-center justify-center gap-3 w-64 px-4 py-3.5 rounded-xl bg-gradient-to-r from-[#0284c7] to-[#38bdf8] text-white font-bold text-xs tracking-widest uppercase hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all duration-300 cursor-pointer border border-[#38bdf8]/30 hover:scale-[1.02]"
              >
                <span>LEAVE FEEDBACK</span>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              </button>
            </div>

          </div>

          {/* Right Column: THANK YOU 2026 heading & Graphic Art details */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-end text-center lg:text-right relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl md:text-7xl font-black font-display tracking-tight text-white uppercase mb-2 select-none">
                THANK YOU
              </h2>
              <span className="text-4xl md:text-5xl font-light text-slate-400 font-display block select-none">
                2026
              </span>
            </motion.div>

            {/* Creative Illustrator Graphic elements: Retro Cassette Tape, drawing hand (SVG elements) */}
            <div className="relative mt-8 w-full max-w-sm aspect-[4/3] flex items-center justify-center">
              {/* Hand with Pen SVG graphics */}
              <svg className="w-56 h-56 text-[#38bdf8] opacity-85 z-10 animate-float" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Hand silhouette holding stylus */}
                <path d="M10 80 Q25 65 35 60 L60 60 Q70 60 75 55 L90 20 L80 15 L65 48 L45 52 L35 52 L15 72 Z" fill="url(#hand-grad)" />
                {/* stylus/pen drawing line */}
                <line x1="88" y1="18" x2="68" y2="48" stroke="#38bdf8" strokeWidth="3" />
                <circle cx="88" cy="18" r="4" fill="#38bdf8" className="animate-ping" />
                <defs>
                  <linearGradient id="hand-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0284c7" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Retro Cassette Tape element floating beneath */}
              <div className="absolute bottom-2 left-6 p-4 glass border border-white/10 rounded-2xl flex flex-col gap-2 w-44 shadow-2xl rotate-[-8deg] z-20">
                <div className="h-20 bg-gradient-to-tr from-[#020713] to-[#051126] rounded-lg border border-white/10 p-2 flex flex-col justify-between">
                  <div className="flex justify-between items-center text-[7px] font-mono text-slate-400/40">
                    <span>A-SIDE</span>
                    <span>TDK 90</span>
                  </div>
                  <div className="flex justify-center gap-4 my-2">
                    <div className="w-6 h-6 rounded-full border border-white/20 bg-black/40 flex items-center justify-center animate-spin [animation-duration:8s]">
                      <div className="w-2 h-2 bg-white/20 rounded-full" />
                    </div>
                    <div className="w-6 h-6 rounded-full border border-white/20 bg-black/40 flex items-center justify-center animate-spin [animation-duration:8s]">
                      <div className="w-2 h-2 bg-white/20 rounded-full" />
                    </div>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full w-full" />
                </div>
                <span className="text-[8px] font-mono tracking-widest text-[#38bdf8] text-center font-bold">RECAP PORTFOLIO</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Cybernetic Interactive Feedback Modal Overlay */}
      <AnimatePresence>
        {isFeedbackOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-lg glass p-8 rounded-3xl border border-white/15 bg-[#051126]/90 shadow-[0_20px_50px_rgba(56,189,248,0.2)]"
            >

              {/* Close Button */}
              <button
                onClick={() => setIsFeedbackOpen(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>

              {!isSubmitted ? (
                <form onSubmit={handleSubmitFeedback} className="flex flex-col gap-6 text-left">

                  {/* Title */}
                  <div>
                    <h3 className="text-xl font-black font-display text-white uppercase tracking-tight flex items-center gap-2">
                      <span className="w-2 h-2 rounded-sm bg-[#38bdf8] animate-pulse" />
                      Feedback Transmission
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 font-mono">SYS_STATUS: READY_TO_RECEIVE</p>
                  </div>

                  {/* Input Fields */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono tracking-widest text-[#38bdf8] uppercase">Visitor Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full bg-[#020713]/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#38bdf8]/50 focus:ring-1 focus:ring-[#38bdf8]/20 transition-all font-light"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono tracking-widest text-[#38bdf8] uppercase">Company / Role (Optional)</label>
                    <input
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. Creative Director at TechStudio"
                      className="w-full bg-[#020713]/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#38bdf8]/50 focus:ring-1 focus:ring-[#38bdf8]/20 transition-all font-light"
                    />
                  </div>

                  {/* Rating Stars Option */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono tracking-widest text-[#38bdf8] uppercase">UX Score / Design Rating</label>
                    <div className="flex gap-2 items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="text-2xl transition-all duration-200 cursor-pointer"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className={`w-6 h-6 transition-all duration-300 ${star <= (hoverRating || rating)
                              ? 'fill-[#38bdf8] text-[#38bdf8] drop-shadow-[0_0_8px_#38bdf8]'
                              : 'text-slate-600 fill-none'
                              }`}
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                          </svg>
                        </button>
                      ))}
                      <span className="text-xs font-mono text-[#38bdf8] ml-2 font-bold">{rating}/5 STARS</span>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono tracking-widest text-[#38bdf8] uppercase">Your Review / Message *</label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your experience or thoughts on Safwan's design..."
                      className="w-full bg-[#020713]/80 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#38bdf8]/50 focus:ring-1 focus:ring-[#38bdf8]/20 transition-all font-light resize-none"
                    />
                  </div>

                  {/* Submission Action */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 py-4 rounded-xl bg-gradient-to-r from-[#0284c7] to-[#38bdf8] text-white font-bold text-xs tracking-widest uppercase hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>TRANSMITTING DATA...</span>
                      </>
                    ) : (
                      <>
                        <span>LAUNCH TRANSMISSION</span>
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                      </>
                    )}
                  </button>

                </form>
              ) : (
                /* Success Matrix Log */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-10 text-center font-mono"
                >
                  <div className="w-16 h-16 rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/30 flex items-center justify-center text-[#38bdf8] mb-6 shadow-[0_0_20px_rgba(56,189,248,0.2)]">
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>

                  <h4 className="text-lg font-bold text-white uppercase mb-2 tracking-tight">Transmission Secured</h4>
                  <p className="text-xs text-[#38bdf8] font-bold mb-6">SYS_STATUS: UPLOAD_SUCCESSFUL</p>

                  <div className="w-full bg-[#020713] p-4 rounded-xl border border-white/5 text-left text-[10px] text-slate-400 flex flex-col gap-1 mb-6 leading-relaxed select-none">
                    <div>&gt; CONNECTING TO SAFWAN_CORE... [OK]</div>
                    <div>&gt; PACKET ENCRYPTED (AES-256)... [OK]</div>
                    <div>&gt; RATING UPLOADED: {rating}/5 STARS... [OK]</div>
                    <div>&gt; TRANSMITTING RESPONSE... TERMINATED</div>
                  </div>

                  <p className="text-xs text-slate-300 font-sans font-light">
                    Thank you for the review, <strong className="text-white font-medium">{name}</strong>! Your transmission has reached Safwan's dashboard.
                  </p>
                </motion.div>
              )}

            </motion.div>

          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
