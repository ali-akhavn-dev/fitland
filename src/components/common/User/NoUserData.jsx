import NoResult from "@/assets/images/no-result.png";

function NoUserData({ text, className }) {
  return (
    <div
      className={`flex-center flex-col gap-10 p-14 border border-cbcbcb rounded-medium ${className}`}
    >
      <div>
        <img src={NoResult} alt="no-data" />
      </div>
      <span className="text-base lg:text-xl text-secondary">{text}</span>
    </div>
  );
}

export default NoUserData;
