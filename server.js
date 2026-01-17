const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
const PORT = 5000;

app.use(cors());

app.get("/countries", async (req, res) => {
  try {
    const response = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital"
    );

    const data = await response.json();

    const countries = data.map(c => ({
      name: c.name.common,
      flag: c.flags.png,
      population: c.population,
      region: c.region,
      capital: c.capital ? c.capital[0] : "N/A"
    }));

    res.json(countries);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch countries" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
