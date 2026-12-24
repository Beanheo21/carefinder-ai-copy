import { useEffect, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import 'leaflet/dist/leaflet.css';

// Leaflet's default marker icon paths break under Vite bundling (they point at
// asset files webpack used to rewrite). Custom SVG divIcons sidestep that
// entirely and let us color-code ER vs. non-ER facilities and the user's pin.
function pinIcon(color) {
  return L.divIcon({
    className: '',
    html: `<svg width="30" height="40" viewBox="0 0 30 40" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 0C6.7 0 0 6.7 0 15c0 10.5 15 25 15 25s15-14.5 15-25C30 6.7 23.3 0 15 0z" fill="${color}"/>
      <circle cx="15" cy="15" r="6" fill="white"/>
    </svg>`,
    iconSize: [30, 40],
    iconAnchor: [15, 40],
    popupAnchor: [0, -36],
  });
}

const erIcon = pinIcon('#dc2626');
const facilityIcon = pinIcon('#2563eb');
const userIcon = L.divIcon({
  className: '',
  html: `<div style="width:16px;height:16px;border-radius:50%;background:#2563eb;border:3px solid white;box-shadow:0 0 0 2px #2563eb;"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

function FitBounds({ points }) {
  const map = useMap();
  useEffect(() => {
    if (points.length === 0) return;
    if (points.length === 1) {
      map.setView(points[0], 13);
      return;
    }
    const bounds = L.latLngBounds(points);
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
  }, [map, points]);
  return null;
}

export default function HospitalsMap({ hospitals, userLocation, height = 480 }) {
  const containerRef = useRef(null);

  const points = useMemo(() => {
    const hospitalPoints = hospitals
      .filter(h => Number.isFinite(h.latitude) && Number.isFinite(h.longitude))
      .map(h => [h.latitude, h.longitude]);
    if (userLocation) hospitalPoints.push([userLocation.lat, userLocation.lng]);
    return hospitalPoints;
  }, [hospitals, userLocation]);

  const initialCenter = points[0] || [39.8283, -98.5795]; // fallback: center of contiguous US

  if (points.length === 0) {
    return (
      <div
        className="flex items-center justify-center bg-muted rounded-2xl border border-border text-sm text-muted-foreground"
        style={{ height }}
      >
        No facilities with location data to show on the map.
      </div>
    );
  }

  return (
    <div ref={containerRef} className="rounded-2xl overflow-hidden border border-border" style={{ height }}>
      <MapContainer
        center={initialCenter}
        zoom={12}
        scrollWheelZoom
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds points={points} />

        {userLocation && (
          <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
            <Popup>You are here</Popup>
          </Marker>
        )}

        {hospitals
          .filter(h => Number.isFinite(h.latitude) && Number.isFinite(h.longitude))
          .map(hospital => (
            <Marker
              key={hospital.id}
              position={[hospital.latitude, hospital.longitude]}
              icon={hospital.emergency_services === 'Yes' ? erIcon : facilityIcon}
            >
              <Popup>
                <div className="min-w-[180px]">
                  <p className="font-semibold text-sm mb-1">{hospital.facility_name}</p>
                  <p className="text-xs text-muted-foreground mb-2">{hospital.address}</p>
                  {hospital.distance != null && (
                    <p className="text-xs text-primary font-medium mb-2">{hospital.distance.toFixed(1)} mi away</p>
                  )}
                  <div className="flex gap-2">
                    {hospital.phone && (
                      <a href={`tel:${hospital.phone}`} className="text-xs font-medium text-primary underline">
                        Call
                      </a>
                    )}
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(hospital.address || hospital.facility_name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-primary underline"
                    >
                      Directions
                    </a>
                    <Link
                      to={`${createPageUrl('HospitalDetail')}?id=${hospital.id}`}
                      className="text-xs font-medium text-primary underline"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
      </MapContainer>
    </div>
  );
}
