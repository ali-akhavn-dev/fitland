import { useContext, useState } from "react";

import { useOutletContext } from "react-router";

import { toast } from "sonner";

import { AuthContext } from "@/context/Auth";
import { validateSchema } from "@/utils/helper";
import { editProfile } from "../services/profile.service";
import { createProfileBody } from "../utils";
import { profileSchema } from "../validation/schema";

function useEditProfile() {
  const user = useOutletContext();
  const { refreshUser } = useContext(AuthContext);

  const [profile, setProfile] = useState({
    fullName: user.fullName,
    mobile: user.mobile,
    email: user?.email ?? "",
    nationalCode: user?.nationalCode ?? "",
    gender: user?.gender ?? "",
  });
  const [pending, setPending] = useState(null);


  const handleChange = (value, name) => {
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const checkValidation = (setError) => {
    setError("");

    const isProflieValid = validateSchema(profileSchema, profile);
    const validationOutput = profileSchema.safeParse(profile);
    if (!isProflieValid) {
      setError(validationOutput.error.issues.at(0).message);
    }
  };

  const handleSubmitForm = async () => {
    const body = createProfileBody(profile, user);

    const isProflieValid = validateSchema(profileSchema, body, true);
    if (!isProflieValid) return;

    setPending(true);
    try {
      const { data } = await editProfile(body);
      refreshUser();
      toast.success(data.message);
    } catch (error) {
      toast.error(error.data.message || "خطا در ویرایش پروفایل");
    } finally {
      setPending(false);
    }
  };

  return { profile, pending, handleChange, handleSubmitForm, checkValidation };
}

export default useEditProfile;
