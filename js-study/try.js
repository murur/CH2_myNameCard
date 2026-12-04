// 예외 처리
// try catch finally

function parseUser(text) {
  try {
    return JSON.parse(text); // 텍스트를 JSON 객체를 반환
  } catch (error) {
    console.log("읽기 실패", error.name);
    return null;
  } finally {
    console.log("JSON 파싱 작업 종료");
  }
}

console.log(parseUser('{"name": "김칸트"}'));
console.log(parseUser('{name: "홍길동"}'));
