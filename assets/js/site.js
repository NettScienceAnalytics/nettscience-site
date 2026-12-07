/* NettScience site scripts: mobile menu, case-study filter, contact form. */
(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Case-study filter chips
  var chips = document.querySelectorAll('.chip[data-filter]');
  var tiles = document.querySelectorAll('.case-tile[data-type]');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      tiles.forEach(function (t) {
        t.hidden = !(f === 'all' || t.getAttribute('data-type') === f);
      });
    });
  });

  // Contact form (sends to Formspree without leaving the page)
  var form = document.getElementById('contact-form');
  if (form) {
    var status = document.getElementById('form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var action = form.getAttribute('action');
      if (!action) {
        status.className = 'form-status err';
        status.textContent = 'The form is not switched on yet. Please use the email address shown on this page.';
        return;
      }
      status.className = 'form-status';
      status.textContent = 'Sending...';
      fetch(action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
        .then(function (r) {
          if (r.ok) {
            form.reset();
            status.className = 'form-status ok';
            status.textContent = 'Thank you. We will reply within two working days.';
          } else { throw new Error('bad'); }
        })
        .catch(function () {
          status.className = 'form-status err';
          status.textContent = 'Sorry, that did not send. Please try again or use the email address on this page.';
        });
    });
  }
})();
