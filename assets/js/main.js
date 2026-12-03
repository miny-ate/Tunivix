// Tunivix Industries — shared site behaviour

// Footer year
document.querySelectorAll('[data-year]').forEach(function(el){
  el.textContent = new Date().getFullYear();
});

// Header: turns solid after scrolling; mobile menu toggle
(function(){
  var header = document.getElementById('siteHeader');
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');

  function onScroll(){
    if(header) header.classList.toggle('is-solid', window.scrollY > 24);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, {passive:true});

  if(!toggle || !links) return;

  function setOpen(open){
    links.classList.toggle('open', open);
    if(header) header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  toggle.addEventListener('click', function(){
    setOpen(!links.classList.contains('open'));
  });
  links.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ setOpen(false); });
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') setOpen(false);
  });
  window.addEventListener('resize', function(){
    if(window.innerWidth > 900) setOpen(false);
  });
})();

// Scroll reveal (content stays visible if JS or IntersectionObserver is unavailable)
(function(){
  var items = document.querySelectorAll('.reveal');
  if(!items.length) return;
  if(!('IntersectionObserver' in window)){
    items.forEach(function(el){ el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, {threshold:0.12, rootMargin:'0px 0px -6% 0px'});
  items.forEach(function(el){ io.observe(el); });
})();

// Gentle parallax on wide photo bands (skipped for reduced motion)
(function(){
  var bands = document.querySelectorAll('.band-img img');
  if(!bands.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ticking = false;
  function update(){
    bands.forEach(function(img){
      var box = img.parentElement.getBoundingClientRect();
      var vh = window.innerHeight;
      if(box.bottom < 0 || box.top > vh) return;
      var p = (box.top + box.height / 2 - vh / 2) / vh;
      img.style.transform = 'translate3d(0,' + (p * -60).toFixed(1) + 'px,0)';
    });
    ticking = false;
  }
  window.addEventListener('scroll', function(){
    if(!ticking){ window.requestAnimationFrame(update); ticking = true; }
  }, {passive:true});
  update();
})();

// Contact form: builds a mailto: draft (works on static hosting with no backend).
// To use a real form backend instead (e.g. Formspree), set the <form> action to
// your endpoint and remove this handler + the "action" override below.
(function(){
  var form = document.getElementById('inquiryForm');
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    function v(id){ return form.querySelector(id).value.trim(); }
    var service = form.querySelector('#f-service').value;

    var subject = 'Quotation request' + (service ? ' — ' + service : '');
    var bodyLines = [
      'Company Name: ' + (v('#f-company') || 'Not specified'),
      'Contact Person: ' + v('#f-name'),
      'Email Address: ' + v('#f-email'),
      'Telephone Number: ' + (v('#f-phone') || 'Not specified'),
      'Product Required: ' + (service || 'Not specified'),
      'Quantity: ' + (v('#f-qty') || 'Not specified'),
      'Delivery Location: ' + (v('#f-location') || 'Not specified'),
      'Required Delivery Date: ' + (v('#f-date') || 'Not specified'),
      '',
      'Technical Specifications:',
      v('#f-message')
    ];
    var mailto = 'mailto:operations@tunivix.com'
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(bodyLines.join('\n'));

    window.location.href = mailto;
  });
})();
