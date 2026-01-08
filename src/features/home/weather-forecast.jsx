import { useFiveDaysWeather } from "../../hooks/useFiveDaysWeather";

export const WeatherForecast = () => {
  const { fiveDayForecast, isFetching } = useFiveDaysWeather();

  if (isFetching) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      {fiveDayForecast?.map((item) => (
        <WeatherCard key={item.date} data={item} />
      ))}
    </div>
  );
};
