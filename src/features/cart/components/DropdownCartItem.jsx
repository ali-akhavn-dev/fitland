import { Link } from "react-router";

import { BASE_URL_IMAGE } from "@/constants";
import { formatPrice } from "@/utils/helper";

function DropdownCartItem({ item }) {
  return (
    <div className="flex gap-4 py-4 px-5">
      <Link to={`/product/${item.slug}`}>
        <div className="w-18.5 h-18.5 rounded-small overflow-hidden border border-cbcbcb bg-cbcbcb">
          <img
            className="size-full object-contain"
            src={`${BASE_URL_IMAGE}${item.image}`}
            alt={item.slug}
          />
        </div>
      </Link>

      {/* Left */}
      <div className="grow space-y-2 text-868686 select-none">
        <h4 className="font-IRANSansX-Medium text-black text-sm line-clamp-1 pt-1">
          {item.name}
        </h4>
        <div className="text-xs">
          <span>{formatPrice(item.finalPrice)} تومان</span>
        </div>

        <div className="flex-between">
          {item.variant.size && (
            <div className="flex-ic gap-2 text-xs">
              <span>سایز {item.variant.size}</span>
            </div>
          )}
          {item.variant.color && (
            <div className="flex-ic gap-2 text-xs">
              <span
                style={{ backgroundColor: item.variant.color.hex }}
                className="block size-2.5 rounded-full shadow-[0_0_4px_rgba(0,0,0,0.2)]"
              ></span>
              <span>{item.variant.color.name}</span>
            </div>
          )}
        </div>

        <span className="text-xs">{item.quantity} عدد</span>
      </div>
    </div>
  );
}

export default DropdownCartItem;
