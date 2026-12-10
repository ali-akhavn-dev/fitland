import { Add, Location, Trash } from "iconsax-reactjs";

import Button from "@/components/ui/Button/Button";

function UserAddresses({
  addresses,
  setStep,
  onClose,
  onDeleteAddress,
}) {
  const handleSetStep = () => setStep("map");

  const hadnleDeleteAddress = (e, id) => {
    e.stopPropagation();
    onDeleteAddress(id);
  };

  const handleChangeDefaultAddress = () => {
    onClose();
  };

  return (
    <div className="flex flex-col gap-5 select-none">
      <div className="h-112.5 overflow-auto space-y-3">
        {addresses.map((item) => {
          const defaultAddress = addresses.find((address) => address.isDefault);
          return (
            <div
              key={item._id}
              onClick={() => handleChangeDefaultAddress(item._id)}
              className={`flex justify-between p-4 frame cursor-pointer ${defaultAddress?._id === item._id ? "border-primary" : ""}`}
            >
              <div className="[&>span]:block [&>span]:pr-8 text-sm space-y-2">
                <div className="flex-ic gap-2">
                  <Location />
                  <p className="font-IRANSansX-Medium">
                    استان {item.province}، شهر {item.city}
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
                  className="px-3 py-2 bg-transparent"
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
          <Add />
        </Button>
      </div>
    </div>
  );
}

export default UserAddresses