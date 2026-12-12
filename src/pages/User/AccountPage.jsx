import { useContext } from "react";

import { AuthContext } from "@/context/Auth";
import ProfileHead from "@/components/common/User/ProfileHead";
import ProfileListInfo from "@/features/user/profile/components/ProfileListInfo";
import useReturn from "@/features/user/profile/hooks/useReturn";
import ProfileReturn from "@/components/common/User/ProfileReturn";

function AccountPage() {
  const { user, isLoading } = useContext(AuthContext);

  const { goBack, label } = useReturn();

  return (
    <div className="lg:col-start-2 col-span-full">
      <ProfileReturn label={label} onClick={goBack} />

      <ProfileHead title={label} />
      <ProfileListInfo user={user} />
    </div>
  );
}

export default AccountPage