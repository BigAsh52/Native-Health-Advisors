document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.mobile-toggle');
  var panel = document.querySelector('.mobile-nav');
  var close = document.querySelector('.mobile-nav .close-row button');

  if (toggle && panel) {
    toggle.addEventListener('click', function () {
      panel.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }
  if (close && panel) {
    close.addEventListener('click', function () {
      panel.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  // Contact form: no backend wired up yet, so confirm intent locally.
  var form = document.querySelector('#inquiry-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = document.querySelector('#form-status');
      if (status) {
        status.textContent = "Thanks — this form is a template. Connect it to your email or CRM to start receiving inquiries.";
        status.style.display = 'block';
      }
      form.reset();
    });
  }
});
