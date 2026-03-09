const apiKey = "67dea493"

const searchBtn = document.getElementById("searchBtn")
const searchInput = document.getElementById("searchInput")
const moviesDiv = document.getElementById("movies")
const loader = document.getElementById("loader")

searchBtn.addEventListener("click", searchMovies)

searchInput.addEventListener("keypress", function(e){
if(e.key === "Enter"){
searchMovies()
}
})

async function searchMovies(){

let movieName = searchInput.value

if(movieName === "") return

moviesDiv.innerHTML=""
loader.style.display="block"

let url = `https://www.omdbapi.com/?s=${movieName}&apikey=${apiKey}`

let response = await fetch(url)
let data = await response.json()

loader.style.display="none"

if(data.Response === "True"){

data.Search.forEach(async movie => {

let detailUrl = `https://www.omdbapi.com/?i=${movie.imdbID}&apikey=${apiKey}`

let res = await fetch(detailUrl)
let detail = await res.json()

let movieCard = document.createElement("div")

movieCard.classList.add("movie-card")

movieCard.innerHTML = `
<img src="${detail.Poster}">
<h3>${detail.Title}</h3>
<p>Year: ${detail.Year}</p>
<p>Rating: ⭐ ${detail.imdbRating}</p>
<p>${detail.Plot}</p>
`

moviesDiv.appendChild(movieCard)

})

}

else{

moviesDiv.innerHTML = "<h2>No movies found</h2>"

}
const toggle = document.getElementById("modeToggle")

toggle.addEventListener("click", () => {

document.body.classList.toggle("dark")

})

}