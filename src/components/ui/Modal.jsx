import { CloseSquare } from "iconsax-reactjs";

function Modal({
  isOpen,
  children,
  title,
  onClose,
  overlayClose = true,
  className = "",
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      onClick={() => overlayClose && onClose()}
      className="flex-ic items-end lg:flex-center fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`modal w-full max-w-92.5 bg-white lg:rounded-small p-4 max-h-[90vh] overflow-auto ${className}`}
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
