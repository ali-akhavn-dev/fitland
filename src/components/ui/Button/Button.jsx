import Spinner from "../Icon/Spinner";

function Button({
  children,
  className = "",
  onClick,
  text,
  type = "button",
  pending,
  dir = "rtl",
}) {
  return (
    <button
      dir={dir}
      disabled={pending}
      type={type}
      onClick={onClick}
      className={`btn w-full gap-2 rounded-small font-IRANSansX-Medium bg-primary active:scale-99 transition-all ${className}`}
    >
      {pending ? (
        <Spinner size={24} />
      ) : (
        <>
          {children}
          <span>{text}</span>
        </>
      )}
    </button>
  );
}

export default Button;
