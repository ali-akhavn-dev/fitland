import { CART_KEY } from "../constants";

const getGuestCart = () => {
  const initialCart = localStorage.getItem(CART_KEY);
  return initialCart ? JSON.parse(initialCart) : [];
};

const setGuestCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  return cart;
};

const clearGuestCart = () => {
  localStorage.removeItem(CART_KEY);
};

const isSameCartItem = (product, item, selectedVariant) => {
  return (
    item.productId === product?._id &&
    Boolean(item.variant.color?.slug) ===
      Boolean(selectedVariant.color?.slug) &&
    item.variant.size === selectedVariant.size
  );
};

const getProductVariant = (product, selectedVariant) => {
  return product.variants.find(
    (variant) =>
      variant.color.slug === selectedVariant.color.slug &&
      variant.size === selectedVariant.size,
  );
};

const createCartItem = (product, selectedVariant) => {
  const productVariant = getProductVariant(product, selectedVariant);
  console.log(productVariant);

  return {
    productId: product._id,
    quantity: 1,
    variant: selectedVariant,
    name: product.name,
    slug: product.slug,
    image: product.images[0],
    price: product.price,
    discount: product.discount,
    finalPrice: product.price * (1 - product.discount / 100),
    stock: productVariant?.stock ?? product.stock,
    sku: productVariant?.sku ?? null,
  };
};

const calcPrices = (newQuantity, product) => {
  const discountedPrice = product.price * (1 - product.discount / 100);

  return {
    price: newQuantity * product.price,
    finalPrice: newQuantity * discountedPrice,
  };
};

const createCartBody = ({ productId, quantity, variant }) => {
  let body;
  body = { productId };

  if (quantity) {
    body = { ...body, quantity };
  }

  if (variant.color) {
    body = { ...body, color: variant.color.slug };
  }

  if (variant.size) {
    body = { ...body, size: variant.size };
  }

  return body;
};

export {
  getGuestCart,
  setGuestCart,
  clearGuestCart,
  isSameCartItem,
  createCartItem,
  createCartBody,
  calcPrices,
};
