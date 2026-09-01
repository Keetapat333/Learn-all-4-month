function openNav() {
    const mySidebar = document.getElementById("mySidebar");
    const main = document.getElementById("main");
    mySidebar.style.width = "250px"
    main.style.marginLeft = "250px"
}

function closeNav() {
    mySidebar.style.width = "0"
    main.style.marginLeft = "0"
}