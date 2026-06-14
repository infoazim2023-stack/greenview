import { motion } from "motion/react";
import { Mail, MapPin, Phone, Facebook } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-dark-base relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-emerald/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/30 mb-8">Get in Touch</h3>
            
            <h2 className="font-serif text-4xl md:text-5xl font-normal text-white mb-6 leading-[1.2]">
              Let's Plan Your<br/>Next <span className="emerald-text italic">Masterpiece.</span>
            </h2>
            
            <p className="text-white/50 mb-12 font-light text-sm tracking-wide">
              Reach out to us to schedule a tailored consultation. Our team is ready to listen to your vision and turn it into brilliant reality.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 glass flex items-center justify-center shrink-0 border-white/10">
                  <MapPin className="text-emerald-light" size={18} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-[10px] mb-2">Our Office</h4>
                  <p className="text-white/50 font-light text-xs">Opposite of Nesaria Kamil Madrasha, Mujgunni Gpo-9000<br/>Khalishpur, Khulna.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 glass flex items-center justify-center shrink-0 border-white/10">
                  <Phone className="text-emerald-light" size={18} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-[10px] mb-2">Phone</h4>
                  <p className="text-white/50 font-light text-xs">+8801719-227723<br/>+8801965419502</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 glass flex items-center justify-center shrink-0 border-white/10">
                  <Phone className="text-emerald-light" size={18} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-[10px] mb-2">Quick Contact Us</h4>
                  <p className="text-white/50 font-light text-xs">01719227723</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 glass flex items-center justify-center shrink-0 border-white/10">
                  <Facebook className="text-emerald-light" size={18} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-[10px] mb-2">Facebook</h4>
                  <a href="https://www.facebook.com/share/1DdD9k2jH1/" target="_blank" rel="noopener noreferrer" className="text-emerald-light font-light text-xs hover:underline transition-all">Greenview Events</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 glass flex items-center justify-center shrink-0 border-white/10">
                  <Mail className="text-emerald-light" size={18} />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-[10px] mb-2">Email</h4>
                  <p className="text-white/50 font-light text-xs">greenvieweventmanagement.bd@gmail.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass p-10 lg:p-12 border-white/10"
          >
            <h3 className="font-serif text-2xl text-white mb-8">Book A Consultation</h3>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/40 text-[9px] tracking-widest uppercase mb-2 font-bold">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-dark-surface border border-white/10 focus:border-emerald-light outline-none text-white px-4 py-3 transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-white/40 text-[9px] tracking-widest uppercase mb-2 font-bold">Phone</label>
                  <input 
                    type="tel" 
                    className="w-full bg-dark-surface border border-white/10 focus:border-emerald-light outline-none text-white px-4 py-3 transition-colors text-sm"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/40 text-[9px] tracking-widest uppercase mb-2 font-bold">Event Type</label>
                  <select className="w-full bg-dark-surface border border-white/10 focus:border-emerald-light outline-none text-white px-4 py-3 transition-colors appearance-none text-sm">
                    <option>Wedding</option>
                    <option>Corporate Event</option>
                    <option>Live Concert</option>
                    <option>Private Party</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white/40 text-[9px] tracking-widest uppercase mb-2 font-bold">Desired Date</label>
                  <input 
                    type="date" 
                    className="w-full bg-dark-surface border border-white/10 focus:border-emerald-light outline-none text-white px-4 py-3 transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/40 text-[9px] tracking-widest uppercase mb-2 font-bold">Message Details</label>
                <textarea 
                  rows={4}
                  className="w-full bg-dark-surface border border-white/10 focus:border-emerald-light outline-none text-white px-4 py-3 transition-colors resize-none text-sm"
                ></textarea>
              </div>

              <button className="w-full py-4 bg-emerald text-white hover:bg-emerald-light transition-colors font-bold tracking-widest uppercase text-[10px] rounded-sm">
                Send Inquiry
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
