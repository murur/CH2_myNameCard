// STEP 1. 주문 목록 배열 생성
let orders = [];

// STEP 2. DOM 요소 선택
const form = document.querySelector("#order-form");
const orderMsg = document.querySelector("#order-msg");
const orderList = document.querySelector("#order-list");

// STEP 3. 주문 제출 이벤트
form.addEventListener("submit", (event) => {
  event.preventDefault();

  // STEP 4. 폼 데이터를 객체로 변환
  const data = Object.fromEntries(new FormData(form));

  // STEP 5. 객체 스프레드로 주문번호 추가
  const order = {
    ...data,
    no: orders.length + 1,
  };

  // STEP 6. 배열 스프레드로 주문 추가
  orders = [...orders, order];

  // STEP 7. 주문 완료 메시지 출력
  orderMsg.textContent = `${order.customer}님, ${order.menu} ${order.qty}잔 주문 완료! (주문번호 ${order.no})`;

  // STEP 8. 주문 목록 추가
  const li = document.createElement("li");

  li.textContent = `#${order.no} ${order.customer} - ${order.menu} x ${order.qty}`;

  orderList.appendChild(li);

  // STEP 9. 주문 개수와 자료형 출력
  console.log(orders.length, typeof order.qty);

  // STEP 10. 입력 폼 초기화
  form.reset();
});
