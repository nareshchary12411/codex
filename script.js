// Set dynamic footer year.
const yearNode = document.getElementById('year');
if (yearNode) yearNode.textContent = new Date().getFullYear();

// Theme toggle + preference persistence.
const themeToggle = document.getElementById('theme-toggle');
const storedTheme = localStorage.getItem('theme');
if (storedTheme === 'light') document.body.classList.add('light');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}

// Reusable reveal observer for scroll animations.
const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.14 }
);
revealItems.forEach((item) => revealObserver.observe(item));

// Animate skills progress bars on reveal.
const skillCards = document.querySelectorAll('.skill-card');
const skillsObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      const bar = card.querySelector('.progress-bar');
      const progress = Number(card.dataset.progress || 0);
      if (bar) bar.style.width = `${Math.min(progress, 100)}%`;
      observer.unobserve(card);
    });
  },
  { threshold: 0.35 }
);
skillCards.forEach((card) => skillsObserver.observe(card));

// Contact form success-feedback interaction.
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const submitButton = contactForm.querySelector('button[type="submit"]');
    if (!submitButton) return;

    const previousLabel = submitButton.textContent;
    submitButton.textContent = 'Message Sent ✓';
    submitButton.disabled = true;

    contactForm.reset();

    setTimeout(() => {
      submitButton.textContent = previousLabel;
      submitButton.disabled = false;
    }, 1800);
  });
}
