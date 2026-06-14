import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2 } from "lucide-react";

const portfolioItems = [
  { id: 1, category: "Wedding", img: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop", title: "Royal Palace Wedding" },
  { id: 2, category: "Corporate", img: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2000&auto=format&fit=crop", title: "Tech Summit 2025" },
  { id: 3, category: "Concert", img: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=2070&auto=format&fit=crop", title: "Symphony Under the Stars" },
  { id: 4, category: "Wedding", img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop", title: "Coastal Elegance Ceremony" },
  { id: 6, category: "Corporate", img: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop", title: "Annual Awards Gala" },
];

const categories = ["All", "Wedding", "Corporate", "Concert"];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-dark-base border-y border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/30 mb-6">Archived Works</h3>
            <h2 className="font-serif text-4xl md:text-5xl font-normal text-white mb-6">Explore Our <span className="emerald-text italic">Masterpieces</span></h2>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 border ${
                  activeCategory === cat 
                  ? "border-emerald-light text-emerald-light bg-emerald/10" 
                  : "text-white/40 hover:text-white border-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-emerald-900/10 relative group overflow-hidden border border-white/5 aspect-[4/3]"
              >
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Always visible label like the theme */}
                <div className="absolute bottom-0 left-0 p-4 bg-black/70 backdrop-blur-md w-full border-t border-emerald-light/20 flex justify-between items-center translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-white">{item.title}</span>
                  <span className="text-emerald-light text-[9px] uppercase tracking-wider">{item.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 text-center">
          <a
             href="#contact"
             className="inline-block px-8 py-4 border border-emerald text-emerald hover:bg-emerald hover:text-white transition-colors font-bold tracking-widest uppercase text-[10px] rounded-sm"
          >
            Start Your Garden Project
          </a>
        </div>
        
      </div>
    </section>
  );
}
