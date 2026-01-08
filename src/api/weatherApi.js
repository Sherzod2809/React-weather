import { API_CONFIG } from "./confiig";

export async function getFiveDaysWeatherData(lat, lon, name) {
  const query = name ? `q=${name}&` : `lat=${lat}&lon=${lon}&`;
  try {
    const response = await fetch(
      `${API_CONFIG.BASE_URL}/forecast?${query}&appid=${API_CONFIG.API_KEY}&units=${API_CONFIG.UNITS}`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw Error("Error fetching weather data");
  }
}

export async function getCurrentWeatherData(lat, lon, name) {
  const query = name ? `q=${name}&` : `lat=${lat}&lon=${lon}&`;
  try {
    const response = await fetch(
      `${API_CONFIG.BASE_URL}/weather?${query}&appid=${API_CONFIG.API_KEY}&units=${API_CONFIG.UNITS}`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw Error("Error fetching weather data");
  }
}
