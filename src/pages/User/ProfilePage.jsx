import { useContext } from "react";

import { AuthContext } from "@/context/Auth";
import useMediaQuery from "@/hooks/useMediaQuery";
import ProfileSidebar from "@/features/user/profile/components/ProfileSidebar";
import ProfileHead from "@/components/common/User/ProfileHead";
import ProfileListInfo from "@/features/user/profile/components/ProfileListInfo";

function ProfilePage() {
  const { user } = useContext(AuthContext);
  const isDesktopSize = useMediaQuery("(min-width: 1024px)");

  if (isDesktopSize) {
    return (
      <div className="col-start-2 col-span-full">
        <ProfileHead title="حساب کاربری" />
        <ProfileListInfo user={user} />
      </div>
    );
  }

  return <ProfileSidebar />;
}

export default ProfilePage;
