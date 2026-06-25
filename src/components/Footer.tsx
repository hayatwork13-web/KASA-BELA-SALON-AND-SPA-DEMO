import { Heart, Facebook, Instagram, MessageCircle, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-brand-text text-white/90 pt-16 pb-8 relative overflow-hidden border-t border-brand-border/10">
      {/* Visual background lines */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="w-full h-full border-t border-white border-l border-white grid grid-cols-6 grid-rows-6" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top footer row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-white/10">
          
          {/* Logo & Description */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2 cursor-pointer group" onClick={handleScrollTop}>
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-brand-pink to-brand-rosegold flex items-center justify-center text-white">
                <Heart className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold tracking-[0.15em] text-white">
                  KASA BELLA
                </h3>
                <p className="text-[8px] tracking-[0.3em] uppercase text-brand-pink font-semibold">
                  Salon & Premium Spa
                </p>
              </div>
            </div>
            
            <p className="text-xs text-white/60 font-light leading-relaxed max-w-sm">
              Hyderabad’s premier multi-treatment destination combining clinical physical aesthetics with holistic physiological rest. Indulge in designer hair styles, premium smoothing therapies, and high-performance spa sessions.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-brand-pink/20 hover:text-brand-pink border border-white/15 hover:border-brand-pink flex items-center justify-center transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-brand-pink/20 hover:text-brand-pink border border-white/15 hover:border-brand-pink flex items-center justify-center transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/923337874397"
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-emerald-600/20 hover:text-emerald-500 border border-white/15 hover:border-emerald-500 flex items-center justify-center transition-all duration-200"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="font-serif text-sm font-bold tracking-wider text-brand-pink uppercase">
              Quick Navigation
            </h4>
            <div className="flex flex-col space-y-2.5 text-xs text-white/60 font-medium">
              <button
                onClick={() => handleScrollToSection('about')}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                About Our Sanctuary
              </button>
              <button
                onClick={() => handleScrollToSection('services')}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Treatment Catalog
              </button>
              <button
                onClick={() => handleScrollToSection('signature')}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Signature Packages
              </button>
              <button
                onClick={() => handleScrollToSection('why-choose-us')}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Why Choose Us
              </button>
              <button
                onClick={() => handleScrollToSection('testimonials')}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Guest Reviews
              </button>
              <button
                onClick={() => handleScrollToSection('contact')}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Contact & Map
              </button>
            </div>
          </div>

          {/* Services Links Column */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="font-serif text-sm font-bold tracking-wider text-brand-pink uppercase">
              Our Collections
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-white/60">
              <button
                onClick={() => handleScrollToSection('services')}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Hair Cutting & Styling
              </button>
              <button
                onClick={() => handleScrollToSection('services')}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Organic Hair Nutrition
              </button>
              <button
                onClick={() => handleScrollToSection('services')}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Keratin Smooth Infusions
              </button>
              <button
                onClick={() => handleScrollToSection('services')}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Fashion Color Balayage
              </button>
              <button
                onClick={() => handleScrollToSection('services')}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Aromatherapy Massage
              </button>
              <button
                onClick={() => handleScrollToSection('services')}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Advanced Dermal Facials
              </button>
              <button
                onClick={() => handleScrollToSection('services')}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Luxury Spa Pedicures
              </button>
              <button
                onClick={() => handleScrollToSection('services')}
                className="hover:text-white transition-colors text-left cursor-pointer"
              >
                Elite All-Inclusive Bundles
              </button>
            </div>
          </div>

        </div>

        {/* Bottom row: Copyright & Scroll top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <div>
            <p>&copy; {currentYear} KASA BELLA HAIR SALON & SPA. All Rights Reserved.</p>
            <p className="mt-1 font-light">
              Latifabad Unit No. 9, Latifabad Unit 9, Hyderabad, Pakistan.
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-white/40 font-medium">5.0 Star Rated Salon & Spa</span>
            <button
              onClick={handleScrollTop}
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-brand-pink hover:text-white flex items-center justify-center border border-white/10 transition-all cursor-pointer"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4 animate-bounce" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
