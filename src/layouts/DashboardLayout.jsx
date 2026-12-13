import { Outlet, ScrollRestoration, useLoaderData } from "react-router";

import useMediaQuery from "@/hooks/useMediaQuery";
import Header from "@/components/common/Header/Header";
import { AuthProvider } from "@/context/Auth";
import { CartProvider } from "@/context/Cart";
import ProfileSidebar from "@/features/user/profile/components/ProfileSidebar";

function DashboardLayout() {
  const user = useLoaderData();

  const isDesktopSize = useMediaQuery("(min-width: 1024px)");

  return (
    <AuthProvider>
      <CartProvider>
        <ScrollRestoration />
        <div>
          {/* {isDesktopSize && <Header />} */}
          {<Header hasSearchBox={isDesktopSize ? true : false} />}

          <main>
            <div className="container">
              {isDesktopSize ? (
                <div className="grid grid-cols-4 gap-6 mt-8 mb-35">
                  <ProfileSidebar />
                  <Outlet context={user} />
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6">
                  <Outlet context={user} />
                </div>
              )}
            </div>
          </main>
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default DashboardLayout;
