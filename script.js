// ===================================
// 1. WEATHER DATA
// ===================================

const weatherData = {
  badulla: {
    city: "Badulla",
    temperature: 28,
    condition: "Sunny",
    humidity: 65,
    wind: 12,
    icon: "☀️",
    feelsLike: 24,
  },

  gampaha: {
    city: "Gampaha",
    temperature: 30,
    condition: "Cloudy",
    humidity: 72,
    wind: 15,
    icon: "☁️",
    feelsLike: 24,
  },

  colombo: {
    city: "Colombo",
    temperature: 31,
    condition: "Rainy",
    humidity: 85,
    wind: 20,
    icon: "🌧️",
    feelsLike: 24,
  },

  kandy: {
    city: "Kandy",
    temperature: 25,
    condition: "Partly Cloudy",
    humidity: 70,
    wind: 10,
    icon: "⛅",
    feelsLike: 24,
  },

  matara: {
    city: "Matara",
    temperature: 40,
    condition: "Sunny",
    humidity: 20,
    wind: 10,
    icon: "☀️",
    feelsLike: 24,
  },
};

const forecast = [
  { day: "Monday", temperature: 28, condition: "Sunny", icon: "☀️" },
  { day: "Tuesday", temperature: 30, condition: "Cloudy", icon: "☁️" },
  { day: "Wednesday", temperature: 27, condition: "Rainy", icon: "🌧️" },
  { day: "Thursday", temperature: 29, condition: "Partly Cloudy", icon: "⛅" },
  { day: "Friday", temperature: 31, condition: "Sunny", icon: "☀️" },
];

// ===================================
// 2. SELECT HTML ELEMENTS
// ===================================

const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");

const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weather-icon");
const feelsLike = document.getElementById("feelsLike");

const message = document.getElementById("message");

const forecastContainer = document.getElementById("forecast-list");

const dateElement = document.getElementById("date");

// ===================================
// 3. DISPLAY WEATHER INFORMATION
// ===================================

function displayWeather(data) {
  cityName.textContent = data.city;

  temperature.textContent = data.temperature + "°";

  condition.textContent = data.condition;

  humidity.textContent = data.humidity + "%";

  wind.textContent = data.wind + " km/h";

  weatherIcon.textContent = data.icon;

  feelsLike.textContent = data.feelsLike + "°";

  message.textContent = "";

  console.log("Weather displayed:", data);
}

function displayCurrentDate() {
  const today = new Date();

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(today);

  dateElement.textContent = formattedDate;
}

function displayForecast(forecastData) {
  forecastContainer.innerHTML = "";

  forecastData.forEach(function (item) {
    const forecastItem = document.createElement("div");

    forecastItem.classList.add("forecast-item");

    forecastItem.innerHTML = `
            <p>${item.day}</p>
            <span>${item.icon}</span>
            <h4>${item.temperature}°</h4>
            <p>${item.condition}</p>
        `;

    forecastContainer.appendChild(forecastItem);
  });
}

// ===================================
// 4. SEARCH FOR A CITY
// ===================================

function searchWeather(city) {
  const searchCity = city.trim().toLowerCase();

  // Check empty input
  if (searchCity === "") {
    message.textContent = "Please enter a city name.";
    return;
  }

  // Find city weather information
  const data = weatherData[searchCity];

  // Check whether city exists
  if (data) {
    displayWeather(data);

    // Clear search input
    cityInput.value = "";
  } else {
    message.textContent =
      "City not found. Try Badulla, Gampaha, Colombo, Kandy or Matara.";
  }
}

// ===================================
// 5. HANDLE SEARCH FORM
// ===================================

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const city = cityInput.value;

  searchWeather(city);
});

// ===================================
// 6. DISPLAY INITIAL WEATHER
// ===================================

displayWeather(weatherData.gampaha);
displayForecast(forecast);
displayCurrentDate();
