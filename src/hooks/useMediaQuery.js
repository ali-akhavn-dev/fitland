import { useEffect, useState } from "react";

function useMediaQuery(query) {
  const [isMatch, setIsMatch] = useState(() => {
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);

    const handleChangeSize = (event) => {
      setIsMatch(event.matches);
    };

    mediaQuery.addEventListener("change", handleChangeSize);

    return () => {
      mediaQuery.removeEventListener("change", handleChangeSize);
    };
  }, [query]);

  return isMatch;
}

export default useMediaQuery;
