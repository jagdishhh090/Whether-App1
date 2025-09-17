// Weather App JavaScript
const API_KEY = '4d8fb5b93d4af21d66a2948710284366'; // OpenWeatherMap API key
const API_URL = 'https://api.openweathermap.org/data/2.5';

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');
const weatherContainer = document.getElementById('weatherContainer');
const cityName = document.getElementById('cityName');
const dateTime = document.getElementById('dateTime');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const feelsLike = document.getElementById('feelsLike');
const description = document.getElementById('description');
const visibility = document.getElementById('visibility');
const windSpeed = document.getElementById('windSpeed');
const humidity = document.getElementById('humidity');
const pressure = document.getElementById('pressure');
const forecastContainer = document.getElementById('forecastContainer');

// Event Listeners
searchBtn.addEventListener('click', searchWeather);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchWeather();
});
locationBtn.addEventListener('click', getCurrentLocation);

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Load last searched city from localStorage
    const lastCity = localStorage.getItem('lastCity');
    if (lastCity) {
        cityInput.value = lastCity;
        searchWeather();
    }
});

// Search weather by city name
async function searchWeather() {
    const city = cityInput.value.trim();
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    showLoading();
    hideError();
    
    try {
        const weatherData = await fetchWeatherByCity(city);
        const forecastData = await fetchForecastByCity(city);
        displayWeather(weatherData);
        displayForecast(forecastData);
        localStorage.setItem('lastCity', city);
    } catch (err) {
        showError(err.message);
    } finally {
        hideLoading();
    }
}

// Get weather by current location
async function getCurrentLocation() {
    if (!navigator.geolocation) {
        showError('Geolocation is not supported by this browser');
        return;
    }
    
    showLoading();
    hideError();
    
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            try {
                const { latitude, longitude } = position.coords;
                const weatherData = await fetchWeatherByCoords(latitude, longitude);
                const forecastData = await fetchForecastByCoords(latitude, longitude);
                displayWeather(weatherData);
                displayForecast(forecastData);
                cityInput.value = weatherData.name;
                localStorage.setItem('lastCity', weatherData.name);
            } catch (err) {
                showError(err.message);
            } finally {
                hideLoading();
            }
        },
        (error) => {
            hideLoading();
            showError('Unable to retrieve your location');
        }
    );
}

// Fetch weather data by city name
async function fetchWeatherByCity(city) {
    const response = await fetch(`${API_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`);
    if (!response.ok) {
        if (response.status === 404) {
            throw new Error('City not found');
        }
        throw new Error('Failed to fetch weather data');
    }
    return await response.json();
}

// Fetch weather data by coordinates
async function fetchWeatherByCoords(lat, lon) {
    const response = await fetch(`${API_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
    if (!response.ok) {
        throw new Error('Failed to fetch weather data');
    }
    return await response.json();
}

// Fetch forecast data by city name
async function fetchForecastByCity(city) {
    const response = await fetch(`${API_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`);
    if (!response.ok) {
        throw new Error('Failed to fetch forecast data');
    }
    return await response.json();
}

// Fetch forecast data by coordinates
async function fetchForecastByCoords(lat, lon) {
    const response = await fetch(`${API_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
    if (!response.ok) {
        throw new Error('Failed to fetch forecast data');
    }
    return await response.json();
}

// Display current weather
function displayWeather(data) {
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    dateTime.textContent = formatDate(new Date());
    
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    weatherIcon.alt = data.weather[0].description;
    
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    feelsLike.textContent = `Feels like ${Math.round(data.main.feels_like)}°C`;
    description.textContent = data.weather[0].description;
    
    visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
    windSpeed.textContent = `${data.wind.speed} m/s`;
    humidity.textContent = `${data.main.humidity}%`;
    pressure.textContent = `${data.main.pressure} hPa`;
    
    weatherContainer.classList.remove('hidden');
}

// Display 5-day forecast
function displayForecast(data) {
    forecastContainer.innerHTML = '';
    
    // Group forecast data by day (taking one forecast per day at noon)
    const dailyForecasts = {};
    data.list.forEach(item => {
        const date = new Date(item.dt * 1000);
        const day = date.toISOString().split('T')[0];
        
        if (!dailyForecasts[day] && date.getHours() >= 11 && date.getHours() <= 14) {
            dailyForecasts[day] = item;
        }
    });
    
    // Take only the next 5 days
    const forecasts = Object.values(dailyForecasts).slice(0, 5);
    
    forecasts.forEach(forecast => {
        const forecastItem = createForecastItem(forecast);
        forecastContainer.appendChild(forecastItem);
    });
}

// Create forecast item element
function createForecastItem(forecast) {
    const item = document.createElement('div');
    item.className = 'forecast-item';
    
    const date = new Date(forecast.dt * 1000);
    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    
    item.innerHTML = `
        <h4>${dayName}</h4>
        <p>${dateStr}</p>
        <img src="https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png" 
             alt="${forecast.weather[0].description}">
        <div class="forecast-temp">${Math.round(forecast.main.temp)}°C</div>
        <div class="forecast-desc">${forecast.weather[0].description}</div>
    `;
    
    return item;
}

// Utility functions
function formatDate(date) {
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function showLoading() {
    loading.classList.remove('hidden');
    weatherContainer.classList.add('hidden');
    error.classList.add('hidden');
}

function hideLoading() {
    loading.classList.add('hidden');
}

function showError(message) {
    errorMessage.textContent = message;
    error.classList.remove('hidden');
    weatherContainer.classList.add('hidden');
}

function hideError() {
    error.classList.add('hidden');
}

// Handle API errors gracefully
window.addEventListener('error', (e) => {
    console.error('Weather App Error:', e.error);
    showError('An unexpected error occurred. Please try again.');
});