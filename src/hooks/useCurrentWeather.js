import { useLocation } from "./useLocation";
import { getCurrentWeatherData } from "../api/weatherApi";
import { useQuery } from "@tanstack/react-query";

export function useCurrentWeather(name = null) {
  const { location, isLocationLoading } = useLocation();

  const {
    data: weather,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["currentWeather", location.lat, location.lon, name],
    queryFn: () => getCurrentWeatherData(location.lat, location.lon, name),
    enabled: !isLocationLoading && !!location.lat && !!location.lon,
  });

  return {
    currentWeather: weather,
    currentWeatherError: error,
    currentWeatherLoading: isLoading,
  };
}
