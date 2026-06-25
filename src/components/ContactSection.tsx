import React, { useState } from 'react';
import { Phone, MessageCircle, Clock, MapPin, Send, CheckCircle, Navigation } from 'lucide-react';

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      alert('Please fill out all required fields.');
      return;
    }
    setIsSuccess(true);
    setFormState({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const businessHours = [
    { days: 'Monday - Friday', hours: '11:00 AM - 09:00 PM' },
    { days: 'Saturday', hours: '11:00 AM - 08:00 PM' },
    { days: 'Sunday', hours: '12:00 PM - 07:00 PM' }
  ];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-brand-bg-secondary relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold text-brand-pink tracking-[0.25em] uppercase block mb-3">
            Get in touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-brand-text mb-4">
            Contact & <span className="luxury-text-gradient">Salon Coordinates</span>
          </h2>
          <div className="w-16 h-0.5 bg-brand-pink mx-auto mb-6" />
          <p className="text-sm sm:text-base text-brand-muted font-light leading-relaxed">
            Have an inquiry or wish to schedule a private spa event? Our concierge desk is standing by to serve you. Reach us via phone, WhatsApp, or email.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Contact Details & Map Card (Left Side) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Quick Contact buttons */}
            <div className="bg-brand-card p-6 sm:p-8 rounded-2xl border border-brand-border shadow-xs space-y-4">
              <h3 className="font-serif text-lg font-bold text-brand-text mb-4">Direct Concierge Lines</h3>
              
              <a
                href="tel:+923337874397"
                className="flex items-center justify-between p-4 bg-brand-bg-secondary hover:bg-brand-pink/5 border border-brand-border rounded-xl transition-all duration-200 group"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-full bg-brand-pink/10 flex items-center justify-center text-brand-pink">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-brand-muted uppercase tracking-wider font-semibold">Call Our Desk</p>
                    <p className="text-sm font-bold text-brand-text">+92 333 7874397</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-brand-pink group-hover:translate-x-1 transition-transform">Call Now &rarr;</span>
              </a>

              <a
                href="https://wa.me/923337874397?text=Hello%20KASA%20BELLA%2C%20I%20would%20like%20to%20ask%20a%20question%20about%20your%20services."
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center justify-between p-4 bg-brand-bg-secondary hover:bg-brand-pink/5 border border-brand-border rounded-xl transition-all duration-200 group"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <MessageCircle className="w-4.5 h-4.5 fill-current" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-brand-muted uppercase tracking-wider font-semibold">WhatsApp Chat</p>
                    <p className="text-sm font-bold text-brand-text">Instant Assistance</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition-transform">Chat Now &rarr;</span>
              </a>
            </div>

            {/* Business Hours */}
            <div className="bg-brand-card p-6 sm:p-8 rounded-2xl border border-brand-border shadow-xs">
              <h3 className="font-serif text-lg font-bold text-brand-text mb-4 flex items-center space-x-2">
                <Clock className="w-5 h-5 text-brand-pink" />
                <span>Business Hours</span>
              </h3>
              <div className="space-y-3">
                {businessHours.map((bh, i) => (
                  <div key={i} className="flex justify-between items-center text-xs sm:text-sm border-b border-brand-border/40 pb-2.5 last:border-0 last:pb-0">
                    <span className="text-brand-text font-medium">{bh.days}</span>
                    <span className="text-brand-muted font-mono">{bh.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stylish Vector-style Location Card */}
            <div className="bg-brand-card p-6 sm:p-8 rounded-2xl border border-brand-border shadow-xs relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-bg-secondary rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-105" />
              
              <h3 className="font-serif text-lg font-bold text-brand-text mb-4 flex items-center space-x-2 relative z-10">
                <MapPin className="w-5 h-5 text-brand-pink" />
                <span>Find Us In Hyderabad</span>
              </h3>

              {/* Styled Abstract Map Block */}
              <div className="h-44 bg-brand-bg-secondary rounded-xl border border-brand-border mb-4 p-4 flex flex-col justify-between relative overflow-hidden">
                {/* Visual grid representations representing elegant streets */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <div className="w-full h-full border-b border-brand-pink border-r border-brand-pink grid grid-cols-4 grid-rows-4" />
                  <div className="absolute top-1/2 left-0 w-full h-1.5 bg-brand-pink/50 -rotate-12" />
                  <div className="absolute top-0 left-1/3 h-full w-1.5 bg-brand-pink/50 rotate-45" />
                </div>

                <div className="relative z-10 flex items-start space-x-2 bg-brand-card/90 backdrop-blur-xs p-2.5 rounded-lg shadow-xs max-w-[85%]">
                  <MapPin className="w-4 h-4 text-brand-pink shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold text-brand-text leading-tight">KASA BELLA</p>
                    <p className="text-[9px] text-brand-muted leading-tight mt-0.5">Latifabad Unit No. 9, Latifabad Unit 9, Hyderabad</p>
                  </div>
                </div>

                {/* Pin element */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="relative flex h-3 w-3 mb-1">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-pink opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-pink"></span>
                  </span>
                  <div className="bg-brand-text text-[8px] text-white font-semibold py-0.5 px-1.5 rounded-sm whitespace-nowrap shadow-xs uppercase tracking-wider">
                    Unit 9
                  </div>
                </div>

                <div className="flex justify-between items-end relative z-10">
                  <span className="text-[9px] text-brand-muted/70 font-mono">
                    Coords: 25.3582° N, 68.3475° E
                  </span>
                  <a
                    href="https://maps.google.com/?q=Kasa+Bella+Hair+Salon+and+Spa+Latifabad+Unit+9+Hyderabad"
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="bg-brand-pink text-white text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center space-x-1 hover:bg-brand-pink/95 shadow-xs"
                  >
                    <Navigation className="w-3 h-3 fill-current" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <p className="font-semibold text-brand-text">KASA BELLA HAIR SALON & SPA</p>
                <p className="text-brand-muted leading-relaxed">
                  9955+Q33 Azan, Latifabad Unit No. 9, Latifabad Unit 9, Hyderabad, 17000, Pakistan
                </p>
              </div>
            </div>

          </div>

          {/* Contact Inquiry Form (Right Side) */}
          <div className="lg:col-span-7 bg-brand-card rounded-3xl p-6 sm:p-10 border border-brand-border shadow-xs relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-pink to-brand-rosegold" />
            
            <div className="mb-6">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-text">Send Message Desk</h3>
              <p className="text-xs text-brand-muted mt-1">Have custom wedding/bridal bookings or general inquiries? Email us directly.</p>
            </div>

            {isSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex items-center space-x-2 text-xs sm:text-sm mb-6 animate-fadeIn">
                <CheckCircle className="w-5 h-5 shrink-0 text-emerald-600" />
                <span>Thank you! Your message has been securely submitted to Kasa Bella. A concierge representative will review and email you back shortly.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-brand-text uppercase tracking-wider block">
                    Full Name <span className="text-brand-pink">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Sanam Baloch"
                    className="w-full bg-brand-bg-secondary border border-brand-border/60 hover:border-brand-pink/50 focus:border-brand-pink rounded-xl py-3 px-4 text-xs sm:text-sm focus:outline-none transition-all"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-brand-text uppercase tracking-wider block">
                    Email Address <span className="text-brand-pink">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="sanam@example.com"
                    className="w-full bg-brand-bg-secondary border border-brand-border/60 hover:border-brand-pink/50 focus:border-brand-pink rounded-xl py-3 px-4 text-xs sm:text-sm focus:outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-brand-text uppercase tracking-wider block">
                  Subject / Occasion
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="e.g. Bridal Packages / Private Group Spa Reservation"
                  className="w-full bg-brand-bg-secondary border border-brand-border/60 hover:border-brand-pink/50 focus:border-brand-pink rounded-xl py-3 px-4 text-xs sm:text-sm focus:outline-none transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-brand-text uppercase tracking-wider block">
                  Detailed Message <span className="text-brand-pink">*</span>
                </label>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Please list your specific goals, hair concerns, or custom itinerary requests here..."
                  className="w-full bg-brand-bg-secondary border border-brand-border/60 hover:border-brand-pink/50 focus:border-brand-pink rounded-xl py-3 px-4 text-xs sm:text-sm focus:outline-none transition-all resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-pink hover:bg-brand-pink/90 text-white font-semibold py-4 rounded-xl text-xs sm:text-sm shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2"
              >
                <Send className="w-4.5 h-4.5" />
                <span>Submit Inquiry Form</span>
              </button>
            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
