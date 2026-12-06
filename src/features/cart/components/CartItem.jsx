import { Link } from "react-router";

import { toast } from "sonner";

import { Colorfilter, Size } from "iconsax-reactjs";

import { BASE_URL_IMAGE } from "@/constants";
import useProduct from "@/features/products/hooks/useProduct";
import { formatPrice } from "@/utils/helper";
import CartItemCounter from "./CartItemCounter";
import CartItemVariant from "./CartItemVariant";
import CartItemHeader from "./CartItemHeader";

function CartItem({ cart, item, onIncrease, onDecrease, onRemove }) {
  const { product } = useProduct(item.slug);
  
  const cartProduct = { product, variant: item.variant };

  const handleIncreaseCartItem = (itemId) => {
    if (item.quantity >= item.stock) {
      return toast.error("تعداد درخواستی از موجودی بیشتر است.");
    }
    onIncrease(cartProduct, item.quantity + 1, itemId);
  };

  const handleDecreaseCartItem = (itemId) => {
    onDecrease(cartProduct, item.quantity - 1, itemId);
  };

  const handleRemoveCartItem = (itemId) => {
    onRemove(cartProduct, itemId);
  };

  return (
    <article className="relative flex gap-2 lg:gap-5.5 rounded-small lg:border border-d9d9d9 overflow-hidden p-3 lg:p-0 shadow-[0_0_10px_rgba(0,0,0,0.1)]">
      {/* Right */}
      <div className="flex flex-col justify-between gap-2 lg:bg-cbcbcb">
        <Link
          to={`/product/${item.slug}`}
          className="w-[81px] lg:w-[270px] xl:w-98 h-[86px] lg:h-75 xl:h-75"
        >
          <div className="size-full rounded-sm lg:rounded-l-none lg:rounded-r-small bg-cbcbcb overflow-hidden">
            <img
              className="size-full object-contain"
              src={`${BASE_URL_IMAGE}${item.image}`}
              alt={item.slug}
            />
          </div>
        </Link>

        {/* Size & Color (Mobile) */}
        <div className="lg:hidden space-y-2 font-IRANSansX-Light text-xs">
          {item.variant.size && (
            <div className="flex-ic gap-2">
              <Size className="size-4 lg:size-6" />
              <span className="lg:font-IRANSansX-Medium lg:text-base text-secondary">
                سایز {item.variant.size}
              </span>
            </div>
          )}

          {item.variant.color && (
            <div className="flex-ic gap-2">
              <Colorfilter className="size-4 lg:size-6" />
              <div className="flex-ic gap-2 lg:font-IRANSansX-Regular text-404040">
                <span
                  style={{ backgroundColor: item.variant.color.hex }}
                  className="block size-4 rounded-full shadow-[0_0_4px_rgba(0,0,0,0.2)]"
                ></span>
                {item.variant.color.name}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Left */}
      <div className="flex flex-col justify-between w-full space-y-4 lg:pb-4 lg:pt-5 lg:pl-4 select-none">
        <CartItemHeader item={item} onRemove={handleRemoveCartItem} />

        <div className="flex items-center lg:flex-col lg:items-start gap-3 lg:gap-4 text-left text-sm lg:text-xl xl:text-2xl lg:text-right lg:font-IRANSansX-Medium text-secondary">
          <span>{formatPrice(item.finalPrice)} تومان</span>
          {item.discount > 0 && (
            <span className="lg:block line-through lg:text-base text-adadad">
              {formatPrice(item.price)}
            </span>
          )}
        </div>

        <div className="xl:h-[84px] flex justify-between">
          <CartItemVariant item={item} />

          <CartItemCounter
            cart={cart}
            item={item}
            onIncrease={handleIncreaseCartItem}
            onDecrease={handleDecreaseCartItem}
            onRemove={handleRemoveCartItem}
          />
        </div>
      </div>

      {/* discount */}
      {item.discount > 0 && (
        <div className="hidden absolute top-0 right-0 lg:flex-center text-[10px] md:text-sm text-white bg-primary w-10 h-4.5 md:w-17 md:h-7 rounded-bl-small">
          %{item.discount}
        </div>
      )}
    </article>
  );
}

export default CartItem;
