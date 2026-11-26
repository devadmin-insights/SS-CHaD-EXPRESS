/* SS Chad Express LLC - small helpers for the application flow.
   1. Home page: "Start my Application" keeps what the driver typed and opens apply.html.
   2. Application page: fills in those answers, then sends the form to the address in
      the form's data-endpoint attribute. Until that is set, nothing is sent anywhere. */
(function () {
  var STORAGE_KEY = 'sschad-application-start';

  function readSavedAnswers() {
    try { return JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || '{}'); }
    catch (error) { return {}; }
  }

  function saveAnswers(answers) {
    try { window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(answers)); }
    catch (error) { /* Private browsing: the driver just retypes on the next page. */ }
  }

  function collectAnswers(form) {
    var answers = {};
    Array.prototype.forEach.call(form.elements, function (element) {
      if (!element.name || element.type === 'checkbox') { return; }
      if (element.type === 'radio') {
        if (element.checked) { answers[element.name] = element.value; }
        return;
      }
      answers[element.name] = element.value;
    });
    return answers;
  }

  function fillAnswers(form, answers) {
    Object.keys(answers).forEach(function (name) {
      var fields = form.querySelectorAll('[name="' + name + '"]');
      Array.prototype.forEach.call(fields, function (field) {
        if (field.type === 'radio') { field.checked = (field.value === answers[name]); }
        else if (field.type !== 'checkbox') { field.value = answers[name]; }
      });
    });
  }

  var startForm = document.querySelector('[data-start-form]');
  if (startForm) {
    startForm.addEventListener('submit', function (event) {
      event.preventDefault();
      saveAnswers(collectAnswers(startForm));
      window.location.href = startForm.getAttribute('action');
    });
  }

  var applicationForm = document.querySelector('[data-application-form]');
  if (applicationForm) {
    fillAnswers(applicationForm, readSavedAnswers());
    var endpoint = applicationForm.getAttribute('data-endpoint');
    var statusMessage = document.querySelector('[data-form-status]');
    if (endpoint) {
      applicationForm.setAttribute('action', endpoint);
      applicationForm.setAttribute('method', 'post');
    } else {
      applicationForm.addEventListener('submit', function (event) {
        event.preventDefault();
        if (statusMessage) {
          statusMessage.textContent = 'This form is not connected yet, so nothing was sent. Please call 217-844-3378 to apply.';
        }
      });
    }
  }
})();
