import api from "@/services/api";

const editProfile = async (body) => {
  const res = await api.patch("/users/profile", body);
  return res;
};

const editAvatar = async (formData) => {
  const res = await api.put("/users/profile/avatar", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res;
};

const removeAvatar = async () => {
  const { data } = await api.delete("/users/profile/avatar");
  return data;
};

export { editProfile, editAvatar, removeAvatar };
