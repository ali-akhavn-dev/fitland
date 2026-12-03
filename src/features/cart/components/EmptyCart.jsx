import { ArrowLeft2 } from "iconsax-reactjs";

import NavButton from "@/components/ui/Button/NavButton";
import emptyCart from "@/assets/images/cart/empty-cart.png";

function EmptyCart() {
  return (
    <div className="space-y-5 lg:space-y-6">
      <div className="flex-center flex-col gap-10 mt-12">
        <div className="max-w-120">
          <img src={emptyCart} alt="empty" />
        </div>
        <div className="space-y-3 text-center text-secondary">
          <p className="font-IRANSansX-Bold text-2xl">
            سبد خرید شما در حال حاضر خالی است
          </p>
          <span className="text-adadad">
            هنوز محصولی به سبد خود اضافه نکرده‌اید
          </span>
        </div>
        <NavButton
          dir="ltr"
          text="مشاهده محصولات"
          to="/products"
          className="bg-primary w-full lg:w-auto lg:px-5 font-IRANSansX-Medium! text-base!"
        >
          <ArrowLeft2 size={20} />
        </NavButton>
      </div>
    </div>
  );
}

export default EmptyCart