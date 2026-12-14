import { useEffect, useRef, useState } from "react";

import { getWishlist } from "../services/favorites.service";

function useFavorites(limit = 6) {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(null);
  const [loadingMore, setLoadingMore] = useState(null);
  const [pagination, setPagination] = useState({});
  const [error, setError] = useState(null);

  const controllerRef = useRef(null);

  const fetchWishlist = async (cursor) => {
    const hasLoadMore = Boolean(cursor);
    const controller = new AbortController();
    const { signal } = controller;
    controllerRef.current = controller;

    setError(null);
    hasLoadMore ? setLoadingMore(true) : setLoading(true);

    try {
      const res = await getWishlist(cursor, limit, signal);
      if (signal.aborted) return;
      const newWishlist = res.data.favorites;
      if (res.success) {
        setWishlist((prev) =>
          hasLoadMore ? [...prev, ...newWishlist] : newWishlist,
        );
        setPagination(res.data.pagination);
      }
    } catch (error) {
      if (signal.aborted) return;

      setError(
        hasLoadMore
          ? "خطا در دریافت علاقه مندی های بیشتر"
          : "خطا در دریافت علاقه مندی ها",
      );
    } finally {
      if (!signal.aborted) {
        hasLoadMore ? setLoadingMore(false) : setLoading(false);
      }
    }
  };

  const loadMoreWishlist = () => {
    const hasNextPage = pagination.hasNextPage;
    const nextCursor = pagination.nextCursor;
    if (!hasNextPage || !nextCursor || loadingMore) {
      return;
    }

    fetchWishlist(pagination.nextCursor);
  };

  useEffect(() => {
    fetchWishlist();

    return () => {
      controllerRef.current.abort();
    };
  }, []);

  return {
    loadMoreWishlist,
    wishlist,
    pagination,
    loading,
    loadingMore,
    error,
  };
}

export default useFavorites;
