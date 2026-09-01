function myFunction() {
    const myNavbar = document.getElementById("myNavbar");
    if (myNavbar.className === "navbar") {
        myNavbar.className += " responsive";
    } else {
        myNavbar.className = "navbar";
    }
}

