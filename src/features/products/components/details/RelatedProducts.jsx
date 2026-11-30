import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";

import useRelatedProducts from "../../hooks/useRelatedProducts";
import ProductCard from "../listing/ProductCard";

function RelatedProducts() {
  const { relatedProducts, isLoading, error } = useRelatedProducts();

  return (
    relatedProducts.length > 0 && (
      <section>
        <h2 className="hidden lg:block mb-8 font-IRANSansX-Medium text-[28px] text-secondary">
          محصولات مرتبط
        </h2>

        <div>
          <Swiper
            breakpoints={{
              320: { spaceBetween: 10, slidesPerView: 2 },
              768: { spaceBetween: 10, slidesPerView: 3 },
              1024: { spaceBetween: 24, slidesPerView: 4 },
            }}
          >
            {!isLoading &&
              !error &&
              relatedProducts.map((product) => (
                <SwiperSlide key={product._id}>
                  <ProductCard {...product} mobileDir="col" />
                </SwiperSlide>
              ))}
          </Swiper>
        </div>
      </section>
    )
  );
}

export default RelatedProducts;
