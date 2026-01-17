const container = document.getElementById("countries");
const searchInput = document.getElementById("search");
const regionSelect = document.getElementById("region");
const loading = document.getElementById("loading");

let countries = [];

async function loadCountries() {
  const res = await fetch("http://localhost:5000/countries");
  countries = await res.json();
  loading.remove();
  renderCountries(countries);
}

function renderCountries(data) {
  container.innerHTML = "";

  data.forEach(country => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${country.flag}" alt="${country.name}">
      <div class="card-body">
        <h3>${country.name}</h3>
        <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
        <p><strong>Region:</strong> ${country.region}</p>
        <p><strong>Capital:</strong> ${country.capital}</p>
      </div>
    `;

    container.appendChild(card);
  });
}

function applyFilters() {
  const text = searchInput.value.toLowerCase();
  const region = regionSelect.value;

  const filtered = countries.filter(c =>
    c.name.toLowerCase().includes(text) &&
    (region === "" || c.region === region)
  );

  renderCountries(filtered);
}

searchInput.addEventListener("input", applyFilters);
regionSelect.addEventListener("change", applyFilters);

loadCountries();
