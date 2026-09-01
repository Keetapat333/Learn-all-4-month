window.onscroll = function () { scrollFunction() };

function scrollFunction() {
    if (document.body.scroll > 20 ||
        document.documentElement.scrollTop > 20) {
            document.getElementById("navBar").style.top = "0";
        } else {
            document.getElementById("navBar").style.top = "-60px"
        }
}