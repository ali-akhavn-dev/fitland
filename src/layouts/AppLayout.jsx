import { Outlet, ScrollRestoration, useMatches } from "react-router";

import Topbar from "@/components/ui/Topbar";
import Footer from "@/components/common/Footer/Footer";
import Header from "@/components/common/Header/Header";
import { AuthProvider } from "@/context/Auth";
import { CartProvider } from "@/context/Cart";


function AppLayout() {
  const matches = useMatches();
  const hasTopbar = matches.some((match) => match.handle?.hasTopbar);

  return (
    <>
      <AuthProvider>
        <CartProvider>
          <ScrollRestoration />
          {hasTopbar && (
            <Topbar>
              <p>این پروژه در حال توسعه است. بعضی از بخش‌ها هنوز کامل نیستند:)</p>
            </Topbar>
          )}
          <div className="flex flex-col min-h-380 justify-between">
            <Header />

            <main>
              <Outlet />
            </main>

            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </>
  );
}

export default AppLayout;
