import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Eleanor Richards",
    event: "Wedding Celebration",
    text: "Greenview Events transformed our wedding into a literal fairytale. The attention to detail, the decor, and the seamless management by the team meant we could just enjoy our perfect day.",
    rating: 5,
  },
  {
    name: "James Anderson",
    event: "Tech Conference",
    text: "As a corporate event, we needed absolute professionalism. Greenview Events delivered beyond expectations. The stage design and audiovisual setup were world-class.",
    rating: 5,
  },
  {
    name: "Sophia Martinez",
    event: "Milestone Birthday",
    text: "I wanted something extravagant for my 50th, and they delivered. Every single guest was blown away by the elegance. A truly cinematic experience.",
    rating: 5,
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-dark-base border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col items-center">
          <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/30 mb-8">Client Testimonials</h3>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-white mb-6">Words From Our <span className="emerald-text italic">Clients</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass p-10 flex flex-col justify-between group hover:border-emerald-light/40 transition-colors"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={14} className="text-emerald-light fill-emerald-light" />
                  ))}
                </div>
                <p className="text-white/60 font-light leading-relaxed italic mb-10 text-sm">
                  "{testimonial.text}"
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center font-serif text-emerald-light group-hover:border-emerald-light/30 transition-colors">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-[10px] text-white">{testimonial.name}</h4>
                  <p className="text-white/40 text-[9px] uppercase tracking-widest mt-1">{testimonial.event}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
