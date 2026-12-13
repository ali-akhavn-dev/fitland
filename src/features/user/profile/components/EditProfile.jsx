import ProfileHead from "@/components/common/User/ProfileHead";
import useEditProfile from "../hooks/useEditProfile";
import useReturn from "../hooks/useReturn";
import ProfileReturn from "@/components/common/User/ProfileReturn";
import FloatingInput from "@/components/ui/Input/FloatingInput";
import Button from "@/components/ui/Button/Button";
import GenderField from "./GenderField";

function EditProfile() {
  const { profile, pending, handleChange, handleSubmitForm, checkValidation } =
    useEditProfile();

  const { goBack, label } = useReturn();

  return (
    <div className="lg:col-start-2 col-span-full">
      <ProfileHead title="حساب کاربری" attached />

      <ProfileReturn label={label} onClick={goBack} />
      <form className="relative lg:flex gap-6 p-6 lg:border border-cbcbcb rounded-b-medium">
        <div className="lg:w-1/2 flex flex-col gap-8 mb-6">
          <FloatingInput
            className="max-[380px]:[&>input]:text-sm"
            name="fullName"
            value={profile.fullName}
            label="نام و نام خانوادگی"
            onChange={handleChange}
            onBlur={checkValidation}
          />
          <FloatingInput
            className="max-[380px]:[&>input]:text-sm"
            name="nationalCode"
            value={profile.nationalCode}
            label="کدملی"
            onChange={handleChange}
            onBlur={checkValidation}
          />
          <FloatingInput
            className="max-[380px]:[&>input]:text-sm"
            name="email"
            value={profile.email}
            label="ایمیل"
            onChange={handleChange}
            onBlur={checkValidation}
          />
        </div>

        <div className="lg:w-1/2 flex flex-col gap-8">
          <FloatingInput
            className="max-[380px]:[&>input]:text-sm"
            name="mobile"
            value={profile.mobile}
            label="شماره تماس"
            onChange={handleChange}
            onBlur={checkValidation}
          />

          <GenderField
            className="max-[380px]:[&>input]:text-sm"
            value={profile.gender}
            name="gender"
            onChange={handleChange}
          />

          <Button
            onClick={handleSubmitForm}
            text="ثبت"
            pending={pending}
            className="h-12 text-white font-IRANSansX-Regular"
          ></Button>
        </div>
      </form>
    </div>
  );
}

export default EditProfile;
