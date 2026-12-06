import { CART_KEY } from "../constants";

const inititaCart = {
  items: [],
  itemsCount: 0,
  totalPrice: 0,
  loadingItems: [],
};

const getGuestCart = () => {
  const localCart = localStorage.getItem(CART_KEY);
  return localCart ? JSON.parse(localCart) : inititaCart;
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
    item.variant.color?.slug === selectedVariant.color?.slug &&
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

  return {
    id: crypto.randomUUID(),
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

const calcItemPrices = (newQuantity, product) => {
  const discountedPrice = product.price * (1 - product.discount / 100);

  return {
    price: newQuantity * product.price,
    finalPrice: newQuantity * discountedPrice,
  };
};

const calcTotalPrice = (items) => {
  return items.reduce((acc, cur) => acc + cur.price, 0);
};

const getNormalizeServerItem = (cartItem) => {
  const updatedPrices = calcItemPrices(cartItem.quantity, cartItem.product);
  return {
    id: cartItem._id,
    productId: cartItem.product._id,
    variant: cartItem.variant,
    quantity: cartItem.quantity,
    name: cartItem.product.name,
    slug: cartItem.product.slug,
    image: cartItem.product.image,
    ...updatedPrices,
    discount: cartItem.snapshot.discount,
    stock: cartItem.snapshot.stock,
    sku: cartItem.snapshot.sku ?? null,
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
  calcItemPrices,
  calcTotalPrice,
  getNormalizeServerItem,
};
