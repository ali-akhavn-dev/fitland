import api from "@/services/api";

export const getMyComments = async (limit) => {
  const { data } = await api.get(`/comments/mine?limit=${limit}`);
  return data;
};
