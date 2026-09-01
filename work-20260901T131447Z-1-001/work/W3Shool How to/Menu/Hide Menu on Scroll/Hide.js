let prevScroll = window.pageYOffset;
window.onscroll = function () {
    const currentScrollPos = window.pageYOffset;
    if (prevScroll > currentScrollPos) {
        document.getElementById("NavBar").style.top = "0"
    } else {
        document.getElementById("NavBar").style.top = "-60px"
    }
    prevScroll = currentScrollPos;
};