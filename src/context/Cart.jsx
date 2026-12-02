import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";

import { cartReducer } from "@/features/cart/reducers";
import {
  getGuestCart,
  isSameCartItem,
  setGuestCart,
} from "@/features/cart/utils";
import { AuthContext } from "./Auth";

const CartContext = createContext(null);

function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, null, getGuestCart);
  const [isLoading, setIsLoading] = useState(null);

  const { user, isLoading: authLoading } = useContext(AuthContext);

  const addToCart = (product, variant) => {
    if (user) {
    } else {
      dispatch({ type: "ADD_ITEM", payload: { product, variant } });
    }
  };

  const increaseCartItem = (product, variant) => {
    if (user) {
    } else {
      dispatch({ type: "INCREASE_ITEM", payload: { product, variant } });
    }
  };

  const decreaseCartItem = (product, variant) => {
    if (user) {
    } else {
      dispatch({ type: "DECREASE_ITEM", payload: { product, variant } });
    }
  };

  const removeCartItem = (product, variant) => {
    if (user) {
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

  const itemCount = cart.reduce((acc, cur) => acc + cur.quantity, 0);

  const totalPrice = cart.reduce(
    (acc, cur) => acc + cur.quantity * cur.price,
    0,
  );

  useEffect(() => {
    if (authLoading) return;

    const syncShoppingCart = () => {
      setIsLoading(true);
      if (user) {
      } else {
        const guestCart = getGuestCart();
        setGuestCart(guestCart);
      }
      setIsLoading(false);
    };

    syncShoppingCart();
  }, [user, authLoading]);

  const value = {
    cart,
    isLoading,
    itemCount,
    totalPrice,
    addToCart,
    increaseCartItem,
    decreaseCartItem,
    removeCartItem,
    getActiveCartItem,
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export { CartProvider, CartContext };
