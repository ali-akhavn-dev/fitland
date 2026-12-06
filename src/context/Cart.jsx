import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";

import { toast } from "sonner";

import { cartReducer } from "@/features/cart/reducers";
import {
  clearGuestCart,
  createCartBody,
  getGuestCart,
  isSameCartItem,
  setGuestCart,
} from "@/features/cart/utils";
import { AuthContext } from "./Auth";
import {
  addToServerCart,
  getServerCart,
  removeServerCartItem,
  updateServerCartItem,
} from "@/features/cart/services/cart.service";

const CartContext = createContext(null);

function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, null, getGuestCart);
  const [syncLoading, setSyncLoading] = useState(null);

  const { user, isLoading: authLoading } = useContext(AuthContext);

  const addToCart = async (product, variant, itemId) => {
    if (user) {
      const body = createCartBody({
        productId: product._id,
        quantity: 1,
        variant,
      });

      dispatch({ type: "UPDATE_ITEM_START", payload: itemId });
      try {
        const { data } = await addToServerCart(body);
        dispatch({
          type: "UPDATE_ITEM_SUCCESS",
          payload: { items: data.cart.items, itemId },
        });
      } catch (error) {
        dispatch({ type: "UPDATE_ITEM_ERROR", payload: itemId });
        toast.error(error.data.message || "خطا در افزودن به سبد");
      }
    } else {
      dispatch({ type: "ADD_ITEM", payload: { product, variant } });
    }
  };

  const increaseCartItem = async (product, variant, quantity, itemId) => {
    if (user) {
      const body = createCartBody({
        productId: product._id,
        quantity,
        variant,
      });

      dispatch({ type: "UPDATE_ITEM_START", payload: itemId });
      try {
        const { data } = await updateServerCartItem(body);
        dispatch({
          type: "UPDATE_ITEM_SUCCESS",
          payload: { items: data.cart.items, itemId },
        });
      } catch (error) {
        dispatch({ type: "UPDATE_ITEM_ERROR", payload: itemId });
        toast.error(error.data.message || "خطا در افزایش  تعداد محصول");
      }
    } else {
      dispatch({ type: "INCREASE_ITEM", payload: { product, variant } });
    }
  };

  const decreaseCartItem = async (product, variant, quantity, itemId) => {
    if (user) {
      const body = createCartBody({
        productId: product._id,
        quantity,
        variant,
      });

      dispatch({ type: "UPDATE_ITEM_START", payload: itemId });
      try {
        const { data } = await updateServerCartItem(body);
        dispatch({
          type: "UPDATE_ITEM_SUCCESS",
          payload: { items: data.cart.items, itemId },
        });
      } catch (error) {
        dispatch({ type: "UPDATE_ITEM_ERROR", payload: itemId });
        toast.error(error.data.message || "خطا در کاهش تعداد محصول");
      }
    } else {
      dispatch({ type: "DECREASE_ITEM", payload: { product, variant } });
    }
  };

  const removeCartItem = async (product, variant, itemId) => {
    if (user) {
      const body = createCartBody({
        productId: product._id,
        variant,
      });

      dispatch({ type: "UPDATE_ITEM_START", payload: itemId });
      try {
        const { data } = await removeServerCartItem(body);
        dispatch({
          type: "UPDATE_ITEM_SUCCESS",
          payload: { items: data.cart.items, itemId },
        });
      } catch (error) {
        dispatch({ type: "UPDATE_ITEM_ERROR", payload: itemId });
        toast.error(error.data.message || "خطا در حذف محصول از سبد");
      }
    } else {
      dispatch({ type: "REMOVE_ITEM", payload: { product, variant } });
    }
  };

  const getActiveCartItem = (product, variant) => {
    const activeItem = cart.items.find((item) =>
      isSameCartItem(product, item, variant),
    );
    return activeItem;
  };

  const fetchServerCart = async () => {
    try {
      const { data } = await getServerCart();
      dispatch({ type: "SET_CART", payload: data.cart });
    } catch (error) {
      dispatch({ type: "SET_CART", payload: [] });
      toast.error(error.data.message || "خطا در دریافت سبد خرید");
    }
  };

  const mergeGuestCart = async () => {
    const guestCart = getGuestCart();
    if (!guestCart.items.length) return;

    let failedCount = 0;

    for (let cartItem of cart.items) {
      const body = createCartBody(cartItem);

      try {
        await addToServerCart(body);
      } catch (error) {
        failedCount++;
      }
    }
    clearGuestCart();

    if (failedCount > 0) {
      toast.error(`${failedCount} مورد از سبد قبلی شما اضافه نشد`);
    }
  };

  const discounts = cart.items.reduce(
    (acc, cur) => acc + cur.quantity * (cur.price - cur.finalPrice),
    0,
  );

  useEffect(() => {
    if (authLoading) return;

    const syncShoppingCart = async () => {
      setSyncLoading(true);
      if (user) {
        await mergeGuestCart();
        await fetchServerCart();
      } else {
        const guestCart = getGuestCart();
        setGuestCart(guestCart);
      }
      setSyncLoading(false);
    };

    syncShoppingCart();
  }, [user, authLoading]);

  const value = {
    cart,
    syncLoading,
    discounts,
    addToCart,
    increaseCartItem,
    decreaseCartItem,
    removeCartItem,
    getActiveCartItem,
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export { CartProvider, CartContext };
