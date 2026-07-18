(function() {
  'use strict';

  const header = document.querySelector('.header');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const contactForm = document.getElementById('contactForm');
  const fab = document.querySelector('.fab');

  let lastScroll = 0;

  function handleScroll() {
    const currentScroll = window.scrollY;

    if (currentScroll > 50) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }

    if (currentScroll > 300) {
      fab.classList.add('visible');
    } else {
      fab.classList.remove('visible');
    }

    lastScroll = currentScroll;
  }

  handleScroll();

  let ticking = false;
  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(function() {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  });

  menuToggle.addEventListener('click', function() {
    const isOpen = nav.classList.toggle('header__nav--open');
    menuToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      nav.classList.remove('header__nav--open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && nav.classList.contains('header__nav--open')) {
      nav.classList.remove('header__nav--open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      menuToggle.focus();
    }
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(
    '.about__image, .service-card, .gallery__item, .review-card'
  ).forEach(function(el) {
    observer.observe(el);
  });

  if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    function validateName() {
      const value = nameInput.value.trim();
      if (!value) {
        nameError.textContent = 'El nombre es obligatorio.';
        nameInput.classList.add('error');
        return false;
      }
      if (value.length < 2) {
        nameError.textContent = 'El nombre debe tener al menos 2 caracteres.';
        nameInput.classList.add('error');
        return false;
      }
      nameError.textContent = '';
      nameInput.classList.remove('error');
      return true;
    }

    function validateEmail() {
      const value = emailInput.value.trim();
      if (!value) {
        emailError.textContent = 'El email es obligatorio.';
        emailInput.classList.add('error');
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        emailError.textContent = 'Introduce un email válido.';
        emailInput.classList.add('error');
        return false;
      }
      emailError.textContent = '';
      emailInput.classList.remove('error');
      return true;
    }

    function validateMessage() {
      const value = messageInput.value.trim();
      if (!value) {
        messageError.textContent = 'El mensaje es obligatorio.';
        messageInput.classList.add('error');
        return false;
      }
      if (value.length < 10) {
        messageError.textContent = 'El mensaje debe tener al menos 10 caracteres.';
        messageInput.classList.add('error');
        return false;
      }
      messageError.textContent = '';
      messageInput.classList.remove('error');
      return true;
    }

    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    messageInput.addEventListener('blur', validateMessage);

    nameInput.addEventListener('input', function() {
      if (nameInput.classList.contains('error')) validateName();
    });
    emailInput.addEventListener('input', function() {
      if (emailInput.classList.contains('error')) validateEmail();
    });
    messageInput.addEventListener('input', function() {
      if (messageInput.classList.contains('error')) validateMessage();
    });

    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isMessageValid = validateMessage();

      if (isNameValid && isEmailValid && isMessageValid) {
        const name = encodeURIComponent(nameInput.value.trim());
        const email = encodeURIComponent(emailInput.value.trim());
        const message = encodeURIComponent(messageInput.value.trim());
        const whatsappMsg =
          encodeURIComponent('Hola, soy ') + name +
          encodeURIComponent('. Mi email es ') + email +
          encodeURIComponent('. ') + message;
        const url = 'https://wa.me/34677605517?text=' + whatsappMsg;
        window.open(url, '_blank');

        contactForm.innerHTML =
          '<div class="form__success">' +
          '<div class="form__success-message">' +
          'Mensaje enviado a través de WhatsApp. ¡Gracias por contactarnos!' +
          '</div>' +
          '</div>';
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerOffset = 72;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
})();
