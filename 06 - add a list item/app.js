const input = document.getElementById('input')
const button = document.getElementById('submit')
let list = document.getElementsByTagName('ul')[0]
const showhide = document.getElementById('showhide-btn')

button.addEventListener("click", () => {
    let listItem = document.createElement('li') 
    listItem.textContent = input.value
    list.appendChild(listItem)
    input.value = ''
})



showhide.addEventListener('click', () => {
    let list = document.getElementsByTagName('ul')[0]
    if(list.style.display == 'none') {
        list.style.display = 'block'
        showhide.textContent = 'hide'
    } else {
        list.style.display = 'none'
        showhide.textContent = 'show'
    }
})

