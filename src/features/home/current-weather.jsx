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
    <div className=" w-full h-screen flex max-2xl lg:flex lg:justify-center lg:items-between lg:fixed lg:justify-items-center">
      <div
        className="w-full h-full relative flex  justify-end  lg:w-2/2 lg:w-full lg:static"
        style={backgroundStyle}
      >
        {currentWeatherLoading ? (
          <div className="w-full h-full flex items-center justify-center">
            <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 boder-gray-900"></div>
          </div>
        ) : (
          <div className="w-auto flex items-center gap-4 absolute bottom-20 left-32 bg-gray-500/50 p-4 roundedn-ms lg:flex lg:justify-center">
            <p className="text-[120px]">{temp}°</p>

            <div>
              <h1 className="text-6xl font-normal">{currentWeather?.name}</h1>
              <p className="text-xl">
                {date} - {currentWeather?.weather?.[0]?.description}
              </p>
            </div>
            <div className="text-8xl">
              {WEATHER_ICONS[currentWeather?.weather?.[0]?.icon]}{" "}
            </div>
          </div>
        )}
      </div>
      <div className="w-1/3 h-full bg-[rgba(0,0,0,0.3)] absolute right-0 top-0 p-4 overflow-y-auto lg:w-2/2 lg:fexed lg:right-0 lg:top-0">
        <div className="flex items-center justify-between w-full p-4 gap-4">
          <input
            type="text"
            placeholder="Search for a city"
            className="border w-full border-gray-300 rounded-md p-2 border-t-0 border-r-0 border-l-0 outline-none text-white text-2xl"
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
          />
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-md"
            onClick={() => onCityNameChange(searchCity)}
          >
            Search
          </button>
        </div>

        <div className="m-4 flex items-center text-white ">
          <div className="w-1/2">
            <p>Temperature: </p>
            <p>Max Temperature: </p>
            <p>Humidity: </p>
            <p>Wind Speed: </p>
            <p>Pressure: </p>
            <p>Visibility: </p>
          </div>
          <div className="w-1/2 text-white">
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
