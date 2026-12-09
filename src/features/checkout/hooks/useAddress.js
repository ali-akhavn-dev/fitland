import { useEffect, useRef, useState } from "react";

import {
  deleteUserAddress,
  getUserAddresses,
} from "../services/checkout.service";

function useAddress() {
  const [addresses, setAddresses] = useState([]);
  const [isLoading, setIsLoading] = useState(null);
  const [isDeleting, setIsDeleting] = useState(null);
  const [error, setError] = useState(null);

  let controllerRef = useRef(null);

  const fetchUserAddresses = async () => {
    setIsLoading(true);
    setError(false);
    controllerRef.current = new AbortController();
    const signal = controllerRef.current.signal;
    try {
      const response = await getUserAddresses(signal);
      if (signal.aborted) return;

      if (response.success) {
        setAddresses(response.data.addresses);
      }
    } catch (err) {
      if (signal.aborted) return;
      setError(err?.data?.message ?? "خطا در دریافت آدرس ها");
    } finally {
      if (!signal.aborted) {
        setIsLoading(false);
      }
    }
  };

  const refreshAddresses = () => {
    fetchUserAddresses();
  };

  const handleDeleteAddress = async (id) => {
    setIsDeleting(true);
    setError(false);

    try {
      await deleteUserAddress(id);
      refreshAddresses();
    } catch (err) {
      setError(err?.data?.message ?? "خطا در حذف آدرس");
    } finally {
      setIsDeleting(false);
    }
  };

  useEffect(() => {
    fetchUserAddresses();

    return () => {
      controllerRef.current?.abort();
    };
  }, []);

  return {
    addresses,
    isLoading,
    isDeleting,
    error,
    handleDeleteAddress,
    refreshAddresses,
  };
}

export default useAddress;
