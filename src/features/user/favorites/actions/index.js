import {
  addToWishlist,
  deleteFromWishlist,
} from "../services/favorites.service";

export const toggleLikeAction = async (prevState, action) => {
  const productId = action.payload;

  switch (action.type) {
    case "ADD": {
      try {
        const { data } = await addToWishlist(productId);
        
        return data.favorited;
      } catch (error) {
        return prevState;
      }
    }

    case "DELETE": {
      try {
        const { data } = await deleteFromWishlist(productId);
        
        return data.favorited;
      } catch (error) {
        return prevState;
      }
    }

    case "LOAD": {
      return action.payload;
    }

    default: {
      return prevState;
    }
  }
};
