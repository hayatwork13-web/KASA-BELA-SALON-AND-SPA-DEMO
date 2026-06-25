import { motion } from 'motion/react';
import { Sparkles, Users, Award, Shield, UserCheck, CheckCircle2 } from 'lucide-react';

export default function AboutUs() {
  const highlights = [
    {
      title: 'Luxury Beauty Experience',
      desc: 'An exquisite sanctuary where premium beauty rituals meet complete stress relief, and tranquility.',
      icon: Sparkles
    },
    {
      title: 'Professional Stylists',
      desc: 'Master hair artisans who translate modern global runway trends into bespoke styles for your face shape.',
      icon: Users
    },
    {
      title: 'Spa Specialists',
      desc: 'Certified therapeutic practitioners trained in holistic anatomy, massage wellness, and facial diagnostics.',
      icon: Award
    },
    {
      title: 'Premium Products',
      desc: 'We formulate and apply exclusively premium, organic, toxic-free and luxury beauty compounds.',
      icon: Shield
    },
    {
      title: 'Personalized Client Care',
      desc: 'Every reservation begins with an active physical assessment to adapt products and style to you.',
      icon: UserCheck
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-brand-bg-secondary relative">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 rounded-full bg-brand-bg/30 blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* About Left: Editorial Layout instead of images */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-semibold text-brand-pink tracking-[0.25em] uppercase block">
              Our Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-brand-text leading-tight">
              A Private Sanctuary of <br />
              <span className="luxury-text-gradient font-italic">Indulgent Luxury</span>
            </h2>
            <p className="text-sm sm:text-base text-brand-muted font-light leading-relaxed font-sans">
              Kasa Bella Hair Salon & Spa is Hyderabad’s premier destination for high-end self-care. Since inception, our mission has been to provide a transcendent beauty experience that nurtures both physical glamour and deep psychological relaxation.
            </p>
            <p className="text-sm sm:text-base text-brand-muted font-light leading-relaxed font-sans">
              We stand against standard, hurried treatments. Every moment in Kasa Bella is tailored to the individual. Our atmosphere features low ambient acoustics, soft luxury lighting, premium rose-scented air diffusers, and state-of-the-art hygiene protocols.
            </p>

            {/* Custom Brand Values Card */}
            <div className="bg-brand-card p-6 rounded-2xl border border-brand-border shadow-sm mt-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-2 h-full bg-gradient-to-b from-brand-pink to-brand-rosegold" />
              <div className="flex items-start space-x-4">
                <CheckCircle2 className="w-6 h-6 text-brand-pink shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-base font-bold text-brand-text">Hyderabad’s 5.0 Star Jewel</h4>
                  <p className="text-xs text-brand-muted font-sans mt-1 leading-relaxed">
                    Our team brings international training and certifications to the Latifabad unit, raising local salon care to world-class standards.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* About Right: Features listing with interactive premium cards */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className={`bg-brand-card p-6 rounded-2xl border border-brand-border shadow-xs hover:shadow-md transition-all duration-300 ${
                      index === 4 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-brand-bg-secondary flex items-center justify-center text-brand-pink mb-4 border border-brand-pink/15">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-semibold text-brand-text mb-2 font-serif">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-sans font-light">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
