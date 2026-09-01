const wordEl = document.getElementById('word')
const textEl = document.getElementById('text')
const scoreEl = document.getElementById('score')
const timeEl = document.getElementById('time')

const btnlevelEl = document.getElementById('level-btn')
const settingsEl = document.getElementById('settings')
const levelformEl = document.getElementById('level-form')
const levelEl = document.getElementById('level')
const gameoverEl = document.getElementById('gameover-container')

const words = ["ทำงาน","ทำไร","ไม่ได้ทำ"]


let randomText
let score = 0
let time = 0
const saveMode = localStorage.getItem('mode') !==null ? localStorage.getItem('mode') : 'medium'



let level="meduim"

const timeInterval = setInterval(updateTime,1000)

function getRandomWord() {
    return words[Math.floor(Math.random()*words.length)]
}

function displayWordToUI() {
    randomText = getRandomWord()
    wordEl.innerHTML = randomText
}

textEl.addEventListener('input',(e)=>{
    const inputText = e.target.value

    if(inputText === randomText) {
        if(saveMode == 'easy') {
            time+=5
        }else if(saveMode == 'medium'){
            time+=3
        }else {
            time+=2
        }
        displayWordToUI()
        updateScore()
        e.target.value = ''
    }
})

function updateScore() {
    score+=10
    scoreEl.innerHTML = score
}

function updateTime() {
 time--;
 timeEl.innerHTML = time
 if(time === 0) {
    clearInterval(timeInterval)
    gameOver()
 }
}

function gameOver() {
    gameoverEl.innerHTML=`<h1>จบเกมแล้ว!</h1>
    <p>คะแนนของคุณ=${score}คะแนน</p>
    <button onclick="location.reload()">เล่นอีกครั้ง</button>
    `
    gameoverEl.style.display='flex'
}
btnlevelEl.addEventListener('click',()=>{
    settingsEl.classList.toggle('hide')
})

levelEl.addEventListener('change',(e)=>{
    level=e.target.value
    localStorage.setItem('mode',level)
})

function startGame(){
    levelEl.value = saveMode

    if(saveMode == 'easy') {
        time=20
    }else if(saveMode == 'medium'){
        time=10
    }else {
        time=5
    }

    displayWordToUI()
}

startGame()
textEl.focus()