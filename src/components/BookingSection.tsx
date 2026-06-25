import React, { useState, forwardRef } from 'react';
import { Calendar, Clock, User, Phone, CheckCircle2, MessageCircle, Sparkles, AlertCircle } from 'lucide-react';
import { BookingFormState } from '../types';

interface BookingSectionProps {
  selectedServiceName: string;
}

const BookingSection = forwardRef<HTMLElement, BookingSectionProps>(
  ({ selectedServiceName }, ref) => {
    const [formData, setFormData] = useState<BookingFormState>({
      name: '',
      phone: '',
      service: selectedServiceName || '',
      date: '',
      time: '',
      notes: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [validationError, setValidationError] = useState('');

    React.useEffect(() => {
      if (selectedServiceName) {
        setFormData(prev => ({ ...prev, service: selectedServiceName }));
      }
    }, [selectedServiceName]);

    const servicesList = [
      'Designer Haircut & Styling',
      'Organic Hair Nourishing Treatment',
      'Signature Keratin Smooth Infusion',
      'Haute Couture Hair Coloring',
      'Relaxation Aromatherapy Therapy',
      'Rejuvenating Deep Tissue Spa',
      'Imperial Dead Sea Body Polish',
      'Deluxe Foot & Hand Hot Stone Spa',
      'Advanced Hydra-Glow Facial',
      'Gold Radiance Collagen Facial',
      'Luxury Spa Manicure & Pedicure',
      'The Empress Wellness Package',
      'Luxury Hair Transformation',
      'Premium Keratin Treatment',
      'Signature Facial Experience',
      'Relaxation Spa Session',
      'Beauty Wellness Package',
      'VIP Salon Experience'
    ];

    const timeSlots = [
      '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', 
      '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', 
      '07:00 PM', '08:00 PM'
    ];

    const handleInputChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
      setValidationError('');
    };

    const handleFormSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      
      if (!formData.name.trim() || !formData.phone.trim() || !formData.service || !formData.date || !formData.time) {
        setValidationError('Please fill out all the fields to secure your reservation slot.');
        return;
      }

      setIsSubmitted(true);
    };

    // Generate custom WhatsApp URL based on user form selections
    const getWhatsAppUrl = () => {
      const intro = `Hello KASA BELLA HAIR SALON & SPA,%0A%0AI would like to book a luxury appointment with the following details:%0A%0A`;
      const nameLine = `*Name:* ${encodeURIComponent(formData.name)}%0A`;
      const phoneLine = `*Phone:* ${encodeURIComponent(formData.phone)}%0A`;
      const serviceLine = `*Service:* ${encodeURIComponent(formData.service)}%0A`;
      const dateLine = `*Date:* ${encodeURIComponent(formData.date)}%0A`;
      const timeLine = `*Time:* ${encodeURIComponent(formData.time)}%0A`;
      const notesLine = formData.notes.trim() ? `*Special Request:* ${encodeURIComponent(formData.notes)}%0A` : '';
      const outro = `%0APlease confirm my appointment availability. Thank you!`;

      return `https://wa.me/923337874397?text=${intro}${nameLine}${phoneLine}${serviceLine}${dateLine}${timeLine}${notesLine}${outro}`;
    };

    const handleReset = () => {
      setFormData({
        name: '',
        phone: '',
        service: '',
        date: '',
        time: '',
        notes: ''
      });
      setIsSubmitted(false);
    };

    return (
      <section id="booking" ref={ref} className="py-20 lg:py-28 bg-brand-bg relative overflow-hidden">
        {/* Design Dividers and Blurs */}
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-brand-bg-secondary blur-3xl opacity-60 pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-brand-bg-secondary blur-3xl opacity-50 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Side: Conversion and Hospitality Information */}
            <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
              <span className="text-xs font-semibold text-brand-pink tracking-[0.25em] uppercase block">
                Reservations
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-brand-text leading-tight">
                Secure Your <br />
                <span className="luxury-text-gradient font-italic">Indulgent Escape</span>
              </h2>
              <div className="w-16 h-0.5 bg-brand-pink mx-auto lg:mx-0 mb-6" />
              
              <p className="text-sm sm:text-base text-brand-muted font-light leading-relaxed">
                Step away from the rush of daily life. Enter a private sanctuary where high-end cosmetology and therapeutic physical massage merge.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-start space-x-3 text-left">
                  <div className="w-5 h-5 rounded-full bg-brand-bg-secondary flex items-center justify-center text-brand-pink shrink-0 mt-0.5">
                    <span>✓</span>
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-semibold text-brand-text">Zero Wait Time booking</h4>
                    <p className="text-xs text-brand-muted">Your specialist will be dedicated entirely to you during your booked slot.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-left">
                  <div className="w-5 h-5 rounded-full bg-brand-bg-secondary flex items-center justify-center text-brand-pink shrink-0 mt-0.5">
                    <span>✓</span>
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-semibold text-brand-text">Free Hair-Care Consultation</h4>
                    <p className="text-xs text-brand-muted">Complimentary diagnostic review included in every haircutting and coloring session.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-left">
                  <div className="w-5 h-5 rounded-full bg-brand-bg-secondary flex items-center justify-center text-brand-pink shrink-0 mt-0.5">
                    <span>✓</span>
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-semibold text-brand-text">Aroma & Tea Service</h4>
                    <p className="text-xs text-brand-muted">Complimentary signature herbal teas, fresh green drinks, and rose aromatherapy diffusers during spa visits.</p>
                  </div>
                </div>
              </div>

              {/* Verified Contact Card */}
              <div className="bg-brand-bg-secondary p-5 rounded-2xl border border-brand-border/60 text-left">
                <p className="text-xs text-brand-muted">Direct Booking Assistance</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-sm font-semibold text-brand-text">WhatsApp Helpline:</span>
                  <a href="https://wa.me/923337874397" className="text-sm font-bold text-brand-pink hover:underline">
                    +92 333 7874397
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side: High-End Booking Form */}
            <div className="lg:col-span-7">
              <div className="bg-brand-card rounded-3xl p-6 sm:p-10 border border-brand-border shadow-md relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-pink via-brand-rosegold to-brand-pink" />
                
                {!isSubmitted ? (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="text-center sm:text-left">
                      <h3 className="font-serif text-2xl font-bold text-brand-text">Book Appointment Desk</h3>
                      <p className="text-xs text-brand-muted mt-1">Submit your parameters to prepare your private treatment cabin.</p>
                    </div>

                    {validationError && (
                      <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-xl flex items-center space-x-2 text-xs">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{validationError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-brand-text uppercase tracking-wider block">
                          Full Name
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-brand-muted" />
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="e.g. Sanam Baloch"
                            className="w-full bg-brand-bg-secondary border border-brand-border/60 hover:border-brand-pink/50 focus:border-brand-pink rounded-xl py-3 pl-11 pr-4 text-xs sm:text-sm focus:outline-none transition-all"
                            required
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-brand-text uppercase tracking-wider block">
                          Phone / WhatsApp
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-brand-muted" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="e.g. +92 333 7874397"
                            className="w-full bg-brand-bg-secondary border border-brand-border/60 hover:border-brand-pink/50 focus:border-brand-pink rounded-xl py-3 pl-11 pr-4 text-xs sm:text-sm focus:outline-none transition-all"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Service Selection */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-brand-text uppercase tracking-wider block">
                        Select Treatment / Service
                      </label>
                      <div className="relative">
                        <Sparkles className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-brand-muted" />
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full bg-brand-bg-secondary border border-brand-border/60 hover:border-brand-pink/50 focus:border-brand-pink rounded-xl py-3 pl-11 pr-4 text-xs sm:text-sm focus:outline-none transition-all appearance-none cursor-pointer"
                          required
                        >
                          <option value="">-- Click to choose a luxury service --</option>
                          {servicesList.map((service, i) => (
                            <option key={i} value={service}>{service}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Date */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-brand-text uppercase tracking-wider block">
                          Preferred Date
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-brand-muted" />
                          <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleInputChange}
                            className="w-full bg-brand-bg-secondary border border-brand-border/60 hover:border-brand-pink/50 focus:border-brand-pink rounded-xl py-3 pl-11 pr-4 text-xs sm:text-sm focus:outline-none transition-all cursor-pointer"
                            required
                          />
                        </div>
                      </div>

                      {/* Time */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-brand-text uppercase tracking-wider block">
                          Preferred Time Slot
                        </label>
                        <div className="relative">
                          <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-brand-muted" />
                          <select
                            name="time"
                            value={formData.time}
                            onChange={handleInputChange}
                            className="w-full bg-brand-bg-secondary border border-brand-border/60 hover:border-brand-pink/50 focus:border-brand-pink rounded-xl py-3 pl-11 pr-4 text-xs sm:text-sm focus:outline-none transition-all appearance-none cursor-pointer"
                            required
                          >
                            <option value="">-- Choose Time --</option>
                            {timeSlots.map((slot, i) => (
                              <option key={i} value={slot}>{slot}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Special Notes */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-brand-text uppercase tracking-wider block">
                        Special Requests / Hair Concerns (Optional)
                      </label>
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        rows={3}
                        placeholder="e.g. I have fine hair / Sensitive skin / Request Sanam as my stylist"
                        className="w-full bg-brand-bg-secondary border border-brand-border/60 hover:border-brand-pink/50 focus:border-brand-pink rounded-xl py-3 px-4 text-xs sm:text-sm focus:outline-none transition-all resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-brand-pink hover:bg-brand-pink/90 text-white font-semibold py-4 rounded-xl text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Proceed with Reservation</span>
                    </button>
                  </form>
                ) : (
                  // Success State - Encourages direct WhatsApp Sync
                  <div className="text-center py-6 space-y-6">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto border-4 border-emerald-50">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl font-bold text-brand-text">Slot Prepared Successfully!</h3>
                      <p className="text-xs sm:text-sm text-brand-muted max-w-md mx-auto">
                        To lock in your requested time slot, simply click below to send your structured reservation details to KASA BELLA on WhatsApp.
                      </p>
                    </div>

                    {/* Summary Card */}
                    <div className="bg-brand-bg-secondary p-5 rounded-2xl border border-brand-border text-left space-y-2.5 max-w-md mx-auto text-xs sm:text-sm">
                      <div className="flex justify-between border-b border-brand-border/50 pb-2">
                        <span className="text-brand-muted">Guest:</span>
                        <span className="font-semibold text-brand-text">{formData.name}</span>
                      </div>
                      <div className="flex justify-between border-b border-brand-border/50 pb-2">
                        <span className="text-brand-muted">Service:</span>
                        <span className="font-semibold text-brand-pink">{formData.service}</span>
                      </div>
                      <div className="flex justify-between border-b border-brand-border/50 pb-2">
                        <span className="text-brand-muted">Date:</span>
                        <span className="font-semibold text-brand-text">{formData.date}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-brand-muted">Time:</span>
                        <span className="font-semibold text-brand-text">{formData.time}</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 justify-center pt-4">
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-semibold text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all"
                      >
                        <MessageCircle className="w-5 h-5 fill-current" />
                        <span>Confirm via WhatsApp Now</span>
                      </a>
                      <button
                        onClick={handleReset}
                        className="w-full sm:w-auto text-xs font-semibold text-brand-muted hover:text-brand-pink py-2 px-4 transition-colors cursor-pointer"
                      >
                        Book Another Slot
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    );
  }
);

BookingSection.displayName = 'BookingSection';

export default BookingSection;
