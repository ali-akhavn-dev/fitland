import { Link } from "react-router";

import { Edit2 } from "iconsax-reactjs";

import ProfileInfo from "@/components/common/User/ProfileInfo";

function ProfileListInfo({ user }) {
  return (
    <div className="relative lg:flex p-6 lg:py-9 lg:px-8 frame">
      <div className="lg:w-1/2 flex flex-col gap-6 lg:gap-7.5 mb-6">
        <ProfileInfo title="نام و نام خانوادگی" text={user?.fullName} />
        <ProfileInfo title="کد ملی" text={user?.nationalCode ?? "نامشخص"} />
        <ProfileInfo title="ایمیل" text={user?.email ?? "نامشخص"} />
      </div>

      <div className="lg:w-1/2 flex flex-col gap-6 lg:gap-7">
        <ProfileInfo title="شماره تماس" text={user?.mobile ?? "نامشخص"} />
        <ProfileInfo
          title="جنسیت"
          text={
            user?.gender ? (user?.gender === "FEMALE" ? "زن" : "مرد") : "نامشخص"
          }
        />
      </div>

      <Link to="/profile/account-info" className="absolute left-8 top-9">
        <Edit2 className="text-primary" />
      </Link>
    </div>
  );
}

export default ProfileListInfo;
