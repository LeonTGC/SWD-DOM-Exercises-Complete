const input = document.getElementById('input')
const button = document.getElementById('submit')
const characterPosts = document.getElementById('character-posts')


button.addEventListener("click", () => {
    let characterPost = document.createElement('li')
    let characterItem = document.createElement('p')
    characterItem.textContent = input.value
    // append the character item to the character post
    // append means that the character item will be added to the character post
    characterPost.appendChild(characterItem)
    input.value = ''

    const postDate = document.createElement('p');
    postDate.className = 'date';
    const today = new Date();
    // toLocaleDateString formats the date according to the user's locale
    // undefined means it will use the default locale of the user's browser
    postDate.textContent = `Posted on ${today.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })}`;
    characterPost.appendChild(postDate)

    characterPosts.appendChild(characterPost)
})