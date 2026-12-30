const form = document.querySelector('.contact form');
const question = form.querySelector('textarea');
const es = document.documentElement.lang === 'es';
form.hidden = false;
question.addEventListener('input', () => question.setCustomValidity(''));
form.addEventListener('submit', event => {
  event.preventDefault();
  const message = question.value.trim();
  if (!message) {
    question.setCustomValidity(es ? 'Escriba su mensaje.' : 'Please enter a message.');
    question.reportValidity();
    return;
  }
  const enquiry = form.querySelector("#enquiry");
  const email = "mailto:" + enquiry.value;
  const subject = enquiry.selectedOptions[0].textContent + " · mjbf.eu";
  location.href = email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
});
