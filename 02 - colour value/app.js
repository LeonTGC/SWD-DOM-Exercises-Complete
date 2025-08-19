const myHeading = document.getElementById("heading")
const myInput = document.getElementById("input")
const myButton = document.getElementById("button")

myButton.addEventListener("click", () => {
    myHeading.styles.color = myInput.value
})