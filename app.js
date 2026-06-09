/* ============================================================
   SOLAR professional — Interaktion
   Ländle Digital
============================================================ */
(function () {
  'use strict';

  /* ---------- Jahr im Footer ---------- */
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Header: Schatten beim Scrollen ---------- */
  var header = document.getElementById('header');
  var onScroll = function () {
    if (header) header.classList.toggle('is-stuck', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile-Navigation ---------- */
  var burger = document.getElementById('burger');
  var mobnav = document.getElementById('mobnav');
  var setNav = function (open) {
    if (!burger || !mobnav) return;
    mobnav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
  };
  if (burger) burger.addEventListener('click', function () {
    setNav(!mobnav.classList.contains('open'));
  });
  mobnav && mobnav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setNav(false); });
  });

  /* ---------- Sanftes Scrollen mit Header-Offset ---------- */
  var headerH = function () { return (header ? header.offsetHeight : 74) + 8; };
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var y = target.getBoundingClientRect().top + window.scrollY - headerH();
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

  /* ---------- FAQ-Akkordeon ---------- */
  document.querySelectorAll('.qa').forEach(function (qa) {
    var btn = qa.querySelector('.qa__q');
    var ans = qa.querySelector('.qa__a');
    if (!btn || !ans) return;
    btn.addEventListener('click', function () {
      var open = qa.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      ans.style.maxHeight = open ? ans.scrollHeight + 'px' : '0px';
    });
  });

  /* ---------- Reveal-Animation ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Zahlen hochzählen ---------- */
  var counters = document.querySelectorAll('[data-count]');
  var runCount = function (el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    var dur = 1400, start = null;
    var fmt = function (v) {
      return dec ? v.toFixed(dec).replace('.', ',') : Math.round(v).toString();
    };
    var step = function (ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(step); else el.textContent = fmt(target);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(function (el) {
      el.textContent = el.getAttribute('data-count').replace('.', ',');
    });
  }

  /* ---------- Hero-Play (Platzhalter bis echtes Video vorliegt) ---------- */
  var play = document.querySelector('.hcard__play');
  if (play) play.addEventListener('click', function () {
    var k = document.getElementById('kontakt');
    if (k) k.scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- Kontaktformular ---------- */
  var form = document.getElementById('contactForm');
  if (form) {
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var showErr = function (input, on) {
      input.classList.toggle('err', on);
      var msg = input.parentElement.querySelector('.errmsg');
      if (msg) msg.classList.toggle('show', on);
    };
    form.querySelectorAll('input,textarea').forEach(function (i) {
      i.addEventListener('input', function () { showErr(i, false); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('#f-name');
      var email = form.querySelector('#f-email');
      var msg = form.querySelector('#f-msg');
      var consent = form.querySelector('#f-consent');
      var ok = true;

      if (!name.value.trim()) { showErr(name, true); ok = false; }
      if (!emailRe.test(email.value.trim())) { showErr(email, true); ok = false; }
      if (!msg.value.trim()) { showErr(msg, true); ok = false; }
      if (!consent.checked) { consent.parentElement.style.color = '#E11D2A'; ok = false; }
      else { consent.parentElement.style.color = ''; }

      if (!ok) {
        var firstErr = form.querySelector('.err');
        if (firstErr) firstErr.focus();
        return;
      }

      /* TODO (Endpoint): Hier den echten Versand anbinden – z. B. Formspree,
         eine eigene API oder Netlify Forms. Beispiel:
         fetch('https://formspree.io/f/XXXX', { method:'POST', body:new FormData(form), headers:{Accept:'application/json'} })
         Bis dahin: Bestätigung anzeigen und Daten optional per mailto öffnen. */
      var body = document.querySelector('.form-body');
      var success = document.getElementById('formSuccess');
      if (body) body.style.display = 'none';
      if (success) success.classList.add('show');

      // Optionaler Fallback: vorbereitete E-Mail öffnen (auskommentiert lassen, falls Endpoint genutzt wird)
      // var subject = encodeURIComponent('Anfrage über die Website – ' + (form.querySelector('#f-topic').value));
      // var lines = 'Name: ' + name.value + '\nE-Mail: ' + email.value + '\nTelefon: ' + (form.querySelector('#f-phone').value||'-') + '\nAnliegen: ' + form.querySelector('#f-topic').value + '\n\n' + msg.value;
      // window.location.href = 'mailto:info@solar-professional.de?subject=' + subject + '&body=' + encodeURIComponent(lines);
    });
  }
})();
