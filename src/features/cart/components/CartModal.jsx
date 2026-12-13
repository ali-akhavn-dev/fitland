import { Link } from "react-router";

import { Eye } from "iconsax-reactjs";

import Modal from "@/components/ui/Modal";
import NavButton from "@/components/ui/Button/NavButton";
import { BASE_URL_IMAGE } from "@/constants";

function CartModal({ onClose, isOpen, cartItem }) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="این کالا به سبد خریدت اضافه شد!"
      hideScrollbar={false}
      className="[&_p]:text-success-3"
    >
      <div className="flex gap-2">
        <Link>
          <div className="w-20.5 h-20 rounded-small overflow-hidden bg-cbcbcb">
            <img
              className="size-full object-contain"
              src={`${BASE_URL_IMAGE}${cartItem?.image}`}
              alt={cartItem?.slug}
            />
          </div>
        </Link>

        {/* Left */}
        <div className="grow space-y-2 text-secondary-900">
          <Link className="inline-block h-10 leading-10 pt-1">
            <h4 className="line-clamp-1">{cartItem?.name}</h4>
          </Link>

          {/* Color */}
          <div className="flex-ic gap-2">
            <span
              style={{ backgroundColor: cartItem?.variant?.color?.hex ?? "" }}
              className="block size-4.5 rounded-full"
            ></span>
            <span>{cartItem?.variant?.color?.name}</span>
          </div>
        </div>
      </div>

      <NavButton
        to="/cart"
        text="مشاهده سبد خرید"
        className="h-9 text-white bg-primary font-IRANSansX-Medium! mt-7"
      >
        <Eye />
      </NavButton>
    </Modal>
  );
}

export default CartModal;
