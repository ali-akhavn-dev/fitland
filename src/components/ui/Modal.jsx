import { CloseSquare } from "iconsax-reactjs";
import { useEffect } from "react";

function Modal({
  isOpen,
  children,
  title,
  onClose,
  hideScrollbar = true,
  overlayClose = true,
  className = "",
  modalClassName = "",
}) {
  useEffect(() => {
    if(!hideScrollbar) return;
    document.body.classList.add("overflow-y-hidden");

    return () => {
      document.body.classList.remove("overflow-y-hidden");
    };
  }, []);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      onClick={() => overlayClose && onClose()}
      className={`flex-ic flex-center fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] ${className}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`modal w-full max-w-92.5 mx-2.5 bg-white rounded-small p-4 max-h-[90vh] overflow-auto ${modalClassName}`}
      >
        <div className="header flex-between border-b border-cbcbcb pb-2 bg-white">
          <p className="font-IRANSansX-Medium">{title}</p>
          <button onClick={onClose} className="text-zinc-600">
            <CloseSquare className="text-secondary size-5 lg:size-6" />
          </button>
        </div>

        <div className="body mt-4">{children}</div>
      </div>
    </div>
  );
}

export default Modal;
