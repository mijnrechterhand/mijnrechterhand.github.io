document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Contactformulier via Web3Forms
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  if (form && status) {
    var button = form.querySelector('button[type="submit"]');

    function setStatus(text, type) {
      status.textContent = text;
      status.className = 'form-status ' + (type || '');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var accessKey = form.querySelector('input[name="access_key"]').value;
      if (accessKey.indexOf('VERVANG') === 0) {
        setStatus('Het formulier is nog niet gekoppeld. Mail ons voorlopig via info@mijnrechterhand.nl.', 'error');
        return;
      }

      var originalLabel = button.textContent;
      button.disabled = true;
      button.textContent = 'Versturen…';
      setStatus('', '');

      var data = {};
      new FormData(form).forEach(function (value, key) { data[key] = value; });

      fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (response) { return response.json(); })
        .then(function (result) {
          if (result.success) {
            form.reset();
            setStatus('Bedankt voor uw bericht. Wij nemen zo snel mogelijk contact met u op.', 'success');
          } else {
            setStatus('Het versturen is niet gelukt. Probeer het later opnieuw of mail ons via info@mijnrechterhand.nl.', 'error');
          }
        })
        .catch(function () {
          setStatus('Het versturen is niet gelukt. Controleer uw internetverbinding of mail ons via info@mijnrechterhand.nl.', 'error');
        })
        .finally(function () {
          button.disabled = false;
          button.textContent = originalLabel;
        });
    });
  }
});
