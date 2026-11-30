const header = document.querySelector(".header");
const gnb = document.querySelector(".gnb");

// GNB에 마우스를 올렸을 때
gnb.addEventListener("mouseenter", () => {
  header.classList.add("active");
});

// GNB에서 마우스가 벗어났을 때
gnb.addEventListener("mouseleave", () => {
  header.classList.remove("active");
});
