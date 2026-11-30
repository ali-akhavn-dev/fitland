import api from "@/services/api";

const submitComment = async (body) => {
  const { data } = await api.post("/comments", body);
  return data;
};

const getAllComments = async (productId, cursor, limit, signal) => {
  const query = new URLSearchParams();

  if (cursor) {
    query.set("cursor", cursor);
  }
  query.set("productId", productId);
  query.set("limit", limit);

  const { data } = await api.get(`comments?${query.toString()}`, { signal });
  return data;
};

export { submitComment, getAllComments };
