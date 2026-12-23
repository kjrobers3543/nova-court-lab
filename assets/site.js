// Save a signup form to its Google Form, then show the next page
function sendForm(form, err, next) {
  var btn = form.querySelector('button[type=submit]');
  var label = btn.innerHTML;
  var done = function () { location.href = next; };
  btn.disabled = true;
  btn.textContent = 'Sending…';
  if (form._honey.value) { done(); return; }
  var data = new URLSearchParams(new FormData(form));
  data.delete('_honey');
  fetch(form.action, { method: 'POST', mode: 'no-cors', body: data }).then(done, function () {
    btn.disabled = false;
    btn.innerHTML = label;
    err.textContent = 'That didn\'t send. Please check your connection and try again.';
    err.classList.add('show');
  });
}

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

  // Tracker signup: validate (adults only), then save to the
  // "Nova Court Lab Tracker Signups" Google Form in kjrobers@gmail.com
  var form = document.getElementById('tracker-form');
  if (!form) return;
  var err = document.getElementById('form-err');
  form.addEventListener('submit', function (ev) {
    var msg = '';
    var name = document.getElementById('first_name').value.trim();
    var email = document.getElementById('email').value.trim();
    if (!name) msg = 'Please enter your first name.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) msg = 'Please enter a valid email address.';
    else if (!document.getElementById('age_range').value) msg = 'Please choose a player age range.';
    else if (!document.getElementById('adult').checked) msg = 'Please confirm you are 18+ or a parent/guardian. Players under 18 should ask a parent to sign up.';
    ev.preventDefault();
    if (msg) {
      err.textContent = msg;
      err.classList.add('show');
      return;
    }
    err.classList.remove('show');
    sendForm(form, err, 'thank-you.html');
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
    sendForm(form, err, 'waitlist-thanks.html');
  });
})();
