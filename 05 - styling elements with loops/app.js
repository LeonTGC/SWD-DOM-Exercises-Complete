const greens = document.querySelectorAll(".green")
const header = document.querySelector("#heading")

const list = document.querySelectorAll("li")
let rainbow = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet']

for (let i = 0; i < list.length; i++) {
    let j = i
    if (i > 6) {
        j -= 7
    }

    list[i].style.color = rainbow[j]
}



// const list = document.querySelectorAll("li:nth-child(even)")