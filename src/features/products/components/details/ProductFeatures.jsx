function ProductFeatures({ customFields }) {
  return (
    <section className="mb-4 lg:mb-8">
      <div
        id="features"
        className="border border-cbcbcb rounded-small text-sm lg:text-xl py-6 px-4 space-y-6 divide-y divide-cbcbcb"
      >
        {customFields &&
          Object.entries(customFields).map(([key, value], index) => (
            <div
              key={index}
              className="flex-ic gap-4 lg:gap-10 pb-4 pr-3 relative before:absolute before:right-0 before:size-1.25 before:rounded-full before:bg-black"
            >
              <span className="w-30 lg:w-45">{key}</span>
              <span>{value}</span>
            </div>
          ))}
      </div>
    </section>
  );
}

export default ProductFeatures;
