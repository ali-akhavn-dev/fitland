import { useState } from "react";

import { ArrowLeft2 } from "iconsax-reactjs";

import NavButton from "@/components/ui/Button/NavButton";
import StepProgressbar from "@/features/cart/components/StepProgressbar";
import CheckoutSidebar from "@/features/checkout/components/CheckoutSidebar";

function CheckoutPage() {
  const [isOpenModal, setIsOpenModal] = useState(false);

  const closeModal = () => setIsOpenModal(false);
  const openModal = () => setIsOpenModal(true);

  return (
    <>
      <div className="container">
        <section className="flex flex-col lg:flex-row lg:items-start gap-10 lg:gap-6 mt-8 mb-12 lg:mb-[130px]">
          <StepProgressbar className="lg:hidden" />

          <div className="xl:w-202 space-y-6 grow text-404040">
            <div className="flex-between border-b border-cbcbcb">
              <p className="">آدرس ارسال</p>
              <NavButton
                to="/cart"
                text="بازگشت به سبد خرید"
                className="w-[186px]! h-10 font-IRANSansX-Medium! text-sm! text-868686!"
                dir="ltr"
              >
                <ArrowLeft2 size={16} />
              </NavButton>
            </div>
          </div>

          <CheckoutSidebar />
        </section>
      </div>
    </>
  );
}

export default CheckoutPage;
