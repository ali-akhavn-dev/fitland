import { LocationAdd } from "iconsax-reactjs";

import Button from "@/components/ui/Button/Button";
import AddressCard from "@/features/checkout/components/AddressCard";

function AddressList({ addresses, openModal }) {
  return (
    <>
      <div className="space-y-8 mt-4">
        {addresses.map((address, i) => (
          <AddressCard userAddress={address} index={i} key={address._id} />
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
  );
}

export default AddressList;
