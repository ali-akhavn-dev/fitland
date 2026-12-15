import { DocumentText } from "iconsax-reactjs";

import NavButton from "@/components/ui/Button/NavButton";
import Star from "@/components/ui/Icon/Star";
import { BASE_URL_IMAGE } from "@/constants";

function CommentProductCard({ comment }) {
  return (
    <article className="flex flex-col sm:flex-row gap-8 md:gap-6 sm:p-4 frame col-span-full">
      <div className="h-65 min-[450px]:h-90 sm:size-40 shrink-0">
        <img
          src={`${BASE_URL_IMAGE}${comment.product.images[0]}`}
          className="size-full object-cover rounded-t-small sm:rounded-small"
          alt="product"
        />
      </div>

      <div className="w-full px-4 pb-6 sm:p-0 space-y-4">
        <div className="flex-between gap-3">
          <h3 className="text-sm md:text-base lg:text-lg line-clamp-1 select-none">
            {comment.product.name}
          </h3>

          <div className="flex-ic gap-0.5" dir="ltr">
            {Array.from({ length: 5 }, (_, i) => i + 1).map((star) => {
              const filled = star <= comment.rating;
              return <Star key={star} fill={filled ? "#fb7649" : ""} />;
            })}
          </div>
        </div>

        <div className="min-h-6 flex-ic -space-x-2 text-sm md:text-base text-404040">
          {comment.product.availableColors.length > 0 &&
            comment.product.availableColors.map((color, index) => (
              <span
                key={index}
                style={{ background: color.hex }}
                className="block size-4.5 rounded-full frame"
              ></span>
            ))}
        </div>

        <p className="text-sm text-404040">{comment.content}</p>

        <NavButton
          to={`/product/${comment.product.slug}`}
          text="دیدن محصول"
          className="w-max mr-auto text-xs! text-606060! font-IRANSansX-Regular! border-b rounded-none! px-3.5"
        >
          <DocumentText className="size-4 text-primary" />
        </NavButton>
      </div>
    </article>
  );
}

export default CommentProductCard;
