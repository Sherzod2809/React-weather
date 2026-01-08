import { DAYS_OF_WEEK, MONTHS } from "./constants";

export function formatTime(timestamp) {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString("uz-UZ", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export function formatDate(timestamp) {
  const date = new Date(timestamp * 1000);

  const dayName = DAYS_OF_WEEK[date.getDay()];
  const month = MONTHS[date.getMonth()];
  const day = date.getDate();

  return `${dayName}, ${day} ${month}`;
}

export function formatDateForRoute(timestamp) {
  const date = new Date(timestamp * 1000);
  return date.toISOString().split("T")[0];
}
