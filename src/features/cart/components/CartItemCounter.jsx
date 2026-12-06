import { Add, Minus, Trash } from "iconsax-reactjs";

import DotsFade from "@/components/ui/Icon/DotsFade";

function CartItemCounter({ cart, item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="flex-center lg:self-end w-[85px] lg:w-[94px] h-9.5 lg:h-14 gap-2 mr-auto rounded-small border border-606060 text-606060">
      <button onClick={() => onIncrease(item.id)}>
        <Add className="size-4 lg:size-6" />
      </button>

      <span className="w-5 flex-center font-IRANSansX-Medium">
        {cart.loadingItems.includes(item.id) ? <DotsFade size={20} /> : item.quantity}
      </span>

      {item.quantity === 1 && (
        <button onClick={() => onRemove(item.id)}>
          <Trash className="size-5 lg:size-6" />
        </button>
      )}
      {item.quantity > 1 && (
        <button onClick={() => onDecrease(item.id)}>
          <Minus className="size-4 lg:size-6" />
        </button>
      )}
    </div>
  );
}

export default CartItemCounter;
