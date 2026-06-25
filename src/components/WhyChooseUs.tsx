import { motion } from 'motion/react';
import { Award, Users, Shield, Sparkles, Droplet, Smile } from 'lucide-react';

export default function WhyChooseUs() {
  const points = [
    {
      title: 'Certified Beauty Experts',
      desc: 'All aesthetic therapists hold master clinical certifications and undergo regular professional audits.',
      icon: Award
    },
    {
      title: 'Professional Stylists',
      desc: 'Our couture team possesses global training, ensuring elite precision haircuts, and advanced coloring.',
      icon: Users
    },
    {
      title: 'Premium Products',
      desc: 'We strictly apply organic, toxin-free, chemical-controlled premium salon formulations.',
      icon: Droplet
    },
    {
      title: 'Luxury Experience',
      desc: 'Featuring private relaxation suites, premium herbal tea bars, soft ambient lighting, and complete peace.',
      icon: Sparkles
    },
    {
      title: 'Hygienic Environment',
      desc: 'We follow absolute medical-grade sanitation of styling tools, therapy linens, and active air filtration.',
      icon: Shield
    },
    {
      title: 'Client Satisfaction',
      desc: 'Consistent 5.0 Google rating backed by genuine reviews praising our personal care and elite results.',
      icon: Smile
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 lg:py-28 bg-brand-bg relative overflow-hidden">
      {/* Abstract Design Elements */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-brand-bg-secondary blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-brand-bg-secondary blur-3xl opacity-45 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Why Choose Us Left: Big Typography Headline */}
          <div className="lg:col-span-4 space-y-6 text-center lg:text-left">
            <span className="text-xs font-semibold text-brand-pink tracking-[0.25em] uppercase block">
              Our Excellence
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-brand-text leading-tight">
              Why Kasa Bella <br className="hidden lg:inline" />
              is Hyderabad’s <br className="hidden lg:inline" />
              <span className="luxury-text-gradient font-italic">Prime Destination</span>
            </h2>
            <div className="w-16 h-0.5 bg-brand-pink mx-auto lg:mx-0 mb-6" />
            <p className="text-sm sm:text-base text-brand-muted font-light leading-relaxed font-sans">
              We have painstakingly built a culture of wellness and precise aesthetic detail that separates Kasa Bella from conventional local hair salons. From custom aromatherapy scents to clinical-level tool sanitation, we care for you thoroughly.
            </p>

            {/* Micro rating display */}
            <div className="bg-brand-bg-secondary p-5 rounded-2xl border border-brand-pink/15 inline-flex items-center space-x-4 mt-4">
              <div className="bg-brand-pink text-white rounded-xl w-12 h-12 flex items-center justify-center font-bold text-lg font-mono">
                5.0
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-brand-text">Unparalleled Quality</p>
                <p className="text-[10px] text-brand-muted uppercase tracking-wider mt-0.5">Tested & Approved by Guests</p>
              </div>
            </div>
          </div>

          {/* Why Choose Us Right: Key points list */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {points.map((point, index) => {
              const Icon = point.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ scale: 1.02, border: '1px solid #D96C9D' }}
                  className="bg-brand-card p-6 sm:p-8 rounded-2xl border border-brand-border shadow-xs hover:shadow-md transition-all duration-300 flex items-start space-x-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-bg-secondary flex items-center justify-center text-brand-pink shrink-0 border border-brand-pink/10">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-brand-text font-serif mb-1.5">
                      {point.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-sans font-light">
                      {point.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
