import api from "@/services/api";

const getAllProvince = async (controller) => {
  const { data } = await api.get("/locations/provinces", {
    signal: controller.signal,
  });
  return data;
};

const getCities = async (provinceId, signal) => {
  const params = new URLSearchParams();

  if (provinceId) {
    params.set("provinceId", provinceId);
  }
  const query = params.toString();

  const { data } = await api.get(`/locations/cities?${query}`, { signal });
  return data;
};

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
  getAllProvince,
  getCities,
};
