import { startTransition, useActionState, useEffect } from "react";

import { toast } from "sonner";

import { toggleLikeAction } from "../actions";


function useToggleFavorites(product) {
  const [liked, dispatchLike] = useActionState(toggleLikeAction, false);

  const addToFavorites = () => {
    startTransition(() => {
      dispatchLike({ type: "ADD", payload: product._id });
    });
    toast.success("محصول در لیست علاقه مندی ها ذخیره شد");
  };

  const deleteFromFavorites = async () => {
    startTransition(() => {
      dispatchLike({ type: "DELETE", payload: product._id });
    });
  };

  const toggleLike = () => {
    if (liked) {
      deleteFromFavorites();
    } else {
      addToFavorites();
    }
  };

  useEffect(() => {
    if (product) {
      startTransition(() => {
        dispatchLike({ type: "LOAD", payload: product.isFavorited });
      });
    }
  }, [product]);

  return {
    liked,
    toggleLike,
  };
}

export default useToggleFavorites;
