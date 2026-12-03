import { useLocation } from "react-router";

import { EmptyWallet, LocationAdd, ShoppingCart } from "iconsax-reactjs";

function StepProgressbar({ className }) {
  const location = useLocation();

  const isCartPage = location.pathname.includes("/cart");
  const isShippingPage = location.pathname.includes("/shipping");
  const isPaymentPage = location.pathname.includes("/payment");

  return (
    <div className={`wrapper flex-between gap-2.5 ${className}`}>
      <div
        className={`cart-step ${isCartPage || isShippingPage || isPaymentPage ? "cart-step--active" : ""}`}
      >
        <ShoppingCart />
        <span className="text-sm lg:text-xs">سبد خرید</span>
      </div>
      <div className="cart-step-line"></div>

      <div
        className={`cart-step ${isShippingPage || isPaymentPage ? "cart-step--active" : ""}`}
      >
        <LocationAdd />
        <span className="text-sm lg:text-xs">ثبت نشانی</span>
      </div>
      <div className="cart-step-line"></div>

      <div className={`cart-step ${isPaymentPage ? "cart-step--active" : ""}`}>
        <EmptyWallet />
        <span className="text-sm lg:text-xs">پرداخت</span>
      </div>
    </div>
  );
}

export default StepProgressbar;
