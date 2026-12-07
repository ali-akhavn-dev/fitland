import { useContext } from "react";

import { useLocation, useNavigate } from "react-router";

import { ArrowLeft, TickCircle } from "iconsax-reactjs";

import Button from "@/components/ui/Button/Button";
import { AuthContext } from "@/context/Auth";
import { formatPrice } from "@/utils/helper";
import StepProgressbar from "./StepProgressbar";

function CartSidebar({ totalPrice, discounts }) {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();


  const navigateToCheckout = () => {
    if (user) {
      navigate("/checkout/shipping");
    } else {
      navigate(`/auth?redirect=${encodeURIComponent(location.pathname)}`)
    }
  };

  return (
    <aside className="lg:sticky lg:top-8 lg:w-[320px] xl:w-[392px] select-none">
      <StepProgressbar className="hidden lg:flex" />

      <div className="lg:border border-d9d9d9 rounded-small space-y-5 lg:mt-6">
        <div className="font-IRANSansX-Medium text-404040 pb-6 lg:p-6 border-b border-adadad">
          <span className="">کدتخفیف</span>

          <div className="flex-between gap-3 mt-2.5">
            <input
              type="text"
              className="max-w-[380px] h-10 text-sm grow border border-[#D6D6D6] rounded-small px-4"
            />
            <button className="btn gap-2 text-secondary-400 w-[147px] lg:w-[86px] h-10 border border-secondary-400 rounded-small">
              <TickCircle className="lg:max-xl:hidden" />
              <span>ثبت</span>
            </button>
          </div>
        </div>

        <div className="space-y-4 lg:p-6 pt-0">
          {/* Middle */}
          <div className="text-404040 space-y-4 pb-2 border-b border-cbcbcb">
            <div className="flex-between">
              <span className="text-sm">قیمت کالا ها</span>
              <span>{formatPrice(totalPrice)} تومان</span>
            </div>

            <div className="flex-between text-primary">
              <span className="text-sm">سود شما از خرید</span>
              <span>{formatPrice(discounts)} تومان</span>
            </div>
          </div>

          {/* End */}
          <div className="space-y-4">
            <div className="flex-between text-404040">
              <span className="">مبلغ قابل پرداخت</span>
              <span>{formatPrice(totalPrice - discounts)} تومان</span>
            </div>
            <Button
              onClick={navigateToCheckout}
              text="تکمیل فرایند خرید"
              className="text-white h-12"
            >
              <ArrowLeft className="hidden lg:block" />
              <TickCircle className="lg:hidden" />
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default CartSidebar;
