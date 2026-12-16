import DotsFade from "../ui/Icon/DotsFade";

function Loader({ size, className }) {
  return (
    <div className="w-max mx-auto">
      <DotsFade size={size} className={`text-primary ${className}`} />
    </div>
  );
}

export default Loader;
