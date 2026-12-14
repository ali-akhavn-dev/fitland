import { useState } from "react";

import { MapContainer, useMapEvents } from "react-leaflet";

import CustomMarker from "./customMarker";
import ParsimapLayer from "./ParsimapLayer";

function MapEvents({ onChangePosition, onMoveStart, onMoveEnd }) {
  useMapEvents({
    movestart() {
      onMoveStart?.();
    },

    moveend(event) {
      const center = event.target.getCenter();
      onChangePosition({ lat: center.lat, lng: center.lng });

      onMoveEnd?.();
    },
  });
}

function AddressMap({
  position,
  zoom = 14,
  hasScroll = true,
  onChangePosition = () => {},
  dragging = true,
  zoomControl = true,
  height = "420px",
  markerSize = 48,
  className = "",
}) {
  const [isMoving, setIsMoving] = useState(false);

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <MapContainer
        center={position}
        zoom={zoom}
        zoomControl={zoomControl}
        scrollWheelZoom={hasScroll}
        dragging={dragging}
        style={{ height, width: "100%", zIndex: 5 }}
      >
        <ParsimapLayer />

        <MapEvents
          onChangePosition={onChangePosition}
          onMoveStart={() => setIsMoving(true)}
          onMoveEnd={() => setIsMoving(false)}
        />
      </MapContainer>

      <CustomMarker markerSize={markerSize} isMoving={isMoving} />
    </div>
  );
}

export default AddressMap;
