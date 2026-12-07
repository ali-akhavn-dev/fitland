import { BuyCrypto } from "iconsax-reactjs";

import NavButton from "@/components/ui/Button/NavButton";
import { formatPrice } from "@/utils/helper";
import DropdownCartItem from "./DropdownCartItem";
import EmptyDropdownCart from "./EmptyDropdownCart";

function CartDropdown({ cart, isLoading, totalPrice }) {
  return (
    <div className="hidden lg:block absolute left-0 top-12 z-10 w-72">
      <div className="bg-white border border-cbcbcb rounded-medium overflow-hidden shadow-[0_4px_10px_10px_rgba(0,0,0,0.08)] mt-4">
        {cart.items.length === 0 && <EmptyDropdownCart />}

        {!isLoading && cart.items.length > 0 && (
          <>
            <div className="custom-wrapper divide-y divide-cbcbcb max-h-[262px] overflow-auto">
              {cart.items.map((item) => (
                <DropdownCartItem item={item} key={item.id} />
              ))}
            </div>

            {/* Footer */}
            <div className="px-4 pt-2 pb-4 bg-secondary-700">
              <div className="text-white">
                <span className="text-xs ml-2.5">جمع کل:</span>
                <span className="font-IRANSansX-Medium text-sm">
                  {formatPrice(totalPrice)} تومان
                </span>
              </div>
              <NavButton
                to="/cart"
                text="نهایی کردن خرید"
                className="h-10 text-sm text-white font-IRANSansX-Medium! bg-primary mt-4"
              >
                <BuyCrypto />
              </NavButton>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartDropdown;
