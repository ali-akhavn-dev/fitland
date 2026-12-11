import { Add, Location, Trash } from "iconsax-reactjs";

import Button from "@/components/ui/Button/Button";

function UserAddresses({
  addresses,
  setStep,
  onClose,
  onDeleteAddress,
  onChangeDefaultAddress
}) {
  const handleSetStep = () => setStep("map");

  const hadnleDeleteAddress = (e, id) => {
    e.stopPropagation();
    onDeleteAddress(id);
  };

  const handleChangeDefaultAddress = (id) => {
    onChangeDefaultAddress(id)
    onClose();
  };

  return (
    <div className="flex flex-col gap-5 select-none">
      <div className="custom-wrapper h-112.5 overflow-auto space-y-3 pl-2">
        {addresses.map((item) => {
          const defaultAddress = addresses.find((address) => address.isDefault);
          return (
            <div
              key={item._id}
              onClick={() => handleChangeDefaultAddress(item._id)}
              className={`flex justify-between gap-3 p-3 lg:p-4 frame cursor-pointer transition-all ${defaultAddress?._id === item._id ? "border-primary" : "hover:shadow-[0_0_6px_0_rgba(0,0,0,0.1)]"}`}
            >
              <div className="[&>span]:block [&>span]:pr-7 [&>span]:lg:pr-8 [&>span]:text-xs [&>span]:lg:text-sm text-sm space-y-2">
                <div className="flex-ic gap-2">
                  <Location className="size-5 lg:size-6" />
                  <p className="font-IRANSansX-Medium">
                    استان {item.province}، {item.city}
                  </p>
                </div>
                <span className="line-clamp-1">{item.address}</span>
                <span>کدپستی {item.postalCode}</span>
                <span>شماره‌تماس {item.recipientMobile}</span>
              </div>

              
              <div className="text-secondary-400">
                <Button
                  onClick={(e) => hadnleDeleteAddress(e, item._id)}
                  text="حذف"
                  className="gap-1! lg:gap-2! lg:px-3 py-2 text-sm lg:text-sm bg-transparent"
                >
                  <Trash size={20} />
                </Button>
              </div>
            </div>
          );
        })}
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

export default UserAddresses