import { Instagram, Twitter, Facebook, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-base border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 relative">
          
          {/* Logo & Intro */}
          <div className="col-span-1 lg:col-span-1">
            <a href="#home" className="flex items-center gap-3 mb-6">
              <img 
                src="/src/assets/images/greenview_logo_1779174239179.png" 
                alt="Greenview Events Logo" 
                className="h-12 w-12 object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="text-xl font-serif font-bold text-white tracking-widest uppercase align-middle">
                GREENVIEW<span className="emerald-text font-normal">EVENTS</span>
              </span>
            </a>
            <p className="text-white/40 font-light text-[11px] uppercase tracking-wider leading-relaxed mb-6">
              An award-winning event management company curating immersive experiences for global brands and private legacies.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-emerald-light hover:text-emerald-light transition-colors">
                <Instagram size={14} />
              </a>
              <a href="https://www.facebook.com/share/1DdD9k2jH1/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-emerald-light hover:text-emerald-light transition-colors">
                <Facebook size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-emerald-light hover:text-emerald-light transition-colors">
                <Twitter size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-emerald-light hover:text-emerald-light transition-colors">
                <Linkedin size={14} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/30 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li className="mb-4">
                <p className="text-white/40 text-[9px] uppercase tracking-widest font-bold mb-1">Quick Contact</p>
                <a href="tel:01719227723" className="text-emerald-light font-bold tracking-widest text-sm">01719227723</a>
              </li>
              {['Home', 'About Us', 'Our Services', 'Portfolio Gallery', 'Client Reviews'].map((item) => (
                <li key={item}>
                  <a href={`#${item.split(' ')[0].toLowerCase()}`} className="text-white/60 hover:text-emerald-light transition-colors text-xs uppercase tracking-widest font-semibold">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/30 mb-6">Services</h4>
            <ul className="space-y-4">
              {['Luxury Weddings', 'Corporate Events', 'Live Concerts', 'Private Parties', 'Stage Design'].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-white/60 hover:text-emerald-light transition-colors text-xs uppercase tracking-widest font-semibold">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/30 mb-6">Exclusive List</h4>
            <p className="text-white/40 text-[11px] uppercase tracking-wider leading-relaxed mb-4">
              Subscribe to receive updates on event trends, exclusive venues, and bespoke offers.
            </p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-transparent border border-white/20 border-r-0 px-4 py-3 text-white outline-none focus:border-emerald-light w-full text-[10px] tracking-widest placeholder:text-white/30"
              />
              <button className="bg-emerald text-white px-4 font-bold uppercase tracking-widest text-[10px] hover:bg-emerald-light transition-colors">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">
            &copy; {new Date().getFullYear()} Greenview Events. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-white/40 text-[10px] uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-emerald-light transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-light transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
