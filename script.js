document.addEventListener('DOMContentLoaded', function () {
  var page = document.querySelector('.about-page');
  var ceoModal = document.getElementById('ceo-modal');
  var ctoModal = document.getElementById('cto-modal');
  var MOBILE_BP = 768;

  // ===== Responsive Scaling =====
  function handleResize() {
    if (!page) return;
    var vw = document.documentElement.clientWidth;
    if (vw <= MOBILE_BP) {
      page.style.width = '100%';
      page.style.zoom = '1';
      document.documentElement.classList.add('is-mobile');
    } else {
      document.documentElement.classList.remove('is-mobile');
      if (vw < 1920) {
        page.style.width = '1920px';
        page.style.zoom = vw / 1920;
      } else {
        page.style.width = '100%';
        page.style.zoom = '1';
      }
    }
  }

  handleResize();
  window.addEventListener('resize', handleResize);

  // ===== Scroll Reveal (IntersectionObserver) =====
  requestAnimationFrame(function () {
    var fadeEls = page.querySelectorAll('.fade-in');
    if (!fadeEls.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  });

  // ===== Modal Logic =====
  function openModal(modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  // CEO Modal
  var ceoOpenBtns = document.querySelectorAll('.leader-more-ceo');
  ceoOpenBtns.forEach(function (btn) {
    btn.addEventListener('click', function () { openModal(ceoModal); });
  });

  ceoModal.querySelector('.modal-overlay-bg').addEventListener('click', function () {
    closeModal(ceoModal);
  });

  ceoModal.querySelector('.modal-close').addEventListener('click', function () {
    closeModal(ceoModal);
  });

  ceoModal.querySelector('.modal-card').addEventListener('click', function (e) {
    e.stopPropagation();
  });

  // CTO Modal
  var ctoOpenBtns = document.querySelectorAll('.leader-more-cto');
  ctoOpenBtns.forEach(function (btn) {
    btn.addEventListener('click', function () { openModal(ctoModal); });
  });

  ctoModal.querySelector('.modal-overlay-bg').addEventListener('click', function () {
    closeModal(ctoModal);
  });

  ctoModal.querySelector('.modal-close').addEventListener('click', function () {
    closeModal(ctoModal);
  });

  ctoModal.querySelector('.modal-card').addEventListener('click', function (e) {
    e.stopPropagation();
  });
});
