/* ==========================================================================
   Amr Abdullah — portfolio behaviour
   Language, theme, mobile navigation, section tracking, reveal, contact form.
   No libraries, no artificial loading screens, no simulated submissions.
   ========================================================================== */

(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;

  var EMAIL = 'malnjar128@gmail.com';
  var THEME_COLORS = { light: '#f6f1e7', dark: '#15120e' };

  var COPY = {
    ar: {
      langButton: 'EN',
      langAria: 'التبديل إلى الإنجليزية',
      themeToDark: 'تفعيل الوضع الداكن',
      themeToLight: 'تفعيل الوضع الفاتح',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
      nav: 'التنقل الرئيسي',
      social: 'روابط التواصل',
      footerNav: 'روابط التذييل',
      home: 'عمرو عبد الله، الصفحة الرئيسية',
      top: 'العودة إلى أعلى الصفحة',
      required: 'هذا الحقل مطلوب.',
      email: 'أدخل بريدًا إلكترونيًا صحيحًا، مثل name@example.com.',
      status: 'يفتح تطبيق البريد الآن. لم تُرسل الرسالة تلقائيًا.',
      subject: 'رسالة من الموقع من'
    },
    en: {
      langButton: 'AR',
      langAria: 'Switch to Arabic',
      themeToDark: 'Activate dark theme',
      themeToLight: 'Activate light theme',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      nav: 'Main navigation',
      social: 'Social links',
      footerNav: 'Footer links',
      home: 'Amr Abdullah, home',
      top: 'Back to top',
      required: 'This field is required.',
      email: 'Enter a valid email address, such as name@example.com.',
      status: 'Opening your email app now. Nothing was sent automatically.',
      subject: 'Website message from'
    }
  };

  var themeBtn = document.getElementById('theme-btn');
  var langBtn = document.getElementById('lang-btn');
  var langLabel = document.getElementById('lang-label');
  var menuBtn = document.getElementById('menu-btn');
  var nav = document.getElementById('site-nav');
  var toTop = document.getElementById('to-top');
  var form = document.getElementById('contact-form');
  var formStatus = document.getElementById('form-status');
  var yearEl = document.getElementById('year');
  var brand = document.querySelector('.brand');
  var socialList = document.querySelector('.social-row');
  var footerNav = document.querySelector('.footer-nav');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));

  var currentLang = root.lang === 'en' ? 'en' : 'ar';

  /* Storage --------------------------------------------------------------- */

  function readStore(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function writeStore(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      /* Preferences simply won't persist in this browser. */
    }
  }

  /* Theme ----------------------------------------------------------------- */

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', THEME_COLORS[theme]);
    }
    if (themeBtn) {
      themeBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? COPY[currentLang].themeToLight : COPY[currentLang].themeToDark
      );
    }
  }

  function setupTheme() {
    if (!themeBtn) return;

    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      writeStore('theme', next);
    });

    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  }

  /* Language -------------------------------------------------------------- */

  function translatePage(lang) {
    document.querySelectorAll('[data-ar][data-en]').forEach(function (el) {
      var value = el.getAttribute('data-' + lang);
      if (!value) return;

      if (el.tagName === 'TITLE') {
        document.title = value;
      } else if (el.tagName === 'META') {
        el.setAttribute('content', value);
      } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.setAttribute('placeholder', value);
      } else {
        el.textContent = value;
      }
    });
  }

  function updateControlLabels(lang) {
    var copy = COPY[lang];

    if (langLabel) langLabel.textContent = copy.langButton;
    if (langBtn) langBtn.setAttribute('aria-label', copy.langAria);
    if (menuBtn) {
      var expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-label', expanded ? copy.menuClose : copy.menuOpen);
    }
    if (brand) brand.setAttribute('aria-label', copy.home);
    if (nav) nav.setAttribute('aria-label', copy.nav);
    if (socialList) socialList.setAttribute('aria-label', copy.social);
    if (footerNav) footerNav.setAttribute('aria-label', copy.footerNav);
    if (toTop) toTop.setAttribute('aria-label', copy.top);
    if (themeBtn) {
      themeBtn.setAttribute(
        'aria-label',
        root.getAttribute('data-theme') === 'dark' ? copy.themeToLight : copy.themeToDark
      );
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    translatePage(lang);
    updateControlLabels(lang);
    clearFormErrors();
    if (formStatus) {
      formStatus.textContent = '';
      formStatus.classList.remove('is-success');
    }
  }

  function setupLanguage() {
    if (!langBtn) return;

    langBtn.addEventListener('click', function () {
      var next = currentLang === 'ar' ? 'en' : 'ar';
      applyLanguage(next);
      writeStore('lang', next);
    });

    applyLanguage(currentLang);
  }

  /* Mobile navigation ----------------------------------------------------- */

  var backdrop = document.createElement('div');
  backdrop.className = 'nav-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.appendChild(backdrop);

  function isMenuOpen() {
    return nav && nav.classList.contains('is-open');
  }

  function openMenu() {
    if (!nav || !menuBtn) return;
    nav.classList.add('is-open');
    backdrop.classList.add('is-visible');
    body.classList.add('nav-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', COPY[currentLang].menuClose);
    var first = nav.querySelector('a');
    if (first) first.focus();
  }

  function closeMenu(returnFocus) {
    if (!nav || !menuBtn) return;
    var wasOpen = isMenuOpen();
    nav.classList.remove('is-open');
    backdrop.classList.remove('is-visible');
    body.classList.remove('nav-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', COPY[currentLang].menuOpen);
    if (returnFocus && wasOpen) menuBtn.focus();
  }

  function setupMenu() {
    if (!menuBtn || !nav) return;

    menuBtn.addEventListener('click', function () {
      if (isMenuOpen()) {
        closeMenu(true);
      } else {
        openMenu();
      }
    });

    backdrop.addEventListener('click', function () {
      closeMenu(true);
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isMenuOpen()) {
        closeMenu(true);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && isMenuOpen()) closeMenu(false);
    });
  }

  /* Scroll state and active section --------------------------------------- */

  function setupScrollState() {
    var ticking = false;

    function update() {
      var y = window.scrollY || window.pageYOffset;
      var header = document.querySelector('.site-header');
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (toTop) toTop.classList.toggle('is-visible', y > 600);
      updateActiveSection(y);
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );

    update();
  }

  function updateActiveSection(y) {
    var offset = 140;
    var activeId = '';

    document.querySelectorAll('main section[id]').forEach(function (section) {
      if (section.offsetTop - offset <= y) {
        activeId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      var matches = link.getAttribute('href') === '#' + activeId;
      if (matches) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function setupToTop() {
    if (!toTop) return;
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Reveal ---------------------------------------------------------------- */

  function setupReveal() {
    var items = document.querySelectorAll('[data-reveal]');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (item) {
        item.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  /* Contact form ---------------------------------------------------------- */

  var FIELDS = [
    { id: 'name', kind: 'text' },
    { id: 'email', kind: 'email' },
    { id: 'message', kind: 'text' }
  ];

  function fieldError(id) {
    return document.getElementById(id + '-error');
  }

  function setFieldState(input, message) {
    var error = fieldError(input.id);
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      if (error) error.textContent = message;
    } else {
      input.removeAttribute('aria-invalid');
      if (error) error.textContent = '';
    }
  }

  function validateInput(input) {
    var value = input.value.trim();
    var copy = COPY[currentLang];

    if (!value) {
      setFieldState(input, copy.required);
      return false;
    }

    if (input.type === 'email') {
      var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!pattern.test(value)) {
        setFieldState(input, copy.email);
        return false;
      }
    }

    setFieldState(input, '');
    return true;
  }

  function clearFormErrors() {
    FIELDS.forEach(function (field) {
      var input = document.getElementById(field.id);
      if (input) {
        input.removeAttribute('aria-invalid');
        var error = fieldError(field.id);
        if (error) error.textContent = '';
      }
    });
  }

  function setupForm() {
    if (!form) return;

    FIELDS.forEach(function (field) {
      var input = document.getElementById(field.id);
      if (!input) return;

      input.addEventListener('blur', function () {
        if (input.value.trim() || input.getAttribute('aria-invalid') === 'true') {
          validateInput(input);
        }
      });

      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') {
          validateInput(input);
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var valid = true;
      var firstInvalid = null;

      FIELDS.forEach(function (field) {
        var input = document.getElementById(field.id);
        if (!input) return;
        var ok = validateInput(input);
        if (!ok && !firstInvalid) firstInvalid = input;
        valid = valid && ok;
      });

      if (!valid) {
        if (firstInvalid) firstInvalid.focus();
        if (formStatus) {
          formStatus.textContent = '';
          formStatus.classList.remove('is-success');
        }
        return;
      }

      var name = document.getElementById('name').value.trim();
      var email = document.getElementById('email').value.trim();
      var message = document.getElementById('message').value.trim();

      var subject = COPY[currentLang].subject + ' ' + name;
      var body = message + '\n\n' + name + '\n' + email;

      var mailto =
        'mailto:' +
        EMAIL +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body);

      if (formStatus) {
        formStatus.textContent = COPY[currentLang].status;
        formStatus.classList.add('is-success');
      }

      window.location.href = mailto;
    });
  }

  /* Footer year ----------------------------------------------------------- */

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Init ------------------------------------------------------------------ */

  setupTheme();
  setupLanguage();
  setupMenu();
  setupScrollState();
  setupToTop();
  setupReveal();
  setupForm();
})();
