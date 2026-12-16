import { useParams } from "react-router";

import ProductInfo from "@/features/products/components/details/ProductInfo";
import ProductNavigation from "@/features/products/components/details/ProductNavigation";
import useProduct from "@/features/products/hooks/useProduct";
import ProductDescription from "@/features/products/components/details/ProductDescription";
import ProductFeatures from "@/features/products/components/details/ProductFeatures";
import ProductComments from "@/features/comments/components/ProductComments";
import RelatedProducts from "@/features/products/components/details/RelatedProducts";
import BenefitsSection from "@/components/templates/Home/BenefitsSection";
import DetailsMetadata from "@/features/products/components/DetailsMetadata";
import Loader from "@/components/common/Loader";

function ProductDetailsPage() {
  const { productSlug } = useParams();
  const { product, isLoading, error } = useProduct(productSlug);

  return (
    <>
      <DetailsMetadata />

      {isLoading && <Loader size={48} />}

      {!isLoading && !error && product && (
        <>
          <div className="container">
            <ProductInfo product={product} />
            <ProductNavigation />
            <ProductFeatures customFields={product?.customFields} />
            <ProductDescription description={product?.description} />
            <ProductComments productId={product?._id} />
            <RelatedProducts />
          </div>
          <BenefitsSection className="my-20" />
        </>
      )}
    </>
  );
}

export default ProductDetailsPage;
