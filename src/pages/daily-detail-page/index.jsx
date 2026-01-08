import React from "react";
import { useParams } from "react-router";
import { useHourlyWeather } from "../../hooks/useHourlyWeather";
import { getHourlyDataForDate } from "../../utils/weatherHelper";
import HourlyWeather from "../../components/HourlyWeather";

export const DailyDetailPage = () => {
  const { date } = useParams();
  const { weather, loading } = useHourlyWeather();

  if (loading) {
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    );
  }

  const hourlyData = getHourlyDataForDate(weather.list, date);

  return (
    <div className="bg-black w-full h-screen">
      {hourlyData?.map((item) => (
        <HourlyWeather key={item.dt} data={item} />
      ))}
    </div>
  );
};
