import { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, Heart } from 'lucide-react';

interface HeaderProps {
  onBookClick: () => void;
}

export default function Header({ onBookClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-brand-bg/95 backdrop-blur-md shadow-sm border-b border-brand-border py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-pink to-brand-rosegold flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-300">
              <Heart className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="font-serif text-lg sm:text-2xl font-bold tracking-[0.15em] text-brand-text leading-none">
                KASA BELLA
              </h1>
              <p className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-brand-pink font-semibold mt-0.5">
                Salon & Premium Spa
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-sm font-medium text-brand-text hover:text-brand-pink transition-colors duration-200 cursor-pointer"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-sm font-medium text-brand-text hover:text-brand-pink transition-colors duration-200 cursor-pointer"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('signature')}
              className="text-sm font-medium text-brand-text hover:text-brand-pink transition-colors duration-200 cursor-pointer"
            >
              Signature Spa
            </button>
            <button
              onClick={() => scrollToSection('why-choose-us')}
              className="text-sm font-medium text-brand-text hover:text-brand-pink transition-colors duration-200 cursor-pointer"
            >
              Why Us
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="text-sm font-medium text-brand-text hover:text-brand-pink transition-colors duration-200 cursor-pointer"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-sm font-medium text-brand-text hover:text-brand-pink transition-colors duration-200 cursor-pointer"
            >
              Contact
            </button>
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+923337874397"
              className="flex items-center space-x-2 text-sm font-medium text-brand-text hover:text-brand-pink transition-colors duration-200"
            >
              <Phone className="w-4 h-4 text-brand-pink" />
              <span>+92 333 7874397</span>
            </a>
            <button
              onClick={onBookClick}
              className="bg-brand-pink text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full hover:bg-brand-pink/90 transition-all duration-300 hover:shadow-md cursor-pointer flex items-center space-x-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={onBookClick}
              className="bg-brand-pink text-white p-2 rounded-full hover:bg-brand-pink/90 transition-all duration-200"
              title="Book Appointment"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-brand-text hover:text-brand-pink transition-colors focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-brand-bg border-b border-brand-border absolute top-full left-0 right-0 shadow-lg px-4 pt-4 pb-6 space-y-4 animate-fadeIn">
          <div className="flex flex-col space-y-3">
            <button
              onClick={() => scrollToSection('about')}
              className="text-left py-2 text-base font-medium text-brand-text hover:text-brand-pink border-b border-brand-border/30 pb-2"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-left py-2 text-base font-medium text-brand-text hover:text-brand-pink border-b border-brand-border/30 pb-2"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('signature')}
              className="text-left py-2 text-base font-medium text-brand-text hover:text-brand-pink border-b border-brand-border/30 pb-2"
            >
              Signature Spa
            </button>
            <button
              onClick={() => scrollToSection('why-choose-us')}
              className="text-left py-2 text-base font-medium text-brand-text hover:text-brand-pink border-b border-brand-border/30 pb-2"
            >
              Why Us
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="text-left py-2 text-base font-medium text-brand-text hover:text-brand-pink border-b border-brand-border/30 pb-2"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-left py-2 text-base font-medium text-brand-text hover:text-brand-pink pb-2"
            >
              Contact
            </button>
          </div>
          <div className="pt-2 flex flex-col space-y-3">
            <a
              href="tel:+923337874397"
              className="flex items-center space-x-3 text-base font-medium text-brand-text justify-center py-2 bg-brand-bg-secondary rounded-lg border border-brand-border"
            >
              <Phone className="w-5 h-5 text-brand-pink" />
              <span>+92 333 7874397</span>
            </a>
            <button
              onClick={onBookClick}
              className="w-full bg-brand-pink text-white text-base font-medium py-3 rounded-lg text-center"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
