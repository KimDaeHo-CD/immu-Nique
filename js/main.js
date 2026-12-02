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

// forEach는 숫자없이 접근하는 반복문

//   videos[0].addEventListener("mouseenter", video01Play);
//   videos[1].addEventListener("mouseenter", video02Play);
//   videos[2].addEventListener("mouseenter", video03Play);

// 섹션 영상3개 재생하는 코드 약간 원시적 형태 코드줄이 길다
// const videos = document.querySelectorAll(".video-box video");
// console.log(videos);
// console.log(videos[0]);

// videos[0].addEventListener("mouseenter", () => {
//   videos[0].play();
// });
// videos[1].addEventListener("mouseenter", () => {
//   videos[1].play();
// });
// videos[2].addEventListener("mouseenter", () => {
//   videos[2].play();
// });
// videos[0].addEventListener("mouseleave", () => {
//   videos[0].pause();
// });
// videos[1].addEventListener("mouseleave", () => {
//   videos[1].pause();
// });
// videos[2].addEventListene;

// let num = 0;
// num = num + 1;
// 곧 num 은 1 이다
//  ' a = a + 1 '의 뚯은 =오른쪽의 데이터를 왼쪽 a에 담아둔다 라는 뜻.

// for (let i = 0; i < 3; i++) {
//   console.log(i);
//   videos[i].addEventListener("mouseenter", () => {
//     videos[i].play();
//   });
//   videos[i].addEventListener("mouseleave", () => {
//     videos[i].pause();
//   });
// }

//   videoBoxes.forEach((box) => {
//     const video = box.querySelector("video");

//     // 영상이 끝났을 때
//     video.addEventListener("ended", () => {
//       // 마우스가 영상 위에 있다면 다시 재생
//       if (box.matches(":hover")) {
//         video.currentTime = 0;
//         video.play().catch(() => {});
//       }
//     });

//     box.addEventListener("mouseenter", () => {
//       video.play().catch(() => {});
//     });

//     box.addEventListener("mouseleave", () => {
//       video.pause();
//     });
//   });
// });

// 자바 스크립트 내장함수
// console.log("나는 콘솔창에 출력됩니다.");

// function aaa() {
//   console.log("aaa");
// }
// function aaa() {
//   console.log("bbb");
// }
// aaa();
