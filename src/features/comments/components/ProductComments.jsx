import CommentForm from "./CommentForm";

function ProductComments({ productId }) {
  return (
    <section
      id="comments"
      className="flex flex-col lg:flex lg:justify-between lg:flex-row gap-5 mt-8 mb-15 lg:mb-35"
    >
      {/* Comments */}

      {/* send Comment */}
      <div className="w-full xl:w-[392px]">
        <div className="sticky top-8">
          <h3 className="lg:font-IRANSansX-DemiBold lg:text-lg pb-2.5 border-b border-d9d9d9 text-neutral-black">
            نظرت رو برامون بنویس
          </h3>

          <CommentForm productId={productId} />
        </div>
      </div>
    </section>
  );
}

export default ProductComments;
