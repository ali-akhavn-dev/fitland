import NoResult from "@/assets/images/no-result.png";

function NoAddress() {
  return (
    <div className="flex-center flex-col gap-10 p-14 border border-cbcbcb rounded-medium">
      <div>
        <img src={NoResult} alt="no-address" />
      </div>
      <span className="text-base lg:text-xl text-secondary">
        شما هیچ آدرسی را ثبت نکرده‌اید :(
      </span>
    </div>
  );
}

export default NoAddress