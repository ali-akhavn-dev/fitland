import axios from "axios";

import api from "@/services/api";
import { MAP_BASE_URL } from "@/constants/map";

const getAllProvince = async (signal) => {
  const { data } = await api.get("/locations/provinces", { signal });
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

const getReverseGeocode = async (lat, lng) => {
  const params = new URLSearchParams({
    key: import.meta.env.VITE_MAP_API_KEY,
    location: `${lng},${lat}`,
    local_address: true,
    approx_address: true,
    subdivision: true,
  });

  const query = params.toString();

  const { data } = await axios.get(`${MAP_BASE_URL}/reverse?${query}`);
  return data;
};

export {
  getUserAddresses,
  addNewAddress,
  updateDefaultAddress,
  deleteUserAddress,
  getAllProvince,
  getReverseGeocode,
  getCities,
};
