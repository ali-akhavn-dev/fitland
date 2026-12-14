import api from "@/services/api";

const addToWishlist = async (productId) => {
  const { data } = await api.put(`/favorites/${productId}`);
  return data;
};

const deleteFromWishlist = async (productId) => {
  const { data } = await api.delete(`/favorites/${productId}`);
  return data;
};

const getWishlist = async (cursor, limit, signal) => {
  const query = new URLSearchParams();

  if (cursor) {
    query.set("cursor", cursor);
  }
  query.set("limit", limit);

  const { data } = await api.get(`/favorites?${query.toString()}`, { signal });
  return data;
};

export { getWishlist, addToWishlist, deleteFromWishlist };
