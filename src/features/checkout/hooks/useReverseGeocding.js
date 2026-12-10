import { useEffect, useState } from "react";
import { getReverseGeocode } from "../services/checkout.service";

function useReverseGeocding(position) {
  const [geography, setGeography] = useState([]);
  const [isLoading, setIsLoading] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const fetchGeography = async () => {
      setIsLoading(true);
      setError(false);

      try {
        const response = await getReverseGeocode(position.lat, position.lng);
        if (signal.aborted) return;

        setGeography(response);

      } catch (error) {
        if (signal.aborted) return;
        setError("خطا در دریافت اطلاعات جغرافیایی");

      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchGeography();

    return () => controller.abort()
  }, [position]);

  return {
    geography,
    isLoading,
    error,
  };
}

export default useReverseGeocding;
