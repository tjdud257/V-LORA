
// VÉLORA COLOR THEME

const colorButtons = document.querySelectorAll(
    ".color ul li[data-theme]"
);

const savedTheme = localStorage.getItem("veloraTheme") || "soft";

// 저장된 테마 적용
document.body.dataset.theme = savedTheme;

// 선택된 컬러 표시
colorButtons.forEach(function (button) {

    if (button.dataset.theme === savedTheme) {
        button.classList.add("active");
    }

    button.addEventListener("click", function () {

        const theme = this.dataset.theme;

        // 페이지 컬러 변경
        document.body.dataset.theme = theme;

        // 선택한 컬러 저장
        localStorage.setItem("veloraTheme", theme);

        // 선택 표시 변경
        colorButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        this.classList.add("active");

    });

});


//검색 X 표시
const searchInput = document.querySelector("#search");
const clearBtn = document.querySelector(".search_clear");

searchInput.addEventListener("input", () => {
  clearBtn.style.display = searchInput.value ? "block" : "none";
});

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  clearBtn.style.display = "none";
  searchInput.focus();
});

// 전체 메뉴 열기 / 닫기
const header = document.querySelector("#header");
const openBtn = document.querySelector(".hm");
const closeBtn = document.querySelector(".pageheader .close");

// 메뉴 열기
openBtn.addEventListener("click", (e) => {
  e.preventDefault();
  header.classList.add("on");
});
// 메뉴 닫기
closeBtn.addEventListener("click", (e) => {
  e.preventDefault();
  header.classList.remove("on");
});

// 스크롤 헤더
const scrollHeader = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    scrollHeader.classList.add("scroll");
  } else {
    scrollHeader.classList.remove("scroll");
  }
});
