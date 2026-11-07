import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const markerIcon = new L.Icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function LocationMarker({ position, setPosition, onSelect }) {
  useMapEvents({
    async click(event) {
      const { lat, lng } = event.latlng;

      setPosition([lat, lng]);

      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=fa`,
        );

        const result = await response.json();

        onSelect({
          lat,
          lng,
          address: result.display_name || "",
        });
      } catch (error) {
        console.error("خطا در دریافت آدرس:", error);

        onSelect({
          lat,
          lng,
          address: "",
        });
      }
    },
  });

  return position ? (
    <Marker position={position} icon={markerIcon} />
  ) : null;
}

export default function MapSelector({ onSelect }) {
  const [position, setPosition] = useState(null);

  return (
    <div className="w-full">
      <p className="mb-3 text-sm text-form-text-caption">
        برای انتخاب آدرس، روی موقعیت موردنظر خود در نقشه کلیک کنید.
      </p>

      <MapContainer
        center={[35.6892, 51.389]}
        zoom={12}
        scrollWheelZoom
        className="h-[300px] w-full rounded-xl"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <LocationMarker
          position={position}
          setPosition={setPosition}
          onSelect={onSelect}
        />
      </MapContainer>
    </div>
  );
}
