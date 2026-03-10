import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, ArrowRight, Loader, AlertCircle, History, Clock } from 'lucide-react';
import { useLocation } from '../context/LocationContext';
import { useUser } from '../context/UserContext';

export default function LocationPage() {
  const {
    detectLocation,
    setManualAddress,
    platforms,
    togglePlatform,
    connectAll,
    availablePlatforms,
    isSet,
    isLoading,
    error,
    address,
    city,
    locality,
  } = useLocation();

  const {
    savedAddresses,
    saveAddress
  } = useUser();

  const navigate = useNavigate();
  const [step, setStep] = useState('location'); // 'location' | 'platforms'
  
  // Autocomplete state
  const [manualInput, setManualInput] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearchingBox, setIsSearchingBox] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const timeoutRef = useRef(null);

  // Auto-search Nominatim API for address suggestions
  useEffect(() => {
    if (!manualInput.trim()) {
      setSuggestions([]);
      return;
    }
    
    // Debounce 400ms
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(async () => {
      setIsSearchingBox(true);
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(manualInput)}&format=json&addressdetails=1&limit=4&countrycodes=in`,
          { headers: { 'Accept-Language': 'en' } }
        );
        const data = await res.json();
        setSuggestions(data);
        setShowDropdown(true);
      } catch (err) {
        setSuggestions([]);
      } finally {
        setIsSearchingBox(false);
      }
    }, 400);

    return () => clearTimeout(timeoutRef.current);
  }, [manualInput]);

  const handleGPS = () => {
    detectLocation();
  };

  // Watch for location being set → move to platforms step
  const shouldShowPlatforms = isSet && step === 'location';
  if (shouldShowPlatforms) {
    // auto-advance after location detected
    setTimeout(() => setStep('platforms'), 100);
  }

  const handleManual = (strToSearch) => {
    const term = typeof strToSearch === 'string' ? strToSearch : manualInput;
    if (!term.trim()) return;
    
    // Hide dropdown so it doesn't stay open over platforms
    setShowDropdown(false);
    setManualAddress(term.trim());
    
    // We save the address once we actually reach the platforms screen 
    // (handled via the context detecting it)
  };

  const handleSelectSuggestion = (suggestion) => {
    const addr = suggestion.display_name;
    const extractedCity = suggestion.address?.city || suggestion.address?.town || suggestion.address?.state_district || '';
    
    setManualInput(addr);
    setShowDropdown(false);
    setManualAddress(addr);
    saveAddress(addr, extractedCity);
  };

  const handleSelectSaved = (savedAddr) => {
    setManualInput(savedAddr.address);
    setShowDropdown(false);
    setManualAddress(savedAddr.address);
  };

  const handleContinue = () => {
    connectAll();
    navigate('/home');
  };

  const unavailablePlatforms = platforms.filter((p) => !p.available);

  return (
    <div className="location-page">
      <AnimatePresence mode="wait">
        {step === 'location' ? (
          <motion.div
            key="location"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <div className="location-page__brand">
              <div className="location-page__logo">
                fli<span>t</span>
              </div>
              <p className="location-page__tagline">
                Compare prices. Save more. Shop smart.
              </p>
            </div>

            <div className="location-page__card">
              <h1 className="location-page__title">Where do you want delivery?</h1>
              <p className="location-page__subtitle">
                We'll detect which quick-commerce brands serve your area
              </p>

              <button
                className="location-page__gps-btn"
                onClick={handleGPS}
                disabled={isLoading}
                id="gps-btn"
              >
                {isLoading ? (
                  <>
                    <Loader size={18} className="spin" />
                    Detecting your precise location…
                  </>
                ) : (
                  <>
                    <Navigation size={18} />
                    Use my current location
                  </>
                )}
              </button>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    display: 'flex',
                    alignItems: 'start',
                    gap: 'var(--sp-2)',
                    padding: 'var(--sp-3)',
                    marginTop: 'var(--sp-3)',
                    background: '#FFF0F0',
                    borderRadius: 'var(--radius-md)',
                    fontSize: 'var(--fs-sm)',
                    color: 'var(--danger)',
                  }}
                >
                  <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  {error}
                </motion.div>
              )}

              <div className="location-page__divider">or search area/city</div>

              <div style={{ position: 'relative', width: '100%' }}>
                <input
                  type="text"
                  className="location-page__manual-input"
                  placeholder="e.g. Koramangala, Bangalore"
                  value={manualInput}
                  onChange={(e) => setManualInput(e.target.value)}
                  onFocus={() => setShowDropdown(true)}
                  onKeyDown={(e) => e.key === 'Enter' && handleManual()}
                  id="address-input"
                />
                {isSearchingBox && (
                  <div style={{ position: 'absolute', right: 16, top: 16 }}>
                    <Loader size={16} className="spin" style={{ color: 'var(--text-muted)' }}/>
                  </div>
                )}

                {/* Autocomplete Dropdown */}
                <AnimatePresence>
                  {showDropdown && manualInput.trim() && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        right: 0,
                        background: 'var(--surface)',
                        borderRadius: 'var(--radius-md)',
                        boxShadow: 'var(--shadow-lg)',
                        zIndex: 10,
                        marginTop: 4,
                        maxHeight: '220px',
                        overflowY: 'auto',
                        border: '1px solid var(--border-light)',
                        textAlign: 'left'
                      }}
                    >
                      {suggestions.length > 0 ? (
                        suggestions.map((s) => (
                          <div
                            key={s.place_id}
                            style={{
                              padding: '12px',
                              borderBottom: '1px solid var(--border-light)',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'start',
                              gap: 8,
                              fontSize: 'var(--fs-sm)',
                              color: 'var(--text)'
                            }}
                            onClick={() => handleSelectSuggestion(s)}
                          >
                            <MapPin size={16} style={{ color: 'var(--text-muted)', flexShrink: 0, marginTop: 2 }} />
                            <div>{s.display_name}</div>
                          </div>
                        ))
                      ) : !isSearchingBox ? (
                        <div style={{ padding: '12px', color: 'var(--text-muted)', fontSize: 'var(--fs-sm)' }}>
                          No exact matches found. Press enter to search anyway.
                        </div>
                      ) : null}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Saved Addresses Quick Select */}
              {!manualInput.trim() && savedAddresses.length > 0 && (
                <div style={{ marginTop: 16, textAlign: 'left', width: '100%' }}>
                  <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-muted)', marginBottom: 8, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <History size={12} /> RECENT ADDRESSES
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {savedAddresses.slice(0, 2).map((addr) => (
                      <div
                        key={addr.id}
                        onClick={() => handleSelectSaved(addr)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          padding: '10px 12px',
                          background: 'var(--bg)',
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer',
                          fontSize: 'var(--fs-sm)',
                          border: '1px solid var(--border-light)'
                        }}
                      >
                        <Clock size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                        <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {addr.address}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                className="location-page__manual-btn"
                onClick={() => handleManual()}
                disabled={!manualInput.trim() || isLoading}
                id="set-address-btn"
                style={{ marginTop: 16 }}
              >
                {isLoading ? (
                  <Loader size={16} className="spin" />
                ) : (
                  <MapPin size={16} />
                )}
                Search & set location
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="platforms"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            style={{ width: '100%', maxWidth: 420 }}
          >
            <div className="location-page__card" style={{ maxWidth: '100%' }}>
              {/* Location summary */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--sp-2)',
                padding: 'var(--sp-3)',
                background: 'var(--primary-bg)',
                borderRadius: 'var(--radius-md)',
                marginBottom: 'var(--sp-4)',
                fontSize: 'var(--fs-sm)',
              }}>
                <MapPin size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--text)' }}>
                    📍 {locality || city || address}
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-xs)' }}>
                    {address}
                  </div>
                </div>
              </div>

              <div className="platforms-section" style={{ padding: 0 }}>
                <h2 className="platforms-section__title">
                  {availablePlatforms.length > 0
                    ? `🎉 ${availablePlatforms.length} platforms deliver here!`
                    : '😕 No platforms found'}
                </h2>
                <p className="platforms-section__subtitle">
                  {availablePlatforms.length > 0
                    ? 'We automatically detected brands serving your area. Tap to toggle.'
                    : 'Try a different city like Delhi, Mumbai, or Bangalore.'}
                </p>

                <div className="platforms-grid">
                  {/* Available platforms first */}
                  {platforms
                    .filter((p) => p.available)
                    .map((p, i) => (
                      <motion.div
                        key={p.id}
                        className={`platform-card ${p.connected ? 'platform-card--connected' : ''}`}
                        onClick={() => togglePlatform(p.id)}
                        whileTap={{ scale: 0.97 }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.06 }}
                      >
                        <div
                          className="platform-card__logo"
                          style={{ background: p.bgColor }}
                        >
                          {p.logo}
                        </div>
                        <div className="platform-card__info">
                          <div className="platform-card__name">{p.name}</div>
                          <div className="platform-card__tagline">
                            🕐 {p.baseETA[0]}–{p.baseETA[1]} min · {p.tagline}
                          </div>
                        </div>
                        <span
                          className={`platform-card__status ${
                            p.connected
                              ? 'platform-card__status--connected'
                              : 'platform-card__status--disconnected'
                          }`}
                        >
                          {p.connected ? '✓ On' : 'Off'}
                        </span>
                      </motion.div>
                    ))}

                  {/* Unavailable platforms — greyed out */}
                  {unavailablePlatforms.length > 0 && (
                    <div style={{
                      fontSize: 'var(--fs-xs)',
                      color: 'var(--text-muted)',
                      padding: 'var(--sp-3) 0 var(--sp-1)',
                      fontWeight: 600,
                    }}>
                      Not available in your area:
                    </div>
                  )}
                  {unavailablePlatforms.map((p) => (
                    <div
                      key={p.id}
                      className="platform-card"
                      style={{ opacity: 0.45, cursor: 'not-allowed' }}
                    >
                      <div
                        className="platform-card__logo"
                        style={{ background: '#f0f0f0' }}
                      >
                        {p.logo}
                      </div>
                      <div className="platform-card__info">
                        <div className="platform-card__name">{p.name}</div>
                        <div className="platform-card__tagline" style={{ color: 'var(--danger)' }}>
                          Not serving this area yet
                        </div>
                      </div>
                      <span className="platform-card__status platform-card__status--disconnected">
                        N/A
                      </span>
                    </div>
                  ))}
                </div>

                {availablePlatforms.length > 0 && (
                  <button
                    className="platforms-section__connect-all"
                    onClick={handleContinue}
                    id="continue-btn"
                  >
                    Continue with {availablePlatforms.length} platform{availablePlatforms.length > 1 ? 's' : ''}
                    <ArrowRight size={18} />
                  </button>
                )}

                <button
                  className="platforms-section__skip"
                  onClick={() => setStep('location')}
                  style={{ color: 'var(--primary)' }}
                >
                  ← Change location
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spinner animation CSS */}
      <style>{`
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
