const app = document.getElementById("app");

// 1. 라우트 정의
const routes = {
  "/": () => "<h1>Home 페이지</h1>",
  "/about": () => "<h1>About 페이지</h1>"
};

// 2. 현재 경로에 따라 화면 렌더링
function render() {
  const path = window.location.pathname;
  const view = routes[path] || (() => "<h1>404 Not Found</h1>");
  app.innerHTML = view();
}

// 3. 링크 클릭 시 (리로드 막기 + pushState)
document.addEventListener("click", (e) => {
  if (e.target.matches("[data-link]")) {
    e.preventDefault(); // 기본 이동 막기

    const href = e.target.getAttribute("href");
    history.pushState(null, "", href); // URL 변경

    render(); // 화면 업데이트
  }
});

// 4. 뒤로가기/앞으로가기 처리
window.addEventListener("popstate", () => {
  render();
});

// 5. 초기 실행
render();