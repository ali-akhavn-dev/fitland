import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";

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
import { toast } from "sonner";

const CartContext = createContext(null);

function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, null, getGuestCart);
  const [syncLoading, setSyncLoading] = useState(null);
  const [isLoading, setIsLoading] = useState(null);

  const { user, isLoading: authLoading } = useContext(AuthContext);

  const addToCart = async (product, variant) => {
    if (user) {
      const body = createCartBody({
        productId: product._id,
        quantity: 1,
        variant,
      });

      try {
        const { data } = await addToServerCart(body);
        dispatch({ type: "SET_CART", payload: data.cart.items });
      } catch (error) {
        toast.error(error.data.message || "خطا در افزودن به سبد");
      }
    } else {
      dispatch({ type: "ADD_ITEM", payload: { product, variant } });
    }
  };

  const increaseCartItem = async (product, variant, quantity) => {
    if (user) {
      const body = createCartBody({
        productId: product._id,
        quantity,
        variant,
      });

      try {
        const { data } = await updateServerCartItem(body);
        dispatch({ type: "SET_CART", payload: data.cart.items });
      } catch (error) {
        toast.error(error.data.message || "خطا در افزایش  تعداد محصول");
      }
    } else {
      dispatch({ type: "INCREASE_ITEM", payload: { product, variant } });
    }
  };

  const decreaseCartItem = async (product, variant, quantity) => {
    if (user) {
      const body = createCartBody({
        productId: product._id,
        quantity,
        variant,
      });

      try {
        const { data } = await updateServerCartItem(body);
        dispatch({ type: "SET_CART", payload: data.cart.items });
      } catch (error) {
        toast.error(error.data.message || "خطا در کاهش تعداد محصول");
      }
    } else {
      dispatch({ type: "DECREASE_ITEM", payload: { product, variant } });
    }
  };

  const removeCartItem = async (product, variant) => {
    if (user) {
      const body = createCartBody({
        productId: product._id,
        variant,
      });

      try {
        const { data } = await removeServerCartItem(body);
        dispatch({ type: "SET_CART", payload: data.cart.items });
      } catch (error) {
        toast.error(error.data.message || "خطا در حذف محصول از سبد");
      }
    } else {
      dispatch({ type: "REMOVE_ITEM", payload: { product, variant } });
    }
  };

  const getActiveCartItem = (product, variant) => {
    const activeItem = cart.find((item) =>
      isSameCartItem(product, item, variant),
    );
    return activeItem;
  };

  const fetchServerCart = async () => {
    setIsLoading(true);
    try {
      const { data } = await getServerCart();
      dispatch({ type: "SET_CART", payload: data.cart.items });
    } catch (error) {
      dispatch({ type: "SET_CART", payload: [] });
      toast.error(error.data.message || "خطا در دریافت سبد خرید");
    } finally {
      setIsLoading(false);
    }
  };

  const mergeGuestCart = async () => {
    const guestCart = getGuestCart();
    if (!guestCart.length) return;

    let failedCount = 0;

    for (let cartItem of cart) {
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

  const itemCount = cart.reduce((acc, cur) => acc + cur.quantity, 0);

  const totalPrice = cart.reduce(
    (acc, cur) => acc + cur.quantity * cur.price,
    0,
  );

  const discounts = cart.reduce(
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
    isLoading,
    itemCount,
    totalPrice,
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
