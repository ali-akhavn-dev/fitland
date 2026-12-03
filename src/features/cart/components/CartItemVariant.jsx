import { Colorfilter, Size } from "iconsax-reactjs";

function CartItemVariant({ item }) {
  return (
    <div className="hidden lg:flex lg:flex-col justify-end space-y-2 font-IRANSansX-Light text-xs">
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
  );
}

export default CartItemVariant;
