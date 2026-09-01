const modal = document.getElementById("id01");

window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

function onlyOne(checkbox) {
    let checkboxs = document.getElementsByName('gender');
    checkboxs.forEach((item) => {
        if (item !== checkbox) item.checked = false;
    });
}