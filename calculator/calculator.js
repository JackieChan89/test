let displayValue = '0';
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

// HTML의 display 요소를 가져옵니다.
const display = document.getElementById('display');

// 화면 업데이트 함수
function updateDisplay() {
    display.value = displayValue;
}

// 숫자 버튼을 눌렀을 때
function appendNumber(number) {
    if (waitingForSecondOperand === true) {
        displayValue = number;
        waitingForSecondOperand = false;
    } else {
        displayValue = displayValue === '0' ? number : displayValue + number;
    }
    updateDisplay();
}

// 연산자 버튼을 눌렀을 때
function appendOperator(nextOperator) {
    const inputValue = parseFloat(displayValue);

    if (operator && waitingForSecondOperand) {
        operator = nextOperator;
        return;
    }

    if (firstOperand === null) {
        firstOperand = inputValue;
    } else if (operator) {
        const result = performCalculation[operator](firstOperand, inputValue);
        displayValue = String(result);
        firstOperand = result;
    }

    waitingForSecondOperand = true;
    operator = nextOperator;
    updateDisplay();
}

// 계산을 수행하는 객체
const performCalculation = {
    '/': (first, second) => first / second,
    '*': (first, second) => first * second,
    '+': (first, second) => first + second,
    '-': (first, second) => first - second
};

// 등호(=) 버튼을 눌렀을 때
function calculateResult() {
    if (operator === null || waitingForSecondOperand) {
        return;
    }
    
    const inputValue = parseFloat(displayValue);
    const result = performCalculation[operator](firstOperand, inputValue);

    displayValue = String(result);
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
    updateDisplay();
}

// 초기화 버튼(C)을 눌렀을 때
function clearDisplay() {
    displayValue = '0';
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
    updateDisplay();
}

// DEL 버튼을 눌렀을 때 (마지막 글자 삭제)
function deleteLast() {
    if (displayValue.length > 1) {
        displayValue = displayValue.slice(0, -1);
    } else {
        displayValue = '0';
    }
    updateDisplay();
}
// 키보드 입력을 감지하는 이벤트 리스너
document.addEventListener('keydown', (event) => {
    const key = event.key;

    // 숫자와 소수점 키
    if (/[0-9.]/.test(key)) {
        appendNumber(key);
    } 
    // 연산자 키 (+, -, *, /)
    else if (/[+\-*/]/.test(key)) {
        appendOperator(key);
    } 
    // 등호 (=) 또는 엔터 키
    else if (key === '=' || key === 'Enter') {
        calculateResult();
    } 
    // 백스페이스 키 (마지막 글자 삭제)
    else if (key === 'Backspace') {
        deleteLast();
    } 
    // Escape 키 (전체 초기화)
    else if (key === 'Escape') {
        clearDisplay();
    }
});