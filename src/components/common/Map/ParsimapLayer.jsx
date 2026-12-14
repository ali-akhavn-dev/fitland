import { useEffect } from "react";

import { useMap } from "react-leaflet";

import L from "leaflet";

const TILESET_ID = "parsimap-streets-v11-raster";

const ATTRIBUTION = `
  <a href="https://www.mapbox.com/about/maps">&copy; Mapbox</a> |
  <a href="https://www.openstreetmap.org/about/">&copy; OpenStreetMap</a> |
  <a href="https://www.parsimap.ir">&copy; Parsimap</a>
`;

function ParsimapLayer() {
  const map = useMap();

  useEffect(() => {
    const token = import.meta.env.VITE_PMI_MAP_TOKEN;

    if (!token) {
      console.error("Parsimap token is missing!");
      return;
    }

    const tiles = L.tileLayer(
      `https://api.parsimap.ir/tile/${TILESET_ID}/{z}/{x}/{y}?key=${encodeURIComponent(token)}`,
      {
        attribution: ATTRIBUTION,
        minZoom: 1,
        maxZoom: 18,
      },
    );

    tiles.addTo(map);

    return () => {
      map.removeLayer(tiles);
    };
  }, [map]);

  return null;
}

export default ParsimapLayer;
