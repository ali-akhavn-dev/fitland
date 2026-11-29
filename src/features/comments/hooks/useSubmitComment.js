import { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router";

import { toast } from "sonner";

import { submitComment } from "../services/comments.service";
import { AuthContext } from "@/context/Auth";
import { validateSchema } from "@/utils/helper";
import { commentSchema } from "../validation/schema";

function useSubmitComment(productId) {
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(null);
  const [error, setError] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const handleChange = (content) => {
    setContent(content);
  };

  const submitForm = async () => {
    setIsSubmitting(true);
    setError(null);

    const newComment = {
      product: productId,
      content,
      rating,
    };

    try {
      const res = await submitComment(newComment);
      toast.success("نظر شما ثبت شد.");
      console.log(res);
    } catch (err) {
      console.log(err.response);
      setError(err?.response?.data?.message || "خطا در ثبت نظر");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendComment = async () => {
    if (!user) {
      toast.warning("برای ثبت نظر باید لاگین کنید", {
        action: {
          label: "ورود به حساب",
          onClick: () =>
            navigate(`/auth?redirect=${encodeURIComponent(location.pathname)}`),
        },
      });
      return;
    }

    const isCommentValid = validateSchema(
      commentSchema,
      { content, rating },
      true,
    );
    if (!isCommentValid) return;

    await submitForm();
    setContent("");
    setRating(null);
  };

  return {
    handleChange,
    handleSendComment,
    content,
    rating,
    setRating,
    isSubmitting,
  };
}

export default useSubmitComment;
