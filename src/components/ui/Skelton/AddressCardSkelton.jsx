function AddressCardSkelton() {
  return (
    <div className="flex flex-col lg:flex-row justify-between items-center gap-6 px-8 py-5 frame">
      <div className="w-full lg:w-75 xl:w-88 h-[220px] shrink-0 bg-skelton border border-skelton rounded-medium animate-pulse"></div>

      <div className="w-full space-y-4 grow">
        <div className="w-full h-7 lg:h-9 rounded-small bg-skelton"></div>
        <div className="w-full h-7 lg:h-9 rounded-small bg-skelton"></div>
        <div className="w-full h-7 lg:h-9 rounded-small bg-skelton"></div>
        <div className="w-full h-7 lg:h-9 rounded-small bg-skelton"></div>
      </div>
    </div>
  );
}

export default AddressCardSkelton;
