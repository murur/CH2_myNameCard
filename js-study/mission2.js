// ========================================
// STEP 5. 요금 규칙을 함수로 나누기
// ========================================

// 호이스팅 확인
console.log(`호이스팅 확인: ${getBaseFee(17)}원`);

// 1. 함수 선언문 - 연령별 기본 요금
function getBaseFee(age) {
  if (Number.isNaN(age)) {
    return null;
  } else if (age >= 65) {
    return 30000;
  } else if (age >= 20) {
    return 60000;
  } else {
    return 40000;
  }
}

// 2. 함수 표현식 - 주말 추가 요금
const getWeekendFee = function (day) {
  switch (day) {
    case "토":
    case "일":
      return 5000;
    default:
      return 0;
  }
};

// 3. 화살표 함수 - 회원 및 쿠폰 할인
const applyDiscount = (fee, isMember, hasCoupon = false) => {
  if (!isMember) {
    return fee;
  }

  fee = Math.round(fee * 0.9);

  if (hasCoupon) {
    fee -= 5000;
  }

  return fee;
};

// 4. 전체 수강료 계산 함수
function calcFee(ageText, day, isMember, hasCoupon) {
  const age = Number(ageText);
  const baseFee = getBaseFee(age);

  if (baseFee === null) {
    return null;
  }

  const weekendFee = getWeekendFee(day);

  let fee = baseFee + weekendFee;

  fee = applyDiscount(fee, isMember, hasCoupon);

  return fee;
}

// 5. 계산 결과 출력
console.log(`이수영: ${calcFee("17", "토", true, true)}원`);

console.log(`김칸트: ${calcFee("30", "화", true)}원`);

console.log(
  `정우주: ${calcFee("abc", "월", false, false) ?? "나이를 확인해 주세요"}`,
);

// ========================================
// STEP 6. 객체 배열과 콜백으로 명단 처리
// ========================================

console.log("=== 수강생 명단 ===");

// 1. 기존 수강생 객체 배열
const members = [
  {
    name: "이수영",
    ageText: "17",
    day: "토",
    isMember: true,
    hasCoupon: true,
  },
  {
    name: "김칸트",
    ageText: "30",
    day: "화",
    isMember: true,
    hasCoupon: false,
  },
  {
    name: "박건강",
    ageText: "70",
    day: "일",
    isMember: false,
    hasCoupon: true,
  },
  {
    name: "최하늘",
    ageText: "45",
    day: "수",
    isMember: false,
    hasCoupon: false,
  },
];

// 2. 마지막 수강생 추가
members.push({
  name: "정우주",
  ageText: "abc",
  day: "월",
  isMember: false,
  hasCoupon: false,
});

// 3. 첫 번째 수강생 추가
members.unshift({
  name: "한바다",
  ageText: "8",
  day: "일",
  isMember: true,
  hasCoupon: false,
});

// 4. 수강생 정보 출력
console.log(
  `수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`,
);

// 5. 콜백을 실행하는 함수
function forEachMember(list, action) {
  for (const member of list) {
    action(member);
  }
}

// 6. 이름과 수강료를 저장할 배열
const names = [];
const fees = [];

// 7. 수강생별 수강료 계산
forEachMember(members, (m) => {
  names.push(m.name);

  const fee = calcFee(m.ageText, m.day, m.isMember, m.hasCoupon);

  if (fee === null) {
    console.log(`${m.name}: 나이를 확인해 주세요`);
    return;
  }

  fees.push(fee);

  console.log(`${m.name}: ${fee}원`);
});

// 8. 수강료 합계 계산
let total = 0;

for (const fee of fees) {
  total += fee;
}

// 9. 평균 계산
const average = Math.round(total / fees.length);

console.log(
  `계산 완료 ${fees.length}명 · 합계 ${total.toLocaleString("ko-KR")}원 · 평균 ${average.toLocaleString("ko-KR")}원`,
);

// 10. 수강생 이름 검색
console.log(
  `박건강 등록 여부: ${names.includes("박건강")} / 최하늘 위치: ${names.indexOf("최하늘")} / 강하늘 위치: ${names.indexOf("강하늘")}`,
);

// 11. 기존 수강생 추출
const oldMembers = names.slice(1, 5);

console.log(`기존 수강생: ${oldMembers}`);

// ========================================
// STEP 7. 센터 정보 객체 및 JSON
// ========================================

console.log("=== 센터 정보 JSON ===");

// 1. 센터 객체 선언
const center = {
  name: "KANT 체육센터",
  phone: "02-123-4567",
  courses: ["수영기초", "아쿠아로빅"],
  memo: "임시 메모",
};

// 2. 전화번호 수정
center.phone = "02-765-4321";

// 3. 메모 삭제
delete center.memo;

// 4. 운영 시간 추가
center.openTime = "06:00";

// 5. 강좌 추가
center.courses.push("필라테스");

// 6. 이번 달 수강료 합계 추가
center.monthlyTotal = total;

// 7. 객체를 JSON 문자열로 변환
const json = JSON.stringify(center);

console.log(json);

// 8. JSON 문자열을 객체로 변환
const saved = JSON.parse(json);

// 9. 자료형 확인
console.log(typeof json, typeof saved);

// 10. 최종 센터 정보 출력
console.log(
  `${saved.name} · 강좌 ${saved.courses.length}개 (최근 추가: ${saved.courses.at(-1)}) · 이번 달 수강료 ${saved.monthlyTotal.toLocaleString("ko-KR")}원`,
);
