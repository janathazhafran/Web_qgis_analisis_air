/**
 * Main Web Controller
 * Parallax Scroll, 3D Card Tilt, Navigation Scrollspy, FAQ, and Citations
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileMenu();
  init3DCardTilt();
  initParallaxScroll();
  initAccordion();
  initCitations();
  initContactForm();
  initStatCounters();
});

function initNavbarScroll() {
  const navbar = document.getElementById('main-navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('shadow-xl', 'bg-slate-950/95');
    } else {
      navbar.classList.remove('shadow-xl', 'bg-slate-950/95');
    }

    let currentId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('text-sky-400', 'font-bold');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('text-sky-400', 'font-bold');
      }
    });
  }, { passive: true });
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

function init3DCardTilt() {
  const cards = document.querySelectorAll('.tilt-card');

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

function initParallaxScroll() {
  const parallaxShapes = document.querySelectorAll('.parallax-bg-shape');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    parallaxShapes.forEach((shape, idx) => {
      const speed = (idx + 1) * 0.12;
      shape.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }, { passive: true });
}

function initAccordion() {
  const accordionButtons = document.querySelectorAll('.accordion-btn');

  accordionButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const targetContent = document.getElementById(targetId);
      const icon = btn.querySelector('.accordion-icon');

      if (!targetContent) return;

      const isOpen = targetContent.classList.contains('open');
      if (!isOpen) {
        targetContent.classList.add('open');
        if (icon) icon.style.transform = 'rotate(180deg)';
      } else {
        targetContent.classList.remove('open');
        if (icon) icon.style.transform = 'rotate(0deg)';
      }
    });
  });
}

function initCitations() {
  const copyButtons = document.querySelectorAll('.btn-copy-citation');

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-citation');
      if (!textToCopy) return;

      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast('Sitasi berhasil disalin ke clipboard!');
      }).catch(() => {
        showToast('Gagal menyalin teks.');
      });
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;

    btn.disabled = true;
    btn.innerHTML = 'Mengirim Pesan...';

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = originalText;
      form.reset();
      showToast('Terima kasih! Pesan dan masukan Anda telah berhasil terkirim.');
    }, 1000);
  });
}

function initStatCounters() {
  const counters = document.querySelectorAll('.stat-counter');
  if (counters.length === 0) return;
  let started = false;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !started) {
      started = true;
      counters.forEach((counter) => {
        const target = +counter.getAttribute('data-target');
        const duration = 1200;
        const step = Math.max(1, target / (duration / 25));
        let current = 0;

        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            counter.textContent = target.toLocaleString('id-ID');
            clearInterval(timer);
          } else {
            counter.textContent = Math.floor(current).toLocaleString('id-ID');
          }
        }, 25);
      });
    }
  }, { threshold: 0.3 });

  const heroStats = document.getElementById('hero-stats-row');
  if (heroStats) observer.observe(heroStats);
}

function showToast(message) {
  const toast = document.getElementById('toast-notification');
  const toastMsg = document.getElementById('toast-message');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}
