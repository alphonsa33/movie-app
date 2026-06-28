const API_KEY = "3b387dc";

const moviesDiv = document.getElementById("movies");
const favoritesDiv = document.getElementById("favorites");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", searchMovie);

searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        searchMovie();
    }
});

async function searchMovie() {

    const query = searchInput.value.trim();

    if (!query) {
        alert("Please enter a movie name.");
        return;
    }

    moviesDiv.innerHTML = "<h3>Loading...</h3>";

    try {

        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);

        const data = await response.json();

        if (data.Response === "False") {
            moviesDiv.innerHTML = "<h3>No movies found.</h3>";
            return;
        }

        displayMovies(data.Search);

    } catch {

        moviesDiv.innerHTML = "<h3>Something went wrong.</h3>";

    }

}

function displayMovies(movies){

moviesDiv.innerHTML="";

movies.forEach(movie=>{

const card=document.createElement("div");

card.className="movie";

card.innerHTML=`

<img src="${movie.Poster}" alt="${movie.Title}">

<h3>${movie.Title}</h3>

<p>📅 ${movie.Year}</p>

<button>⭐ Add to Favorites</button>

`;

card.querySelector("button").addEventListener("click",()=>{

saveFavorite(movie);

});

moviesDiv.appendChild(card);

});

}

function saveFavorite(movie){

let favorites=JSON.parse(localStorage.getItem("favorites"))||[];

const exists=favorites.some(fav=>fav.imdbID===movie.imdbID);

if(exists){

alert("Movie already added.");

return;

}

favorites.push(movie);

localStorage.setItem("favorites",JSON.stringify(favorites));

showFavorites();

}

function removeFavorite(id){

let favorites=JSON.parse(localStorage.getItem("favorites"))||[];

favorites=favorites.filter(movie=>movie.imdbID!==id);

localStorage.setItem("favorites",JSON.stringify(favorites));

showFavorites();

}

function showFavorites(){

const favorites=JSON.parse(localStorage.getItem("favorites"))||[];

favoritesDiv.innerHTML="";

if(favorites.length===0){

favoritesDiv.innerHTML="<p>No favorite movies yet.</p>";

return;

}

favorites.forEach(movie=>{

const card=document.createElement("div");

card.className="movie";

card.innerHTML=`

<img src="${movie.Poster}" alt="${movie.Title}">

<h3>${movie.Title}</h3>

<p>📅 ${movie.Year}</p>

<button>❌ Remove</button>

`;

card.querySelector("button").addEventListener("click",()=>{

removeFavorite(movie.imdbID);

});

favoritesDiv.appendChild(card);

});

}

showFavorites();