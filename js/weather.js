// Weather API
const weatherInfo = document.getElementById("weather-info");

// Open-Meteo API for Stockholm
const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=59.33&longitude=18.07&current=temperature_2m,weather_code&temperature_unit=celsius";

// Convert weather code to a description
function getWeatherDescription(code) {
    switch (code) {
        case 0:
            return "Clear sky";
        case 1:
            return "Mainly clear";
        case 2:
            return "Partly cloudy";
        case 3:
            return "Overcast";
        case 45:
        case 48:
            return "Fog";
        case 51:
        case 53:
        case 55:
            return "Drizzle";
        case 56:
        case 57:
            return "Freezing drizzle";
        case 61:
        case 63:
        case 65:
            return "Rain";
        case 66:
        case 67:
            return "Freezing rain";
        case 71:
        case 73:
        case 75:
        case 77:
            return "Snow";
        case 80:
        case 81:
        case 82:
            return "Rain showers";
        case 85:
        case 86:
            return "Snow showers";
        case 95:
        case 96:
        case 99:
            return "Thunderstorm";
        default:
            return "Unknown weather";
    }
}

// Fetch current weather data
async function getWeather() {
    try {
        const response = await fetch(weatherUrl);

        if (!response.ok) {
            throw new Error("Unable to fetch weather data.");
        }

        const data = await response.json();

        // Extract current weather data
        const temperature = data.current.temperature_2m;
        const weatherCode = data.current.weather_code;
        const description = getWeatherDescription(weatherCode);

        // Display current weather
        weatherInfo.textContent = `Stockholm, Sweden · ${temperature}°C · ${description}`;

    } catch (error) {
        weatherInfo.textContent = "Weather currently unavailable.";
        console.error(error);
    }
}

getWeather();