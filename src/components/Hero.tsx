import { motion } from "motion/react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop')" }}
      />
      
      {/* Dark Overlay for cinematic feel */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-base via-dark-base/60 to-transparent z-1" />

      {/* Content */}
      <div className="relative z-10 w-full px-6 max-w-7xl mx-auto flex flex-col justify-end h-full pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-4 mb-2"
        >
          <div className="h-[1px] w-12 bg-emerald-light"></div>
          <span className="text-emerald-light uppercase tracking-[0.3em] text-[10px] font-bold">
            Sustainable Luxury Events
          </span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-white italic leading-[0.9] -ml-1 mt-4"
        >
          Crafting<br />
          <span className="font-normal not-italic">Lush Nature Into</span><br />
          <span className="emerald-text italic">Extraordinary</span> Legacies
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-md text-white/60 text-sm leading-relaxed mt-6 font-light uppercase tracking-wide"
        >
          Greenview Events merges sustainable practices with world-class production, turning natural spaces into cinematic masterpieces.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-6 mt-12 mb-12 sm:justify-start"
        >
          <a
            href="#contact"
            className="px-8 py-4 bg-emerald text-white hover:bg-emerald-light transition-colors font-bold tracking-widest uppercase text-[10px] w-full sm:w-auto text-center rounded-sm"
          >
            Start Planning
          </a>
          <a
            href="#portfolio"
            className="px-8 py-4 border border-white/20 text-white hover:border-emerald-light transition-colors font-bold tracking-widest uppercase text-[10px] w-full sm:w-auto text-center rounded-sm"
          >
            Explore Gardens
          </a>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 uppercase text-[10px] tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div 
            animate={{ top: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-emerald-light"
          />
        </div>
      </motion.div>
    </section>
  );
}
