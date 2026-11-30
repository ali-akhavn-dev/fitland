import { useEffect, useState } from "react";
import { useParams } from "react-router";

import { getRelatedProducts } from "../services/products.service";

function useRelatedProducts() {
  const { productSlug } = useParams();
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(null);
  const [error, setError] = useState(null);

  //   console.log(productSlug);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const fetchRelatedProducts = async () => {
      setIsLoading(true);
      setError(false);

      try {
        const response = await getRelatedProducts(productSlug, signal);
        if (signal.aborted) return;

        if (response.success) {
          setRelatedProducts(response.data.products);
        }
      } catch (error) {
        if (signal.aborted) return;
        setError("خطا در دریافت محصولات مرتبط");
      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchRelatedProducts();

    return () => controller.abort();
  }, []);

  return {
    relatedProducts,
    isLoading,
    error,
  };
}

export default useRelatedProducts;
