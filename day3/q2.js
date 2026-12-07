// STEP 1. 가격과 수량 선언
const PRICE = 4500;
let qty = 0;

// STEP 2. DOM 요소 선택
const qtyText = document.querySelector("#qty");
const total = document.querySelector("#total");
const plus = document.querySelector("#plus");
const minus = document.querySelector("#minus");

const request = document.querySelector("#request");
const reqLen = document.querySelector("#req-len");

// STEP 3. 수량과 합계를 표시하는 함수
function render() {
  qtyText.textContent = qty;

  const totalPrice = PRICE * qty;
  total.textContent = `${totalPrice.toLocaleString("ko-KR")}원`;
}

// STEP 4. 수량 증가 버튼
plus.addEventListener("click", (event) => {
  qty++;
  render();

  console.log(event.target.id, qty);
});

// STEP 5. 수량 감소 버튼
minus.addEventListener("click", (event) => {
  if (qty === 0) {
    return;
  }

  qty--;
  render();

  console.log(event.target.id, qty);
});

// STEP 6. 요청사항 글자 수 확인
request.addEventListener("input", (event) => {
  const length = event.target.value.length;

  reqLen.textContent = `${length}/30`;

  reqLen.classList.toggle("warn", length >= 25);
});
