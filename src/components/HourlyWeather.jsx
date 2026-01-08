import React from "react";
import styles from "./HourlyWeather.module.css";

import { WEATHER_ICONS } from "../utils/constants";

const HourlyWeather = ({ data }) => {
  return (
    <div className={styles.hourly}>
      <div className={styles.container}>
        <div className={styles.time}>{data.dt_txt}</div>
        <span className={styles.icon}>
          {WEATHER_ICONS[data.weather[0].icon]}
        </span>
        <div className={styles.temperature}>{Math.round(data.main.temp)}°</div>
        <div className={styles.details}>
          <span className={styles.humidity}>💧{data.main.humidity}%</span>
          <span className={styles.wind}>💨{data.wind.speed}</span>
        </div>
      </div>
    </div>
  );
};

export default HourlyWeather;
