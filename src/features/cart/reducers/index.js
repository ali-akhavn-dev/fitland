import {
  calcItemPrices,
  calcTotalPrice,
  createCartItem,
  getNormalizeServerItem,
  isSameCartItem,
  setGuestCart,
} from "../utils";

export const cartReducer = (prevCart, action) => {
  const product = action.payload?.product;
  const variant = action.payload?.variant;

  switch (action.type) {
    case "ADD_ITEM": {
      const newGuestItems = [
        ...prevCart.items,
        createCartItem(product, variant),
      ];

      const newGuestCart = {
        ...prevCart,
        items: newGuestItems,
        itemsCount: prevCart.itemsCount + 1,
        totalPrice: calcTotalPrice(newGuestItems),
      };
      setGuestCart(newGuestCart);
      return newGuestCart;
    }

    case "REMOVE_ITEM": {
      const newGuestItems = prevCart.items.filter(
        (item) => !isSameCartItem(product, item, variant),
      );

      const itemsCount = newGuestItems.reduce((acc, cur) => {
        return acc + cur.quantity;
      }, 0);

      const newGuestCart = {
        ...prevCart,
        items: newGuestItems,
        itemsCount,
        totalPrice: calcTotalPrice(newGuestItems),
      };
      setGuestCart(newGuestCart);
      return newGuestCart;
    }

    case "INCREASE_ITEM": {
      let updatedPrices;
      const newGuestItems = prevCart.items.map((item) => {
        updatedPrices = calcItemPrices(item.quantity + 1, product);
        return isSameCartItem(product, item, variant)
          ? { ...item, ...updatedPrices, quantity: item.quantity + 1 }
          : item;
      });
      const newGuestCart = {
        ...prevCart,
        items: newGuestItems,
        itemsCount: prevCart.itemsCount + 1,
        totalPrice: calcTotalPrice(newGuestItems),
      };
      setGuestCart(newGuestCart);
      return newGuestCart;
    }

    case "DECREASE_ITEM": {
      let updatedPrices;
      const newGuestItems = prevCart.items.map((item) => {
        updatedPrices = calcItemPrices(item.quantity - 1, product);
        return isSameCartItem(product, item, variant)
          ? { ...item, ...updatedPrices, quantity: item.quantity - 1 }
          : item;
      });
      const newGuestCart = {
        ...prevCart,
        items: newGuestItems,
        itemsCount: prevCart.itemsCount - 1,
        totalPrice: calcTotalPrice(newGuestItems),
      };
      setGuestCart(newGuestCart);
      return newGuestCart;
    }

    case "SET_CART": {
      let newItems = action.payload.items.map((cartItem) =>
        getNormalizeServerItem(cartItem),
      );
      const itemsCount = newItems.reduce((acc, cur) => {
        return acc + cur.quantity;
      }, 0);

      return {
        items: newItems,
        itemsCount,
        totalPrice: calcTotalPrice(newItems),
        loadingItems: prevCart?.loadingItems ?? [],
      };
    }


    case "UPDATE_ITEM_START": {
      const itemId = action.payload;
      return { ...prevCart, loadingItems: [...prevCart.loadingItems, itemId] };
    }

    case "UPDATE_ITEM_SUCCESS": {
      let newItems = action.payload.items.map((cartItem) =>
        getNormalizeServerItem(cartItem),
      );
      const itemsCount = newItems.reduce((acc, cur) => {
        return acc + cur.quantity;
      }, 0);

      return {
        items: newItems,
        itemsCount,
        totalPrice: calcTotalPrice(newItems),
        loadingItems: prevCart.loadingItems.filter(
          (id) => id !== action.payload.itemId,
        ),
      };
    }

    case "UPDATE_ITEM_ERROR": {
      return {
        ...prevCart,
        loadingItems: prevCart.loadingItems.filter(
          (id) => id !== action.payload,
        ),
      };
    }

    default: {
      return prevCart;
    }
  }
};
