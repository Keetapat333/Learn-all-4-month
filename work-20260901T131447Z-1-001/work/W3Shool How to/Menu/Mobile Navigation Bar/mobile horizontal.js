function myFunction() {
    const click = document.getElementById("myLink");
    if (click.style.display === "block") {
        click.style.display = "none"
    } else {
        click.style.display = "block"
    }
}