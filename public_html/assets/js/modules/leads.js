/* ================================================================
   LEADS · Botones "Cotizar", animaciones de entrada y carruseles.
   Sin dependencias; compatible con Barba (delegación de eventos)
   y con Locomotive Scroll (recibe el desplazamiento del sitio).
   ================================================================ */
(function () {
  'use strict';

  var scrollToSection;
  var revealObserver = null;

  function smoothScrollTo(target) {
    if (scrollToSection) {
      scrollToSection(target);
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function chooseService(form, service) {
    var select = form && form.querySelector('select[name="servicio"]');
    if (!select || !service) return;
    var match = Array.prototype.find.call(select.options, function (option) { return option.value === service; });
    if (!match) {
      match = new Option(service, service);
      select.add(match, select.options.length - 1);
    }
    select.value = service;
  }

  /* "Dejar una reseña": usa el mismo formulario seguro y deja el mensaje iniciado. */
  function onReviewClick(event) {
    var trigger = event.target.closest('[data-resena]');
    if (!trigger) return false;
    var container = trigger.closest('[data-barba="container"]') || document;
    var target = container.querySelector('#cotizar');
    if (!target) return false;
    event.preventDefault();
    var form = target.querySelector('form') || target.closest('form');
    var text = form && form.querySelector('textarea[name="mensaje"]');
    if (text) text.value = 'Reseña para ' + trigger.getAttribute('data-resena') + ':\n';
    smoothScrollTo(form || target);
    if (text) window.setTimeout(function () { text.focus({ preventScroll: true }); }, 1200);
    return true;
  }

  function onQuoteClick(event) {
    if (onReviewClick(event)) return;
    var trigger = event.target.closest('[data-cotizar]');
    if (!trigger || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var container = trigger.closest('[data-barba="container"]') || document;
    var target = container.querySelector('#cotizar');
    var service = trigger.getAttribute('data-cotizar') || '';
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!target) {
      window.location.assign('contacto.html' + (service ? '?servicio=' + encodeURIComponent(service) : '') + '#cotizar');
      return;
    }
    var form = target.querySelector('form') || target.closest('form');
    chooseService(form, service);
    smoothScrollTo(form || target);
    var first = form && form.querySelector('input[name="nombre"]');
    if (first) window.setTimeout(function () { first.focus({ preventScroll: true }); }, 1200);
  }

  function presetFromUrl() {
    var params;
    try { params = new URLSearchParams(window.location.search); } catch (_) { return; }
    var service = params.get('servicio');
    if (!service) return;
    var form = document.querySelector('#cotizar form, form#cotizar, .contact-form');
    chooseService(form, service.slice(0, 120));
  }

  function initReveal() {
    var items = document.querySelectorAll('.ab-reveal:not(.is-visible)');
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach(function (item) { item.classList.add('is-visible'); });
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (item) { revealObserver.observe(item); });
  }

  function initCarousels() {
    document.querySelectorAll('[data-ab-carousel]').forEach(function (carousel) {
      if (carousel.dataset.abCarouselReady === 'true') return;
      carousel.dataset.abCarouselReady = 'true';
      var track = carousel.querySelector('.ab-carousel__track');
      var prev = carousel.querySelector('[data-ab-prev]');
      var next = carousel.querySelector('[data-ab-next]');
      if (!track) return;
      function step(direction) {
        var slide = track.querySelector('.ab-carousel__slide');
        var amount = slide ? slide.getBoundingClientRect().width + 16 : track.clientWidth * 0.8;
        track.scrollBy({ left: direction * amount, behavior: 'smooth' });
      }
      if (prev) prev.addEventListener('click', function () { step(-1); });
      if (next) next.addEventListener('click', function () { step(1); });
    });
  }

  function initRibbons() {
    document.querySelectorAll('.ab-ribbon__track').forEach(function (track) {
      if (track.children.length > 1) return;
      var copy = track.firstElementChild.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.querySelectorAll('a').forEach(function (link) { link.tabIndex = -1; });
      track.appendChild(copy);
    });
  }

  function init(scroller) {
    if (typeof scroller === 'function') scrollToSection = scroller;
    initRibbons();
    document.documentElement.classList.add('ab-js');
    presetFromUrl();
    initReveal();
    initCarousels();
  }

  if (!window.__abLeadsDelegated) {
    window.__abLeadsDelegated = true;
    // Captura: corre antes que Barba, que de otro modo intentaría navegar a "#cotizar".
    document.addEventListener('click', onQuoteClick, true);
  }

  window.SiteLeads = Object.freeze({ init: init });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
}());
