import { useContext } from "react";

import { Logout } from "iconsax-reactjs";

import { profileMenus } from "@/constants/profile";
import { AuthContext } from "@/context/Auth";
import ProfileLinkItem from "./ProfileLinkItem";
import ProfileAvatar from "./ProfileAvatar";

function ProfileSidebar() {
  const { user, logout, refreshUser } = useContext(AuthContext);

  return (
    <div className="rounded-medium overflow-hidden max-h-max pb-6 lg:shadow-[0_4px_25px_4px_rgba(0,0,0,0.06)]">
      <ProfileAvatar />

      {/* Menus */}
      <div className="lg:px-5 xl:px-8">
        <ul className="text-neutral-black">
          {profileMenus.map((menu, i) => (
            <ProfileLinkItem key={i} menu={menu} />
          ))}

          <li className="profile-link cursor-pointer border-transparent">
            <Logout />
            <span>خروج</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default ProfileSidebar;
