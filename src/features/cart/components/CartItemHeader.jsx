import { Link } from "react-router";

import { CloseSquare } from "iconsax-reactjs";

function CartItemHeader({ item, onRemove }) {
  return (
    <div className="flex justify-between items-start gap-4">
      <div>
        <Link to={`/product/${item.slug}`}>
          <h3 className="text-sm lg:font-IRANSansX-DemiBold lg:text-[18px] text-neutral-black line-clamp-1">
            {item.name}
          </h3>
        </Link>
        <span className="block mt-2 lg:mt-4 text-xs lg:text-sm text-606060">
          {item.slug}
        </span>
      </div>
      <button onClick={onRemove}>
        <CloseSquare size={20} />
      </button>
    </div>
  );
}

export default CartItemHeader;
