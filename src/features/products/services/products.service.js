import api from "@/services/api";

const getAllProducts = async (query, signal) => {
  const { data } = await api.get(`/products?${query}`, { signal });
  return data;
};

const getRelatedProducts = async (slug, signal) => {
  const { data } = await api.get(`/products/${slug}/related`, { signal });
  return data;
};

const getProduct = async (slug) => {
  const { data } = await api.get(`/products/${slug}`);

  return data;
};

export { getAllProducts, getRelatedProducts, getProduct };
