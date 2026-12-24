// ---------- FAQ Accordion ----------

const faq__items = document.querySelectorAll(".faq__item");
faq__items.forEach((item) => {
  const question = item.querySelector(".faq__question");
  const answer = item.querySelector(".faq__answer");
  const icon = item.querySelector(".faq__icon");

  question.addEventListener("click", function () {
    faq__items.forEach((otherItem) => {
      if (otherItem != item) {
        otherItem.querySelector(".faq__icon");
        //   .classList.remove("faq__icon__open");
        otherItem.querySelector(".faq__answer").classList.add("hidden");
        otherItem
          .querySelector(".faq__icon")
          .classList.remove("faq__icon__open");
        otherItem.querySelector(".faq__icon").textContent = "+";
        otherItem
          .querySelector(".faq__question")
          .classList.remove("faq__question__open");
      }
    });
    answer.classList.toggle("hidden");
    icon.classList.add("faq__icon__open");

    if (answer.classList.contains("hidden")) {
      icon.textContent = "+";
      icon.classList.remove("faq__icon__open");
      question.classList.remove("faq__question__open");
    } else {
      icon.textContent = "-";
      question.classList.add("faq__question__open");
      icon.classList.add("faq__icon__open");
    }
  });
});
// ---------- FAQ Accordion ----------

// ---------- Mobile Menu  ----------
const hamburger__menu = document.querySelector(".hamburger__menu");
const mobile__menu = document.querySelector(".mobile__menu");
mobile__menu.addEventListener("click", function () {
  mobile__menu.classList.toggle("-translate-y-[130%]");
});
// ---------- Mobile Menu  ----------
