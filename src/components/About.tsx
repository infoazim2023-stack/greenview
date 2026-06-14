import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative bg-dark-base">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mr-auto lg:ml-0 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop" 
                alt="Elegant event setting"
                className="object-cover w-full h-full"
              />
              {/* Decorative border */}
              <div className="absolute inset-0 border border-emerald/30 scale-95 translate-x-4 translate-y-4 pointer-events-none" />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-8 -right-8 glass p-6 border-l-2 border-l-emerald hidden md:block">
              <p className="text-5xl font-serif text-emerald-light mb-1">10+</p>
              <p className="text-sm uppercase tracking-widest text-white/70">Years of<br/>Heritage</p>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/30 mb-8">The Studio</h3>
            
            <h2 className="font-serif text-4xl md:text-5xl font-normal text-white mb-6 leading-[1.2]">
              Crafting Flawless Events<br/>With <span className="emerald-text italic">Unmatched Elegance.</span>
            </h2>
            
            <div className="text-white/50 space-y-6 text-sm font-light leading-relaxed mb-10 tracking-wide">
              <p>
                Founded on the belief that every event should be a masterpiece, Greenview Events has been the premier choice for luxury weddings, high-end corporate galas, and spectacular live concerts.
              </p>
              <p>
                We do not just plan events; we architect experiences. From bespoke stage designs and mesmerizing lighting to seamless execution, our team of seasoned professionals ensures that every detail reflects your vision and exceeds your expectations.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-10 border-y border-white/10 py-6">
              <div>
                <p className="font-serif text-3xl text-emerald-light mb-2">500+</p>
                <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Lush Events</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-emerald-light mb-2">100%</p>
                <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Bespoke Design</p>
              </div>
            </div>

            <a
              href="#services"
              className="inline-flex items-center gap-4 group"
            >
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-emerald-light transition-colors">
                 <div className="w-2 h-2 bg-white rounded-full group-hover:bg-emerald-light transition-colors"></div>
              </div>
              <span className="uppercase tracking-[0.2em] text-[10px] font-bold text-white/70 group-hover:text-emerald-light transition-colors">
                Discover Our Craft
              </span>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
