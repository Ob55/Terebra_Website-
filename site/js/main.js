(function(){
  'use strict';

  // Navigation: hamburger toggle
  var burger = document.querySelector('.burger');
  var navLinks = document.querySelector('.nav-links');
  if(burger && navLinks){
    burger.addEventListener('click', function(){
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        navLinks.classList.remove('open');
      });
    });
  }

  // Navigation: set active class based on current page
  var path = window.location.pathname.replace(/\/$/,'').replace(/\.html$/,'');
  var pageName = path.split('/').pop() || 'index';
  document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(function(a){
    var href = a.getAttribute('href');
    var isActive = false;
    if(pageName === 'index' || pageName === ''){
      isActive = (href === '/' || href === '/index.html' || href === 'index.html');
    } else {
      isActive = href.indexOf(pageName) !== -1;
    }
    if(isActive) a.classList.add('active');
    else a.classList.remove('active');
  });

  // Hero reel (only on Home page)
  var reel = document.getElementById('reel');
  var dots = document.getElementById('reelDots');
  if(reel && dots){
    var shots = [
      ['/images/hero-page.jpg','linear-gradient(140deg,#1c3a1f,#3f7d2c)'],
      ['/images/solar.webp','linear-gradient(140deg,#2b2f1c,#6d8a37)'],
      ['/images/water.jpeg','linear-gradient(140deg,#14281a,#2f6b3d)'],
      ['/images/cold-chain.jpg','linear-gradient(140deg,#1a2e14,#4c8a2f)'],
      ['/images/human-capital.jpeg','linear-gradient(140deg,#26301b,#59772f)']
    ];
    shots.forEach(function(s,i){
      var d = document.createElement('div');
      d.className = 'slide';
      d.style.backgroundImage = s[1];
      var img = new Image();
      img.onload = function(){ d.style.backgroundImage = "url('"+s[0]+"')"; };
      img.src = s[0];
      reel.appendChild(d);
      var btn = document.createElement('button');
      btn.setAttribute('aria-label','Slide '+(i+1));
      btn.addEventListener('click', function(){ show(i,true); });
      dots.appendChild(btn);
    });
    var cur = 0, timer;
    function show(i,manual){
      cur = i % shots.length;
      reel.querySelectorAll('.slide').forEach(function(s,k){ s.classList.toggle('show', k===cur); });
      dots.querySelectorAll('button').forEach(function(b,k){ b.classList.toggle('cur', k===cur); });
      if(manual){ clearInterval(timer); timer = setInterval(function(){ show(cur+1); },5200); }
    }
    show(0);
    timer = setInterval(function(){ show(cur+1); },5200);
  }

  // Form handler (shared between contact and platform forms)
  function initForm(formId, consentId){
    var form = document.getElementById(formId);
    if(!form) return;

    var fields = {};
    form.querySelectorAll('[required]').forEach(function(el){
      var id = el.id;
      var cfg = {required:true, msg:'This field is required'};
      if(el.type === 'email'){
        cfg.msg = 'Please enter a valid email';
        cfg.validate = function(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); };
      }
      if(el.tagName === 'TEXTAREA') cfg.msg = 'Please enter a message';
      fields[id] = cfg;
    });

    function validateField(id){
      var el = document.getElementById(id);
      if(!el) return true;
      var field = el.closest('.field');
      var cfg = fields[id];
      if(!cfg) return true;
      var val = el.value.trim();
      var valid = true;
      if(cfg.required && !val) valid = false;
      if(cfg.validate && val && !cfg.validate(val)) valid = false;
      if(!valid){
        field.classList.add('error');
        var errEl = field.querySelector('.field-error');
        if(errEl) errEl.textContent = cfg.msg;
      } else {
        field.classList.remove('error');
      }
      return valid;
    }

    Object.keys(fields).forEach(function(id){
      var el = document.getElementById(id);
      if(el) el.addEventListener('blur', function(){ validateField(id); });
    });

    form.addEventListener('submit', function(e){
      e.preventDefault();
      var hp = form.querySelector('.hp input');
      if(hp && hp.value) return;

      var allValid = true;
      Object.keys(fields).forEach(function(id){
        if(!validateField(id)) allValid = false;
      });
      if(!allValid) return;

      if(consentId){
        var consent = document.getElementById(consentId);
        if(consent && !consent.checked){
          var statusEl = form.querySelector('.form-status');
          statusEl.className = 'form-status error';
          statusEl.textContent = 'Please agree to the privacy notice before submitting.';
          return;
        }
      }

      var btn = form.querySelector('button[type="submit"]');
      var originalText = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending...';

      var data = new FormData(form);
      data.delete('_gotcha');

      fetch(form.action, {
        method: 'POST',
        body: data,
        headers: {'Accept':'application/json'}
      }).then(function(res){
        var statusEl = form.querySelector('.form-status');
        if(res.ok){
          statusEl.className = 'form-status success';
          statusEl.textContent = formId === 'platform-form'
            ? 'Registration received. Our team will be in touch to set up your access.'
            : 'Message sent. Thank you. We will come back to you within two working days.';
          form.reset();
          btn.textContent = 'Sent';
        } else {
          statusEl.className = 'form-status error';
          statusEl.textContent = 'Something went wrong. Please email us at info@terebraagri.co.ke instead.';
          btn.disabled = false;
          btn.textContent = originalText;
        }
      }).catch(function(){
        var statusEl = form.querySelector('.form-status');
        statusEl.className = 'form-status error';
        statusEl.textContent = 'Something went wrong. Please email us at info@terebraagri.co.ke instead.';
        btn.disabled = false;
        btn.textContent = originalText;
      });
    });
  }

  initForm('contact-form', 'consent');
  initForm('platform-form', 'plat-consent');

  // Nav shadow on scroll
  var nav = document.querySelector('nav');
  if(nav){
    var onScroll = function(){
      nav.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }

  // Scroll-reveal animations
  var revealEls = document.querySelectorAll('section > .wrap, .stats, .svc-grid, .plat-features, .mv, .dark-band, .contact-grid, .map-wrap, .reg-section');
  if(revealEls.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    revealEls.forEach(function(el){ el.classList.add('reveal'); });
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, {threshold:0.12, rootMargin:'0px 0px -40px 0px'});
    revealEls.forEach(function(el){ observer.observe(el); });
  }
})();
