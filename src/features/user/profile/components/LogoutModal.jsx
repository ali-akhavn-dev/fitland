import Button from "@/components/ui/Button/Button";
import Modal from "@/components/ui/Modal";
import { useEffect } from "react";

function LogoutModal({ isOpen, onClose, onCancel, onLogout }) {
  useEffect(() => {
    document.body.classList.add("overflow-y-hidden");

    return () => {
      document.body.classList.remove("overflow-y-hidden");
    };
  }, []);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="می خواهید از حساب کاربری خود خارج شوید؟"
      iconSize={24}
      modalClassName="max-w-full lg:max-w-[685px] p-6 [&>.header]:text-sm lg:[&>.header]:text-[20px] [&>.header>p]:font-IRANSansX-Regular [&>.header]:text-neutral-black [&>.body]:text-[#434343]"
    >
      <div className="flex flex-col gap-11">
        <p className="text-xs lg:text-base">
          با خروج از حساب کاربری، به اطلاعات و سبد خرید فعلیتان دسترسی نخواهید
          داشت و برای دسترسی دوباره میتوانید دوباره وارد حسابتان شوید.
        </p>
        <div className="flex-ic gap-4 self-end w-full lg:w-auto lg:*:w-32 *:h-11 *:rounded-[10px] *:font-IRANSansX-Regular">
          <Button
            onClick={onCancel}
            className="bg-white text-secondary border border-secondary"
            text="انصراف"
          ></Button>
          <Button
            onClick={onLogout}
            className="bg-secondary text-white"
            text="خروج از حساب"
          ></Button>
        </div>
      </div>
    </Modal>
  );
}

export default LogoutModal;
