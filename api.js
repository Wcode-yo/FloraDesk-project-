
const city = document.querySelector(".city-input");
const btn = document.querySelector(".weather-btn");
const loader = document.querySelector(".weather-loader");
const erreur = document.querySelector(".weather-error");

async function meteo() {

     loader.classList.remove("d-none");
    erreur.textContent = "";

    try {

        // Chercher la ville
const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city.value)}&count=1&language=fr&countryCode=MA`);
        const data = await res.json();

        if (!data.results || data.results.length === 0) {
            throw new Error("Ville introuvable");
        }

        const lat = data.results[0].latitude;
        const lon = data.results[0].longitude;

        // Récupérer la météo
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,precipitation,precipitation_probability&timezone=auto`);

        if (!response.ok) {
            throw new Error("Erreu météo");
        }

        const info = await response.json();

        const m = info.current;

        // Affichage
        document.querySelector(".city-name").textContent =
            data.results[0].name + ", " + data.results[0].country;    
         document.querySelector(".weather-temperature").textContent = 
          m.temperature_2m + " °C";

        document.querySelector(".weather-wind").textContent =
            m.wind_speed_10m + " km/h";

        document.querySelector(".weather-precipitation").textContent =
            m.precipitation + " mm";

        document.querySelector(".weather-rain-risk").textContent =
            m.precipitation_probability == null
            ? "Indisponible"
            : m.precipitation_probability + " %";

        // Conseil d'entretien
        if (m.precipitation > 0 || m.precipitation_probability >= 60) {

            document.querySelector(".weather-advice").textContent =
                "Risque de pluie : réduire l'arrosage.";

        } else if (m.temperature_2m >= 30) {

            document.querySelector(".weather-advice").textContent =
                "Forte chaleur : surveiller l'hydratation.";

        } else {

            document.querySelector(".weather-advice").textContent =
                "Arrosage habituel.";
        }

    } catch (error) {

        erreur.textContent = error.message;

    }

    loader.classList.add("d-none");
}

btn.addEventListener("click", meteo);
