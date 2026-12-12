import { useLoaderData } from "react-router";

function DashboardLayout() {
  const user = useLoaderData();
  console.log(user);

  return <div>DashboardLayout</div>;
}

export default DashboardLayout;
