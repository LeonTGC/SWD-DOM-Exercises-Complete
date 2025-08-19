const input = document.getElementById('input')
const button = document.getElementById('submit')
const characterPosts = document.getElementById('character-posts')


button.addEventListener("click", () => {
    let characterPost = document.createElement('li')
    let characterItem = document.createElement('p')
    characterItem.textContent = input.value
    characterPost.appendChild(characterItem)
    input.value = ''

    const postDate = document.createElement('p');
    postDate.className = 'date';
    const today = new Date();
    postDate.textContent = `Posted on ${today.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })}`;
    characterPost.appendChild(postDate)

    characterPosts.appendChild(characterPost)
})