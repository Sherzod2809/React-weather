import { useEffect, useState } from "react";
import { getFiveDaysWeatherData } from "../api/weatherApi";
import { useLocation } from "./useLocation";

export const useHourlyWeather = () => {
  const { location, isLocationLoading } = useLocation();
  const [weather, setWeather] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (lat, lon) => {
    if (!lat && !lon) return;
    setIsFetching(true);
    setError(null);

    try {
      const data = await getFiveDaysWeatherData(lat, lon);
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather([]);
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    if (isLocationLoading) return;
    fetchWeather(location.lat, location.lon);
  }, [location.lat, location.lon, isLocationLoading]);

  return { weather, loading: isFetching, error };
};
