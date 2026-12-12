import { useMatches, useNavigate } from "react-router";

function useReturn() {
  const matches = useMatches();
  const navigate = useNavigate();
  const path = matches.find((match) => match.handle);

  const goBack = () => {
    navigate("/profile");
  };

  const label = path.handle.label;

  return {
    goBack,
    label,
  };
}

export default useReturn;
