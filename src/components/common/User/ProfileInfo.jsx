function ProfileInfo({ title, text }) {
  return (
    <div className="flex flex-col gap-2.5">
      <p className="text-lg lg:text-xl text-606060">{title}</p>
      <span className="text-sm lg:text-base text-black">{text}</span>
    </div>
  );
}

export default ProfileInfo;
