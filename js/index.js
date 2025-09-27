// Load cities from JSON
fetch("js/data.json")
  .then(res => res.json())
  .then(data => {
    const citiesDiv = document.getElementById("cities");

    Object.keys(data).forEach(city => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h3>${city}</h3>
        <img src="https://source.unsplash.com/300x200/?${city},tourism" alt="${city}">

        <p>Explore famous places in ${city}</p>
      `;
      card.addEventListener("click", () => {
        localStorage.setItem("selectedCity", city);
        window.location.href = "place.html";
      });
      citiesDiv.appendChild(card);
    });
  });

