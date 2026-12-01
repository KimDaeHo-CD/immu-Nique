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
  btnLanguage.classList.toggle("on"); // 추가
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".util-menu")) {
    language.classList.remove("on");
    btnLanguage.classList.remove("on"); // 추가
  }
});

// 마우스 올리면 영상 재생되고 내리면 멈추게하는 코드
document.addEventListener("DOMContentLoaded", () => {
  const videoBoxes = document.querySelectorAll(".section02 .video-box");

  videoBoxes.forEach((box) => {
    const video = box.querySelector("video");

    // 영상이 끝났을 때
    video.addEventListener("ended", () => {
      // 마우스가 영상 위에 있다면 다시 재생
      if (box.matches(":hover")) {
        video.currentTime = 0;
        video.play().catch(() => {});
      }
    });

    box.addEventListener("mouseenter", () => {
      video.play().catch(() => {});
    });

    box.addEventListener("mouseleave", () => {
      video.pause();
    });
  });
});
