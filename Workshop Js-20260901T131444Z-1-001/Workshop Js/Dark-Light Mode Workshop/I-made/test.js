const switchToggle = document.querySelector('input[type="checkbox"]')
const iconTheme = document.getElementById('icon-theme')
const Link = document.querySelectorAll('.link')
const image1 = document.getElementById('img1')
const image2 = document.getElementById('img2')
const image3 = document.getElementById('img3')

function switchMode(e) {
    if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark')
        darkMode()
        imageSwitchMode()
        imageSwitchMode1q()
        imageSwitchModeq()
    } else {
        lightMode()
        document.documentElement.setAttribute('data-theme','')
        imageAfter()
        imageAfterq()
        imageAfterw()
    }
}

function darkMode() {
    iconTheme.children[0].textContent = 'Dark-Mode'
    iconTheme.children[1].classList.replace('fa-sun', 'fa-moon')
}

function lightMode() {
    iconTheme.children[0].textContent = 'Light-Mode'
    iconTheme.children[1].classList.replace('fa-moon', 'fa-sun')
}

Link.forEach(a => {
    a.addEventListener('click',function() {
        alert("OK")
    })
})

function imageSwitchMode(){
    image1.src= `/img/dark.svg`
}
function imageSwitchMode1q(){
    image2.src= `/img/s2.svg`

}function imageSwitchModeq(){
    image3.src= `/img/s3.svg`
}

function imageAfter() {
    image1.src=`/img/test1.svg`
}
function imageAfterq() {
    image2.src=`/img/test2.svg`
}
function imageAfterw() {
    image3.src=`/img/test3.svg`
}

switchToggle.addEventListener('change', switchMode)