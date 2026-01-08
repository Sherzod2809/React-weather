export function groupForecastByDay(forecast) {
  const grouped = {};
  forecast.forEach((entry) => {
    const date = new Date(entry.dt * 1000);
    const day = date.toISOString().split("T")[0]; // Get YYYY-MM-DD format
    if (!grouped[day]) {
      grouped[day] = [];
    }
    grouped[day].push(entry);
  });
  return grouped;
}

export function getDailyHighAndLow(forecast) {
  const temps = forecast.map((item) => item.main.temp);

  return {
    high: Math.round(Math.max(...temps)),
    low: Math.round(Math.min(...temps)),
  };
}

export function getMainWeatherForDay(dayData) {
  const weatherCounts = {};

  dayData.forEach((item) => {
    const weather = item.weather[0];
    const key = weather.main;
    if (!weatherCounts[key]) {
      weatherCounts[key] = {
        count: 0,
        icon: weather.icon,
        description: weather.description,
      };
    }
    weatherCounts[key].count += 1;
  });

  const mostCommon = Object.entries(weatherCounts).sort(
    ([, a], [, b]) => b.count - a.count
  )[0];

  return mostCommon ? mostCommon[1] : dayData[0].weather[0];
}

export function getHourlyDataForDate(forecastList, targetDate) {
  return forecastList?.filter((item) => {
    const itemDate = new Date(item.dt * 1000).toISOString().split("T")[0];
    return itemDate === targetDate;
  });
}
