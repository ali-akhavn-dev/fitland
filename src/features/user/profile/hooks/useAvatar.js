import { AuthContext } from "@/context/Auth";
import { useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { editAvatar, removeAvatar } from "../services/profile.service";

function useAvatar() {
  const [previewURL, setPreviewURL] = useState("");
  const [file, setFile] = useState("");
  const { user, refreshUser } = useContext(AuthContext);

  const handleShowPreview = (e) => {
    const selectedImages = Array.from(e.target.files);
    setFile(selectedImages[0]);
  };

  const resetAvatar = () => {
    setPreviewURL("");
    setFile("");
  };

  const handleEditAvatar = async (closeModal) => {
    if (!file) {
      return toast.error("لطفا ابتدا یک تصویر انتخاب کنید");
    }

    const formData = new FormData();
    formData.append("avatar", file);

    try {
      const { data } = await editAvatar(formData);
      refreshUser();
      closeModal();
      toast.success(data.message || "تصویر پروفایل با موفقیت تغییر کرد.");
    } catch (error) {
      toast.error(error.data.message || "خطا در تغییر آواتار");
    }
  };

  const handleRemoveAvatar = async () => {
    if (!user.avatar) {
      resetAvatar();
      !previewURL && toast.warning("هنوز تصویری انتخاب نشده است");
      return;
    }

    try {
      await removeAvatar();
      refreshUser();
      resetAvatar();
      toast.success("تصویر پروفایل با موفقیت حذف شد.");
    } catch (error) {
      toast.error(error.data.message);
    }
  };

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);

    setPreviewURL(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  return {
    user,
    handleShowPreview,
    handleEditAvatar,
    handleRemoveAvatar,
    previewURL,
    resetAvatar,
  };
}

export default useAvatar;
