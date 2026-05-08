import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useTheme } from "../ThemeContext.tsx";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const customIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-violet.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

function FlyToLocation({ position }: { position: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(position, 13, { duration: 1.5 });
  }, [position, map]);
  return null;
}

function MapClickHandler({ onMapClick, onMapAnyClick }: {
  onMapClick: (latlng: L.LatLng) => void;
  onMapAnyClick: () => void;
}) {
  useMapEvents({
    click(e) {
      onMapAnyClick();
      onMapClick(e.latlng);
    },
  });
  return null;
}

interface Suggestion {
  display_name: string;
  lat: string;
  lon: string;
}

export default function SearchDevs() {
  const { theme } = useTheme();
  const [position, setPosition] = useState<[number, number]>([31.5204, 74.3587]);
  const [address, setAddress] = useState("Fetching your location...");
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [inputRect, setInputRect] = useState<DOMRect | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const isTypingRef = useRef(false); // 👈 tracks if user is actively typing

  const reverseGeocode = async (lat: number, lon: number) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&zoom=18&addressdetails=1`,
        { headers: { "User-Agent": "lumen-devfinder/1.0" } }
      );
      const data = await res.json();
      const a = data.address;
      const parts = [
        a.house_number,
        a.road || a.pedestrian || a.footway || a.path,
        a.neighbourhood || a.suburb || a.quarter,
        a.city || a.town || a.village || a.municipality || a.county,
        a.state,
        a.country,
      ].filter(Boolean);
      return parts.length > 0 ? parts.join(", ") : data.display_name || "Unknown Location";
    } catch {
      return "Unknown Location";
    }
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          setPosition([latitude, longitude]);
          const name = await reverseGeocode(latitude, longitude);
          setAddress(name);
          setQuery(name);
        },
        () => setAddress("Location permission denied")
      );
    }
  }, []);

  useEffect(() => {
    const updateRect = () => {
      if (inputRef.current) setInputRect(inputRef.current.getBoundingClientRect());
    };
    updateRect();
    window.addEventListener("scroll", updateRect);
    window.addEventListener("resize", updateRect);
    return () => {
      window.removeEventListener("scroll", updateRect);
      window.removeEventListener("resize", updateRect);
    };
  }, [showSuggestions]);

  // Only search when user is actively typing
  useEffect(() => {
    if (!isTypingRef.current) return;
    if (query.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=7&addressdetails=1&dedupe=1`,
          { headers: { "User-Agent": "lumen-devfinder/1.0" } }
        );
        const data = await res.json();
        setSuggestions(data);
        setShowSuggestions(true);
      } catch {
        setSuggestions([]);
      }
    }, 400);
  }, [query]);

  const handleSelect = (place: Suggestion) => {
    isTypingRef.current = false;
    setPosition([parseFloat(place.lat), parseFloat(place.lon)]);
    setAddress(place.display_name);
    setQuery(place.display_name.split(",")[0]);
    setSuggestions([]);
    setShowSuggestions(false);
    inputRef.current?.blur();
  };

  const handleMapClick = async (latlng: L.LatLng) => {
    isTypingRef.current = false;
    setPosition([latlng.lat, latlng.lng]);
    const name = await reverseGeocode(latlng.lat, latlng.lng);
    setAddress(name);
    setQuery(name.split(",")[0]);
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const clearSearch = () => {
    isTypingRef.current = true;
    setQuery("");
    setSuggestions([]);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">

      {/* FULL PAGE MAP */}
      <div className="absolute inset-0 z-0">
        <MapContainer
          center={position}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url={
              theme === "dark"
                ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            }
          />
          <Marker position={position} icon={customIcon}>
            <Popup>
              <span className="text-sm font-semibold">{address}</span>
            </Popup>
          </Marker>
          <FlyToLocation position={position} />
          <MapClickHandler
            onMapClick={handleMapClick}
            onMapAnyClick={() => {
              isTypingRef.current = false;
              setSuggestions([]);
              setShowSuggestions(false);
              inputRef.current?.blur();
            }}
          />
        </MapContainer>
      </div>

      {/* FLOATING UI ON TOP OF MAP */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="pointer-events-auto pt-24 px-4 flex flex-col items-center gap-3">

          {/* Address display */}
          <div className="bg-white/90 backdrop-blur-md rounded-2xl px-5 py-2.5 shadow-lg border border-white/40 max-w-lg w-full text-center">
            <p className="text-xs text-gray-400 font-medium uppercase tracking-widest mb-0.5">📍 Current Location</p>
            <p className="text-sm font-semibold text-gray-800 truncate">{address}</p>
          </div>

          {/* Search input */}
          <div className="relative max-w-lg w-full">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                isTypingRef.current = true; // 👈 only set true when user types
                setQuery(e.target.value);
              }}
              onBlur={() => setTimeout(() => {
                setSuggestions([]);
                setShowSuggestions(false);
              }, 300)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  if (suggestions.length > 0) handleSelect(suggestions[0]);
                  else { setShowSuggestions(false); inputRef.current?.blur(); }
                }
                if (e.key === "Escape") {
                  setShowSuggestions(false);
                  inputRef.current?.blur();
                }
              }}
              placeholder="Search any location..."
              className="w-full bg-white/90 backdrop-blur-md border-2 border-white/60 focus:border-purple-400 rounded-2xl px-5 py-4 pr-12 text-sm outline-none transition-all placeholder:text-gray-400 shadow-lg font-medium text-gray-800"
            />
            {query.length > 0 && (
              <button
                onMouseDown={clearSearch}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 text-lg font-bold transition-colors"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      {/* SUGGESTIONS PORTAL */}
      {showSuggestions && suggestions.length > 0 && inputRect &&
        createPortal(
          <div
            style={{
              position: "fixed",
              top: inputRect.bottom + 8,
              left: inputRect.left,
              width: inputRect.width,
              zIndex: 999999,
            }}
            className="bg-white/95 backdrop-blur-md border border-white/40 rounded-2xl overflow-hidden shadow-2xl"
          >
            {suggestions.map((s, i) => (
              <button
                key={i}
                onMouseDown={() => handleSelect(s)}
                className="w-full text-left px-5 py-3 text-sm hover:bg-purple-50 transition-colors border-b border-gray-100 last:border-0 text-gray-800"
              >
                📍 {s.display_name}
              </button>
            ))}
          </div>,
          document.body
        )
      }
    </div>
  );
}