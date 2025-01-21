const nav = document.querySelector('nav')
const allLi = document.querySelectorAll("li")
const indicador = document.querySelector(".indicador")
console.log(allLi)
allLi.forEach((li, index) => {

    li.addEventListener("click", e => {
        nav.querySelector(".active-item").classList.remove("active-item")
        li.classList.add("active-item")
        indicador.style.transform = `translateX(calc(${index*60}px))`
    })
})