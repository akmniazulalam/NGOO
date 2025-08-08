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


const middleBar = document.querySelector("#middleBar .container .flex.one");
const menus = document.querySelector("#menus .menu");
const menusParent = menus.parentElement; // মূল #menus এর container

window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    document.body.classList.add("sticky-header");

    // যদি menu এখন middleBar এর পাশে না থাকে, নিয়ে আসো
    if (!middleBar.contains(menus)) {
      middleBar.appendChild(menus); // menu DOM move করে middleBar এর flex container এর মধ্যে নিয়ে আসা
    }
  } else {
    document.body.classList.remove("sticky-header");

    // scroll কম হলে menu আবার মূল জায়গায় ফিরিয়ে দাও
    if (middleBar.contains(menus)) {
      menusParent.appendChild(menus);
    }
  }
});
