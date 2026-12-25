import "./styles.css";

const APIKEY = "YYQ8WQF6FQ66ATPC22XEQ3YX8";

const fetchWeatherData = async (location) => {
  const baseURL =
    "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";
  const params = new URLSearchParams({
    key: APIKEY,
    unit: "metric", // Celsius by default
    include: "days,hours",
    contentType: "json",
  });

  const URL = `${baseURL}${encodeURIComponent(location)}?${params.toString()}`;

  try {
    const weatherData = await fetch(URL);
    if (!weatherData.ok) {
      throw new ERROR(`${weatherData.status}`);
    }

    console.log(weatherData);
  } catch (error) {
    console.error(error);
  }
};

fetchWeatherData("Dhangadhi");
