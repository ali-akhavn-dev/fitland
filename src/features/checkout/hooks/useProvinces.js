import { useEffect, useState } from "react";
import { getAllProvince } from "../services/checkout.service";
import { normalizeLocations } from "../utils";

function useProvinces() {
  const [provinces, setProvinces] = useState([]);
  const [isLoading, setIsLoading] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const fetchProvinces = async () => {
      setIsLoading(true);
      setError(false);

      try {
        const response = await getAllProvince(signal);
        if (signal.aborted) return;

        if (response.success) {
          const normalizedProvinces = normalizeLocations(response.data.provinces);
          setProvinces(normalizedProvinces);
        }
      } catch (err) {
        if (signal.aborted) return;
        setError(err?.data?.message ?? "خطا در دریافت استان ها");
      } finally {
        if (!signal.abort) {
          setIsLoading(false);
        }
      }
    };

    fetchProvinces();

    return () => controller.abort();
  }, []);

  return {
    provinces,
    isLoading,
    error,
  };
}

export default useProvinces;
