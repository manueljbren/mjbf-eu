const form = document.querySelector('.contact form');
const question = form.querySelector('textarea');
const es = document.documentElement.lang === 'es';
form.hidden = false;
question.addEventListener('input', () => question.setCustomValidity(''));
form.addEventListener('submit', event => {
  event.preventDefault();
  const message = question.value.trim();
  if (!message) {
    question.setCustomValidity(es ? 'Escribe tu pregunta.' : 'Please enter a question.');
    question.reportValidity();
    return;
  }
  const email = document.querySelector('.contact a').href;
  const subject = es ? 'Pregunta desde mjbf.eu' : 'Question from mjbf.eu';
  location.href = email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
});
