import { Add } from "iconsax-reactjs";

import MapImg from "@/assets/images/no-address.png";
import Button from "@/components/ui/Button/Button";

function NoAddress({ setStep }) {
  const handleSetStep = () => setStep("map");

  return (
    <div className="flex flex-col gap-11 select-none">
      <div className="mx-auto space-y-4 my-10">
        <div className="mx-auto size-30">
          <img src={MapImg} alt="" />
        </div>
        <p className="text-center text-xs lg:text-base">
          هنوز آدرسی ثبت نکرده‌اید
        </p>
      </div>
      <div className="border-t border-cbcbcb pt-3">
        <Button
          onClick={handleSetStep}
          className="w-40! h-10 bg-white text-primary"
          text="افزودن آدرس جدید"
        >
          <Add className="size-5 lg:size-6" />
        </Button>
      </div>
    </div>
  );
}

export default NoAddress;
