import Loadmore from "@/components/ui/Loadmore";

function ProductDescription({ description }) {
  // className(p) --> whitespace-pre-line

  return (
    <section
      id="description"
      className="border border-cbcbcb rounded-small text-neutral-black text-sm lg:text-xl py-6 px-4 mb-4 lg:mb-8"
    >
      <Loadmore
        textColor="#000306"
        overlayColor="white"
        customClass="md:hidden"
      >
        {description && description.replaceAll("\\n", "\n")}
      </Loadmore>

      <p className="lg:leading-7.5 hidden md:block">
        {description && description.replaceAll("\\n", "\n")}
      </p>
    </section>
  );
}

export default ProductDescription;
