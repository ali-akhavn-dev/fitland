import { useState } from "react";

import { LocationAdd } from "iconsax-reactjs";

import MapModal from "@/features/checkout/components/MapModal";
import useAddress from "@/features/checkout/hooks/useAddress";
import useReturn from "@/features/user/profile/hooks/useReturn";
import ProfileReturn from "@/components/common/User/ProfileReturn";
import ProfileHead from "@/components/common/User/ProfileHead";
import Button from "@/components/ui/Button/Button";
import AddressCard from "@/features/checkout/components/AddressCard";
import AddressCardSkelton from "@/components/ui/Skelton/AddressCardSkelton";
import NoUserData from "@/components/common/User/NoUserData";

function AddressPage() {
  const [isOpenModal, setIsOpenModal] = useState(false);
  const {
    addresses,
    isLoading,
    handleDeleteAddress,
    changeDefaultAddress,
    refreshAddresses,
  } = useAddress();

  const { goBack, label } = useReturn();

  const closeModal = () => setIsOpenModal(false);
  const openModal = () => setIsOpenModal(true);

  return (
    <>
      <div className="lg:col-start-2 col-span-full">
        <ProfileReturn label={label} onClick={goBack} />

        <ProfileHead title={label}>
          <Button
            onClick={openModal}
            text="افزودن آدرس جدید"
            className="w-max! h-12 px-2.5 mr-auto bg-transparent text-secondary-300 border border-secondary-300"
          >
            <LocationAdd size={20} />
          </Button>
        </ProfileHead>

        {isLoading && <AddressCardSkelton />}

        {isLoading === false && addresses.length === 0 && (
          <NoUserData text="شما هیچ آدرسی را ثبت نکرده‌اید :(">
            <Button
              onClick={openModal}
              text="افزودن آدرس جدید"
              className="lg:hidden w-max! h-12 px-2.5 bg-transparent text-secondary-300 border border-secondary-300"
            >
              <LocationAdd size={20} />
            </Button>
          </NoUserData>
        )}

        {/* Addresses */}
        <div className="space-y-6 text-404040 mb-10">
          {!isLoading && addresses.length > 0 && (
            <>
              <div className="space-y-8 mt-4">
                {addresses.map((address, i) => (
                  <AddressCard
                    userAddress={address}
                    index={i}
                    key={address._id}
                  />
                ))}
              </div>

              <Button
                onClick={openModal}
                text="افزودن آدرس جدید"
                className="lg:hidden w-max! h-12 px-2.5 mr-auto bg-transparent text-secondary-300 border border-secondary-300"
              >
                <LocationAdd size={20} />
              </Button>
            </>
          )}
        </div>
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

export default AddressPage;
