import { useEffect, useRef } from "react";

import { Camera, DocumentUpload, Trash } from "iconsax-reactjs";

import Button from "@/components/ui/Button/Button";
import Modal from "@/components/ui/Modal";
import useAvatar from "../hooks/useAvatar";
import { BASE_URL_IMAGE } from "@/constants";
import defaultImg from "@/assets/images/product/avatar.jpg";

function AvatarModal({ isOpen, onClose }) {
  const {
    user,
    previewURL,
    handleEditAvatar,
    handleShowPreview,
    handleRemoveAvatar,
    resetAvatar,
  } = useAvatar();

  const inputRef = useRef(null);

  useEffect(() => {
    document.body.classList.add("overflow-y-hidden");

    return () => {
      document.body.classList.remove("overflow-y-hidden");
    };
  }, []);

  const handleCancel = () => {
    resetAvatar();
    onClose();
  };

  const avatarSrc =
    previewURL ||
    (user?.avatar && `${BASE_URL_IMAGE}${user?.avatar}`) ||
    defaultImg;

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleCancel}
      title="انتخاب تصویر پروفایل"
      iconSize={24}
      modalClassName="max-w-full lg:max-w-[680px] p-6 [&_.body]:space-y-4 [&>.header]:text-sm lg:[&>.header]:text-[20px] [&>.header>p]:font-IRANSansX-Regular [&>.header]:text-neutral-black [&>.body]:text-[#434343]"
    >
      {/* Preview */}
      <div className="border-b border-cbcbcb pb-2">
        <p>تصویر دلخواه خود را انتخاب کنید</p>

        <div className="flex flex-col items-center gap-5 mx-auto">
          <div className="relative size-40 shadow-[0_2px_15px_4px_rgba(0,0,0,0.1)] rounded-full">
            <img
              className="size-full object-cover rounded-full"
              src={avatarSrc}
              alt="avatar"
            />
            <div className="flex-center size-8 rounded-full bg-primary absolute bottom-2 right-1">
              <Camera className="text-white" size={18} />
            </div>
          </div>

          <div>
            <input
              ref={inputRef}
              type="file"
              hidden
              accept="image/*"
              onChange={handleShowPreview}
            />
            <Button
              onClick={() => inputRef.current?.click()}
              text="انتخاب تصویر"
              className="w-45! h-12 bg-white text-sm border border-cbcbcb text-secondary-900 mb-3"
            >
              <DocumentUpload size={20} />
            </Button>
            <span className="block text-center text-xs">
              حداکثر 2 مگابایت، PNG, JPG یا WebP
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex-between">
        <Button
          onClick={handleRemoveAvatar}
          text="حذف تصویر"
          className="max-w-30 bg-white text-primary"
        >
          <Trash />
        </Button>

        <div className="flex-ic gap-3">
          <Button
            onClick={handleCancel}
            text="انصراف"
            className="w-30! h-10 text-white"
          ></Button>
          <Button
            onClick={() => handleEditAvatar(onClose)}
            text="ذخیره تغییرات"
            className="h-10 text-white"
          ></Button>
        </div>
      </div>
    </Modal>
  );
}

export default AvatarModal;
