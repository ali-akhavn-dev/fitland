import { useState } from "react";

import { MapContainer, TileLayer, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import CustomMarker from "./customMarker";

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
  zoom = 10,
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
        attributionControl={false}
        style={{ height, width: "100%", zIndex: 5 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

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
