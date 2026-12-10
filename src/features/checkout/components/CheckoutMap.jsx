import AddressMap from "@/components/common/Map/AddressMap";
import Button from "@/components/ui/Button/Button";

function CheckoutMap({ position, setPosition, setStep }) {
  const handleConfirmLocation = () => {
    setStep("confirm");
  };

  return (
    <div className="space-y-5">
      <p className="">
        سفارش‌های شما به موقعیتی که انتخاب می‌کنید ارسال می‌شود. لطفاً موقعیت
        مکانی را دقیق انتخاب کنید
      </p>

      <AddressMap
        position={position}
        onChangePosition={setPosition}
        className="frame"
      />

      <Button
        onClick={handleConfirmLocation}
        text="تایید و ادامه "
        className="h-12 text-white bg-secondary-400"
      ></Button>
    </div>
  );
}

export default CheckoutMap;
