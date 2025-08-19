
const input = document.getElementById("input")
const button = document.getElementById("submit")
const image = document.getElementById("image")

button.addEventListener("click", () => {
    image.src = input.value
})

