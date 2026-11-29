export const isSafeRedirect = (path) => {
  return path && path.startsWith("/") && !path.startsWith("//");
};
