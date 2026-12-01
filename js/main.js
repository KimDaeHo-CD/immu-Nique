const header = document.querySelector(".header");
const gnb = document.querySelector(".gnb");

// let myAge = 30;
// myAge = 32;
// const myGender = "male";
// myGender = "female"

window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    header.classList.add("on");
  } else {
    header.classList.remove("on");
  }
});

// GNB에 마우스를 올렸을 때
gnb.addEventListener("mouseenter", () => {
  header.classList.add("active");
});

// GNB에서 마우스가 벗어났을 때
gnb.addEventListener("mouseleave", () => {
  header.classList.remove("active");
});

const btnLanguage = document.querySelector(".btn-language");
const language = document.querySelector(".util-menu .language");

btnLanguage.addEventListener("click", () => {
  language.classList.toggle("on");
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".util-menu")) {
    language.classList.remove("on");
  }
});
