import {
  getDailyHighAndLow,
  getMainWeatherForDay,
  groupForecastByDay,
} from "../utils/weatherHelper";
import { formatDate } from "../utils/dateFormatter";
import { useLocation } from "./useLocation";
import { useQuery } from "@tanstack/react-query";
import { getFiveDaysWeatherData } from "../api/weatherApi";

export const useFiveDaysWeather = (name = null) => {
  const { location, isLocationLoading } = useLocation();

  const { data, isLoading } = useQuery({
    queryKey: ["five-days-weather", name],
    queryFn: () => getFiveDaysWeatherData(location.lat, location.lon, name),
    enabled: !isLocationLoading && !!location.lat && !!location.lon,
  });

  const groupBy = groupForecastByDay(data?.list || []);

  const fiveDayForecast = Object.entries(groupBy).map(([date, dayData]) => {
    const timestamp = dayData[0].dt;
    const { high, low } = getDailyHighAndLow(dayData);
    const weather = getMainWeatherForDay(dayData);

    return {
      date,
      timestamp,
      high,
      low,
      weather,
      formattedDate: formatDate(timestamp),
    };
  });

  return { fiveDayForecast, isLoading };
};
