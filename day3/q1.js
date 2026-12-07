// STEP 1. 제목과 메뉴 선택
const title = document.querySelector("#cafe-title");
const menus = document.querySelectorAll(".menu");

// STEP 2. 제목과 메뉴 개수 출력
console.log(title.textContent);
console.log(menus.length);

// STEP 3. 메뉴 목록 출력
menus.forEach((menu, index) => {
  console.log(`${index + 1}. ${menu.textContent}`);
});

// STEP 4. 제목 변경
title.textContent = "KANT 카페 메뉴판";

// STEP 5. 카페라떼에 best 클래스 추가
menus[1].classList.add("best");

// STEP 6. 녹차라떼 품절 처리
menus[3].classList.toggle("soldout");

console.log("녹차라떼 품절 여부:", menus[3].classList.contains("soldout"));

// STEP 7. 아이스티 메뉴 추가
const menuList = document.querySelector(".menu-list");
const newMenu = document.createElement("li");

newMenu.classList.add("menu");
newMenu.textContent = "아이스티";

menuList.appendChild(newMenu);

// STEP 8. 바닐라라떼 삭제
menus[2].remove();

// STEP 9. 공지사항 추가
const notice = document.querySelector("#notice");

notice.innerHTML = "<b>NEW</b> 아이스티 출시!";

// STEP 10. 최종 메뉴 수 출력
const finalMenus = document.querySelectorAll(".menu");

console.log("최종 메뉴 수:", finalMenus.length);
