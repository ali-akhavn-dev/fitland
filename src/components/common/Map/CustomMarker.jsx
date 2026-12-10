import MapMarker from "@/components/ui/Icon/MapMarker";

function CustomMarker({ markerSize, isMoving }) {
  return (
    <div className="absolute-center flex-center pointer-events-none z-20">
      <MapMarker
        size={markerSize}
        className={`transition duration-200 ease-out ${isMoving ? "-translate-y-1.5" : "translate-y-0"}`}
      />
    </div>
  );
}

export default CustomMarker;
