import NoResult from "@/assets/images/no-result.png";

function NoWishlist() {
  return (
    <div className="flex-center flex-col gap-10 p-14 border border-cbcbcb rounded-medium">
      <div>
        <img src={NoResult} alt="" />
      </div>
      <span className="text-base lg:text-xl text-secondary">
        شما هیچ کالایی را به موردعلاقه ها اضافه نکردید :(
      </span>
    </div>
  );
}

export default NoWishlist;
