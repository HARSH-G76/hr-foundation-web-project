// ============================================
//   UdaanHope Foundation — script.js
// ============================================

// ── 1. SCROLL REVEAL ANIMATION ──
// Jab bhi koi element screen pe aaye, usse visible banao
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);

// Saare .reveal elements ko observe karo
document.querySelectorAll('.reveal').forEach((el) => {
  revealObserver.observe(el);
});


// ── 2. ACTIVE NAV LINK HIGHLIGHT ──
// Scroll karne par jo section dikhta hai, uska nav link highlight ho
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.style.color =
      link.getAttribute('href') === '#' + current
        ? 'var(--saffron)'
        : '';
  });
});


// ── 3. CONTACT FORM SUBMIT BUTTON ──
// Submit button click par confirmation dikhao
const submitBtn = document.querySelector('.form-submit');
if (submitBtn) {
  submitBtn.addEventListener('click', () => {
    submitBtn.textContent     = 'Message Sent! ✓';
    submitBtn.style.background = '#1D5C3A';
    submitBtn.disabled         = true;
  });
}


// ── 4. SMOOTH SCROLL for all anchor links ──
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
