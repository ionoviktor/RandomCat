
const img = document.querySelector('.img'),
      btn = document.querySelector('.btn'),
      url = "https://api.thecatapi.com/v1/images/search?size=med&mime_types=jpg&format=json&has_breeds=true&order=RANDOM&page=0&limit=1";


async function fetchHandler() {
    try {
        const response = await fetch(url);
        const data = await response.json();
        img.src = data[0].url;
    } catch {
        console.log(error);
    }
}

btn.addEventListener('click', (e) => {
    let isLoaded = img.complete;
    
    if (isLoaded) {
        fetchHandler();
    }
})