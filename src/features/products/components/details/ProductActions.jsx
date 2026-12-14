import { useContext, useState } from "react";

import { toast } from "sonner";

import { Add, ArrowLeft2, Heart, Minus, Share, Trash } from "iconsax-reactjs";

import NavButton from "@/components/ui/Button/NavButton";
import AddCard from "@/components/ui/Icon/AddCard";
import Button from "@/components/ui/Button/Button";
import { CartContext } from "@/context/Cart";
import CartModal from "@/features/cart/components/CartModal";
import DotsFade from "@/components/ui/Icon/DotsFade";
import useToggleFavorites from "@/features/user/favorites/hooks/useToggleFavorites";
import Tooltip from "@/components/ui/Tooltip";

function ProductActions({ product, variant }) {
  const [isOpenModal, setIsOpenModal] = useState(false);

  const closeModal = () => setIsOpenModal(false);
  const openModal = () => setIsOpenModal(true);

  const {
    cart,
    addToCart,
    increaseCartItem,
    decreaseCartItem,
    removeCartItem,
    getActiveCartItem,
  } = useContext(CartContext);

  const cartItem = getActiveCartItem(product, variant);
  const cartProduct = { product, variant };

  const { liked, toggleLike } = useToggleFavorites(product);

  const handleAddToCart = () => {
    openModal();
    addToCart(cartProduct, cartItem?.id);
  };

  const handleIncreaseCartItem = () => {
    if (cartItem.quantity >= cartItem.stock) {
      return toast.error("تعداد درخواستی از موجودی بیشتر است.");
    }
    increaseCartItem(cartProduct, cartItem.quantity + 1, cartItem.id);
  };

  const handleDecreaseCartItem = () => {
    decreaseCartItem(cartProduct, cartItem.quantity - 1, cartItem.id);
  };

  const handleRemoveCartItem = () => {
    removeCartItem(cartProduct, cartItem.id);
  };

  return (
    <>
      <div className="w-full grid grid-cols-2 lg:flex lg:justify-between gap-4 lg:gap-6 mt-auto order-2 lg:order-0">
        {/* Quantity */}
        {cartItem?.quantity > 0 && (
          <>
            <div className="flex-center font-IRANSansX-Light! max-[380px]:w-30 w-35 lg:w-29 h-10 lg:h-14 gap-4 rounded-small border-2 border-primary text-primary">
              <button onClick={handleIncreaseCartItem}>
                <Add className="size-5 lg:size-6" />
              </button>

              <span className="w-5 flex-center font-IRANSansX-Medium">
                {cart.loadingItems.includes(cartItem.id) ? (
                  <DotsFade size={20} />
                ) : (
                  cartItem?.quantity
                )}
              </span>

              {cartItem.quantity === 1 && (
                <button onClick={handleRemoveCartItem}>
                  <Trash className="size-5 lg:size-6" />
                </button>
              )}
              {cartItem.quantity > 1 && (
                <button onClick={handleDecreaseCartItem}>
                  <Minus size={24} />
                </button>
              )}
            </div>
            <NavButton
              to="/cart"
              text="مشاهده سبد خرید"
              className="h-full lg:h-14 grow border-2 bg-transparent font-IRANSansX-Medium xl:font-IRANSansX-Medium text-primary!"
              dir="ltr"
            >
              <ArrowLeft2 className="size-5 lg:size-6" />
            </NavButton>
          </>
        )}

        <div className="flex-ic justify-end gap-4 col-span-full row-start-1 lg:order-1">
          <Tooltip message="اشتراک‌گذاری">
            <button className="flex size-10 items-center justify-center">
              <Share size={24} />
            </button>
          </Tooltip>

          <Tooltip message="علاقه‌مندی">
            <button
              onClick={toggleLike}
              className="flex size-10 items-center justify-center"
            >
              <Heart
                size={24}
                className={liked ? "text-red-500 fill-red-500" : ""}
              />
            </button>
          </Tooltip>
        </div>

        {!cartItem && (
          <Button
            onClick={handleAddToCart}
            text="افزودن به سبد خرید"
            pending={cart.loadingItems.includes(cartItem?.id)}
            className="lg:max-w-85 col-span-full lg:grow h-10 lg:h-14 gap-2 bg-primary font-IRANSansX-Regular lg:font-IRANSansX-Medium text-sm lg:text-base text-white"
          >
            <AddCard size={24} />
          </Button>
        )}
      </div>

      {isOpenModal && (
        <CartModal
          onClose={closeModal}
          isOpen={isOpenModal}
          cartItem={cartItem}
        />
      )}
    </>
  );
}

export default ProductActions;
