import Button from "@/components/ui/Button/Button";
import useComments from "../hooks/useComments";
import CommentForm from "./CommentForm";
import Spinner from "@/components/ui/Icon/Spinner";
import CommentCard from "./CommentCard";
import NoComment from "./NoComment";

function ProductComments({ productId }) {
  const {
    comments,
    loading,
    loadingMore,
    error,
    pagination,
    loadMoreComments,
  } = useComments(productId);

  const nextCursor = pagination?.nextCursor;
  const hasNextPage = pagination?.hasNextPage;

  return (
    <section
      id="comments"
      className={`flex flex-col lg:flex ${comments.length ? "lg:justify-between" : "lg:justify-end"} lg:flex-row gap-8 mt-8 mb-15 lg:mb-35`}
    >
      {/* Comments */}
      {loading && (
        <div className="flex-center mx-auto">
          <Spinner size={80} className="text-secondary" />
        </div>
      )}

      {!loading && !error && !comments.length && <NoComment />}

      {!loading && !error && comments.length > 0 && (
        <div>
          <div className="w-full xl:w-[806px] space-y-2.5 lg:space-y-3">
            {comments.map((comment) => (
              <CommentCard key={comment._id} {...comment} />
            ))}
          </div>

          {hasNextPage && nextCursor && (
            <Button
              onClick={loadMoreComments}
              text={loadingMore ? <Spinner size={20} /> : "مشاهده بیشتر"}
              className={`w-max h-9 md:h-10 px-3 md:px-6 mx-auto mt-8 text-xs md:text-sm text-white`}
            ></Button>
          )}
        </div>
      )}

      {/* submit Comment */}
      <div className="w-full lg:w-[392px]">
        <div className="sticky top-8">
          <h3 className="lg:font-IRANSansX-DemiBold lg:text-lg pb-2.5 border-b border-d9d9d9 text-neutral-black">
            نظرت رو برامون بنویس
          </h3>
          <p className="text-868686 text-sm mt-3">
            ایمیل شما نشان داده نمی‌شود.
          </p>

          <CommentForm productId={productId} />
        </div>
      </div>
    </section>
  );
}

export default ProductComments;
