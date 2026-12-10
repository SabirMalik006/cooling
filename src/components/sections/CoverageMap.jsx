import { AttributionControl, CircleMarker, MapContainer, TileLayer, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const markers = [
  { label: 'Maryland', position: [39.35, -76.8] },
  { label: 'Washington DC', position: [38.9072, -77.0369] },
  { label: 'Virginia', position: [37.5, -78.8] },
];

export default function CoverageMap() {
  return (
    <MapContainer
      center={[38.55, -77.7]}
      zoom={7}
      minZoom={5}
      maxZoom={12}
      scrollWheelZoom={false}
      doubleClickZoom={false}
      zoomControl={false}
      attributionControl={false}
      className="coverage-map absolute inset-0 h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <AttributionControl position="bottomright" prefix={false} />
      {markers.map((marker) => (
        <CircleMarker
          key={marker.label}
          center={marker.position}
          radius={7}
          pathOptions={{
            color: '#ffffff',
            weight: 2,
            fillColor: '#f45a0a',
            fillOpacity: 1,
          }}
        >
          <Tooltip
            permanent
            direction="top"
            offset={[0, -8]}
            className="coverage-map-tooltip"
          >
            {marker.label}
          </Tooltip>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
