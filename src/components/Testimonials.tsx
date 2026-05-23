import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "Working with Safwan was a revelation. The attention to detail and the sheer quality of the final product exceeded all our expectations. A true visionary in the digital space.",
    name: "Sarah Jenkins",
    role: "CEO, TechNova",
    company: "TechNova",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: 2,
    quote: "They don't just build websites; they craft experiences. The 3D elements and smooth animations have completely transformed our brand's online presence.",
    name: "David Chen",
    role: "Creative Director",
    company: "Studio X",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: 3,
    quote: "Exceptional talent. Delivered a highly complex application with flawless performance and a breathtaking design. I highly recommend their services.",
    name: "Elena Rodriguez",
    role: "Founder, Aura Web3",
    company: "Aura",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => (prev + newDirection + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#a78bfa]/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white font-display">
            Client <span className="text-[#a78bfa] text-glow-purple">Feedback</span>
          </h2>
        </motion.div>

        <div className="relative h-[400px] md:h-[300px] max-w-4xl mx-auto flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(_e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x);
                if (swipe < -swipeConfidenceThreshold) {
                  paginate(1);
                } else if (swipe > swipeConfidenceThreshold) {
                  paginate(-1);
                }
              }}
              className="absolute w-full px-4 md:px-12"
            >
              <div className="glass p-8 md:p-12 rounded-3xl border border-white/10 relative">
                <Quote className="absolute top-8 left-8 text-[#22d3ee]/5 w-24 h-24 -z-10" />
                <p className="text-lg md:text-2xl text-white font-light leading-relaxed mb-8 relative z-10 font-sans">
                  "{testimonials[currentIndex].quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border border-[#22d3ee]/20">
                    <img 
                      src={testimonials[currentIndex].image} 
                      alt={testimonials[currentIndex].name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold font-display">{testimonials[currentIndex].name}</h4>
                    <p className="text-[#22d3ee] text-sm">{testimonials[currentIndex].role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-4 -mb-16">
            <button 
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 hover:border-[#22d3ee]/30 transition-colors"
              onClick={() => paginate(-1)}
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 hover:border-[#22d3ee]/30 transition-colors"
              onClick={() => paginate(1)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
