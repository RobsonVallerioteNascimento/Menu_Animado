const menuBar = document.querySelector(".menu_container");
const itemList = document.querySelectorAll('li');

itemList.forEach( (li, index) => {
    
    li.addEventListener("click", e => {
        menuBar.querySelector(".active-list").classList.remove("active-list");
        li.classList.add("active-list");

        const indicator = document.querySelector(".indicator");
        indicator.style.transform = `translateX(calc(${index * 90}px))`;
    })
})