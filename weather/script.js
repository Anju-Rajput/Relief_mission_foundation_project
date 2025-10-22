import { /*API key for OpenWeatherMap */ };


const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const weatherInfo = document.getElementById("weatherInfo");
const cityName = document.getElementById("cityName");
const description = document.getElementById("description");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");
const errorMsg = document.getElementById("errorMsg");

// Search by city name
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city !== "") {
        fetchWeatherByCity(city);
    } else {
        showError("⚠️ Please enter a city name!");
    }
});

// Use user’s location
locationBtn.addEventListener("click", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const { latitude, longitude } = pos.coords;
                fetchWeatherByCoords(latitude, longitude);
            },
            () => {
                showError("❌ Location access denied.");
            }
        );
    } else {
        showError("❌ Geolocation not supported.");
    }
});

function fetchWeatherByCity(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    getWeatherData(url);
}

function fetchWeatherByCoords(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    getWeatherData(url);
}

function getWeatherData(url) {
    fetch(url)
        .then((response) => {
            if (!response.ok) throw new Error("City not found 🌆");
            return response.json();
        })
        .then((data) => {
            showWeather(data);
        })
        .catch((error) => {
            showError(error.message);
        });
}

function showWeather(data) {
    errorMsg.textContent = "";
    weatherInfo.classList.remove("hidden");

    cityName.textContent = `${data.name}, ${data.sys.country}`;
    description.textContent = data.weather[0].description.toUpperCase();
    temperature.textContent = `🌡️ Temp: ${data.main.temp}°C`;
    humidity.textContent = `💧 Humidity: ${data.main.humidity}%`;
    wind.textContent = `🌬️ Wind: ${data.wind.speed} m/s`;
    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

function showError(message) {
    weatherInfo.classList.add("hidden");
    errorMsg.textContent = message;
}