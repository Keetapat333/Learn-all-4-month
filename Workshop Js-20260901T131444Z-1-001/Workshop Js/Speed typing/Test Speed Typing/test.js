const levelbtnEl = document.getElementById('level-btn')
const settingsEl = document.getElementById('setting')
const levelFormEl = document.getElementById('level-form')
const wordEl = document.getElementById('word')
const textEl = document.getElementById('text')
const timeEl = document.getElementById('time')
const scoreEl = document.getElementById('score')
const levelEl = document.getElementById('level')
const gameoverEl = document.getElementById('gameover')

const words = ["speed","these","system","move","about"]

const timeInterval = setInterval(updateTime,1000)

let score = 0
let time = 100

const saveMode = localStorage.getItem('mode')

function getRandomWord() {
    return words[Math.floor(Math.random()*words.length)]
}

function displayWordToUI() {
    randomWords = getRandomWord()
    wordEl.innerHTML = randomWords
}

textEl.addEventListener('input', (e)=>{
    const inputText = e.target.value

    if (inputText === randomWords) {
        if (saveMode == 'easy') {
            time += 10
        } else if (saveMode == 'medium') {
            time += 5
        } else {
            time += 1
        }
        displayWordToUI()
        updateScore()
        updateTime()
        e.target.value=''
        
    }
})

function updateScore() {
    score += 10
    scoreEl.innerHTML=score
}

function updateTime() {
    time--
    timeEl.innerHTML = time
    if (time === 0) {
        clearInterval(timeInterval)
        gameOver()
    }
}

function gameOver() {
    gameoverEl.innerHTML=`<h1>Gameover!</h1>
    <p>Score = ${score}</p>
    <button onclick="location.reload()">Restart</button>
    `
    gameoverEl.style.display='flex'
}

levelbtnEl.addEventListener('click', ()=>{
    if (settingsEl.style.display === 'none' || settingsEl.style.display === ''){
        settingsEl.style.display = 'flex'
    } else {
        settingsEl.style.display = 'none'
    }
})

levelEl.addEventListener('change',(e)=>{
  const level = e.target.value
    localStorage.setItem('mode',level)
    location.reload()
})

function startGame() {
    levelEl.value = saveMode

    if (saveMode == 'easy') {
        time = 15
    } else if (saveMode == 'medium') {
        time = 10
    } else {
        time = 5
    }
    displayWordToUI()
}
startGame()