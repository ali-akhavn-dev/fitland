import { useLocation } from "react-router";

import Head from "@/components/common/Head";

function DetailsMetadata() {
  const location = useLocation();

  return (
    location.state && (
      <Head>
        <title>{`قیمت و خرید ${location.state}`}</title>
      </Head>
    )
  );
}

export default DetailsMetadata;
