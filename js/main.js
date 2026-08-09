(function () {
  'use strict';

  var CONTACT_EMAIL = 'contact@amrixforde.org';

  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initMobileNav();
    initAccordions();
    initFilters();
    initDonationSelector();
    initMailtoForm('volunteer-form', buildVolunteerMail);
    initMailtoForm('contact-form', buildContactMail);
    initFooterYear();
    initReveal();
  });

  /* ---------------- Sticky header ---------------- */
  function initHeader() {
    var header = document.getElementById('siteHeader');
    if (!header) return;
    function onScroll() {
      if (window.scrollY > 24) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------- Mobile nav ---------------- */
  function initMobileNav() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('mobileNav');
    if (!toggle || !nav) return;

    function open() {
      nav.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      document.body.classList.add('nav-open');
      var firstLink = nav.querySelector('a');
      if (firstLink) firstLink.focus();
    }

    function close() {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      document.body.classList.remove('nav-open');
    }

    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.contains('is-open');
      if (isOpen) {
        close();
      } else {
        open();
      }
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', close);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        close();
        toggle.focus();
      }
    });
  }

  /* ---------------- Accordion ---------------- */
  function initAccordions() {
    document.querySelectorAll('.accordion-item').forEach(function (item) {
      var trigger = item.querySelector('.accordion-trigger');
      var panel = item.querySelector('.accordion-panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', function () {
        var isOpen = item.classList.contains('is-open');
        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  /* ---------------- Filters (stories / gallery) ---------------- */
  function initFilters() {
    document.querySelectorAll('[data-filter-bar]').forEach(function (bar) {
      var targetSelector = bar.getAttribute('data-filter-bar');
      var target = document.querySelector(targetSelector);
      if (!target) return;
      var items = target.querySelectorAll('[data-category]');
      var emptyState = target.querySelector('[data-filter-empty]');

      bar.querySelectorAll('.filter-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          bar.querySelectorAll('.filter-btn').forEach(function (b) {
            b.classList.remove('is-active');
            b.setAttribute('aria-pressed', 'false');
          });
          btn.classList.add('is-active');
          btn.setAttribute('aria-pressed', 'true');

          var filter = btn.getAttribute('data-filter');
          var visibleCount = 0;
          items.forEach(function (item) {
            var match = filter === 'All' || item.getAttribute('data-category') === filter;
            item.style.display = match ? '' : 'none';
            if (match) visibleCount++;
          });
          if (emptyState) {
            emptyState.style.display = visibleCount === 0 ? '' : 'none';
          }
        });
      });
    });
  }

  /* ---------------- Donation selector ---------------- */
  function initDonationSelector() {
    var box = document.getElementById('donationSelector');
    if (!box) return;

    var amountBtns = box.querySelectorAll('.amount-btn');
    var customInput = box.querySelector('#customAmount');
    var programOptions = box.querySelectorAll('.program-option');
    var form = box.querySelector('form');
    var successPanel = document.getElementById('donationSuccess');

    var preActive = box.querySelector('.amount-btn.is-active');
    var selectedAmount = preActive ? preActive.getAttribute('data-amount') : null;

    amountBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        amountBtns.forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');
        selectedAmount = btn.getAttribute('data-amount');
        if (customInput) customInput.value = '';
      });
    });

    if (customInput) {
      customInput.addEventListener('input', function () {
        if (customInput.value) {
          amountBtns.forEach(function (b) {
            b.classList.remove('is-active');
          });
          selectedAmount = null;
        }
      });
    }

    programOptions.forEach(function (option) {
      var radio = option.querySelector('input[type="radio"]');
      option.addEventListener('click', function () {
        programOptions.forEach(function (o) {
          o.classList.remove('is-active');
        });
        option.classList.add('is-active');
        if (radio) radio.checked = true;
      });
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var amount = (customInput && customInput.value) || selectedAmount;
        if (!amount || Number(amount) <= 0) {
          customInput && customInput.focus();
          return;
        }
        var activeOption = box.querySelector('.program-option.is-active') || box.querySelector('.program-option');
        var labelSpan = activeOption ? activeOption.querySelector('span') : null;
        var programLabel = labelSpan ? labelSpan.textContent.trim() : 'Where Needed Most';

        var amountEl = document.getElementById('donationAmountDisplay');
        var programEl = document.getElementById('donationProgramDisplay');
        if (amountEl) amountEl.textContent = '₹' + Number(amount).toLocaleString('en-IN');
        if (programEl) programEl.textContent = programLabel.toLowerCase();

        form.hidden = true;
        if (successPanel) successPanel.hidden = false;
      });
    }
  }

  /* ---------------- Mailto forms (no backend on a static site) ---------------- */
  function initMailtoForm(formId, buildMail) {
    var form = document.getElementById(formId);
    if (!form) return;
    var successPanel = document.getElementById(formId + '-success');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors(form);

      var honeypot = form.querySelector('input[name="website"]');
      if (honeypot && honeypot.value) return; // silently drop likely-bot submissions

      var valid = true;
      form.querySelectorAll('[required]').forEach(function (field) {
        if (!field.value || !field.value.trim()) {
          setFieldError(field, 'This field is required.');
          valid = false;
        } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
          setFieldError(field, 'Enter a valid email address.');
          valid = false;
        }
      });

      if (!valid) {
        var firstError = form.querySelector('.has-error input, .has-error textarea, .has-error select');
        if (firstError) firstError.focus();
        return;
      }

      var data = {};
      new FormData(form).forEach(function (value, key) {
        data[key] = value;
      });

      var mail = buildMail(data);
      window.location.href =
        'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(mail.subject) + '&body=' + encodeURIComponent(mail.body);

      form.hidden = true;
      if (successPanel) successPanel.hidden = false;
    });
  }

  function buildVolunteerMail(data) {
    var body = [
      'Full Name: ' + (data.fullName || ''),
      'Email: ' + (data.email || ''),
      'Phone: ' + (data.phone || ''),
      'City: ' + (data.city || ''),
      'Preferred Role: ' + (data.preferredRole || ''),
      'Skills: ' + (data.skills || ''),
      'Availability: ' + (data.availability || ''),
      '',
      'Why I want to volunteer:',
      data.motivation || '',
    ].join('\n');
    return { subject: 'Volunteer Application — ' + (data.fullName || ''), body: body };
  }

  function buildContactMail(data) {
    var body = [
      'Name: ' + (data.fullName || ''),
      'Email: ' + (data.email || ''),
      '',
      data.message || '',
    ].join('\n');
    return { subject: data.subject || 'Website inquiry', body: body };
  }

  function setFieldError(field, message) {
    var wrapper = field.closest('.field');
    if (!wrapper) return;
    wrapper.classList.add('has-error');
    field.setAttribute('aria-invalid', 'true');
    var existing = wrapper.querySelector('.error');
    if (existing) {
      existing.textContent = message;
      return;
    }
    var el = document.createElement('p');
    el.className = 'error';
    el.setAttribute('role', 'alert');
    el.textContent = message;
    wrapper.appendChild(el);
  }

  function clearErrors(form) {
    form.querySelectorAll('.field.has-error').forEach(function (wrapper) {
      wrapper.classList.remove('has-error');
      var err = wrapper.querySelector('.error');
      if (err) err.remove();
      var field = wrapper.querySelector('input, textarea, select');
      if (field) field.removeAttribute('aria-invalid');
    });
  }

  /* ---------------- Footer year ---------------- */
  function initFooterYear() {
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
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
      { threshold: 0.1 }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }
})();
