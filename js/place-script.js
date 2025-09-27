const city = localStorage.getItem("selectedCity");
document.getElementById("city-name").textContent = city;

fetch("js/data.json")
  .then(res => res.json())
  .then(async data => {
    const placesDiv = document.getElementById("places");
    const places = data[city].famousPlaces;

    for (let place of places) {
      // Get weather data
      const weather = await getWeather(place.weatherLocation);

      // Get image from Unsplash
      const imgUrl = await getUnsplashImage(place.name + " " + city);

      // Create card
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h3>${place.name}</h3>
        <img src="${imgUrl}" alt="${place.name}">
        <p><b>Estimated Cost:</b> ${place.EstimatedcostFromStation}</p>
        <p><b>Weather:</b> ${weather}</p>
      `;

      placesDiv.appendChild(card);
    }
  });

// Weather API
async function getWeather(location) {
  const apiKey = "4ad8b1a1afd2f9fa7da94ec54826b219"; // OpenWeather key
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${apiKey}`
    );
    const data = await res.json();
    if (data.cod === 200) {
      return `${data.weather[0].description}, Temp: ${data.main.temp}°C`;
    } else {
      return "Weather not available";
    }
  } catch {
    return "Weather not available";
  }
}

// Unsplash API
async function getUnsplashImage(query) {
  const accessKey = "ZzEtgUjrkZd5y3wfo5VEsS3Bxm1odpyj8SYL0qqK1vQ"; // unsplash API key 
  try {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&client_id=${accessKey}`
    );
    const data = await res.json();
    if (data.results && data.results.length > 0) {
      return data.results[0].urls.small;
    } else {
      return "https://via.placeholder.com/300x200?text=Image+Not+Found";
    }
  } catch {
    return "https://via.placeholder.com/300x200?text=Error";
  }
}
