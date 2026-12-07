import emptyDropdownCart from "@/assets/images/cart/empty-dropdown-cart.png";

function EmptyDropdownCart() {
  return (
    <div className="flex-center flex-col min-h-72">
      <div>
        <img src={emptyDropdownCart} alt="" />
      </div>
      <p className="text-sm text-606060 font-IRANSansX-Medium mt-3">
        سبد خرید شما در حال حاضر خالی است!
      </p>
    </div>
  );
}

export default EmptyDropdownCart;
