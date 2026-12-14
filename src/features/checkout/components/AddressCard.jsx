import AddressMap from "@/components/common/Map/AddressMap";

function AddressCard({ userAddress }) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row frame px-5 lg:px-8 py-5">
      <div className="lg:w-75 xl:w-88 shrink-0">
        <AddressMap
          position={{ lat: userAddress.latitude, lng: userAddress.longitude }}
          height="220px"
          markerSize={36}
          zoom={15}
          zoomControl={false}
          dragging={false}
          hasScroll={false}
          className="rounded-medium"
        />
      </div>

      <div className="space-y-4  text-606060 [&>span]:text-xs lg:[&>span]:text-base [&>span]:block">
        <p className="line-clamp-2 text-sm lg:text-base text-black">
          {userAddress.address}
        </p>
        <span>
          {userAddress.province} - {userAddress.city}
        </span>
        <span>{userAddress.postalCode}</span>
        <span>{userAddress.recipientMobile}</span>
        <span>{userAddress.recipientName}</span>
      </div>
    </div>
  );
}

export default AddressCard;
