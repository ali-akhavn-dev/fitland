import { useState } from "react";

import { Add, ArrowLeft2 } from "iconsax-reactjs";

import NavButton from "@/components/ui/Button/NavButton";
import StepProgressbar from "@/features/cart/components/StepProgressbar";
import CheckoutSidebar from "@/features/checkout/components/CheckoutSidebar";
import useAddress from "@/features/checkout/hooks/useAddress";
import Button from "@/components/ui/Button/Button";
import MapModal from "@/features/checkout/components/MapModal";
import CheckoutDefaultAddress from "@/features/checkout/components/CheckoutDefaultAddress";
import AddressCardSkelton from "@/components/ui/Skelton/AddressCardSkelton";

function CheckoutPage() {
  const [isOpenModal, setIsOpenModal] = useState(false);

  const {
    addresses,
    isLoading,
    handleDeleteAddress,
    refreshAddresses,
    changeDefaultAddress,
  } = useAddress();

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

            {isLoading && <AddressCardSkelton />}

            {/* has Address */}
            {!isLoading && addresses.length > 0 && (
              <CheckoutDefaultAddress
                addresses={addresses}
                onOpen={openModal}
              />
            )}

            {!isLoading && addresses.length === 0 && (
              <div className="space-y-4">
                <Button
                  onClick={openModal}
                  text="برای تحویل سفارش آدرس خود را ثبت کنید"
                  className="h-12 mr-auto bg-transparent text-primary border border-primary"
                >
                  <Add />
                </Button>
              </div>
            )}
          </div>

          <CheckoutSidebar />
        </section>
      </div>

      {isOpenModal && (
        <MapModal
          addresses={addresses}
          isOpen={isOpenModal}
          onClose={closeModal}
          onDeleteAddress={handleDeleteAddress}
          onChangeDefaultAddress={changeDefaultAddress}
          onRefresh={refreshAddresses}
        />
      )}
    </>
  );
}

export default CheckoutPage;
