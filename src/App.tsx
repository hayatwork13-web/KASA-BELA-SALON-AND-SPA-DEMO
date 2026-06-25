import { useState, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import SignatureSpa from './components/SignatureSpa';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import BookingSection from './components/BookingSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { MessageCircle, Sparkles } from 'lucide-react';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const bookingSectionRef = useRef<HTMLElement>(null);

  const handleScrollToBooking = () => {
    if (bookingSectionRef.current) {
      bookingSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceAndScroll = (serviceName: string) => {
    setSelectedService(serviceName);
    setTimeout(() => {
      handleScrollToBooking();
    }, 100);
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text flex flex-col font-sans selection:bg-brand-pink/20 selection:text-brand-pink">
      
      {/* Premium Header/Navigation */}
      <Header onBookClick={handleScrollToBooking} />

      <main className="flex-grow">
        {/* Luxury Hero banner with stats */}
        <Hero onBookClick={handleScrollToBooking} />

        {/* Detailed brand overview */}
        <AboutUs />

        {/* Interactive detailed Service Catalog */}
        <Services onSelectService={handleSelectServiceAndScroll} />

        {/* Signature Showcases */}
        <SignatureSpa onSelectService={handleSelectServiceAndScroll} />

        {/* Brand Key Benefits */}
        <WhyChooseUs />

        {/* Guest Reviews & Plaque */}
        <Testimonials />

        {/* Conversion-Focused Interactive Booking Form */}
        <BookingSection 
          ref={bookingSectionRef} 
          selectedServiceName={selectedService} 
        />

        {/* Coordinates, Maps, and Custom Inquiry Forms */}
        <ContactSection />
      </main>

      {/* Symmetric Footer */}
      <Footer />

      {/* Floating Action Button (Direct WhatsApp Sync) */}
      <a
        href="https://wa.me/923337874397?text=Hello%20KASA%20BELLA%20HAIR%20SALON%20%26%20SPA%2C%20I%20would%20like%20to%20book%20an%20appointment."
        target="_blank"
        referrerPolicy="no-referrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-700 hover:scale-105 active:scale-95 text-white p-4 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center group"
        title="Direct WhatsApp Booking"
      >
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
        </span>
        <MessageCircle className="w-6 h-6 fill-current group-hover:rotate-6 transition-transform" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 ease-in-out whitespace-nowrap text-xs font-semibold tracking-wide">
          Direct Booking
        </span>
      </a>

      {/* Aesthetic Top Ambient Light bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-pink via-brand-rosegold to-brand-pink z-[9999]" />
    </div>
  );
}
