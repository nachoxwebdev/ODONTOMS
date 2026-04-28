// script.js - Interactividad, formulario y navegación móvil
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navbar.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (navbar.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('active');
      if (mobileToggle) {
        const icon = mobileToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  });

  // Active nav on scroll
  const sections = document.querySelectorAll('section[id]');
  function highlightNav() {
    const scrollPos = window.scrollY + 150;
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', highlightNav);
  highlightNav();

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Form validation
  const form = document.getElementById('appointmentForm');
  const feedbackDiv = document.getElementById('formFeedback');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const errorName = document.getElementById('error-name');
  const errorEmail = document.getElementById('error-email');
  const errorPhone = document.getElementById('error-phone');

  function showToast(message, isError = false) {
    const toast = document.getElementById('toastNotification');
    toast.textContent = message;
    toast.style.backgroundColor = isError ? '#c44545' : '#1f8a6b';
    toast.style.opacity = '1';
    setTimeout(() => {
      toast.style.opacity = '0';
    }, 4000);
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
    return re.test(email);
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errorName.textContent = '';
      errorEmail.textContent = '';
      errorPhone.textContent = '';
      feedbackDiv.innerHTML = '';
      let isValid = true;

      const nameVal = nameInput.value.trim();
      if (nameVal === '') {
        errorName.textContent = 'Nombre completo requerido';
        isValid = false;
      } else if (nameVal.length < 3) {
        errorName.textContent = 'Ingrese nombre válido';
        isValid = false;
      }

      const emailVal = emailInput.value.trim();
      if (emailVal === '') {
        errorEmail.textContent = 'Email obligatorio';
        isValid = false;
      } else if (!validateEmail(emailVal)) {
        errorEmail.textContent = 'Formato de email inválido (ej: nombre@dominio.com)';
        isValid = false;
      }

      const phoneVal = phoneInput.value.trim();
      if (phoneVal === '') {
        errorPhone.textContent = 'Teléfono requerido';
        isValid = false;
      } else if (phoneVal.length < 8) {
        errorPhone.textContent = 'Teléfono muy corto';
        isValid = false;
      }

      if (isValid) {
        feedbackDiv.innerHTML = '<i class="fas fa-check-circle"></i> ¡Solicitud enviada! El Dr. Marcelo Suárez te contactará en breve.';
        feedbackDiv.style.color = '#1f8a6b';
        feedbackDiv.style.backgroundColor = '#e6f4ef';
        feedbackDiv.style.padding = '12px';
        feedbackDiv.style.borderRadius = '40px';
        showToast('Mensaje enviado correctamente. Te responderemos pronto.');
        form.reset();
        setTimeout(() => {
          feedbackDiv.innerHTML = '';
          feedbackDiv.style.backgroundColor = 'transparent';
        }, 5000);
      } else {
        showToast('Complete los campos obligatorios correctamente', true);
      }
    });
  }

  // Newsletter
  const newsBtn = document.getElementById('newsBtn');
  const newsEmail = document.getElementById('newsEmail');
  if (newsBtn) {
    newsBtn.addEventListener('click', () => {
      const emailNews = newsEmail.value.trim();
      if (emailNews && validateEmail(emailNews)) {
        showToast('¡Gracias! Recibirás consejos dentales.');
        newsEmail.value = '';
      } else if (emailNews !== '') {
        showToast('Ingrese un email válido para suscripción', true);
      } else {
        showToast('Escribe tu correo para suscribirte', true);
      }
    });
  }

  // Current year
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Animation on scroll
  const cards = document.querySelectorAll('.service-card, .testimonial-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0px)';
      }
    });
  }, { threshold: 0.1 });
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.5s ease';
    observer.observe(card);
  });
});