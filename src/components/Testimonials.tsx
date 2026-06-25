import { motion } from 'motion/react';
import { Star, Quote, CheckCircle, Users } from 'lucide-react';
import { Review } from '../types';

export default function Testimonials() {
  const reviews: Review[] = [
    {
      id: 'rev-1',
      author: 'Sanam Baloch',
      rating: 5,
      date: '2 weeks ago',
      content: 'I booked the Premium Keratin Treatment and was blown away by the service. The stylists at Latifabad Unit 9 are highly professional. My hair has never felt this soft, shiny, and completely frizz-free! They served delicious green tea during my treatment, and the hygiene levels are impeccable.',
      service: 'Premium Keratin Treatment'
    },
    {
      id: 'rev-2',
      author: 'Ayesha Khan',
      rating: 5,
      date: '3 weeks ago',
      content: 'The Hydra-Glow Facial is amazing. I can see a visible difference in my skin texture. It feels deeply hydrated and looks glowing. The spa therapist explained every product before applying, which was very reassuring. Hyderabad needed a luxury spa destination like Kasa Bella!',
      service: 'Advanced Hydra-Glow Facial'
    },
    {
      id: 'rev-3',
      author: 'Zainab Raza',
      rating: 5,
      date: '1 month ago',
      content: 'I got a designer haircut and hair color transformation. They did a detailed face-shape assessment and selected the perfect rose gold shade. It looks incredibly rich and blends seamlessly. I am very picky about my hair, but Kasa Bella earned my absolute trust!',
      service: 'Couture Hair Color & Designer Cut'
    },
    {
      id: 'rev-4',
      author: 'Maria Qureshi',
      rating: 5,
      date: '1 month ago',
      content: 'The Relaxation Aromatherapy Spa Session was heaven on earth. The suite is silent, smells of lavender and roses, and features beautiful low ambient lighting. The hot stones melted away all the tension in my back. Extremely professional specialists. Will definitely return next week!',
      service: 'Relaxation Aromatherapy Massage'
    }
  ];

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-brand-bg-secondary relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full bg-brand-bg blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold text-brand-pink tracking-[0.25em] uppercase block mb-3">
            Guest Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-brand-text mb-4">
            Words From Our <span className="luxury-text-gradient">Cherished Clients</span>
          </h2>
          <div className="w-16 h-0.5 bg-brand-pink mx-auto mb-6" />
          <p className="text-sm sm:text-base text-brand-muted font-light leading-relaxed">
            Discover why Kasa Bella Hair Salon & Spa maintains a consistent 5.0-star rating from local guests who value premium luxury care.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((rev, index) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-brand-card p-6 sm:p-8 rounded-2xl border border-brand-border shadow-xs hover:shadow-md transition-all duration-300 relative flex flex-col justify-between"
            >
              {/* Floating Quotes icon */}
              <div className="absolute top-6 right-8 text-brand-pink/5 group-hover:text-brand-pink/10 transition-colors pointer-events-none">
                <Quote className="w-16 h-16 fill-current" />
              </div>

              <div>
                {/* Author Info & Rating */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-brand-text">
                      {rev.author}
                    </h3>
                    <div className="flex items-center space-x-1 mt-1 text-xs text-brand-muted">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Verified Guest</span>
                      <span className="mx-1">&bull;</span>
                      <span className="font-mono text-[10px]">{rev.date}</span>
                    </div>
                  </div>
                  
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Review Body */}
                <p className="text-xs sm:text-sm text-brand-muted font-light leading-relaxed mb-6 font-sans">
                  "{rev.content}"
                </p>
              </div>

              {/* Service Tag */}
              <div className="pt-4 border-t border-brand-border/45 flex items-center justify-between text-brand-rosegold text-xs font-semibold uppercase tracking-wider">
                <span className="bg-brand-bg-secondary px-3 py-1 rounded-full text-[10px] border border-brand-pink/10">
                  {rev.service}
                </span>
                <span className="text-[10px] font-mono text-brand-muted font-medium">
                  5.0 Google Rating
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Reviews Aggregation Banner */}
        <div className="mt-16 bg-brand-card border border-brand-border rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-3xl mx-auto shadow-xs">
          <div className="flex items-center space-x-4">
            <div className="bg-brand-bg-secondary rounded-full w-12 h-12 flex items-center justify-center text-brand-pink">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-brand-text">
                Join 26+ Thrilled Visitors
              </h4>
              <p className="text-xs text-brand-muted font-sans mt-0.5">
                We are proud to serve the Hyderabad community with an unblemished premium standard.
              </p>
            </div>
          </div>
          <a
            href="https://wa.me/923337874397?text=Hello%20KASA%20BELLA%2C%20I%20would%20like%20to%20book%20a%20salon%20or%20spa%20appointment."
            target="_blank"
            referrerPolicy="no-referrer"
            className="text-xs font-bold text-brand-pink hover:text-brand-pink/80 flex items-center space-x-1.5 shrink-0"
          >
            <span>Read All Google Reviews</span>
            <span>&rarr;</span>
          </a>
        </div>

      </div>
    </section>
  );
}
