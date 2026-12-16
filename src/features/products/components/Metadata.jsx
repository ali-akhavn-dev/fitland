import { useLocation } from "react-router";

import Head from "@/components/common/Head";

function Metadata() {
  const location = useLocation();

  return (
    location.state && (
      <Head>
        <title>
          {location.state.slug.includes("brand")
            ? location.state.description
            : `خرید ${location.state.description}`}
        </title>
      </Head>
    )
  );
}

export default Metadata;
