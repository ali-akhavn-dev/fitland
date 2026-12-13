export const createProfileBody = (profile, user) => {
  let body = {};

  const hasNameChanged = profile.fullName.trim() !== user.fullName;
  const hasMobileChanged = profile.mobile.trim() !== user.mobile;
  const hasEmailChanged = profile.email.trim() !== user.email;
  const hasGenderChanged = profile.gender.trim() !== user.gender;

  const hasNationalCodeChanged =
    profile.nationalCode.trim() !== user.nationalCode;

  if (hasNameChanged && profile.fullName) {
    body = { ...body, fullName: profile.fullName };
  }

  if (hasMobileChanged && profile.mobile) {
    body = { ...body, mobile: profile.mobile };
  }

  if (hasNationalCodeChanged && profile.nationalCode) {
    body = { ...body, nationalCode: profile.nationalCode };
  }

  if (hasEmailChanged && profile.email) {
    body = { ...body, email: profile.email };
  }

  if (hasGenderChanged && profile.gender) {
    body = { ...body, gender: profile.gender };
  }

  return body;
};
