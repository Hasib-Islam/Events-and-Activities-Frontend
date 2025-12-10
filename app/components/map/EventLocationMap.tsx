/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/leaflet/images/marker-icon-2x.png',
  iconUrl: '/leaflet/images/marker-icon.png',
  shadowUrl: '/leaflet/images/marker-shadow.png',
});

interface EventLocationMapProps {
  latitude: number;
  longitude: number;
  eventTitle: string;
  location: string;
  className?: string;
}

export default function EventLocationMap({
  latitude,
  longitude,
  eventTitle,
  location,
  className = 'h-96',
}: EventLocationMapProps) {
  if (!latitude || !longitude) {
    return (
      <div
        className={`bg-dark-800 rounded-xl flex items-center justify-center ${className}`}
      >
        <p className="text-gray-500">Location map not available</p>
      </div>
    );
  }

  return (
    <div className={`rounded-xl overflow-hidden ${className}`}>
      <MapContainer
        center={[latitude, longitude]}
        zoom={15}
        className="h-full w-full"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <Marker position={[latitude, longitude]}>
          <Popup>
            <div className="p-2">
              <h3 className="font-bold">{eventTitle}</h3>
              <p className="text-sm">{location}</p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
