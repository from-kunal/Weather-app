import "./styles.css";
import { fetchWeatherData } from "./weather.js";

const celsiusToFahrenhit = (temp) => {
  return (temp * 9) / 5 + 32;
};

let lastWeatherData = null;
let currentWeatherUnit = "C";

const todaysWeather = document.querySelector("#todays-weather");
const todaysWeatherData = document.querySelector("#todays-weather-data");

const displayTodaysWeatherData = (hourlyToday) => {
  // clear earlier to re-render for F <-> C
  todaysWeatherData.replaceChildren();

  hourlyToday.map((currentHour) => {
    const currentHourWeather = document.createElement("div");
    currentHourWeather.classList.add("currentHourWeather");

    const currentHourTime = document.createElement("p");
    currentHourTime.textContent = currentHour.time;

    const currentHourConditions = document.createElement("p");
    currentHourConditions.textContent = currentHour.conditions;

    const currentHourTemperature = document.createElement("p");
    const displayTemp =
      currentWeatherUnit === "C"
        ? currentHour.temp
        : celsiusToFahrenhit(currentHour.temp);
    currentHourTemperature.textContent = `${displayTemp.toFixed(1)}°${currentWeatherUnit}`;

    currentHourWeather.append(
      currentHourTime,
      currentHourConditions,
      currentHourTemperature,
    );

    todaysWeatherData.append(currentHourWeather);
  });

  todaysWeather.append(todaysWeatherData);
};

const next7DaysWeatherData = document.querySelector("#next7days-weather");

const displayNext7DaysWeatherData = (dailyNextSevenDays) => {
  // clear earlier to re-render for F <-> C
  next7DaysWeatherData.replaceChildren();

  dailyNextSevenDays.map((todaysWeather) => {
    const todaysWeatherData = document.createElement("div");
    todaysWeatherData.classList.add("todays-weather-data");

    const todaysDate = document.createElement("p");
    todaysDate.textContent = todaysWeather.date;

    const todaysMaxTemperature = document.createElement("p");
    const displayMaxTemperature =
      currentWeatherUnit === "C"
        ? todaysWeather.tempmax
        : celsiusToFahrenhit(todaysWeather.tempmax);
    todaysMaxTemperature.textContent = `${displayMaxTemperature.toFixed(1)}°${currentWeatherUnit}`;

    const todaysMinTemperature = document.createElement("p");
    const displayMinTemperature =
      currentWeatherUnit === "C"
        ? todaysWeather.tempmin
        : celsiusToFahrenhit(todaysWeather.tempmin);
    todaysMinTemperature.textContent = `${displayMinTemperature.toFixed(1)}°${currentWeatherUnit}`;

    const todaysWeatherCondition = document.createElement("p");
    todaysWeatherCondition.textContent = todaysWeather.conditions;

    todaysWeatherData.append(
      todaysDate,
      todaysMaxTemperature,
      todaysWeatherCondition,
    );

    next7DaysWeatherData.append(todaysWeatherData);
  });
};

const form = document.querySelector("#search-form");
const input = document.querySelector("#search-input");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const location = input.value.trim();
  fetchWeatherData(location).then((weather) => {
    lastWeatherData = weather;

    const currentLocation = document.createElement("p");
    currentLocation.id = "current-location";
    currentLocation.textContent = weather.locationData;
    todaysWeather.append(currentLocation);

    displayTodaysWeatherData(weather.hourlyToday);

    displayNext7DaysWeatherData(weather.dailyNextSevenDays);
  });
});

const unitToggle = document.querySelector("#unit-toggle");
unitToggle.addEventListener("change", () => {
  currentWeatherUnit = unitToggle.value;
  if (!lastWeatherData) return;

  displayTodaysWeatherData(lastWeatherData.hourlyToday);
  displayNext7DaysWeatherData(lastWeatherData.dailyNextSevenDays);
});
