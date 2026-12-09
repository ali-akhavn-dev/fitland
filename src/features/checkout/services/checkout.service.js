import api from "@/services/api";

const getUserAddresses = async (signal) => {
  const { data } = await api.get("/addresses", { signal: signal });
  return data;
};

const addNewAddress = async (body) => {
  const { data } = await api.post("/addresses", body);
  return data;
};

const updateDefaultAddress = async (id) => {
  const { data } = await api.patch(`/addresses/${id}/default`);
  return data;
};

const deleteUserAddress = async (addressId) => {
  const { data } = await api.delete(`/addresses/${addressId}`);
  return data;
};

export {
  getUserAddresses,
  addNewAddress,
  updateDefaultAddress,
  deleteUserAddress,
};
