import { useContext } from "react";

import { ArrowLeft, TickCircle } from "iconsax-reactjs";

import { CartContext } from "@/context/Cart";
import StepProgressbar from "@/features/cart/components/StepProgressbar";
import { formatPrice } from "@/utils/helper";
import Button from "@/components/ui/Button/Button";

function CheckoutSidebar({ addresses = [] }) {
  const { cart, discounts } = useContext(CartContext);

  return (
    <aside className="lg:sticky lg:top-8 lg:w-[320px] xl:w-[392px] select-none">
      <StepProgressbar className="hidden lg:flex" />

      <div
        className={`lg:border border-d9d9d9 lg:p-6 rounded-small lg:mt-6 space-y-6 ${addresses.length === 0 ? "space-y-10" : ""}`}
      >
        {addresses.length > 0 ? (
          <div className="space-y-4">
            {/* Middle */}
            <div className="text-404040 space-y-4 pb-2 border-b border-cbcbcb">
              <div className="flex-between">
                <span className="text-sm">قیمت کالا ها</span>
                <span>{formatPrice(cart.totalPrice)} تومان</span>
              </div>

              <div className="flex-between text-primary">
                <span className="text-sm">سود شما از خرید</span>
                <span>{formatPrice(discounts)} تومان</span>
              </div>

              <div className="flex-between text-404040">
                <span>هزینه ارسال</span>
                <span>200,000 تومان</span>
              </div>
            </div>

            {/* End */}
            <div className="flex-between text-404040">
              <span className="">مبلغ قابل پرداخت</span>
              <span>200,000 تومان</span>
            </div>
          </div>
        ) : (
          <span className="block lg:font-IRANSansX-Medium lg:text-sm text-404040">
            در انتخاب آدرس و همچنین انتخاب روز ارسال دقت فرمایید
          </span>
        )}

        <Button text="تکمیل فرایند خرید" className="text-white h-12">
          <ArrowLeft className="hidden lg:block" />
          <TickCircle className="lg:hidden" />
        </Button>
      </div>
    </aside>
  );
}

export default CheckoutSidebar;
