import {
  calcItemPrices,
  createCartItem,
  getNormalizeServerItem,
  isSameCartItem,
  setGuestCart,
} from "../utils";

export const cartReducer = (prevCart, action) => {
  const product = action.payload.product;
  const variant = action.payload.variant;

  switch (action.type) {
    case "ADD_ITEM": {
      let newGuestCart = [...prevCart, createCartItem(product, variant)];
      setGuestCart(newGuestCart);
      return newGuestCart;
    }

    case "REMOVE_ITEM": {
      let newGuestCart = prevCart.filter(
        (item) => !isSameCartItem(product, item, variant),
      );
      setGuestCart(newGuestCart);
      return newGuestCart;
    }

    case "INCREASE_ITEM": {
      let updatedPrices;
      let newGuestCart = prevCart.map((item) => {
        updatedPrices = calcItemPrices(item.quantity + 1, product);
        return isSameCartItem(product, item, variant)
          ? { ...item, ...updatedPrices, quantity: item.quantity + 1 }
          : item;
      });
      setGuestCart(newGuestCart);
      return newGuestCart;
    }

    case "DECREASE_ITEM": {
      let updatedPrices;
      let newGuestCart = prevCart.map((item) => {
        updatedPrices = calcItemPrices(item.quantity - 1, product);
        return isSameCartItem(product, item, variant)
          ? { ...item, ...updatedPrices, quantity: item.quantity - 1 }
          : item;
      });

      setGuestCart(newGuestCart);
      return newGuestCart;
    }

    case "SET_CART": {
      let cart = action.payload.map((cartItem) =>
        getNormalizeServerItem(cartItem),
      );
      return [...cart];
    }

    default: {
      return prevCart;
    }
  }
};
