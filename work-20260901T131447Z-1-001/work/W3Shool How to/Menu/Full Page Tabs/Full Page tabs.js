function switchTab(pageName,buttonElement,color) {
    let tabcontent = document.getElementsByClassName("tabcontent");
    for (let i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
    document.getElementById(pageName).style.display = "block";

    let tablink = document.getElementsByClassName("tablink");
    for (let i = 0; i < tablink.length; i++) {
        tablink[i].style.backgroundColor = "";
    }
    buttonElement.style.backgroundColor = color;
}

document.getElementById("defaultOpen").click();