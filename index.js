//selectores
const apiKey = "d88abc7aa19d888865cfb241acba2f6f";
const searchBtn = document.querySelector(".fa-search");
const cityInput = document.querySelector(".search-container input");
const climaCard = document.getElementById("clima-card");

async function checkWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=es&appid=${apiKey}`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            alert("Ciudad no encontrada");    
            return;
        }

        const data = await response.json();

        // actualizamos el DOM
        document.getElementById("ciudad").innerHTML = data.name;
        document.getElementById("temperatura").innerHTML = `${Math.round(data.main.temp)}°C`;
        
        // descripcion
        const desc = data.weather[0].description;
        document.getElementById("descripcion").innerHTML = desc.charAt(0).toUpperCase() + desc.slice(1);
        
        document.getElementById("humedad").innerHTML = `Humedad: ${data.main.humidity}%`;
        document.getElementById("viento").innerHTML = `Viento: ${data.wind.speed} km/h`;
        
        // icono del clima
        const iconCode = data.weather[0].icon;
        const iconoElemento = document.getElementById("icono-clima");
        
        // limpiar clases de iconos anteriores
        iconoElemento.className = "fas"; 

        const iconMap = {
            "01d": "fa-sun", "01n": "fa-moon",
            "02d": "fa-cloud-sun", "02n": "fa-cloud-moon",
            "03d": "fa-cloud", "03n": "fa-cloud",
            "04d": "fa-cloud-meatball", "04n": "fa-cloud-meatball",
            "09d": "fa-cloud-showers-heavy", "10d": "fa-cloud-sun-rain",
            "11d": "fa-bolt", "13d": "fa-snowflake", "50d": "fa-smog"
        };

        const iconClass = iconMap[iconCode] || "fa-cloud";
        iconoElemento.classList.add(iconClass);

        // llamado a la funcion del fondo
        updateBackground(data.main.temp);

        climaCard.style.display = "block";
    } catch (error) {
        console.error("Error al obtener el clima:", error);
    }
}

function updateBackground(temp) {
    const body = document.body;
    
    if (temp < 15) {
        body.className = 'cold'; // frio
    } else if (temp > 25) {
        body.className = '';      // Calido (fondo original)
    } else {
        body.className = 'night'; // templado/noche
    }
}

// eventos
searchBtn.addEventListener("click", () => checkWeather(cityInput.value));
cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") checkWeather(cityInput.value);
});
