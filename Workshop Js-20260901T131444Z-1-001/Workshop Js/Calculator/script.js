const calculatorDisplay = document.querySelector('h1')
const inputBtn = document.querySelectorAll('button')
const clearBtn = document.getElementById('clear-btn')


let firstValue = 0 //ตัวเลขที่1
let operatorValue = '' //ตัวดำเนินการ
let waitForNext = false // เก็บตสถานะของตัวเลขและตัวดำเนินการ

function setNumberValue(number) {
    const displayValue = calculatorDisplay.textContent
    calculatorDisplay.textContent = displayValue === '0' ? number : displayValue + number;
}

function callOperator(operator) {
    const currentValue = Number(calculatorDisplay.textContent)

    if(!firstValue) {
        firstValue=currentValue //ค่าเริ่มต้น
    }else {
        console.log(firstValue)
        console.log(operator)
        console.log(currentValue)
    }
    waitForNext=true
    operatorValue=operator

}

function addDecimal() {
    if (!calculatorDisplay.textContent.includes('.')) {
        calculatorDisplay.textContent = `${calculatorDisplay.textContent}.`
    }
}

// เป็นการวนลูปดึงค่าarray
inputBtn.forEach((input) => {
    if (input.classList.length === 0) {
        input.addEventListener('click', () => { setNumberValue(input.value) })
    } else if (input.classList.contains('operator')) {
        input.addEventListener('click', () => { callOperator(input.value) })
    } else if (input.classList.contains('decimal')) {
        input.addEventListener('click', () => { addDecimal() })
    }
})

function resetAll() {
    calculatorDisplay.textContent = '0'
}

clearBtn.addEventListener('click', () => { resetAll() })
