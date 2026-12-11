import { useState } from "react";

import { LocationAdd } from "iconsax-reactjs";

import Button from "@/components/ui/Button/Button";
import AddressCard from "./AddressCard";
import { getShippingDates } from "../utils";
import AddressCardSkelton from "@/components/ui/Skelton/AddressCardSkelton";

function CheckoutDefaultAddress({ addresses, onOpen }) {
  const shippingDates = getShippingDates();
  const [deliveryDate, setDeliveryDate] = useState(shippingDates[0].date);

  const chooseDeliveryDate = (date) => {
    setDeliveryDate(date);
  };

  return (
    <div className="space-y-6 mt-4">
      {addresses
        .filter((address) => address.isDefault)
        .map((address) => (
          <AddressCard userAddress={address} key={address._id} />
        ))}

      <Button
        onClick={onOpen}
        text="افزودن آدرس جدید"
        className="w-46! h-10 mr-auto bg-transparent text-primary border border-primary text-sm lg:text-base"
      >
        <LocationAdd size={20} />
      </Button>

      <div>
        <p className="py-3 border-b border-cbcbcb">انتخاب روز ارسال</p>

        <ul className="flex-ic gap-4 lg:gap-6 mt-6 font-IRANSansX-Medium text-sm lg:text-base text-868686">
          {shippingDates.map((shippingDate) => (
            <li
              key={shippingDate.date}
              onClick={() => chooseDeliveryDate(shippingDate.date)}
              className={`flex-center w-22.5 h-12 rounded-small border ${shippingDate.date === deliveryDate ? "bg-primary-50 text-primary-400 border-primary-300" : "border-868686"} select-none cursor-pointer`}
            >
              <span>{shippingDate.jalaali}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default CheckoutDefaultAddress;
