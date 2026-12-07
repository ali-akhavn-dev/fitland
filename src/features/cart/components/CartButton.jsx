import { useContext, useState } from "react";
import { Link } from "react-router";

import { Bag2 } from "iconsax-reactjs";

import Polygon from "@/components/ui/Icon/Polygon";
import { CartContext } from "@/context/Cart";
import CartDropdown from "./CartDropdown";

function CartButton() {
  const [showCart, setShowCart] = useState(false);

  const { cart, syncLoading, totalPrice, discounts } = useContext(CartContext);
  const totalFinalPrice = totalPrice - discounts;

  const handleShowCart = () => setShowCart(true);
  const handleHideCart = () => setShowCart(false);

  return (
    <div
      className="relative"
      onMouseEnter={handleShowCart}
      onMouseLeave={handleHideCart}
    >
      <Link
        to="/cart"
        className="relative flex-center size-6.5 lg:size-12 rounded-xl lg:bg-primary"
      >
        {cart.itemsCount > 0 && (
          <span className="absolute -left-1 -top-0.75 size-4.5 rounded-full hidden lg:flex-center bg-secondary font-IRANSansX-Bold lg:text-xs text-white">
            {cart.itemsCount}
          </span>
        )}
        <Bag2 className=" lg:text-white" />
      </Link>

      <Polygon
        size={20}
        className="hidden lg:block absolute inset-x-0 mx-auto -bottom-6 z-20"
      />

      {showCart && (
        <CartDropdown
          cart={cart}
          isLoading={syncLoading}
          totalPrice={totalFinalPrice}
        />
      )}
    </div>
  );
}

export default CartButton;
