import useMediaQuery from "@/hooks/useMediaQuery";
import { useLoaderData } from "react-router";

function DashboardLayout() {
  const user = useLoaderData();

  const isDesktopSize = useMediaQuery("(min-width: 1024px)");


  return <div>DashboardLayout</div>;
}

export default DashboardLayout;
