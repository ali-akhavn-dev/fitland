import api from "@/services/api";

const getServerCart = async () => {
  const { data } = await api.get("/cart");
  return data;
};

const addToServerCart = async (body) => {
  const { data } = await api.post("/cart/add", body);
  return data;
};

const removeServerCartItem = async (body) => {
  const { data } = await api.delete("/cart/item", { data: body });
  return data;
};

const updateServerCartItem = async (body) => {
  const { data } = await api.patch("/cart/item", body);
  return data;
};

export {
  getServerCart,
  addToServerCart,
  removeServerCartItem,
  updateServerCartItem,
};