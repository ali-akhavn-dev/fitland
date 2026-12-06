function ProductColors({
  selectedSize,
  selectedColor,
  setSelectedColor,
  availableColors,
  availableSizes,
  variants,
}) {
  const handleSelectedColor = (color) => {
    setSelectedColor(color);
  };

  const isColorSelectable = (colorSlug) => {
    if (!availableSizes.length) {
      return variants.some(
        (variant) => variant.color.slug === colorSlug && variant.stock > 0,
      );
    }
    return variants.some(
      (variant) =>
        variant.color.slug === colorSlug &&
        variant.size === selectedSize &&
        variant.stock > 0,
    );
  };

  return (
    availableColors?.length > 0 && (
      <div className="flex w-full flex-col gap-2">
        <span className="font-IRANSansX-DemiBold lg:font-IRANSansX-Medium text-[18px] lg:text-2xl text-neutral-black">
          رنگ
        </span>

        <div className="flex items-center flex-wrap gap-4">
          {availableColors.map((color) => {
            const isSelectable = isColorSelectable(color.slug);
            return (
              <div
                key={color.slug}
                onClick={() => isSelectable && handleSelectedColor(color)}
                className={`flex-ic gap-1 py-1 px-1.5 rounded-sm transition-colors ${!isSelectable ? "opacity-50" : "cursor-pointer"} ${selectedColor?.slug === color.slug ? "bg-ededed" : ""}`}
              >
                <span
                  style={{ background: color.hex }}
                  className="size-6 rounded-full border border-adadad"
                />
                <span className="text-xs text-404040">{color.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    )
  );
}

export default ProductColors;
