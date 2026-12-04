// Click a screenshot to see it enlarged (full-size copy when the picture has data-full).
(function () {
  var lb = document.getElementById('lb'); if (!lb) return;
  var big = lb.querySelector('img'), cap = lb.querySelector('.lb-cap'), x = lb.querySelector('.lb-x'), last = null;
  function open(img) {
    last = img;
    big.src = img.getAttribute('data-full') || img.currentSrc || img.src;
    big.alt = img.alt || '';
    var fc = img.closest('figure') && img.closest('figure').querySelector('figcaption');
    cap.textContent = fc ? fc.textContent : (img.alt || '');
    lb.hidden = false; document.body.style.overflow = 'hidden'; x.focus();
  }
  function close() {
    lb.hidden = true; big.removeAttribute('src'); document.body.style.overflow = '';
    if (last) last.focus();
  }
  document.querySelectorAll('figure img').forEach(function (img) {
    img.tabIndex = 0; img.setAttribute('role', 'button');
    img.setAttribute('aria-label', (img.alt ? img.alt + ' ' : '') + '(click to enlarge)');
    img.addEventListener('click', function () { open(img); });
    img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); } });
  });
  lb.addEventListener('click', function (e) { if (e.target !== big) close(); });
  big.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (!lb.hidden && e.key === 'Escape') close(); });
})();
