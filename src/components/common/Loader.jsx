import DotsFade from "../ui/Icon/DotsFade";

function Loader({ size, className }) {
  return (
    <div className="flex-center min-h-screen">
      <DotsFade size={size} className={`text-primary ${className}`} />
    </div>
  );
}

export default Loader;
