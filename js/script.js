let bars = document.querySelector(".bars")
let menu = document.querySelector(".menuTwo")

bars.addEventListener("click", () => {
    if (menu.style.display === "block") {
        menu.style.display = "none"
    }
    else{
        menu.style.display = "block"
    }
})