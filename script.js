const API_KEY = '98b3171dbe6ac1b2e365ced290fed1a4'; // Replace with your OpenWeatherMap key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherInfo = document.getElementById('weatherInfo');
const loading = document.getElementById('loading');
const error = document.getElementById('error');

searchBtn.addEventListener('click', getWeather);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') getWeather();
});

async function getWeather() {
    const city = cityInput.value.trim();
    if (!city) return;

    showLoading();

    try {
        const res = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        const data = await res.json();

        if (data.cod !== 200) {
            throw new Error('City not found');
        }

        displayWeather(data);
    } catch (err) {
        showError();
    }
}

function displayWeather(data) {
    hideLoading();
    hideError();

    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    weatherInfo.innerHTML = `
        <div class="weather-card">
            <img src="${iconUrl}" alt="${data.weather[0].description}" class="weather-icon">
            <div class="city-name">${data.name}, ${data.sys.country}</div>
            <div class="temperature">${Math.round(data.main.temp)}°C</div>
            <div class="weather-desc">${data.weather[0].description}</div>
            <div class="weather-details">
                <div class="detail-item">
                    <div class="detail-label">Feels Like</div>
                    <div class="detail-value">${Math.round(data.main.feels_like)}°C</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Humidity</div>
                    <div class="detail-value">${data.main.humidity}%</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Wind</div>
                    <div class="detail-value">${data.wind.speed} m/s</div>
                </div>
            </div>
        </div>
    `;
}

function showLoading() {
    weatherInfo.innerHTML = '<div class="loading" id="loading">🔄 Fetching weather...</div>';
}

function showError() {
    hideLoading();
    error.style.display = 'block';
    error.textContent = '❌ City not found! Try "Chennai" or "London"';
}

function hideLoading() {
    loading.style.display = 'none';
}

function hideError() {
    error.style.display = 'none';
}

// Default load Chennai weather
cityInput.value = 'Chennai';
getWeather();
