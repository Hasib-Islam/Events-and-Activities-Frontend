'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { eventAPI } from '@/lib/api';
import type { Event } from '@/lib/types';

const MapContainerComponent = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(() => import('react-leaflet').then((mod) => mod.Popup), {
  ssr: false,
});

interface EventMapProps {
  className?: string;
  height?: number;
  zoom?: number;
  showEvents?: boolean;
}

export default function EventMap({
  className = '',
  height = 400,
  zoom = 13,
  showEvents = true,
}: EventMapProps) {
  const [userLocation, setUserLocation] = useState<[number, number]>([
    23.8103, 90.4125,
  ]);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setUserLocation([position.coords.latitude, position.coords.longitude]);
      });
    }
  }, []);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        if (showEvents) {
          const response = await eventAPI.getEvents({
            limit: 50,
          });
          if (response.data.success && response.data.data?.events) {
            setEvents(
              response.data.data.events.filter(
                (event: Event) => event.latitude && event.longitude
              )
            );
          }
        }
      } catch (error) {
        console.error('Failed to fetch events:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [showEvents]);

  if (loading) {
    return (
      <div
        className={`w-full rounded-xl bg-dark-800 flex items-center justify-center ${className}`}
        style={{ height }}
      >
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
          <span className="text-gray-400">Loading map...</span>
        </div>
      </div>
    );
  }

  return (
    <MapContainerComponent
      center={userLocation}
      zoom={zoom}
      className={`rounded-xl ${className}`}
      style={{ height }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      {events.map((event) => (
        <Marker
          key={event.id}
          position={[event.latitude || 0, event.longitude || 0]}
        >
          <Popup>
            <div className="p-2">
              <h3 className="font-semibold text-dark-900">{event.title}</h3>
              <p className="text-sm text-gray-600">{event.location}</p>
              <p className="text-xs text-gray-500 mt-1">{event.category}</p>
              <p className="text-xs text-gray-500">
                {new Date(event.date).toLocaleDateString()}
              </p>
              <p className="text-sm font-medium text-primary-600 mt-2">
                {event.currentParticipants}/{event.maxParticipants} attending
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainerComponent>
  );
}
