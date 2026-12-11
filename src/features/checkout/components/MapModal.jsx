import { useEffect, useState } from "react";

import Modal from "@/components/ui/Modal";
import CheckoutMap from "./CheckoutMap";
import { INITIAL_POSITION } from "@/constants/map";
import NoAddress from "./NoAddress";
import AddressForm from "./AddressForm";
import UserAddresses from "./UserAddresses";

function MapModal({
  addresses,
  isOpen,
  onClose,
  onRefresh,
  onDeleteAddress,
  onChangeDefaultAddress,
}) {
  const [step, setStep] = useState("initial"); // initial, map , confirm
  const [position, setPosition] = useState(INITIAL_POSITION);

  const handleResetModal = () => {
    onClose();
    setStep("initial");
    setPosition(INITIAL_POSITION);
  };

  useEffect(() => {
    document.body.classList.add("overflow-y-hidden");

    return () => {
      document.body.classList.remove("overflow-y-hidden");
    };
  });

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleResetModal}
      overlayClose={false}
      title={
        step === "initial"
          ? "آدرس های شما"
          : step === "confirm"
            ? "جزئیات آدرس شما"
            : "انتخاب موقعیت مکانی"
      }
      iconSize={24}
      modalClassName="max-w-full lg:max-w-228 max-h-full p-6 [&>.header]:text-neutral-black lg:[&>.header]:text-[20px]"
    >
      {step === "initial" && addresses.length === 0 && (
        <NoAddress setStep={setStep} />
      )}

      {step === "initial" && addresses.length > 0 && (
        <UserAddresses
          setStep={setStep}
          addresses={addresses}
          onClose={onClose}
          onDeleteAddress={onDeleteAddress}
          onChangeDefaultAddress={onChangeDefaultAddress}
        />
      )}

      {step === "confirm" && (
        <AddressForm
          position={position}
          setStep={setStep}
          onReset={handleResetModal}
          onRefresh={onRefresh}
        />
      )}

      {step === "map" && (
        <CheckoutMap
          position={position}
          setPosition={setPosition}
          setStep={setStep}
        />
      )}
    </Modal>
  );
}

export default MapModal;
