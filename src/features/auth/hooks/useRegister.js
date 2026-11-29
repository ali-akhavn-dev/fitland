import { useEffect, useState } from "react";
import {
  useLocation,
  useNavigate,
  useOutletContext,
  useSearchParams,
} from "react-router";

import { toast } from "sonner";

import * as authService from "../services/auth.service";
import { replaceClass, validateSchema } from "@/utils/helper";
import { getValidationIssues } from "../utils";
import { registerSchema } from "../validator/schema";
import { OTP_LENGTH } from "@/constants/auth";
import { isSafeRedirect } from "@/utils/url";

function useRegister() {
  const [register, setRegister] = useState({
    fullName: "",
    mobile: "",
    email: "",
    acceptTerms: false,
  });

  const { identifierType, identifier, setOtp, resetCountdown, isSentOtp } =
    useOutletContext();

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get("redirect");

  useEffect(() => {
    const isRegisterPath = location.pathname.includes("register");
    if (isRegisterPath && !isSentOtp) {
      navigate(
        isSafeRedirect(redirectTo)
          ? `/auth?redirect=${encodeURIComponent(redirectTo)}`
          : "/auth",
        { replace: true },
      );
    }
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    const isRegistrationValid = validateSchema(registerSchema, register, true);

    if (!isRegistrationValid) return;
    if (identifierType === "mobile" && register.mobile !== identifier) {
      toast.error(
        "شماره موبایل با شماره‌ای که کد تأیید برای آن ارسال شده مطابقت ندارد",
      );
      return;
    }

    try {
      const res = await authService.register(register);

      toast.success(res.message);
      navigate(isSafeRedirect(redirectTo) ? redirectTo : "/");
    } catch (err) {
      toast.error(err.data.message);
    }
  };

  const handleBlur = (input) => {
    const zodIssues = getValidationIssues(registerSchema, register);
    const hasError = zodIssues.includes(input.name);

    if (input.value && hasError) {
      replaceClass(input, "input-success", "input-error");
    } else if (input.value && !hasError) {
      replaceClass(input, "input-error", "input-success");
    } else {
      input.classList.remove("input-error", "input-success");
    }
  };

  const changeRegister = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    if (name === "acceptTerms") {
      setRegister((prev) => ({ ...prev, acceptTerms: !prev.acceptTerms }));
    } else {
      setRegister((prev) => ({ ...prev, [name]: value }));
    }
  };

  const resetRegister = () => {
    setOtp(Array(OTP_LENGTH).fill(""));
    resetCountdown();
  };

  return {
    register,
    handleRegister,
    changeRegister,
    handleBlur,
    resetRegister,
  };
}

export default useRegister;
