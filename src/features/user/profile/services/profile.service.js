import api from "@/services/api";

const editProfile = (body) => {
  const res = api.patch("/users/profile", body);
  return res;
};

export { editProfile };
