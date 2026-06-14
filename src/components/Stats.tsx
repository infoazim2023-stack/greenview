import { motion } from "motion/react";

const stats = [
  { label: "Events Successfully Delivered", value: "500+" },
  { label: "Satisfied Clients", value: "98%" },
  { label: "Years of Experience", value: "10+" },
  { label: "Expert Team Members", value: "45+" },
];

export default function Stats() {
  return (
    <section className="relative py-24 bg-dark-base border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center"
            >
              <h4 className="font-serif text-4xl md:text-5xl text-emerald-light mb-4">{stat.value}</h4>
              <p className="uppercase tracking-widest text-[9px] text-white/40 font-bold max-w-[120px]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
