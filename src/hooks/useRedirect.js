import { useNavigate, useSearchParams } from "react-router";

import { isSafeRedirect } from "@/utils/url";

function useRedirect() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const redirectTo = searchParams.get("redirect");

  const navigateSafeToAuth = (path, isReplace = false) => {
    navigate(
      isSafeRedirect(redirectTo)
        ? `${path}?redirect=${encodeURIComponent(redirectTo)}`
        : path,
      { replace: isReplace },
    );
  };

  const navigateSafeBack = (isReplace = false) => {
    navigate(isSafeRedirect(redirectTo) ? redirectTo : "/", {
      replace: isReplace,
    });
  };

  const getRedirectHref = (path) => {
    return isSafeRedirect(redirectTo)
      ? `${path}?redirect=${encodeURIComponent(redirectTo)}`
      : path;
  };

  return { navigateSafeToAuth, navigateSafeBack, getRedirectHref };
}

export default useRedirect;
