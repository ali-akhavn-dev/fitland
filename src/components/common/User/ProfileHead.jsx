import { useNavigate } from "react-router";

import { ArrowRight2 } from "iconsax-reactjs";

function ProfileHead({ title, attached = false, children }) {
  const navigate = useNavigate();

  const handleReturn = () => {
    navigate(-1);
  };

  return (
    <div
      className={`hidden lg:flex-ic gap-2 select-none ${attached ? "py-4.5 px-3 border-x border-t border-cbcbcb rounded-t-medium" : "mb-6"}`}
    >
      {attached ? (
        <button onClick={handleReturn}>
          <ArrowRight2 />
        </button>
      ) : (
        <span className="size-2 bg-404040 rounded-full"></span>
      )}

      <p className="font-IRANSansX-Medium text-2xl">{title}</p>
      {children}
    </div>
  );
}

export default ProfileHead;
