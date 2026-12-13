import { Add } from "iconsax-reactjs";

import { BASE_URL_IMAGE } from "@/constants";
import AvatarImg from "@/assets/images/product/avatar.jpg";
import { useState } from "react";
import AvatarModal from "./AvatarModal";

function ProfileAvatar({ user }) {
  const [isOpenModal, setIsOpenModal] = useState(false);

  const closeModal = () => setIsOpenModal(false);
  const openModal = () => setIsOpenModal(true);

  return (
    <>
      <div className="lg:h-62 flex-ic lg:justify-center lg:flex-col gap-2.5 lg:gap-2 py-6 lg:py-0 border-b-2 lg:border-none border-cbcbcb lg:bg-linear-to-b from-[#FEEEE8] to-[#fff]">
        {/* Circle */}
        <div
          onClick={openModal}
          className="size-11 lg:size-25 relative rounded-full cursor-pointer"
        >
          <img
            className="size-full object-cover rounded-full"
            src={user?.avatar ? `${BASE_URL_IMAGE}${user.avatar}` : AvatarImg}
            alt=""
          />

          <button className="hidden lg:flex-center size-8 absolute bottom-0 btn bg-white rounded-full">
            <Add />
          </button>
        </div>

        {/* Email & Name */}
        <div className="space-y-2 text-xs lg:text-center text-secondary-900 select-none">
          <p>{user?.fullName}</p>
          <span>{user?.email}</span>
        </div>
      </div>

      {isOpenModal && <AvatarModal isOpen={isOpenModal} onClose={closeModal} />}
    </>
  );
}

export default ProfileAvatar;
