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
const mobile__menu__popup = document.querySelector(".mobile__menu__popup");

hamburger__menu.addEventListener("click", function () {
  if (mobile__menu__popup.classList.contains("menu__is__open")) {
    mobile__menu__popup.classList.remove("menu__is__open");
    mobile__menu__popup.classList.remove("-translate-y-[0]");
    mobile__menu__popup.classList.add("-translate-y-[130%]");
  } else {
    mobile__menu__popup.classList.add("menu__is__open");
    mobile__menu__popup.classList.remove("-translate-y-[130%]");
    mobile__menu__popup.classList.add("-translate-y-[0]");
  }
});

// ---------- Mobile Menu  ----------

// ---------- Toggle Theme  ----------

// const theme__button = document.querySelector(".theme__button");
// theme__button.addEventListener("click", function(){
//   document.body.classList.toggle("dark__mode")
// })
// ---------- Toggle Theme ----------

const themeToggle = document.querySelector("#theme-toggle");
const body = document.body;

if (themeToggle) {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    body.classList.add("dark__mode");
  }

  updateToggle();

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark__mode");

    const isDark = body.classList.contains("dark__mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");

    updateToggle();
  });

  function updateToggle() {
    const isDark = body.classList.contains("dark__mode");

    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "فعال‌کردن حالت روشن" : "فعال‌کردن حالت تاریک"
    );
  }
}

// ---------- Toggle Theme  ----------

