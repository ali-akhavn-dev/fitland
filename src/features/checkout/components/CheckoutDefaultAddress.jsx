import { LocationAdd } from "iconsax-reactjs";

import Button from "@/components/ui/Button/Button";
import AddressCard from "./AddressCard";

function CheckoutDefaultAddress({ addresses, onOpen }) {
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
        className="w-46! h-10 mr-auto bg-transparent text-primary border border-primary"
      >
        <LocationAdd size={20} />
      </Button>
    </div>
  );
}

export default CheckoutDefaultAddress;
