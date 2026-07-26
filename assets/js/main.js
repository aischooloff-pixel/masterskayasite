/* МАСТЕРСКАЯ БИЗНЕСА — общий скрипт */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';

  if (hasGsap && typeof window.ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ---------- Навигация: фон при скролле ---------- */
  var nav = document.querySelector('.nav');
  function onScrollNav() {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  /* ---------- Активный пункт меню ---------- */
  var path = location.pathname.replace(/\/index\.html$/, '/');
  document.querySelectorAll('.nav__link, .mobile-menu__link').forEach(function (link) {
    var href = link.getAttribute('href');
    if (!href || href.charAt(0) === '#') return;
    var target = href.replace(/index\.html$/, '');
    if (target !== '/' && path.indexOf(target.replace(/\.html$/, '')) === 0) {
      link.classList.add('is-active');
    }
  });

  /* ---------- Бургер / мобильное меню ---------- */
  var burger = document.querySelector('.nav__burger');
  var mobileMenu = document.querySelector('.mobile-menu');
  if (burger && mobileMenu) {
    function closeMenu() {
      burger.classList.remove('is-open');
      mobileMenu.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
    burger.addEventListener('click', function () {
      var open = !mobileMenu.classList.contains('is-open');
      burger.classList.toggle('is-open', open);
      mobileMenu.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- Кастомный курсор ---------- */
  if (finePointer && !prefersReduced) {
    var dot = document.querySelector('.cursor-dot');
    var box = document.querySelector('.cursor-box');
    if (dot && box) {
      var bx = -100, by = -100, tx = -100, ty = -100;
      document.addEventListener('mousemove', function (e) {
        tx = e.clientX; ty = e.clientY;
        dot.style.transform = 'translate(' + (tx - 4) + 'px,' + (ty - 4) + 'px)';
      }, { passive: true });
      (function loop() {
        bx += (tx - bx) * 0.16;
        by += (ty - by) * 0.16;
        box.style.transform = 'translate(' + (bx - box.offsetWidth / 2) + 'px,' + (by - box.offsetHeight / 2) + 'px)';
        requestAnimationFrame(loop);
      })();
      document.querySelectorAll('a, button, input, textarea, [role="button"]').forEach(function (el) {
        el.addEventListener('mouseenter', function () { box.classList.add('is-hover'); });
        el.addEventListener('mouseleave', function () { box.classList.remove('is-hover'); });
      });
    }
  }

  /* ---------- Магнитные кнопки ---------- */
  if (finePointer && !prefersReduced && hasGsap) {
    document.querySelectorAll('[data-magnetic]').forEach(function (el) {
      var strength = 0.28;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        gsap.to(el, {
          x: (e.clientX - r.left - r.width / 2) * strength,
          y: (e.clientY - r.top - r.height / 2) * strength,
          duration: 0.4, ease: 'power3.out'
        });
      });
      el.addEventListener('mouseleave', function () {
        gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
      });
    });
  }

  /* ---------- Бегущие строки: дублируем содержимое ---------- */
  document.querySelectorAll('.marquee__track').forEach(function (track) {
    var chunk = track.querySelector('.marquee__chunk');
    if (!chunk) return;
    // дублируем, пока ширина дорожки не покроет два экрана
    var safety = 0;
    while (track.scrollWidth < window.innerWidth * 2 && safety < 10) {
      track.appendChild(chunk.cloneNode(true));
      safety++;
    }
    // чётное число чанков, чтобы -50% совпадал бесшовно
    if (track.children.length % 2 !== 0) {
      track.appendChild(chunk.cloneNode(true));
    }
  });

  /* ---------- GSAP-хореография ---------- */
  if (hasGsap && !prefersReduced && typeof window.ScrollTrigger !== 'undefined') {

    // Построчное появление заголовков (hero)
    document.querySelectorAll('.reveal-line').forEach(function (line, i) {
      var span = line.querySelector('span');
      if (!span) return;
      gsap.fromTo(span,
        { yPercent: 110, y: 0 },
        { yPercent: 0, y: 0, duration: 0.9, delay: 0.12 * i + 0.1, ease: 'power4.out' }
      );
    });

    // Обычные reveal-блоки по скроллу
    gsap.utils.toArray('.reveal').forEach(function (el) {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        },
        delay: parseFloat(el.getAttribute('data-delay') || 0)
      });
    });

    // Ступенчатое появление групп
    gsap.utils.toArray('[data-stagger]').forEach(function (group) {
      var items = group.children;
      gsap.set(items, { opacity: 0, y: 32 });
      ScrollTrigger.create({
        trigger: group,
        start: 'top 85%',
        once: true,
        onEnter: function () {
          gsap.to(items, {
            opacity: 1, y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out'
          });
        }
      });
    });

    // Счётчики метрик
    gsap.utils.toArray('[data-count]').forEach(function (el) {
      var raw = el.getAttribute('data-count');
      var target = parseFloat(raw);
      var decimals = (raw.split('.')[1] || '').length;
      var prefix = el.getAttribute('data-prefix') || '';
      var suffix = el.getAttribute('data-suffix') || '';
      var obj = { v: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: function () {
          gsap.to(obj, {
            v: target,
            duration: 1.6,
            ease: 'power2.out',
            onUpdate: function () {
              el.textContent = prefix + obj.v.toFixed(decimals).replace('.', ',') + suffix;
            }
          });
        }
      });
    });

    // Схема: подсветка узлов по очереди
    var flow = document.querySelector('.flow');
    if (flow) {
      var nodes = flow.querySelectorAll('.flow__node, .flow__arrow');
      gsap.set(nodes, { opacity: 0, y: 24 });
      ScrollTrigger.create({
        trigger: flow,
        start: 'top 80%',
        once: true,
        onEnter: function () {
          gsap.to(nodes, {
            opacity: 1, y: 0,
            duration: 0.55,
            stagger: 0.14,
            ease: 'power3.out'
          });
        }
      });
    }
  } else {
    // Fallback: показываем всё сразу
    document.querySelectorAll('.reveal, .reveal-line > span').forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var raw = el.getAttribute('data-count');
      var decimals = (raw.split('.')[1] || '').length;
      el.textContent = (el.getAttribute('data-prefix') || '') +
        parseFloat(raw).toFixed(decimals).replace('.', ',') +
        (el.getAttribute('data-suffix') || '');
    });
  }

  /* ---------- Форма заявки ---------- */
  document.querySelectorAll('form[data-lead-form]').forEach(function (form) {
    var tgUser = form.getAttribute('data-tg') || 'masterskaya_biz';
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = form.querySelector('[name="name"]');
      var contactInput = form.querySelector('[name="contact"]');
      var ok = true;

      [nameInput, contactInput].forEach(function (input) {
        if (!input) return;
        var err = form.querySelector('[data-error-for="' + input.name + '"]');
        var valid = input.value.trim().length >= 2;
        input.classList.toggle('is-error', !valid);
        if (err) err.classList.toggle('is-visible', !valid);
        if (!valid) ok = false;
      });
      if (!ok) return;

      var text = 'Заявка с сайта «Мастерская Бизнеса»\n' +
        'Имя: ' + nameInput.value.trim() + '\n' +
        'Контакт: ' + contactInput.value.trim() + '\n' +
        'Хочу бесплатный разбор.';

      var success = form.querySelector('.form__ok');
      var fields = form.querySelectorAll('.form__field, button[type="submit"], .form__hint');
      fields.forEach(function (f) { f.classList.add('hidden'); });
      if (success) {
        var link = success.querySelector('a[data-tg-link]');
        if (link) {
          link.href = 'https://t.me/' + tgUser + '?text=' + encodeURIComponent(text);
        }
        success.classList.add('is-visible');
      }
    });
  });

  /* ---------- Год в футере ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
