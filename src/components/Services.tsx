import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors, Sparkles, Heart, ChevronRight, Check } from 'lucide-react';
import { Service } from '../types';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<'hair' | 'spa' | 'beauty'>('hair');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const servicesData: Service[] = [
    // Hair Studio Category
    {
      id: 'hair-1',
      name: 'Designer Haircut & Styling',
      duration: '45 mins',
      price: 'PKR 3,500',
      description: 'Consultation, luxury botanical hair wash, precision architectural cut, blowdry, and bespoke style sculpting.',
      category: 'hair'
    },
    {
      id: 'hair-2',
      name: 'Organic Hair Nourishing Treatment',
      duration: '60 mins',
      price: 'PKR 6,500',
      description: 'Infusion of bio-active lipids, protein reconstructors, and deep hydration sealers to cure parched hair.',
      category: 'hair'
    },
    {
      id: 'hair-3',
      name: 'Signature Keratin Smooth Infusion',
      duration: '150 mins',
      price: 'PKR 14,000',
      description: 'Premium formalide-free smoothing formula designed to eradicate frizz, rebuild tensile strength, and deliver mirror-like shine.',
      category: 'hair'
    },
    {
      id: 'hair-4',
      name: 'Haute Couture Hair Coloring',
      duration: '120 mins',
      price: 'PKR 12,500',
      description: 'Balayage, ombre, or high-definition highlights using certified low-ammonia formulas that protect the integrity of the hair fibers.',
      category: 'hair'
    },
    
    // Spa & Relaxation Category
    {
      id: 'spa-1',
      name: 'Relaxation Aromatherapy Therapy',
      duration: '60 mins',
      price: 'PKR 8,000',
      description: 'Full body restorative session utilizing heated biological oils, custom rose blends, and rhythmic tension-release techniques.',
      category: 'spa'
    },
    {
      id: 'spa-2',
      name: 'Rejuvenating Deep Tissue Spa',
      duration: '90 mins',
      price: 'PKR 11,500',
      description: 'An intensive localized physical therapy designed to alleviate chronic stiffness, improve alignment, and flush toxins.',
      category: 'spa'
    },
    {
      id: 'spa-3',
      name: 'Imperial Dead Sea Body Polish',
      duration: '75 mins',
      price: 'PKR 9,500',
      description: 'Exfoliation with mineral salts, organic oil essences, and high-frequency moisturizing wrap for velvet-soft skin.',
      category: 'spa'
    },
    {
      id: 'spa-4',
      name: 'Deluxe Foot & Hand Hot Stone Spa',
      duration: '45 mins',
      price: 'PKR 5,000',
      description: 'Therapeutic pressure points massage using volcanic Basalt stones to restore bio-energy levels and soothe limbs.',
      category: 'spa'
    },

    // Beauty & Facials Category
    {
      id: 'beauty-1',
      name: 'Advanced Hydra-Glow Facial',
      duration: '75 mins',
      price: 'PKR 8,500',
      description: 'Multistep medical-grade vacuum exfoliation, hydration pore infusion, and deep micro-current lift for immediate radiance.',
      category: 'beauty'
    },
    {
      id: 'beauty-2',
      name: 'Gold Radiance Collagen Facial',
      duration: '90 mins',
      price: 'PKR 12,000',
      description: 'Premium gold-nano foil application, elastin synthesis induction, and lymphatic facial drainage for anti-aging results.',
      category: 'beauty'
    },
    {
      id: 'beauty-3',
      name: 'Luxury Spa Manicure & Pedicure',
      duration: '90 mins',
      price: 'PKR 6,000',
      description: 'Deep cuticle therapy, organic salt scrub, massage masks, premium paraffin wax bath, and precision polish.',
      category: 'beauty'
    },
    {
      id: 'beauty-4',
      name: 'The Empress Wellness Package',
      duration: '180 mins',
      price: 'PKR 22,000',
      description: 'Designer hair cut & style, Signature Facial, Relaxation Aromatherapy, and Luxury Spa Pedicure for complete transformation.',
      category: 'beauty'
    }
  ];

  const filteredServices = servicesData.filter(s => s.category === activeCategory);

  const handleSelectService = (name: string) => {
    onSelectService(name);
    // Visual feedback
    if (selectedServices.includes(name)) {
      setSelectedServices(selectedServices.filter(item => item !== name));
    } else {
      setSelectedServices([...selectedServices, name]);
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-brand-bg relative overflow-hidden">
      {/* Visual Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-bg-secondary blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-brand-bg-secondary blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold text-brand-pink tracking-[0.25em] uppercase block mb-3">
            Service Menu
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-brand-text mb-4">
            Our Premium <span className="luxury-text-gradient">Treatment Collections</span>
          </h2>
          <div className="w-16 h-0.5 bg-brand-pink mx-auto mb-6" />
          <p className="text-sm sm:text-base text-brand-muted font-light leading-relaxed">
            All Kasa Bella beauty services are conducted by experienced, certified specialists using the absolute highest tier of clinically approved aesthetic products.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex justify-center space-x-2 sm:space-x-4 mb-12 border-b border-brand-border pb-4 max-w-xl mx-auto">
          {[
            { id: 'hair', label: 'Hair Studio', icon: Scissors },
            { id: 'spa', label: 'Spa & Massage', icon: Heart },
            { id: 'beauty', label: 'Facials & Beauty', icon: Sparkles }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as 'hair' | 'spa' | 'beauty')}
                className={`flex items-center space-x-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-brand-pink text-white shadow-md shadow-brand-pink/15 scale-105'
                    : 'text-brand-text hover:bg-brand-bg-secondary border border-transparent hover:border-brand-border'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Services Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <AnimatePresence mode="wait">
            {filteredServices.map((service, index) => {
              const isSelected = selectedServices.includes(service.name);
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                  className={`bg-brand-card rounded-2xl border p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${
                    isSelected 
                      ? 'border-brand-pink ring-2 ring-brand-pink/20 shadow-md' 
                      : 'border-brand-border shadow-xs'
                  }`}
                >
                  {/* Subtle top light bar */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-pink/10 to-brand-rosegold/10 group-hover:from-brand-pink/40 group-hover:to-brand-rosegold/40 transition-all duration-500" />
                  
                  <div>
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-text leading-snug">
                        {service.name}
                      </h3>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-semibold text-brand-pink font-mono tracking-tight">
                          {service.price}
                        </p>
                        <p className="text-[10px] text-brand-muted/80 uppercase tracking-widest mt-0.5 font-mono">
                          {service.duration}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-brand-muted font-light leading-relaxed mb-6 font-sans">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-brand-border/40 mt-auto">
                    <span className="text-[10px] sm:text-xs font-medium text-brand-rosegold uppercase tracking-widest flex items-center">
                      Premium Wellness Care
                    </span>
                    <button
                      onClick={() => handleSelectService(service.name)}
                      className={`text-xs font-semibold px-4 py-2.5 rounded-full flex items-center space-x-1.5 transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-600 text-white'
                          : 'bg-brand-bg-secondary text-brand-pink border border-brand-pink/20 hover:bg-brand-pink hover:text-white'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Selected</span>
                        </>
                      ) : (
                        <>
                          <span>Book Treatment</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Bottom Banner */}
        <div className="bg-brand-bg-secondary border border-brand-border/60 rounded-3xl p-8 mt-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left max-w-xl">
            <h4 className="font-serif text-lg sm:text-xl font-bold text-brand-text mb-2">
              Looking for a Customized Spa Day?
            </h4>
            <p className="text-xs sm:text-sm text-brand-muted font-light leading-relaxed">
              Contact our concierge service directly on WhatsApp. We design bespoke, multi-treatment itineraries complete with private wellness rooms, premium refreshments, and custom styling.
            </p>
          </div>
          <a
            href="https://wa.me/923337874397?text=Hello%20KASA%20BELLA%20HAIR%20SALON%20%26%20SPA%2C%20I%20would%20like%20to%20learn%20more%20about%20customized%20spa%20packages."
            target="_blank"
            referrerPolicy="no-referrer"
            className="bg-brand-pink text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full hover:bg-brand-pink/90 hover:shadow-md transition-all duration-300 shrink-0 cursor-pointer"
          >
            Inquire For Packages
          </a>
        </div>
      </div>
    </section>
  );
}
