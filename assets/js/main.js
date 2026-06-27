(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', function() {
    // ─── MOBILE NAV TOGGLE ───
    var toggle = document.getElementById('navToggle');
    var links = document.getElementById('navLinks');
    if (toggle && links) {
      toggle.addEventListener('click', function() {
        var open = links.classList.toggle('open');
        toggle.textContent = open ? '\u2715' : '\u2630';
      });
      links.querySelectorAll('a').forEach(function(a) {
        a.addEventListener('click', function() {
          links.classList.remove('open');
          toggle.textContent = '\u2630';
        });
      });
    }

    // ─── SEARCH TOGGLE ───
    var searchBtn = document.getElementById('navSearch');
    var searchDropdown = document.getElementById('searchDropdown');
    var searchClose = document.getElementById('searchClose');
    if (searchBtn && searchDropdown) {
      searchBtn.addEventListener('click', function() {
        searchDropdown.classList.toggle('open');
      });
      searchClose.addEventListener('click', function() {
        searchDropdown.classList.remove('open');
      });
    }
  });

  // ─── NAV SCROLL SHADOW ───
  window.addEventListener('scroll', function() {
    var nav = document.querySelector('.site-nav');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 10);
  });

  // ─── SCROLL REVEAL ───
  var revealer = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) e.target.style.opacity = '1';
    });
  }, { threshold: 0.1 });

  // ─── STAT COUNTER ───
  var counter = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.stat-num').forEach(function(el) {
        var target = parseInt(el.dataset.target, 10) || 0;
        var cur = 0;
        var step = Math.max(1, Math.floor(target / 40));
        var iv = setInterval(function() {
          cur += step;
          if (cur >= target) { cur = target; clearInterval(iv); }
          el.textContent = cur;
        }, 30);
      });
      counter.unobserve(entry.target);
    });
  }, { threshold: 0.4 });

  function initObservers() {
    document.querySelectorAll('.reveal').forEach(function(el) { revealer.observe(el); });
    document.querySelectorAll('.stats').forEach(function(el) { counter.observe(el); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { setTimeout(initObservers, 50); });
  } else {
    setTimeout(initObservers, 50);
  }

})();
