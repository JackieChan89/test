// 이름을 입력받아 인사말을 만드는 함수
function getGreeting(name) {
    return "안녕하세요, " + name + "님!";
}

// 이 아래는 사용 환경에 따라 다르게 사용합니다.

// 1. 콘솔(Node.js) 방식: 터미널에 인사말 출력하기
//const myName = "한별"; // '한별'이라는 이름을 직접 할당
//console.log(getGreeting(myName));

// 2. 웹 브라우저 방식: 웹 페이지에 인사말 표시하기
// 이 코드는 HTML 파일에 포함되어야 합니다.
//'greeting-message'라는 id를 가진 HTML 요소에 인사말을 표시합니다.
document.getElementById('greeting-message').innerText = getGreeting("한별");