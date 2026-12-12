import { ArrowRight } from "iconsax-reactjs";
import { useEffect } from "react";

function ProfileReturn({ label, onClick = () => {} }) {
  useEffect(() => {
    window.document.body.classList.add("overflow-x-hidden");

    return () => {
      window.document.body.classList.remove("overflow-x-hidden");
    };
  }, []);

  return (
    <div className="flex-ic gap-2 lg:hidden py-6 mb-8 font-IRANSansX-Medium text-secondary-400 select-none relative after:absolute after:h-px after:top-18 after:left-1/2 after:-translate-x-1/2 after:w-screen after:bg-cbcbcb">
      <button onClick={onClick} className="btn">
        <ArrowRight />
      </button>
      <span>{label}</span>
    </div>
  );
}

export default ProfileReturn;
