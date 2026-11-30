import { useEffect, useRef, useState } from "react";

import { getAllComments } from "../services/comments.service";

function useComments(productId, limit = 3) {
  const [comments, setComments] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(null);
  const [loadingMore, setLoadingMore] = useState(null);
  const [error, setError] = useState(null);

  const abortRef = useRef(null);

  const fetchComments = async (cursor) => {
    const hasLoadMore = Boolean(cursor);
    const controller = new AbortController();
    const { signal } = controller;
    abortRef.current = controller;

    setError(null);
    hasLoadMore ? setLoadingMore(true) : setLoading(true);

    try {
      const res = await getAllComments(productId, cursor, limit, signal);
      if (signal.aborted) return;

      const newComments = res.data.comments;
      console.log(newComments)
      if (res.success) {
        setComments((prev) =>
          hasLoadMore ? [...prev, ...newComments] : newComments,
        );
        setPagination(res.data.pagination);
      }
    } catch (error) {
      console.log(error);
      if (signal.aborted) return;
      setError(
        hasLoadMore ? "خطا در دریافت نظرات بیشتر" : "خطا در دریافت نظرات",
      );
    } finally {
      if (!signal.aborted) {
        hasLoadMore ? setLoadingMore(false) : setLoading(false);
      }
    }
  };

  const loadMoreComments = () => {
    const hasNextPage = pagination.hasNextPage;
    const nextCursor = pagination.nextCursor;
    if (!hasNextPage || !nextCursor || loadingMore) {
      return;
    }

    console.log(pagination.nextCursor);
    fetchComments(pagination.nextCursor);
  };


  useEffect(() => {
    fetchComments();

    return () => {
      abortRef.current.abort();
    };
  }, [productId]);

  return {
    loadMoreComments,
    comments,
    pagination,
    loading,
    loadingMore,
    error,
  };
}

export default useComments;
