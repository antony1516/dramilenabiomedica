(function () {
  'use strict';

  // Ano dinâmico no rodapé
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menu mobile
  var toggle = document.getElementById('menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');

  if (toggle && mobileMenu) {
    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      mobileMenu.classList.toggle('open', !isOpen);
      toggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
    });

    // Fecha o menu ao clicar em um link
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('open');
        toggle.setAttribute('aria-label', 'Abrir menu');
      });
    });
  }

  // Accordion do FAQ
  var triggers = document.querySelectorAll('.accordion-trigger');
  triggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var expanded = trigger.getAttribute('aria-expanded') === 'true';
      var panel = trigger.closest('.accordion-item').querySelector('.accordion-panel');

      // Fecha os demais itens (comportamento tipo acordeão único)
      triggers.forEach(function (t) {
        if (t !== trigger) {
          t.setAttribute('aria-expanded', 'false');
          var p = t.closest('.accordion-item').querySelector('.accordion-panel');
          p.style.maxHeight = null;
        }
      });

      trigger.setAttribute('aria-expanded', String(!expanded));
      panel.style.maxHeight = expanded ? null : panel.scrollHeight + 'px';
    });
  });

  // Scroll reveal (IntersectionObserver)
  var revealEls = document.querySelectorAll('.reveal, .reveal-stagger');

  if ('IntersectionObserver' in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    // Fallback: mostra tudo se não houver suporte
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Header com sombra ao rolar
  var header = document.getElementById('site-header');
  var lastScroll = 0;

  window.addEventListener('scroll', function () {
    var current = window.scrollY;
    if (header) {
      header.style.boxShadow = current > 8
        ? '0 4px 20px rgba(61,50,41,0.08)'
        : 'none';
    }
    lastScroll = current;
  });

})();
