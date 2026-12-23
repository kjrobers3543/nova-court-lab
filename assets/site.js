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

// Amazon Associates tracking ID
(function(){var AMAZON_TAG='novacourtlab-20';if(!AMAZON_TAG)return;document.querySelectorAll('a[data-amz]').forEach(function(a){a.href='https://www.amazon.com/s?k='+encodeURIComponent(a.dataset.amz)+'&tag='+AMAZON_TAG;});})();

// Waitlist form: preselect the plan, validate (adults only), then save to the
// "Nova Court Lab Waitlist" Google Form in kjrobers@gmail.com
(function () {
  var form = document.getElementById('waitlist-form');
  if (!form) return;
  var err = document.getElementById('waitlist-err');
  var plan = document.getElementById('wl_plan');
  function pick(name) {
    Array.prototype.forEach.call(plan.options, function (o) {
      if (name && o.value === name) plan.value = name;
    });
  }
  pick(new URLSearchParams(location.search).get('plan'));
  document.querySelectorAll('a[data-plan][href="#waitlist"]').forEach(function (a) {
    a.addEventListener('click', function () { pick(a.dataset.plan); });
  });
  form.addEventListener('submit', function (ev) {
    var msg = '';
    if (!document.getElementById('wl_name').value.trim()) msg = 'Please enter your first name.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(document.getElementById('wl_email').value.trim())) msg = 'Please enter a valid email address.';
    else if (!plan.value) msg = 'Please choose a plan, or "Not sure yet."';
    else if (!document.getElementById('wl_age').value) msg = 'Please choose a player age range.';
    else if (!document.getElementById('wl_adult').checked) msg = 'Please confirm you are 18+ or a parent/guardian. Players under 18 should ask a parent to sign up.';
    err.textContent = msg;
    err.classList.toggle('show', !!msg);
    ev.preventDefault();
    if (msg) return;
    var btn = form.querySelector('button[type=submit]');
    var label = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = 'Sending…';
    var done = function () { location.href = 'waitlist-thanks.html'; };
    if (form._honey.value) { done(); return; }
    var data = new URLSearchParams(new FormData(form));
    data.delete('_honey');
    fetch(form.action, { method: 'POST', mode: 'no-cors', body: data }).then(done, function () {
      btn.disabled = false;
      btn.innerHTML = label;
      err.textContent = 'That didn\'t send. Please check your connection and try again.';
      err.classList.add('show');
    });
  });
})();
