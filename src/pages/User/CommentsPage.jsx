import { useEffect, useRef } from "react";

import ProfileHead from "@/components/common/User/ProfileHead";
import ProfileReturn from "@/components/common/User/ProfileReturn";
import Dots from "@/components/ui/Icon/Dots";
import CommentCardSkelton from "@/components/ui/Skelton/CommentCardSkelton";
import CommentProductCard from "@/features/user/comments/components/CommentProductCard";
import useMyComments from "@/features/user/comments/hooks/useMyComments";
import useReturn from "@/features/user/profile/hooks/useReturn";
import NoUserData from "@/components/common/User/NoUserData";

function CommentsPage() {
  const { label, goBack } = useReturn();

  const {
    myComments,
    loading,
    pagination,
    loadingMore,
    loadMoreComments,
    error,
  } = useMyComments(3);

  const loadingRef = useRef(null);

  const hasNextPage = pagination.hasNextPage;
  const nextCursor = pagination.nextCursor;

  useEffect(() => {
    const loadingMoreElem = loadingRef.current;
    if (!loadingMoreElem) return;

    const showMoreWishlist = (entries) => {
      entries.forEach((entry) => {
        if (hasNextPage && entry.isIntersecting && !loadingMore) {
          loadMoreComments();
        }
      });
    };

    const observer = new IntersectionObserver(showMoreWishlist, {
      root: null,
      threshold: 0.5,
      rootMargin: "-20px",
    });

    observer.observe(loadingMoreElem);

    return () => {
      observer.disconnect();
    };
  }, [hasNextPage, loadingMore]);

  return (
    <div className="lg:col-start-2 col-span-full">
      <ProfileReturn label={label} onClick={goBack} />

      <ProfileHead title={label} />

      {loading && (
        <div className="grid gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-3 mb-8">
          {Array.from({ length: 6 }).map((_, index) => (
            <CommentCardSkelton key={index} />
          ))}
        </div>
      )}

      {loading === false && myComments.length === 0 && (
        <NoUserData text="شما هیچ نظری را ثبت نکردید :(" />
      )}

      {!loading && !error && myComments.length > 0 && (
        <div className="grid gap-4 md:gap-6 md:grid-cols-2 xl:grid-cols-3 mb-8 frame p-4.5 lg:p-6">
          {myComments.map((comment) => (
            <CommentProductCard comment={comment} key={comment._id} />
          ))}

          <div ref={loadingRef} className="col-span-full">
            {hasNextPage && nextCursor && (
              <div className="w-12 mx-auto text-primary">
                <Dots />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default CommentsPage;
