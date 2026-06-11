/**
 * Sahni Deluxe Hotel - Core Interactivity Script
 * Contains: Navigation, WhatsApp Booking API Builder, Gallery Lightbox, Testimonial Slider, AOS Setup
 */

// CONFIGURATION: Set the hotel's WhatsApp number here (with country code, without + or spaces)
const HOTEL_WHATSAPP_NUMBER = "919451927708"; // Replace with owner's actual WhatsApp number

document.addEventListener("DOMContentLoaded", () => {
  // Initialize AOS
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 120,
    });
  }

  // --- STICKY & ACTIVE NAVBAR ---
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  const sections = document.querySelectorAll("section");

  window.addEventListener("scroll", () => {
    // Scroll state for navbar background
    if (window.scrollY > 50) {
      navbar.classList.add("glass-nav", "shadow-lg");
      navbar.classList.remove("bg-transparent", "border-transparent");
      navbar.classList.add("py-3");
      navbar.classList.remove("py-5");
    } else {
      navbar.classList.remove("glass-nav", "shadow-lg");
      navbar.classList.add("bg-transparent", "border-transparent");
      navbar.classList.remove("py-3");
      navbar.classList.add("py-5");
    }

    // Scroll spy: highlight active navigation item
    let currentSectionId = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute("id");
      }
    });

    const updateActiveLink = (links) => {
      links.forEach((link) => {
        link.classList.remove("text-gold", "font-semibold");
        if (link.getAttribute("href") === `#${currentSectionId}`) {
          link.classList.add("text-gold", "font-semibold");
        }
      });
    };

    updateActiveLink(navLinks);
    updateActiveLink(mobileNavLinks);
  });

  // --- MOBILE MENU DRAWER ---
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenuDrawer = document.getElementById("mobile-menu-drawer");
  const mobileMenuCloseBtn = document.getElementById("mobile-menu-close-btn");
  const mobileMenuOverlay = document.getElementById("mobile-menu-overlay");

  const toggleMobileMenu = () => {
    mobileMenuDrawer.classList.toggle("translate-x-full");
    mobileMenuOverlay.classList.toggle("hidden");
    document.body.classList.toggle("overflow-hidden");
  };

  if (mobileMenuBtn && mobileMenuDrawer && mobileMenuCloseBtn && mobileMenuOverlay) {
    mobileMenuBtn.addEventListener("click", toggleMobileMenu);
    mobileMenuCloseBtn.addEventListener("click", toggleMobileMenu);
    mobileMenuOverlay.addEventListener("click", toggleMobileMenu);

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        // Close menu after clicking a link
        toggleMobileMenu();
      });
    });
  }

  // --- HERO BACKGROUND SLIDESHOW ---
  const heroSlides = document.querySelectorAll(".hero-slide");
  let currentSlide = 0;

  const showNextSlide = () => {
    if (heroSlides.length <= 1) return;
    heroSlides[currentSlide].classList.remove("opacity-100");
    heroSlides[currentSlide].classList.add("opacity-0");

    currentSlide = (currentSlide + 1) % heroSlides.length;

    heroSlides[currentSlide].classList.remove("opacity-0");
    heroSlides[currentSlide].classList.add("opacity-100");
  };

  // Change background slide every 6 seconds
  setInterval(showNextSlide, 6000);

  // --- ROOM BOOKING MODAL & WHATSAPP ENGINE ---
  const bookingModal = document.getElementById("booking-modal");
  const bookingForm = document.getElementById("booking-form");
  const modalRoomType = document.getElementById("modal-room-type");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const bookRoomButtons = document.querySelectorAll(".book-room-btn");

  const openBookingModal = (roomName) => {
    if (bookingModal) {
      if (roomName && modalRoomType) {
        modalRoomType.value = roomName;
      }
      bookingModal.classList.remove("hidden");
      bookingModal.classList.add("flex");
      document.body.classList.add("overflow-hidden");
    }
  };

  const closeBookingModal = () => {
    if (bookingModal) {
      bookingModal.classList.add("hidden");
      bookingModal.classList.remove("flex");
      document.body.classList.remove("overflow-hidden");
    }
  };

  bookRoomButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const roomName = btn.getAttribute("data-room");
      openBookingModal(roomName);
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeBookingModal);
    bookingModal.addEventListener("click", (e) => {
      if (e.target === bookingModal) {
        closeBookingModal();
      }
    });
  }

  // Handle Form Submission -> WhatsApp Redirect
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("book-name").value.trim();
      const phone = document.getElementById("book-phone").value.trim();
      const room = modalRoomType.value;
      const checkin = document.getElementById("book-checkin").value;
      const checkout = document.getElementById("book-checkout").value;
      const guests = document.getElementById("book-guests").value;
      const notes = document.getElementById("book-notes").value.trim();

      // Form validation helper
      if (!name || !phone || !checkin || !checkout) {
        alert("Please fill in all required fields.");
        return;
      }

      // Format WhatsApp Message
      const message = `*SAHNI DELUXE HOTEL* 🏨\n` +
                      `*New Room Reservation Inquiry*\n\n` +
                      `👤 *Guest Name:* ${name}\n` +
                      `📞 *Contact Number:* ${phone}\n` +
                      `🛏️ *Room Category:* ${room}\n` +
                      `📅 *Check-In:* ${checkin}\n` +
                      `📅 *Check-Out:* ${checkout}\n` +
                      `👥 *Total Guests:* ${guests}\n` +
                      `${notes ? `💬 *Special Requests:* ${notes}` : ""}`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${HOTEL_WHATSAPP_NUMBER}&text=${encodedMessage}`;

      // Open in new tab
      window.open(whatsappUrl, "_blank");

      // Reset form and close modal
      bookingForm.reset();
      closeBookingModal();
    });
  }

  // --- CONTACT FORM WHATSAPP INTEGRATION ---
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("contact-name").value.trim();
      const phone = document.getElementById("contact-phone").value.trim();
      const subject = document.getElementById("contact-subject").value.trim();
      const messageText = document.getElementById("contact-message").value.trim();

      if (!name || !phone || !messageText) {
        alert("Please fill in all required fields.");
        return;
      }

      const formattedText = `*SAHNI DELUXE HOTEL* 🏨\n` +
                            `*General Inquiry / Message*\n\n` +
                            `👤 *Name:* ${name}\n` +
                            `📞 *Phone:* ${phone}\n` +
                            `📌 *Subject:* ${subject || "General Inquiry"}\n` +
                            `💬 *Message:* ${messageText}`;

      const encodedText = encodeURIComponent(formattedText);
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${HOTEL_WHATSAPP_NUMBER}&text=${encodedText}`;

      window.open(whatsappUrl, "_blank");
      contactForm.reset();
    });
  }

  // General Floating WhatsApp trigger pre-fill
  const floatingWhatsapp = document.getElementById("floating-whatsapp");
  if (floatingWhatsapp) {
    floatingWhatsapp.addEventListener("click", (e) => {
      e.preventDefault();
      const generalMessage = `Hello! I would like to inquire about room rates and availability at Sahni Deluxe Hotel.`;
      const encodedMsg = encodeURIComponent(generalMessage);
      window.open(`https://api.whatsapp.com/send?phone=${HOTEL_WHATSAPP_NUMBER}&text=${encodedMsg}`, "_blank");
    });
  }

  // --- GALLERY LIGHTBOX OVERLAY ---
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeLightbox = document.getElementById("close-lightbox");
  const prevLightbox = document.getElementById("prev-lightbox");
  const nextLightbox = document.getElementById("next-lightbox");

  let currentImageIdx = 0;
  const galleryImages = [];

  // Populate gallery metadata
  galleryItems.forEach((item, index) => {
    const img = item.querySelector("img");
    const title = item.querySelector("h4") ? item.querySelector("h4").innerText : "Sahni Deluxe Hotel";
    if (img) {
      galleryImages.push({
        src: img.src,
        title: title
      });

      item.addEventListener("click", () => {
        currentImageIdx = index;
        openLightboxIdx(currentImageIdx);
      });
    }
  });

  const openLightboxIdx = (idx) => {
    if (lightbox && lightboxImg && lightboxCaption) {
      lightboxImg.src = galleryImages[idx].src;
      lightboxCaption.innerText = galleryImages[idx].title;
      lightbox.classList.remove("hidden");
      lightbox.classList.add("flex");
      document.body.classList.add("overflow-hidden");
    }
  };

  const navigateLightbox = (direction) => {
    currentImageIdx = (currentImageIdx + direction + galleryImages.length) % galleryImages.length;
    if (lightboxImg && lightboxCaption) {
      // Small fade out/in effect
      lightboxImg.style.opacity = 0.3;
      setTimeout(() => {
        lightboxImg.src = galleryImages[currentImageIdx].src;
        lightboxCaption.innerText = galleryImages[currentImageIdx].title;
        lightboxImg.style.opacity = 1;
      }, 100);
    }
  };

  if (closeLightbox) {
    closeLightbox.addEventListener("click", () => {
      lightbox.classList.add("hidden");
      lightbox.classList.remove("flex");
      document.body.classList.remove("overflow-hidden");
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        lightbox.classList.add("hidden");
        lightbox.classList.remove("flex");
        document.body.classList.remove("overflow-hidden");
      }
    });
  }

  if (prevLightbox) {
    prevLightbox.addEventListener("click", (e) => {
      e.stopPropagation();
      navigateLightbox(-1);
    });
  }

  if (nextLightbox) {
    nextLightbox.addEventListener("click", (e) => {
      e.stopPropagation();
      navigateLightbox(1);
    });
  }

  // Keyboard navigation for lightbox
  document.addEventListener("keydown", (e) => {
    if (lightbox && !lightbox.classList.contains("hidden")) {
      if (e.key === "Escape") {
        lightbox.classList.add("hidden");
        lightbox.classList.remove("flex");
        document.body.classList.remove("overflow-hidden");
      } else if (e.key === "ArrowLeft") {
        navigateLightbox(-1);
      } else if (e.key === "ArrowRight") {
        navigateLightbox(1);
      }
    }
  });

  // --- TESTIMONIALS SLIDER ---
  const testimonials = document.querySelectorAll(".testimonial-slide");
  const prevTestimonialBtn = document.getElementById("prev-testimonial");
  const nextTestimonialBtn = document.getElementById("next-testimonial");
  let currentTestimonialIdx = 0;

  const showTestimonialIdx = (idx) => {
    testimonials.forEach((slide, i) => {
      slide.classList.add("hidden", "opacity-0");
      slide.classList.remove("block", "opacity-100");
      if (i === idx) {
        slide.classList.remove("hidden");
        // Trigger reflow to apply transition
        setTimeout(() => {
          slide.classList.add("block", "opacity-100");
        }, 50);
      }
    });
  };

  if (testimonials.length > 0) {
    // Show first testimonial on start
    showTestimonialIdx(0);

    if (prevTestimonialBtn && nextTestimonialBtn) {
      prevTestimonialBtn.addEventListener("click", () => {
        currentTestimonialIdx = (currentTestimonialIdx - 1 + testimonials.length) % testimonials.length;
        showTestimonialIdx(currentTestimonialIdx);
      });

      nextTestimonialBtn.addEventListener("click", () => {
        currentTestimonialIdx = (currentTestimonialIdx + 1) % testimonials.length;
        showTestimonialIdx(currentTestimonialIdx);
      });
    }

    // Auto-rotate testimonials every 8 seconds
    setInterval(() => {
      currentTestimonialIdx = (currentTestimonialIdx + 1) % testimonials.length;
      showTestimonialIdx(currentTestimonialIdx);
    }, 8000);
  }
});
