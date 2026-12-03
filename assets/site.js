(function () {
  var y = document.getElementById('yr');
  if (y) y.textContent = new Date().getFullYear();

  // Scroll reveals (content stays visible if IntersectionObserver is missing)
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // Signup form validation (adults only)
  var form = document.getElementById('tracker-form');
  if (!form) return;
  var err = document.getElementById('form-err');
  form.addEventListener('submit', function (ev) {
    var msg = '';
    var name = form.first_name.value.trim();
    var email = form.email.value.trim();
    if (!name) msg = 'Please enter your first name.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) msg = 'Please enter a valid email address.';
    else if (!form.player_age_range.value) msg = 'Please choose a player age range.';
    else if (!form.adult_or_guardian.checked) msg = 'Please confirm you are 18+ or a parent/guardian. Players under 18 should ask a parent to sign up.';
    if (msg) {
      ev.preventDefault();
      err.textContent = msg;
      err.classList.add('show');
      return;
    }
    err.classList.remove('show');
    var btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    btn.textContent = 'Sending…';
  });
})();

// Amazon Associates: paste your tracking ID (e.g. novacourtlab-20) here once approved.
(function(){var AMAZON_TAG='';if(!AMAZON_TAG)return;document.querySelectorAll('a[data-amz]').forEach(function(a){a.href='https://www.amazon.com/s?k='+encodeURIComponent(a.dataset.amz)+'&tag='+AMAZON_TAG;});})();
