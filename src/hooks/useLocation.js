import { useEffect, useState } from "react";

export const useLocation = () => {
  const [location, setLocation] = useState({ lat: null, lon: null });
  const [isLocationLoading, setIsLocationLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const { latitude, longitude } = coords;

        setLocation({ lat: latitude, lon: longitude });
        setIsLocationLoading(false);
      },
      (error) => {
        console.error("Error getting location:", error);
        setError("Unable to retrieve location");
        setIsLocationLoading(false);
      }
    );
  }, []);

  return { location, isLocationLoading, error };
};
