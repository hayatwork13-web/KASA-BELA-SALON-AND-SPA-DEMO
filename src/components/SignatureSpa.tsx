import { motion } from 'motion/react';
import { Star, Clock, Gift, ShieldCheck, CheckCircle, Sparkles } from 'lucide-react';
import { SignatureExperience } from '../types';

interface SignatureSpaProps {
  onSelectService: (serviceName: string) => void;
}

export default function SignatureSpa({ onSelectService }: SignatureSpaProps) {
  const experiences: SignatureExperience[] = [
    {
      id: 'sig-1',
      title: 'Luxury Hair Transformation',
      subtitle: 'Premium Makeover & Style Sculpting',
      duration: '90 mins',
      price: 'PKR 6,500',
      description: 'The ultimate bespoke hair metamorphosis tailored specifically to your facial silhouette and personal brand.',
      benefits: [
        'Personalized architectural face shape assessment',
        'Deep moisturizing fiber-repair botanical hair wash',
        'Bespoke hair design cut & dynamic volume blowdry',
        'Finishing application of organic oil shine serum'
      ],
      gradient: 'from-[#FFF1F6] to-[#FFE4F0]'
    },
    {
      id: 'sig-2',
      title: 'Premium Keratin Treatment',
      subtitle: 'Intensive Tensile Frizz Defense',
      duration: '180 mins',
      price: 'PKR 15,000',
      description: 'A professional-grade high-reconstruction treatment designed to restructure keratin bonds and deliver absolute smoothness.',
      benefits: [
        'Deep cleansing charcoal hair wash',
        'Pure nano-keratin bonding complex infusion',
        'Precision flat-iron thermal sealing',
        'Extended 4-6 months frizz-free humidity shield'
      ],
      gradient: 'from-[#FFF5F1] to-[#FEE7DC]'
    },
    {
      id: 'sig-3',
      title: 'Signature Facial Experience',
      subtitle: 'Holistic Skin Radiance Treatment',
      duration: '75 mins',
      price: 'PKR 9,000',
      description: 'A high-performance organic dermal treatment designed to deeply purify pores and restore cellular elasticity.',
      benefits: [
        'Premium marine-derived enzymatic exfoliation',
        'Detoxifying gentle botanical steam treatment',
        'Bio-active lipid nutrient facial massage',
        'Luminizing gold-infusion cooling jelly mask'
      ],
      gradient: 'from-[#F3F9F6] to-[#E2F2EB]'
    },
    {
      id: 'sig-4',
      title: 'Relaxation Spa Session',
      subtitle: 'Complete Somatic Restoration',
      duration: '90 mins',
      price: 'PKR 12,000',
      description: 'A transcendent full-body massage ritual created to ground the central nervous system and alleviate structural stress.',
      benefits: [
        'Soothing botanical essential oil aromatherapy',
        'Rhythmic tension-release Swedish therapy',
        'Targeted volcanic basalt hot stone placement',
        'Complimentary rose-tea post-session ritual'
      ],
      gradient: 'from-[#F5F2FA] to-[#E9E2F5]'
    },
    {
      id: 'sig-5',
      title: 'Beauty Wellness Package',
      subtitle: 'All-Inclusive Indulgence Bundle',
      duration: '240 mins',
      price: 'PKR 25,000',
      description: 'Our ultimate luxury combination designed for complete physical, aesthetic, and mental revitalization.',
      benefits: [
        'Signature Facial + Relaxation Spa Session',
        'Luxury Spa Manicure & Pedicure with massage',
        'Couture haircutting, hair wash, & style blowdry',
        'Exclusive VIP private treatment chamber access'
      ],
      gradient: 'from-[#FFF1F6] to-[#FCEEF5]'
    },
    {
      id: 'sig-6',
      title: 'VIP Salon Experience',
      subtitle: 'Elite Concierge Hair Service',
      duration: '150 mins',
      price: 'PKR 18,000',
      description: 'For individuals seeking the highest possible standard of private hair care, coloring, and custom-styled excellence.',
      benefits: [
        'Bespoke master-stylist coloring consultation',
        'Full custom balayage or high-definition highlights',
        'Post-color intense peptide structural seal',
        'Dedicated styling station with premium beverages'
      ],
      gradient: 'from-[#FCF9F2] to-[#F5ECE2]'
    }
  ];

  return (
    <section id="signature" className="py-20 lg:py-28 bg-brand-bg-secondary relative">
      <div className="absolute top-0 left-1/4 w-[60vw] h-[60vw] rounded-full bg-brand-bg blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold text-brand-pink tracking-[0.25em] uppercase block mb-3">
            Exclusive Packages
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-brand-text mb-4">
            Signature <span className="luxury-text-gradient">Spa Experiences</span>
          </h2>
          <div className="w-16 h-0.5 bg-brand-pink mx-auto mb-6" />
          <p className="text-sm sm:text-base text-brand-muted font-light leading-relaxed">
            Meticulously developed wellness journeys that integrate clinical results with deep relaxation. Discover Kasa Bella’s top-voted guest rituals.
          </p>
        </div>

        {/* Showcases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              whileHover={{ y: -6 }}
              className={`bg-brand-card rounded-2xl border border-brand-border/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden relative group`}
            >
              {/* Card top banner with category specific soft background */}
              <div className={`p-6 sm:p-8 bg-gradient-to-br ${exp.gradient} border-b border-brand-border/40 relative overflow-hidden`}>
                <div className="absolute top-2 right-2 opacity-5 scale-150 pointer-events-none">
                  <Sparkles className="w-24 h-24 text-brand-pink" />
                </div>
                
                <div className="flex items-center justify-between mb-3 relative z-10">
                  <div className="flex items-center space-x-1 bg-brand-pink/10 text-brand-pink px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    <Star className="w-3 h-3 fill-current" />
                    <span>Highly Rated</span>
                  </div>
                  <div className="flex items-center space-x-1 text-brand-muted text-[10px] font-medium uppercase tracking-widest font-mono">
                    <Clock className="w-3.5 h-3.5 text-brand-pink/70" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-text leading-tight group-hover:text-brand-pink transition-colors duration-300">
                  {exp.title}
                </h3>
                <p className="text-xs text-brand-rosegold/90 font-medium tracking-wide mt-1 uppercase font-sans">
                  {exp.subtitle}
                </p>
              </div>

              {/* Card Body & Benefits */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <p className="text-xs sm:text-sm text-brand-muted leading-relaxed font-sans mb-6 font-light">
                    {exp.description}
                  </p>

                  <h4 className="text-xs font-bold text-brand-text uppercase tracking-widest mb-3 flex items-center space-x-1.5">
                    <Gift className="w-3.5 h-3.5 text-brand-pink" />
                    <span>Included Benefits</span>
                  </h4>
                  <ul className="space-y-2 mb-8">
                    {exp.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start space-x-2 text-xs text-brand-muted font-sans leading-relaxed">
                        <CheckCircle className="w-4 h-4 text-brand-pink shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price and CTA */}
                <div className="pt-6 border-t border-brand-border/40 flex items-center justify-between mt-auto">
                  <div>
                    <span className="text-[10px] text-brand-muted/70 uppercase tracking-widest block font-mono">
                      All-Inclusive
                    </span>
                    <span className="text-lg font-bold text-brand-text font-mono tracking-tight">
                      {exp.price}
                    </span>
                  </div>
                  <button
                    onClick={() => onSelectService(exp.title)}
                    className="bg-brand-pink text-white text-xs font-semibold px-5 py-3 rounded-full hover:bg-brand-pink/90 active:scale-95 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer flex items-center space-x-1"
                  >
                    <span>Instant Reservation</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-16 text-brand-muted text-xs font-medium text-center bg-brand-card py-4 px-6 rounded-full border border-brand-border max-w-2xl mx-auto shadow-xs">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>Our VIP Guarantee: If you are not 100% satisfied with your service, your personal specialist will re-sculpt it immediately.</span>
        </div>
      </div>
    </section>
  );
}
