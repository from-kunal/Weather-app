import "./styles.css";
import { fetchWeatherData } from "./weather.js";

const celsiusToFahrenhit = (temp) => {
  return (temp * 9) / 5 + 32;
};

const fahrenheitToCelsius = (f) => {
  return ((f - 32) * 5) / 9;
};

const form = document.querySelector("#search-form");
const input = document.querySelector("#search-input");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const location = input.value.trim();
  fetchWeatherData(location).then((weather) => console.log(weather));
});
