// STEP 1. 주문 데이터 변환 함수
function parseOrder(text) {
  try {
    const order = JSON.parse(text);
    return order;
  } catch (error) {
    console.log("주문 읽기 실패:", error.name);
    return null;
  } finally {
    console.log("주문 데이터 확인 끝");
  }
}

// STEP 2. 주문 데이터 선언
const text1 = '{"menu":"카페라떼","qty":2,"customer":{"name":"김칸트"}}';
const text2 = "{menu: 카페라떼}";

// STEP 3. 주문 데이터 변환
const order1 = parseOrder(text1);
const order2 = parseOrder(text2);

// STEP 4. 옵셔널 체이닝과 널 병합 연산자
console.log(order1?.customer?.name ?? "비회원");
console.log(order1?.customer?.phone ?? "연락처 없음");
console.log(order2?.menu ?? "주문 없음");

// STEP 5. 포인트 결제 함수
function usePoint(point, price) {
  if (price > point) {
    throw new Error("포인트가 부족합니다.");
  }

  return point - price;
}

// STEP 6. 포인트 결제 및 예외 처리
try {
  const result1 = usePoint(10000, 4500);
  console.log(`남은 포인트: ${result1}P`);

  const result2 = usePoint(5500, 9000);
  console.log(`남은 포인트: ${result2}P`);
} catch (error) {
  console.log("결제 실패:", error.message);
}
