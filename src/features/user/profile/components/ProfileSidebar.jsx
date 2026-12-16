import { useContext, useState } from "react";

import { useNavigate } from "react-router";

import { Logout } from "iconsax-reactjs";

import { profileMenus } from "@/constants/profile";
import { AuthContext } from "@/context/Auth";
import ProfileLinkItem from "./ProfileLinkItem";
import ProfileAvatar from "./ProfileAvatar";
import LogoutModal from "./LogoutModal";

function ProfileSidebar() {
  const [isOpenModal, setIsOpenModal] = useState(false);
  const { user, logout, refreshUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    closeModal();
    refreshUser();
    navigate("/auth");
  };

  const closeModal = () => setIsOpenModal(false);
  const openModal = () => setIsOpenModal(true);

  return (
    <div className="sticky top-5 z-10 overflow-hidden max-h-max rounded-medium  pb-6 lg:shadow-[0_4px_25px_4px_rgba(0,0,0,0.06)]">
      <ProfileAvatar user={user} />

      {/* Menus */}
      <div className="lg:px-5 xl:px-8">
        <ul className="text-neutral-black">
          {profileMenus.map((menu, i) => (
            <ProfileLinkItem key={i} menu={menu} />
          ))}

          <li
            onClick={openModal}
            className="profile-link cursor-pointer border-transparent"
          >
            <Logout />
            <span>خروج</span>
          </li>
        </ul>
      </div>

      {isOpenModal && (
        <LogoutModal
          isOpen={isOpenModal}
          onClose={closeModal}
          onCancel={closeModal}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default ProfileSidebar;
