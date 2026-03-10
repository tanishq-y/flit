import { createContext, useContext, useReducer } from 'react';
import { platforms as platformData, getAvailablePlatforms, extractCity } from '../data/platforms';

const LocationContext = createContext();

const initialState = {
  coords: null,        // { lat, lng }
  address: '',
  city: '',
  locality: '',
  isSet: false,
  isLoading: false,
  error: null,
  platforms: platformData.map((p) => ({ ...p, available: false, connected: false })),
};

function locationReducer(state, action) {
  switch (action.type) {
    case 'LOADING':
      return { ...state, isLoading: true, error: null };
    case 'ERROR':
      return { ...state, isLoading: false, error: action.payload };
    case 'SET_LOCATION': {
      const { coords, address, city, locality } = action.payload;
      // Auto-detect which platforms serve this city
      const available = getAvailablePlatforms(city);
      const availableIds = new Set(available.map((p) => p.id));

      return {
        ...state,
        coords,
        address,
        city,
        locality,
        isSet: true,
        isLoading: false,
        error: null,
        platforms: platformData.map((p) => ({
          ...p,
          available: availableIds.has(p.id),
          connected: availableIds.has(p.id), // auto-connect available platforms
        })),
      };
    }
    case 'TOGGLE_PLATFORM':
      return {
        ...state,
        platforms: state.platforms.map((p) =>
          p.id === action.payload && p.available
            ? { ...p, connected: !p.connected }
            : p
        ),
      };
    case 'CONNECT_ALL':
      return {
        ...state,
        platforms: state.platforms.map((p) =>
          p.available ? { ...p, connected: true } : p
        ),
      };
    default:
      return state;
  }
}

// ═══════════════════════════════════════════════════
// Reverse geocode using OpenStreetMap Nominatim (free, no key)
// ═══════════════════════════════════════════════════
async function reverseGeocode(lat, lng) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1`,
      { headers: { 'Accept-Language': 'en' } }
    );
    const data = await res.json();
    const addr = data.address || {};

    const locality =
      addr.suburb || addr.neighbourhood || addr.hamlet || addr.village || addr.town || '';
    const city =
      addr.city || addr.town || addr.county || addr.state_district || addr.state || '';
    const state = addr.state || '';

    const displayParts = [locality, city, state].filter(Boolean);
    const displayAddress = displayParts.join(', ');

    return { displayAddress, city, locality };
  } catch {
    return { displayAddress: 'Location detected', city: '', locality: '' };
  }
}

export function LocationProvider({ children }) {
  const [state, dispatch] = useReducer(locationReducer, initialState);

  // GPS with high accuracy + reverse geocoding
  const detectLocation = () => {
    dispatch({ type: 'LOADING' });

    if (!navigator.geolocation) {
      dispatch({ type: 'ERROR', payload: 'Geolocation is not supported by this browser' });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const coords = { lat: latitude, lng: longitude };

        // Reverse geocode to get readable address
        const { displayAddress, city, locality } = await reverseGeocode(latitude, longitude);
        const detectedCity = city || extractCity(displayAddress);

        dispatch({
          type: 'SET_LOCATION',
          payload: { coords, address: displayAddress, city: detectedCity, locality },
        });
      },
      (error) => {
        let msg = 'Unable to detect location';
        switch (error.code) {
          case error.PERMISSION_DENIED:
            msg = 'Location permission denied. Please enter address manually.';
            break;
          case error.POSITION_UNAVAILABLE:
            msg = 'Location unavailable. Please enter address manually.';
            break;
          case error.TIMEOUT:
            msg = 'Location request timed out. Please try again.';
            break;
        }
        dispatch({ type: 'ERROR', payload: msg });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  // Manual address — forward geocode to get city
  const setManualAddress = async (addressText) => {
    dispatch({ type: 'LOADING' });

    try {
      // Try to geocode with Nominatim
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(addressText)}&format=json&addressdetails=1&limit=1&countrycodes=in`,
        { headers: { 'Accept-Language': 'en' } }
      );
      const results = await res.json();

      if (results.length > 0) {
        const r = results[0];
        const addr = r.address || {};
        const city = addr.city || addr.town || addr.county || addr.state_district || '';
        const locality = addr.suburb || addr.neighbourhood || '';
        const displayParts = [locality, city, addr.state].filter(Boolean);

        dispatch({
          type: 'SET_LOCATION',
          payload: {
            coords: { lat: parseFloat(r.lat), lng: parseFloat(r.lon) },
            address: displayParts.join(', ') || addressText,
            city: city.toLowerCase() || extractCity(addressText),
            locality,
          },
        });
      } else {
        // Fallback: use the text directly and try to extract city
        dispatch({
          type: 'SET_LOCATION',
          payload: {
            coords: null,
            address: addressText,
            city: extractCity(addressText),
            locality: '',
          },
        });
      }
    } catch {
      // Offline fallback
      dispatch({
        type: 'SET_LOCATION',
        payload: {
          coords: null,
          address: addressText,
          city: extractCity(addressText),
          locality: '',
        },
      });
    }
  };

  const togglePlatform = (platformId) => {
    dispatch({ type: 'TOGGLE_PLATFORM', payload: platformId });
  };

  const connectAll = () => {
    dispatch({ type: 'CONNECT_ALL' });
  };

  const connectedPlatforms = state.platforms.filter((p) => p.connected);
  const availablePlatforms = state.platforms.filter((p) => p.available);
  const connectedPlatformIds = connectedPlatforms.map((p) => p.id);

  return (
    <LocationContext.Provider
      value={{
        ...state,
        detectLocation,
        setManualAddress,
        togglePlatform,
        connectAll,
        connectedPlatforms,
        availablePlatforms,
        connectedPlatformIds,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error('useLocation must be used within LocationProvider');
  return ctx;
}
