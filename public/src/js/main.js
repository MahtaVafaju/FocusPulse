let faq__items = document.querySelectorAll(".faq__item");
faq__items.forEach((item) => {
  let question = item.querySelector(".faq__question");
  let answer = item.querySelector(".faq__answer");
  let icon = item.querySelector(".faq__icon");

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
