// phew… not a lot going on here. Please add some code!
console.log("index.js");
const bookmark = document.querySelector('[data-js="bookmark"]');

bookmark.addEventListener("click", () => {
  bookmark.classList.toggle("question-card__icon--active");
  if (bookmark.classList.contains("question-card__icon--active")) {
    bookmark.src = "./assets/bookmark_filled.png";
  } else {
    bookmark.src = "./assets/bookmark.png";
  }
});

const clickShowAnswer = document.querySelector('[data-js="clickShowAnswer"]');
const showAnswer = document.querySelector('[data-js="showAnswer"]');
const hide = clickShowAnswer.addEventListener("click", () => {
  showAnswer.classList.toggle("card__answer--active");
  if (showAnswer.style.display === "none") {
    showAnswer.style.display = "block";
  } else {
    showAnswer.style.display = "none";
  }
  console.log("showAnswer");
});
