import { Add, Minus, Trash } from "iconsax-reactjs";

function CartItemCounter({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="flex-center lg:self-end w-[85px] lg:w-[94px] h-9.5 lg:h-14 gap-2 mr-auto rounded-small border border-606060 text-606060">
      <button onClick={onIncrease}>
        <Add className="size-4 lg:size-6" />
      </button>
      <span className="font-IRANSansX-Medium">{item.quantity}</span>

      {item.quantity === 1 && (
        <button onClick={onRemove}>
          <Trash className="size-5 lg:size-6" />
        </button>
      )}
      {item.quantity > 1 && (
        <button onClick={onDecrease}>
          <Minus className="size-4 lg:size-6" />
        </button>
      )}
    </div>
  );
}

export default CartItemCounter;
