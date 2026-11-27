// Optional interactive enhancements for Victory Nzewunwa's Landing Page

document.addEventListener('DOMContentLoaded', () => {
  // 1. Smooth scroll for navigation links with offset support
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  // 2. Add subtle shadow to header on scroll
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
      header.style.transition = 'box-shadow 0.3s ease';
    } else {
      header.style.boxShadow = 'none';
    }
  });
});
