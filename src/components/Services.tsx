import { motion } from "motion/react";
import { 
  HeartHandshake, 
  Briefcase, 
  Cake, 
  Music, 
  Video, 
  Utensils, 
  Zap, 
  Gem 
} from "lucide-react";

const services = [
  {
    icon: Gem,
    title: "Wedding Planning",
    description: "End-to-end luxury wedding management, styling, and coordination."
  },
  {
    icon: Briefcase,
    title: "Corporate Events",
    description: "Professional conferences, product launches, and annual galas."
  },
  {
    icon: Music,
    title: "Live Concerts",
    description: "Full stage production, artist management, and crowd control."
  },
  {
    icon: Cake,
    title: "Private Parties",
    description: "Exclusive milestone birthdays, anniversaries, and VIP gatherings."
  },
  {
    icon: Video,
    title: "Photography & Film",
    description: "Cinematic documentation capturing the essence of your event."
  },
  {
    icon: Zap,
    title: "Lighting & Sound",
    description: "State-of-the-art audiovisual solutions and lighting design."
  },
  {
    icon: HeartHandshake,
    title: "Vendor Management",
    description: "Seamless coordination with premium decorators and suppliers."
  },
  {
    icon: Utensils,
    title: "Catering Services",
    description: "Curated fine dining experiences from internationally renowned chefs."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 relative bg-dark-surface border-y border-dark-border">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-emerald/5 opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col items-center">
          <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/30 mb-8">Our Specializations</h3>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-white mb-6">Full Event Production</h2>
          <p className="text-white/50 text-sm leading-relaxed max-w-xl font-light tracking-wide uppercase">
            We provide a comprehensive suite of services to handle every aspect of your event, ensuring a flawless and stress-free experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 flex flex-col justify-between group hover:border-emerald-light/40 transition-all cursor-pointer h-64"
            >
              <service.icon 
                size={24} 
                className="text-emerald-light mb-6 group-hover:scale-110 transition-transform duration-500" 
              />
              
              <div className="space-y-2 mt-auto">
                <h4 className="text-sm font-bold uppercase tracking-widest text-white">
                  {service.title}
                </h4>
                
                <p className="text-[10px] text-white/40 leading-tight uppercase tracking-wider">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
