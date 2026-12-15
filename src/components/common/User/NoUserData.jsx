import NoResult from "@/assets/images/no-result.png";

function NoUserData({ text, className = "", children }) {
  return (
    <div
      className={`flex-center flex-col gap-10 p-10 lg:p-14 border border-cbcbcb rounded-medium ${className}`}
    >
      <div className="min-w-42 min-h-42 sm:size-60">
        <img src={NoResult} alt="no-data" />
      </div>
      <span className="text-base lg:text-xl text-secondary">{text}</span>
      {children}
    </div>
  );
}

export default NoUserData;
