import { motion } from 'motion/react';
import { MessageCircle, Calendar, Star, ShieldCheck, Sparkles, Flame, Scissors, Eye } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  const whatsappUrl = "https://wa.me/923337874397?text=Hello%20KASA%20BELLA%20HAIR%20SALON%20%26%20SPA%2C%20I%20would%20like%20to%20book%20an%20appointment.";

  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-32 bg-brand-bg flex flex-col items-center">
      {/* Decorative background shapes for the Luxury feel */}
      <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-brand-bg-secondary blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-brand-bg-secondary blur-3xl opacity-50 pointer-events-none" />
      
      {/* Subtle abstract geometric lines/accents */}
      <div className="absolute top-[25%] left-[5%] w-24 h-24 border border-brand-pink/10 rounded-full pointer-events-none animate-pulse" />
      <div className="absolute top-[40%] right-[10%] w-32 h-32 border-2 border-brand-rosegold/5 rounded-full pointer-events-none" style={{ animationDuration: '6s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-6 flex flex-col text-center lg:text-left items-center lg:items-start">
            {/* Google Rating Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-brand-bg-secondary px-4 py-2 rounded-full border border-brand-pink/20 mb-6 shadow-sm"
            >
              <div className="flex items-center text-brand-pink">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs font-semibold text-brand-text tracking-wide uppercase font-sans">
                5.0 Stars (26+ Reviews)
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-brand-text tracking-tight leading-[1.1] mb-6"
            >
              Luxury Salon & <br className="hidden sm:inline" />
              <span className="luxury-text-gradient">Spa Experience</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg text-brand-muted font-light max-w-xl mb-8 leading-relaxed font-sans"
            >
              Experience premium beauty treatments, luxury hair services, rejuvenating spa therapies, and personalized wellness experiences designed to help you look and feel your best.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <button
                onClick={onBookClick}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-pink text-white font-medium text-sm sm:text-base hover:bg-brand-pink/90 active:scale-95 shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Appointment</span>
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm sm:text-base active:scale-95 shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>Chat On WhatsApp</span>
              </a>
            </motion.div>

            {/* Trust Seals */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mt-10 text-brand-muted/80 text-xs font-medium"
            >
              <div className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-rosegold" />
                <span>Certified Experts</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-brand-rosegold" />
                <span>Premium Formulations</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Flame className="w-4 h-4 text-brand-rosegold" />
                <span>Modern Spa Care</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Content - Instead of generic image, beautiful premium grid of luxury experience cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-12 lg:mt-0 w-full">
            
            {/* Card 1: Luxury Spa Experience */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-brand-card p-6 sm:p-8 rounded-2xl border border-brand-border shadow-sm flex flex-col justify-between h-60 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-bg-secondary rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110 duration-500" />
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-full bg-brand-bg-secondary flex items-center justify-center mb-4 text-brand-pink border border-brand-pink/10">
                  <Flame className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-text mb-2">Luxury Spa Experience</h3>
                <p className="text-xs text-brand-muted leading-relaxed font-sans font-light">
                  Rejuvenating aromatherapy and stress-relief massage therapies designed for total physiological rest and recovery.
                </p>
              </div>
              <span className="text-[10px] font-semibold text-brand-pink uppercase tracking-widest mt-4 flex items-center group-hover:translate-x-1 transition-transform duration-300">
                View Details &rarr;
              </span>
            </motion.div>

            {/* Card 2: Premium Hair Studio */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -5 }}
              className="bg-brand-card p-6 sm:p-8 rounded-2xl border border-brand-border shadow-sm flex flex-col justify-between h-60 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-bg-secondary rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110 duration-500" />
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-full bg-brand-bg-secondary flex items-center justify-center mb-4 text-brand-pink border border-brand-pink/10">
                  <Scissors className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-text mb-2">Premium Hair Studio</h3>
                <p className="text-xs text-brand-muted leading-relaxed font-sans font-light">
                  Couture haircutting, customized fashion coloring, and high-performance reconstruction treatments by elite hair artisans.
                </p>
              </div>
              <span className="text-[10px] font-semibold text-brand-pink uppercase tracking-widest mt-4 flex items-center group-hover:translate-x-1 transition-transform duration-300">
                Explore Studio &rarr;
              </span>
            </motion.div>

            {/* Card 3: Wellness Experience */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ y: -5 }}
              className="bg-brand-card p-6 sm:p-8 rounded-2xl border border-brand-border shadow-sm flex flex-col justify-between h-60 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-bg-secondary rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110 duration-500" />
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-full bg-brand-bg-secondary flex items-center justify-center mb-4 text-brand-pink border border-brand-pink/10">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-text mb-2">Wellness Experience</h3>
                <p className="text-xs text-brand-muted leading-relaxed font-sans font-light">
                  Custom facial skin nutrition, organic micro-peels, and luxury pampering rituals tailored to your skin signature.
                </p>
              </div>
              <span className="text-[10px] font-semibold text-brand-pink uppercase tracking-widest mt-4 flex items-center group-hover:translate-x-1 transition-transform duration-300">
                Learn More &rarr;
              </span>
            </motion.div>

            {/* Card 4: Client Satisfaction */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ y: -5 }}
              className="bg-gradient-to-tr from-brand-pink to-brand-rosegold text-white p-6 sm:p-8 rounded-2xl shadow-md flex flex-col justify-between h-60 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110 duration-500" />
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-4 text-white">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">5.0 Star Standard</h3>
                <p className="text-xs text-white/90 leading-relaxed font-sans font-light">
                  Consistently rated 5 stars on Google by 26+ verified local clients for outstanding aesthetic results and personal hospitality.
                </p>
              </div>
              <div className="flex items-center space-x-2 mt-4">
                <div className="flex text-amber-300">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-widest">
                  Verified Reviews
                </span>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
