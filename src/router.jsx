import { createBrowserRouter, redirect } from "react-router";

import AppLayout from "./layouts/AppLayout";
import AuthLayout from "./layouts/AuthLayout";
import HomePage from "./pages/Home/HomePage";
import NotFound from "./pages/NotFound/NotFound";
import LoginForm from "./features/auth/components/LoginForm";
import RegisterForm from "./features/auth/components/RegisterForm";
import ProductsPage from "./pages/Public/Products/ProductsPage";
import ProductDetailsPage from "./pages/Public/Products/ProductDetailsPage";
import CartPage from "./pages/Public/Cart/CartPage";
import CheckoutPage from "./pages/Public/Checkout/CheckoutPage";
import ProtectedRoute from "./layouts/ProtectedRoute";
import { getMe } from "./features/auth/services/auth.service";
import DashboardLayout from "./layouts/DashboardLayout";
import ProfilePage from "./pages/User/ProfilePage";
import AccountPage from "./pages/User/AccountPage";
import EditProfile from "./features/user/profile/components/EditProfile";
import FavoritesPage from "./pages/User/FavoritesPage";
import AddressPage from "./pages/User/AddressPage";
import CommentsPage from "./pages/User/CommentsPage";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <AppLayout />,
      children: [
        { index: true, handle: { hasTopbar: true }, element: <HomePage /> },
        { path: "products", element: <ProductsPage /> },
        {
          path: "category/:categorySlug/:subCategorySlug?/:leafSlug?",
          element: <ProductsPage />,
        },
        { path: "product/:productSlug", element: <ProductDetailsPage /> },
        { path: "cart", element: <CartPage /> },
        {
          path: "checkout/shipping",
          element: (
            <ProtectedRoute>
              <CheckoutPage />
            </ProtectedRoute>
          ),
        },
        { path: "*", element: <NotFound /> },
      ],
    },
    {
      path: "auth",
      element: <AuthLayout />,
      children: [
        { index: true, element: <LoginForm /> },
        { path: "login", element: <LoginForm />, handle: { stage: "otp" } },
        {
          path: "register",
          element: <RegisterForm />,
          handle: { stage: "register" },
        },
      ],
    },
    {
      path: "profile",
      element: <DashboardLayout />,
      loader: async () => {
        try {
          const { data } = await getMe();
          return data.user;
        } catch (error) {
          return redirect("/auth");
        }
      },
      children: [
        {
          index: true,
          element: <ProfilePage />,
          handle: { label: "حساب کاربری" },
        },
        {
          path: "account",
          element: <AccountPage />,
          handle: { label: "حساب کاربری" },
        },
        {
          path: "account-info",
          element: <EditProfile />,
          handle: { label: "حساب کاربری" },
        },
        {
          path: "favorites",
          element: <FavoritesPage />,
          handle: { label: "علاقه مندی" },
        },
        {
          path: "addresses",
          element: <AddressPage />,
          handle: { label: "آدرس ها" },
        },
        {
          path: "comments",
          element: <CommentsPage />,
          handle: { label: "دیدگاه‌ها و نظرات" },
        },
      ],
    },
  ],
  { basename: "/fitland" },
);

export default router;
