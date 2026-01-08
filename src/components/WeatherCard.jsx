import React from "react";
import { Link } from "react-router";
import styles from "./WeatherCard.module.css";
import { WEATHER_ICONS } from "../utils/constants";
import { formatDateForRoute } from "../utils/dateFormatter";

const WeatherCard = ({ data }) => {
  const routeDate = formatDateForRoute(data.timestamp);

  return (
    <Link to={`/daily/${routeDate}`} className={styles.card}>
      <div className={styles.date}>{data.formattedDate}</div>
      <span className={styles.icon}>{WEATHER_ICONS[data.weather.icon]}</span>
      <div className={styles.temps}>
        <span>{data.high}°C</span>
        <span>{data.low}°C</span>
      </div>
      <p className={styles.description}>{data.weather.description}</p>
    </Link>
  );
};

export default WeatherCard;
