import { useContext } from "react";

import { CartContext } from "@/context/Cart";
import EmptyCart from "@/features/cart/components/EmptyCart";
import StepProgressbar from "@/features/cart/components/StepProgressbar";
import CartItem from "@/features/cart/components/CartItem";
import CartSidebar from "@/features/cart/components/CartSidebar";

function CartPage() {
  const {
    cart,
    isLoading,
    syncLoading,
    totalPrice,
    discounts,
    increaseCartItem,
    decreaseCartItem,
    removeCartItem,
  } = useContext(CartContext);

  return (
    <div className="container">
      {isLoading === false && cart.length === 0 && <EmptyCart />}

      <section className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-6 mt-8 mb-12 lg:mb-[130px]">
        <StepProgressbar className="lg:hidden" />

        {!syncLoading && cart.length > 0 && (
          <>
            <div className="xl:w-[807px] space-y-5 lg:space-y-6">
              {cart.map((item) => (
                <CartItem
                  key={`${item.productId}${item.sku ? `-${item.sku}` : ""}`}
                  item={item}
                  onIncrease={increaseCartItem}
                  onDecrease={decreaseCartItem}
                  onRemove={removeCartItem}
                />
              ))}
            </div>
            <CartSidebar totalPrice={totalPrice} discounts={discounts} />
          </>
        )}
      </section>
    </div>
  );
}

export default CartPage;
