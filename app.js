const searchForm = document.querySelector("form")
const showContainer = document.querySelector("#showContainer")
const showInput = document.querySelector("input")

const movieApi = async (searchTerm) => {
    try {
        const config = { params: { q: searchTerm.trim() } }
        const req = await axios.get(`https://api.tvmaze.com/search/shows`, config)
        return req.data

    } catch (e) {
        console.log("Error", e)
        return [];
    }
}

const createCard = (movieList) => {
    for (let movie of movieList) {
        if (movie.show.image?.medium) {

            // Image
            const card = document.createElement("div")
            card.classList.add("flex", "justify-center","flex-col")

            const poster = document.createElement("img")
            poster.classList.add("rounded-lg")

            poster.src = movie.show.image.medium
            poster.dataset.action = "poster" 

            // Name
            const name = document.createElement("a")
            name.classList.add("text-center", "text-white","my-2")
            name.textContent = movie.show.name
            name.href = movie.show.url
            name.target = "_blank"

            // Append
            card.append(poster, name)
            showContainer.append(card)
        }
    }
}

const removeOldImages = () => {
    showContainer.innerHTML = ""
}

searchForm.addEventListener("submit", async e => {
    e.preventDefault()

    const searchTerm = showInput.value
    if (!searchTerm) { return; }

    const result = await movieApi(searchTerm)
    removeOldImages()
    createCard(result)

    showInput.value = ""
})



