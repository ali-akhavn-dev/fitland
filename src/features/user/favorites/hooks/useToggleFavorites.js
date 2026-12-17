import { startTransition, useActionState, useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";

import { toast } from "sonner";

import { toggleLikeAction } from "../actions";
import { AuthContext } from "@/context/Auth";

function useToggleFavorites(product) {
  const { user } = useContext(AuthContext);
  const [liked, dispatchLike] = useActionState(toggleLikeAction, false);

  const navigate = useNavigate();
  const location = useLocation();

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
    if (!user) {
      return toast.warning("ابتدا باید باید لاگین کنید", {
        action: {
          label: "ورود به حساب",
          onClick: () => {
            navigate(`/auth?redirect=${encodeURIComponent(location.pathname)}`);
          },
        },
      });
    }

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
