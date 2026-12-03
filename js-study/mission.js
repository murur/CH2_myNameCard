// 1단계. 회원 정보 출력

const name = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

console.log(
  `회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일)`,
);

// 2단계. 나이 구분과 기본 요금

const age = Number(ageText);

console.log(typeof ageText, typeof age);

let ageGroup;
let baseFee;

if (age <= 19) {
  ageGroup = "청소년";
  baseFee = 40000;
} else if (age <= 64) {
  ageGroup = "성인";
  baseFee = 60000;
} else {
  ageGroup = "경로";
  baseFee = 30000;
}

console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee}원`);

// 3단계. 주말반과 할인

let classType;
let extraFee;

switch (day) {
  case "토":
  case "일":
    classType = "주말반";
    extraFee = 5000;
    break;

  default:
    classType = "평일반";
    extraFee = 0;
    break;
}

// 기본 요금 + 추가 요금
let fee = baseFee + extraFee;

// 회원 할인 10%
if (isMember) {
  fee = Math.round(fee * 0.9);
}

// 회원이면서 쿠폰을 보유한 경우
if (isMember && hasCoupon) {
  fee -= 5000;
}

// 삼항 연산자
const memberType = isMember ? "회원" : "비회원";

console.log(`${course} ${classType} · ${memberType} → 월 수강료 ${fee}원`);

// 4단계. 누적 수강료

let total = 0;

for (let i = 1; i <= 6; i++) {
  total += fee;

  console.log(`${i}개월: ${total}원`);
}
