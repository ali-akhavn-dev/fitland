import api from "@/services/api";

export const getMyComments = async (cursor, limit, signal) => {
  const query = new URLSearchParams();

  if (cursor) {
    query.set("cursor", cursor);
  }
  query.set("limit", limit);

  const { data } = await api.get(`/comments/mine?${query.toString()}`, {
    signal,
  });
  return data;
};
