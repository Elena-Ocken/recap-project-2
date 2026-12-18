const form = document.querySelector('[data-js="questionText"]');
console.log(form);
const questionText = document.querySelector(
  '[data-js="questionText--question"]',
);
const questionAnswer = document.querySelector(
  '[data-js="questionText--answer"]',
);
const questionTag = document.querySelector('[data-js="questionText--tags"]');

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);
  console.log(data);
});
