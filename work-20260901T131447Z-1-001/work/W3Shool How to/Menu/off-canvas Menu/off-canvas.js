function openNav() {
    const mySidenav = document.getElementById("mySidenav")
    mySidenav.style.width = "250px";
    const main = document.getElementById("main")
    main.style.marginLeft = "250px";
}

function  closeNav() {
    mySidenav.style.width = "0";
    main.style.marginLeft = "0";
}