import { useEffect, useRef } from "react";

import ProfileHead from "@/components/common/User/ProfileHead";
import ProfileReturn from "@/components/common/User/ProfileReturn";
import Dots from "@/components/ui/Icon/Dots";
import FavoriteProductCard from "@/features/user/favorites/components/FavoriteProductCard";
import useFavorites from "@/features/user/favorites/hooks/useFavorites";
import useReturn from "@/features/user/profile/hooks/useReturn";
import ProductCardSkelton from "@/components/ui/Skelton/ProductCardSkelton";
import { LIMIT } from "@/constants/favorites";
import NoUserData from "@/components/common/User/NoUserData";

function FavoritesPage() {
  const { label, goBack } = useReturn();

  const {
    wishlist,
    pagination,
    loadingMore,
    loading,
    error,
    loadMoreWishlist,
  } = useFavorites(LIMIT);

  const loadingRef = useRef(null);

  const hasNextPage = pagination.hasNextPage;
  const nextCursor = pagination.nextCursor;

  useEffect(() => {
    const loadingMoreElem = loadingRef.current;
    if (!loadingMoreElem) return;

    const showMoreWishlist = (entries) => {
      entries.forEach((entry) => {
        if (hasNextPage && entry.isIntersecting && !loadingMore) {
          loadMoreWishlist();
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
          {Array.from({ length: LIMIT }).map((_, index) => (
            <ProductCardSkelton key={index} />
          ))}
        </div>
      )}

      {loading === false && wishlist.length === 0 && (
        <NoUserData text="شما هیچ کالایی را به موردعلاقه ها اضافه نکردید :(" />
      )}

      <div className="grid gap-4 md:gap-6 md:grid-cols-2 xl:grid-cols-3 mb-8">
        {!loading &&
          !error &&
          wishlist.length > 0 &&
          wishlist.map(({ product }) => (
            <FavoriteProductCard product={product} key={product._id} />
          ))}
      </div>

      <div ref={loadingRef}>
        {hasNextPage && nextCursor && (
          <div className="w-12 mx-auto text-primary">
            <Dots />
          </div>
        )}
      </div>
    </div>
  );
}

export default FavoritesPage;
