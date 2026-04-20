/* =============================================
   BULUT DANIŞMANLIK — script.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* --- Navbar Scroll Effect --- */
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        if (backToTop) backToTop.classList.add('show');
      } else {
        navbar.classList.remove('scrolled');
        if (backToTop) backToTop.classList.remove('show');
      }
    });
  
    /* --- Mobile Menu Toggle --- */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
  
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
      });
  
      // Close mobile menu when a link is clicked
      const links = navLinks.querySelectorAll('a');
      links.forEach(link => {
        link.addEventListener('click', () => {
          hamburger.classList.remove('active');
          navLinks.classList.remove('active');
        });
      });
    }
  
    /* --- Back to Top Click --- */
    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  
    /* --- Scroll Reveal Animations --- */
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    
    const revealOptions = {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    };
  
    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        
        let delay = entry.target.getAttribute('data-delay');
        if (delay) {
          setTimeout(() => {
            entry.target.classList.add('active');
          }, parseInt(delay));
        } else {
          entry.target.classList.add('active');
        }
  
        observer.unobserve(entry.target);
      });
    }, revealOptions);
  
    revealElements.forEach(el => revealOnScroll.observe(el));
  
    /* --- Hero Background Animation Trigger --- */
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
      setTimeout(() => {
        heroBg.classList.add('loaded');
      }, 100);
    }
  
    /* --- Smooth Scrolling for Anchor Links --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const hash = this.getAttribute('href');
        if (hash === '#') return;
        
        const target = document.querySelector(hash);
        if (target) {
          e.preventDefault();
          const headerOffset = 80;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
      });
    });
  
    /* --- Contact Form Submission (Mock) --- */
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
  
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Gönderiliyor...';
        btn.disabled = true;
  
        // Simulate network request
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.disabled = false;
          contactForm.reset();
          
          formSuccess.classList.add('active');
          
          setTimeout(() => {
            formSuccess.classList.remove('active');
          }, 5000);
          
        }, 1200);
      });
    }
  });
