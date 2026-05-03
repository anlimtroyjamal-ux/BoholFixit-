import { useEffect, useRef, useState, useCallback } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface MapPickerProps {
  onLocationSelect: (lat: number, lng: number) => void;
  municipality?: string;
  barangay?: string;
  initialLat?: number;
  initialLng?: number;
  selectedLocation?: { lat: number; lng: number } | null;
  className?: string;
}

export default function MapPicker({ 
  onLocationSelect, 
  municipality, 
  barangay, 
  initialLat = 9.65, 
  initialLng = 123.8,
  selectedLocation,
  className
}: MapPickerProps) {

  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);

  const [selected, setSelected] = useState(false);
  const [search, setSearch] = useState('');

  const getLocationByMunicipalityBarangay = useCallback((mun: string, brgy: string) => {
    const locations: Record<string, Record<string, [number, number]>> = {
      'Tagbilaran City': {
        'Bool': [9.65, 123.85],
        'Cabawan': [9.64, 123.86],
        'Cansuhay': [9.66, 123.84],
      },
      'Panglao': {
        'Bolinao': [9.60, 123.92],
        'Dampas': [9.62, 123.91],
      },
      'Dauis': {
        'Bamboa': [9.63, 123.85],
      },
    };
    return locations[mun]?.[brgy] || [initialLat, initialLng];
  }, [initialLat, initialLng]);

  // ✅ Map init WITH LAYERS
  useEffect(() => {
    if (mapRef.current || !mapContainerRef.current) return;

    const map = L.map(mapContainerRef.current).setView([initialLat, initialLng], 13);

    const streetLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    });

    const satelliteLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      { attribution: '© Esri', maxZoom: 19 }
    );

    const labelsLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      { opacity: 0.9, attribution: 'Labels © Esri', maxZoom: 19 }
    );

    // Default layer
    streetLayer.addTo(map);

    // Layer control
    L.control.layers({
      "🗺️ Street": streetLayer,
      "🛰️ Satellite + Labels": L.layerGroup([satelliteLayer, labelsLayer]),
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [initialLat, initialLng]);

  // 🔍 SEARCH
  const handleSearch = async () => {
    if (!search.trim()) return;

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&countrycodes=ph&q=${encodeURIComponent(search)}`
      );
      const data = await res.json();

      if (data && data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lng = parseFloat(data[0].lon);

        if (!mapRef.current) return;

        mapRef.current.flyTo([lat, lng], 16);

        if (markerRef.current) {
          mapRef.current.removeLayer(markerRef.current);
        }

        markerRef.current = L.marker([lat, lng], { draggable: true })
          .addTo(mapRef.current)
          .bindPopup(data[0].display_name)
          .openPopup();

        onLocationSelect(lat, lng);
        setSelected(true);

        markerRef.current.on('dragend', () => {
          const pos = markerRef.current!.getLatLng();
          onLocationSelect(pos.lat, pos.lng);
        });
      } else {
        alert('Location not found');
      }
    } catch (err) {
      console.error('Search failed', err);
    }
  };

  // Auto-center
  useEffect(() => {
    if (!mapRef.current) return;

    let targetLat = initialLat;
    let targetLng = initialLng;

    if (municipality && barangay) {
      [targetLat, targetLng] = getLocationByMunicipalityBarangay(municipality, barangay);
    } else if (municipality) {
      const munCoords: Record<string, [number, number]> = {
        'Tagbilaran City': [9.65, 123.85],
        'Panglao': [9.60, 123.92],
        'Dauis': [9.63, 123.85],
      };
      [targetLat, targetLng] = munCoords[municipality] || [initialLat, initialLng];
    }

    mapRef.current.flyTo([targetLat, targetLng], 15);

    if (markerRef.current) {
      mapRef.current.removeLayer(markerRef.current);
      markerRef.current = null;
    }
  }, [municipality, barangay, initialLat, initialLng, getLocationByMunicipalityBarangay]);

  // Click map
  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;

    const handleClick = (e: any) => {
      const { lat, lng } = e.latlng;

      if (markerRef.current) {
        map.removeLayer(markerRef.current);
      }

      markerRef.current = L.marker([lat, lng], { draggable: true })
        .addTo(map)
        .bindPopup(`Lat: ${lat.toFixed(6)}<br/>Lng: ${lng.toFixed(6)}`)
        .openPopup();

      onLocationSelect(lat, lng);
      setSelected(true);

      markerRef.current.on('dragend', () => {
        const pos = markerRef.current!.getLatLng();
        onLocationSelect(pos.lat, pos.lng);
      });
    };

    map.on('click', handleClick);

    return () => {
      map.off('click', handleClick);
    };
  }, [onLocationSelect]);

  // Sync external location
  useEffect(() => {
    if (!mapRef.current || !selectedLocation) return;

    if (markerRef.current) {
      mapRef.current.removeLayer(markerRef.current);
    }

    markerRef.current = L.marker([selectedLocation.lat, selectedLocation.lng])
      .addTo(mapRef.current);
  }, [selectedLocation]);

  return (
    <div className="w-full">

      {/* 🔍 SEARCH BAR */}
      <div className="relative mb-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search location..."
          className="w-full px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E8533A]"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleSearch();
            }
          }}
        />
        <button
          type="button"
          onClick={handleSearch}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#E8533A]"
        >
          <i className="ri-search-line text-lg"></i>
        </button>
      </div>

      {/* 🗺 MAP */}
      <div 
        ref={mapContainerRef}
        className={className || "w-full h-64 rounded-lg border-2 border-dashed border-gray-300"}
        style={{ cursor: 'crosshair' }}
      />

      <p className="text-xs text-gray-500 mt-2 text-center">
        {selected ? 'Location selected' : 'Click map or search to pin location'}
      </p>
    </div>
  );
}