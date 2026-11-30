import Spinner from "@/components/ui/Icon/Spinner";
import FloatingTextArea from "@/components/ui/Input/FloatingTextArea";
import useSubmitComment from "../hooks/useSubmitComment";
import CommentRating from "./CommentRating";

function CommentForm({ productId }) {
  const {
    handleChange,
    handleSendComment,
    content,
    rating,
    setRating,
    isSubmitting,
  } = useSubmitComment(productId);

  return (
    <form>
      <div className="space-y-6 mt-7 lg:mt-6">
        <FloatingTextArea
          label="نظر شما"
          value={content}
          onChange={handleChange}
        />
      </div>

      <div className="flex-between mt-4 lg:mt-6">
        <CommentRating rating={rating} setRating={setRating} />
        <button
          disabled={isSubmitting}
          onClick={handleSendComment}
          type="button"
          className="btn w-41.75 lg:w-46 h-12 border-2 rounded-small font-IRANSansX-Medium text-primary border-primary active:scale-98 transition-all"
        >
          {isSubmitting ? <Spinner size={20} /> : "ثبت نظر و امتیاز"}
        </button>
      </div>
    </form>
  );
}

export default CommentForm;
