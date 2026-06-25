// Interactive operations for KASA BELLA HAIR SALON & SPA

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 2. Header scroll listener
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('bg-white/95', 'backdrop-blur-md', 'shadow-sm', 'border-b', 'border-[#F0D7E2]', 'py-4');
      header.classList.remove('bg-transparent', 'py-6');
    } else {
      header.classList.remove('bg-white/95', 'backdrop-blur-md', 'shadow-sm', 'border-b', 'border-[#F0D7E2]', 'py-4');
      header.classList.add('bg-transparent', 'py-6');
    }
  });

  // 3. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.contains('hidden');
      if (isOpen) {
        mobileMenu.classList.add('hidden');
        menuIconOpen.classList.remove('hidden');
        menuIconClose.classList.add('hidden');
      } else {
        mobileMenu.classList.remove('hidden');
        menuIconOpen.classList.add('hidden');
        menuIconClose.classList.remove('hidden');
      }
    });
  }

  // 4. Smooth scroll and Section links
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      if (mobileMenu) {
        mobileMenu.classList.add('hidden');
        if (menuIconOpen) menuIconOpen.classList.remove('hidden');
        if (menuIconClose) menuIconClose.classList.add('hidden');
      }
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  window.scrollToSection = scrollToSection;

  // 5. Select service from Catalog
  const serviceSelect = document.getElementById('booking-service-select');
  const selectedServiceBadge = document.getElementById('selected-service-badge');

  window.selectServiceAndScroll = (serviceName) => {
    if (serviceSelect) {
      serviceSelect.value = serviceName;
    }
    // Scroll to booking section
    scrollToSection('booking');

    // Visual effect on buttons
    const buttons = document.querySelectorAll('.service-book-btn');
    buttons.forEach(btn => {
      if (btn.getAttribute('data-service') === serviceName) {
        btn.classList.add('bg-emerald-600', 'text-white');
        btn.classList.remove('bg-[#FCEEF5]', 'text-[#D96C9D]');
        btn.innerHTML = `<i data-lucide="check" class="w-3.5 h-3.5"></i> <span>Selected</span>`;
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }
    });
  };

  // 6. Booking Form Submission & WhatsApp Sync
  const bookingForm = document.getElementById('appointment-booking-form');
  const bookingSuccessState = document.getElementById('booking-success-state');
  const bookingError = document.getElementById('booking-error');
  const confirmWhatsappBtn = document.getElementById('confirm-whatsapp-btn');
  
  // Summary Fields
  const summaryName = document.getElementById('summary-name');
  const summaryService = document.getElementById('summary-service');
  const summaryDate = document.getElementById('summary-date');
  const summaryTime = document.getElementById('summary-time');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('booking-name').value.trim();
      const phone = document.getElementById('booking-phone').value.trim();
      const service = serviceSelect.value;
      const date = document.getElementById('booking-date').value;
      const time = document.getElementById('booking-time').value;
      const notes = document.getElementById('booking-notes').value.trim();

      if (!name || !phone || !service || !date || !time) {
        if (bookingError) {
          bookingError.textContent = 'Please fill out all the fields to secure your reservation slot.';
          bookingError.classList.remove('hidden');
        }
        return;
      }

      if (bookingError) bookingError.classList.add('hidden');

      // Set summary text
      if (summaryName) summaryName.textContent = name;
      if (summaryService) summaryService.textContent = service;
      if (summaryDate) summaryDate.textContent = date;
      if (summaryTime) summaryTime.textContent = time;

      // Generate prefilled WhatsApp URL
      const intro = `Hello KASA BELLA HAIR SALON & SPA,%0A%0AI would like to book a luxury appointment with the following details:%0A%0A`;
      const nameLine = `*Name:* ${encodeURIComponent(name)}%0A`;
      const phoneLine = `*Phone:* ${encodeURIComponent(phone)}%0A`;
      const serviceLine = `*Service:* ${encodeURIComponent(service)}%0A`;
      const dateLine = `*Date:* ${encodeURIComponent(date)}%0A`;
      const timeLine = `*Time:* ${encodeURIComponent(time)}%0A`;
      const notesLine = notes ? `*Special Request:* ${encodeURIComponent(notes)}%0A` : '';
      const outro = `%0APlease confirm my appointment availability. Thank you!`;

      const whatsappUrl = `https://wa.me/923337874397?text=${intro}${nameLine}${phoneLine}${serviceLine}${dateLine}${timeLine}${notesLine}${outro}`;
      
      if (confirmWhatsappBtn) {
        confirmWhatsappBtn.href = whatsappUrl;
      }

      // Toggle views
      bookingForm.classList.add('hidden');
      if (bookingSuccessState) {
        bookingSuccessState.classList.remove('hidden');
      }
    });
  }

  window.resetBookingForm = () => {
    if (bookingForm) {
      bookingForm.reset();
      bookingForm.classList.remove('hidden');
    }
    if (bookingSuccessState) {
      bookingSuccessState.classList.add('hidden');
    }
  };

  // 7. Contact Inquiry Form Submission
  const contactForm = document.getElementById('contact-inquiry-form');
  const contactSuccess = document.getElementById('contact-success-alert');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const message = document.getElementById('contact-message').value;

      if (!name || !email || !message) {
        alert('Please fill out all required fields.');
        return;
      }

      if (contactSuccess) {
        contactSuccess.classList.remove('hidden');
        contactForm.reset();
        
        setTimeout(() => {
          contactSuccess.classList.add('hidden');
        }, 6000);
      }
    });
  }

  // 8. Scroll Reveal Observers
  const scrollElements = document.querySelectorAll('.reveal-on-scroll');
  const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
      elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
  };

  const displayScrollElement = (element) => {
    element.classList.add('active');
  };

  const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
      if (elementInView(el, 1.15)) {
        displayScrollElement(el);
      }
    });
  };

  window.addEventListener('scroll', () => {
    handleScrollAnimation();
  });
  
  // Trigger on load
  setTimeout(handleScrollAnimation, 300);
});
