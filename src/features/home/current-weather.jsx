import { useCurrentWeather } from "../../hooks/useCurrentWeather";
import { WEATHER_ICONS, WEATHER_BACKGROUNDS } from "../../utils/constants";
import { useFiveDaysWeather } from "../../hooks/useFiveDaysWeather";
import WeatherCard from "../../components/WeatherCard";
import { useState } from "react";

export const CurrentWeather = () => {
  const [searchCity, setSearchCity] = useState("");
  const [cityName, setCityName] = useState("");

  const { currentWeather, currentWeatherLoading } = useCurrentWeather(cityName);
  const { fiveDayForecast, isLoading } = useFiveDaysWeather(cityName);

  const temp = currentWeather?.main?.temp
    ? Math.round(currentWeather.main.temp)
    : 0;
  const date = new Date(currentWeather?.dt * 1000).toDateString();

  const resolveBackgroundKey = () => {
    const condition = currentWeather?.weather?.[0]?.main?.toLowerCase();
    if (!condition) return "default";
    if (["mist", "haze", "fog", "smoke", "dust", "sand"].includes(condition)) {
      return "mist";
    }
    if (["squall", "tornado"].includes(condition)) {
      return "thunderstorm";
    }
    return condition === "drizzle" ? "drizzle" : condition;
  };

  const backgroundImage =
    WEATHER_BACKGROUNDS[resolveBackgroundKey()] || WEATHER_BACKGROUNDS.default;

  const backgroundStyle = {
    backgroundImage: `linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.25)), url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  const onCityNameChange = (value) => {
    setCityName(value);
    setSearchCity("");
  };

  return (
    <div className="w-full h-screen flex flex-col lg:flex-row lg:justify-center lg:items-center">
      <div
        className="w-full h-full relative flex justify-center items-center lg:justify-end lg:w-full"
        style={backgroundStyle}
      >
        {currentWeatherLoading ? (
          <div className="w-full h-full flex items-center justify-center">
            <div className="animate-spin rounded-full h-16 w-16 sm:h-24 sm:w-24 md:h-32 md:w-32 border-t-2 border-b-2 border-gray-900"></div>
          </div>
        ) : (
          <div className="hidden lg:block w-auto flex flex-col items-center gap-2 sm:gap-4 absolute bottom-10 left-4 right-4 sm:bottom-20 sm:left-8 sm:right-auto bg-gray-500/50 p-2 sm:p-4 rounded-md lg:flex-row lg:gap-4 lg:bottom-20 lg:left-32">
            <p className="text-6xl sm:text-8xl md:text-9xl lg:text-[120px]">
              {temp}°
            </p>

            <div className="text-center lg:text-left">
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-normal">
                {currentWeather?.name}
              </h1>
              <p className="text-sm sm:text-lg md:text-xl">
                {date} - {currentWeather?.weather?.[0]?.description}
              </p>
            </div>
            <div className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl">
              {WEATHER_ICONS[currentWeather?.weather?.[0]?.icon]}{" "}
            </div>
          </div>
        )}
      </div>
      <div className="w-full h-full bg-[rgba(0,0,0,0.3)] absolute right-0 top-0 p-4 overflow-y-auto lg:w-2/3 lg:relative lg:right-auto lg:top-auto ">
        <div className="flex items-center justify-between w-full p-4 gap-4">
          <input
            type="text"
            placeholder="Search for a city"
            className="border w-full border-gray-300 rounded-md p-2 border-t-0 border-r-0 border-l-0 outline-none text-white text-lg sm:text-xl md:text-2xl"
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
          />
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm sm:text-base"
            onClick={() => onCityNameChange(searchCity)}
          >
            Search
          </button>
        </div>

        {currentWeather && !currentWeatherLoading && (
          <div className=" lg:hidden  w-full p-4 bg-gray-500/50 rounded-md text-white text-center mb-4 ">
            <h2 className="text-2xl sm:text-3xl font-bold">
              {currentWeather?.name}
            </h2>
            <p className="text-4xl sm:text-5xl md:text-6xl font-light">
              {temp}°C
            </p>
            <p className="text-lg sm:text-xl">
              {currentWeather?.weather?.[0]?.description}
            </p>
            <p className="text-sm">{date}</p>
          </div>
        )}

        <div className="m-4 flex flex-col sm:flex-row items-center text-white">
          <div className="w-full sm:w-1/2">
            <p>Temperature: </p>
            <p>Max Temperature: </p>
            <p>Humidity: </p>
            <p>Wind Speed: </p>
            <p>Pressure: </p>
            <p>Visibility: </p>
          </div>
          <div className="w-full sm:w-1/2 text-white">
            <p> {currentWeather?.main?.temp_min}°C</p>
            <p> {currentWeather?.main?.temp_max}°C</p>
            <p> {currentWeather?.main?.humidity}%</p>
            <p> {currentWeather?.wind?.speed} km/h</p>
            <p> {currentWeather?.main?.sea_level} hPa</p>
            <p> {currentWeather?.visibility / 1000} km</p>
          </div>
        </div>

        <div>
          {isLoading ? (
            <div>Loading...</div>
          ) : (
            fiveDayForecast?.map((item) => (
              <div key={item.date}>
                <WeatherCard data={item} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
