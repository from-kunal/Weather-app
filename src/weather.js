const APIKEY = "YYQ8WQF6FQ66ATPC22XEQ3YX8";

const celsiusToFahrenhit = (temp) => {
  return (temp * 9) / 5 + 32;
};

const fahrenheitToCelsius = (f) => {
  return ((f - 32) * 5) / 9;
};

export const fetchWeatherData = async (location) => {
  const baseURL =
    "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";
  const params = new URLSearchParams({
    key: APIKEY,
    unitGroup: "metric", // Metric (°C, km) & US (°F, miles)
    include: "days,hours",
    elements: "datetime,tempmax,tempmin,conditions,icon,temp",
    contentType: "json",
  });

  const URL = `${baseURL}${encodeURIComponent(location)}?${params.toString()}`;

  // fetch the weather data
  try {
    const weatherData = await fetch(URL);
    if (!weatherData.ok) {
      throw new Error(`${weatherData.status}`);
    }

    // extract usefull data
    const weatherJson = await weatherData.json();

    const weatherResult = {
      locationData: weatherJson.resolvedAddress || location,
      hourlyToday: [],
      dailyNextSevenDays: [],
    };

    // Extracts Todays data : All hourly
    if (weatherJson.days && weatherJson.days[0] && weatherJson.days[0].hours) {
      weatherResult.hourlyToday = weatherJson.days[0].hours.map((hr) => ({
        time: hr.datetime,
        temp: hr.temp,
        conditions: hr.conditions,
      }));
    }

    // Extracts Next 7 day's data
    weatherResult.dailyNextSevenDays = weatherJson.days
      .slice(0, 7)
      .map((day) => ({
        date: day.datetime,
        tempmax: day.tempmax,
        tempmin: day.tempmin,
        conditions: day.conditions,
      }));

    return weatherResult;
  } catch (error) {
    console.error(error);
  }
};
