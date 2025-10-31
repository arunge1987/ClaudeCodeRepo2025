// Weather Widget Module

class WeatherWidget {
    constructor() {
        this.apiKey = 'YOUR_OPENWEATHER_API_KEY'; // Replace with your API key from openweathermap.org
        this.weatherContainer = document.getElementById('weather-widget');
        this.init();
    }

    init() {
        if (!this.weatherContainer) {
            console.warn('Weather widget container not found');
            return;
        }

        this.showLoading();
        this.getLocation();
    }

    showLoading() {
        this.weatherContainer.innerHTML = `
            <div class="widget-loading">
                <span class="loading-spinner">⏳</span>
                <span>Lade Wetter...</span>
            </div>
        `;
    }

    getLocation() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => this.fetchWeather(position.coords.latitude, position.coords.longitude),
                (error) => this.handleLocationError(error)
            );
        } else {
            this.showError('Geolocation wird von deinem Browser nicht unterstützt.');
        }
    }

    handleLocationError(error) {
        console.error('Geolocation error:', error);
        // Fallback to default location (e.g., Berlin)
        this.fetchWeather(52.52, 13.405);
    }

    async fetchWeather(lat, lon) {
        try {
            // Using free OpenWeather API
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=de&appid=${this.apiKey}`
            );

            if (!response.ok) {
                throw new Error('Weather API request failed');
            }

            const data = await response.json();
            this.displayWeather(data);
        } catch (error) {
            console.error('Error fetching weather:', error);
            this.showDemoWeather(); // Show demo data if API fails
        }
    }

    displayWeather(data) {
        const temp = Math.round(data.main.temp);
        const feelsLike = Math.round(data.main.feels_like);
        const description = data.weather[0].description;
        const icon = this.getWeatherIcon(data.weather[0].main);
        const location = data.name;
        const humidity = data.main.humidity;
        const windSpeed = Math.round(data.wind.speed * 3.6); // Convert m/s to km/h

        this.weatherContainer.innerHTML = `
            <div class="weather-content">
                <div class="weather-icon">${icon}</div>
                <div class="weather-info">
                    <div class="weather-location">${location}</div>
                    <div class="weather-temp">${temp}°C</div>
                    <div class="weather-description">${description}</div>
                    <div class="weather-details">
                        <span>Gefühlt: ${feelsLike}°C</span>
                        <span>💧 ${humidity}%</span>
                        <span>💨 ${windSpeed} km/h</span>
                    </div>
                </div>
            </div>
        `;
    }

    showDemoWeather() {
        // Demo data when API key is not configured
        this.weatherContainer.innerHTML = `
            <div class="weather-content">
                <div class="weather-icon">⛅</div>
                <div class="weather-info">
                    <div class="weather-location">Demo Standort</div>
                    <div class="weather-temp">18°C</div>
                    <div class="weather-description">Teilweise bewölkt</div>
                    <div class="weather-details">
                        <span>Gefühlt: 16°C</span>
                        <span>💧 65%</span>
                        <span>💨 12 km/h</span>
                    </div>
                    <div class="api-hint">💡 API-Key benötigt für echte Daten</div>
                </div>
            </div>
        `;
    }

    getWeatherIcon(condition) {
        const icons = {
            'Clear': '☀️',
            'Clouds': '☁️',
            'Rain': '🌧️',
            'Drizzle': '🌦️',
            'Thunderstorm': '⛈️',
            'Snow': '❄️',
            'Mist': '🌫️',
            'Fog': '🌫️',
            'Haze': '🌫️'
        };
        return icons[condition] || '🌤️';
    }

    showError(message) {
        this.weatherContainer.innerHTML = `
            <div class="widget-error">
                <span>⚠️</span>
                <span>${message}</span>
            </div>
        `;
    }
}

// Initialize weather widget when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.weatherWidget = new WeatherWidget();
});
