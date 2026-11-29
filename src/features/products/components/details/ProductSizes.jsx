function ProductSizes({
  selectedColor,
  selectedSize,
  setSelectedSize,
  availableSizes,
  availableColors,
  variants,
}) {
  const handleSelectedSize = (size) => {
    setSelectedSize(size);
  };

  const isSizeSelectable = (sizeSlug) => {
    if (!availableColors.length) {
      return variants.some(
        (variant) => variant.size === sizeSlug && variant.stock > 0,
      );
    }
    return variants.some(
      (variant) =>
        variant.size === sizeSlug &&
        variant.color.slug === selectedColor?.slug &&
        variant.stock > 0,
    );
  };

  return (
    availableSizes?.length > 0 && (
      <div className="w-65 flex flex-col gap-2 text-neutral-black">
        <div className="flex items-center gap-1">
          <span className="font-IRANSansX-DemiBold lg:font-IRANSansX-Medium text-[18px] lg:text-2xl">
            سایز
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {availableSizes.map((size) => {
            const isSelectable = isSizeSelectable(size);
            return (
              <span
                key={size}
                onClick={() => isSelectable && handleSelectedSize(size)}
                className={`w-19.5 h-6 flex-center rounded-sm bg-ededed border text-xs transition-colors ${!isSelectable ? "opacity-50" : "cursor-pointer"} ${selectedSize === size ? "border-secondary" : "border-transparent"}`}
              >
                {size}
              </span>
            );
          })}
        </div>
      </div>
    )
  );
}

export default ProductSizes;
