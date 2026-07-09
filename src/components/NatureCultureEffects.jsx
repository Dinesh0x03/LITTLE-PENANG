import React, { useEffect, useState } from 'react';

// SVG components to render Penang elements
const LanternSVG = ({ className }) => (
  <svg className={`lantern-svg ${className}`} viewBox="0 0 100 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Hanging String */}
    <line x1="50" y1="0" x2="50" y2="40" stroke="#bfa260" strokeWidth="3" />
    {/* Lantern Cap */}
    <path d="M30 40H70V50H30V40Z" fill="#bfa260" />
    {/* Lantern Body */}
    <ellipse cx="50" cy="100" rx="35" ry="50" fill="#c8321a" stroke="#a92f1b" strokeWidth="2" />
    {/* Golden Stripes */}
    <path d="M50 50C38 75 38 125 50 150" stroke="#bfa260" strokeWidth="2" />
    <path d="M50 50C62 75 62 125 50 150" stroke="#bfa260" strokeWidth="2" />
    <line x1="50" y1="50" x2="50" y2="150" stroke="#bfa260" strokeWidth="2" />
    {/* Lantern Bottom Cap */}
    <path d="M35 150H65V158H35V150Z" fill="#bfa260" />
    {/* Gold Tassel connection */}
    <circle cx="50" cy="164" r="6" fill="#bfa260" />
    {/* Golden Hanging Tassels */}
    <path d="M46 170V200M50 170V205M54 170V200" stroke="#bfa260" strokeWidth="3" />
  </svg>
);

const HibiscusSVG = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Red/Pink Hibiscus Petals (Malaysia Bunga Raya) */}
    <path d="M12 12C9.5 7.5 5.5 8.5 7 11C8.5 13.5 10 13 12 12Z" fill="#e05a76" opacity="0.85" />
    <path d="M12 12C14.5 7.5 18.5 8.5 17 11C15.5 13.5 14 13 12 12Z" fill="#e05a76" opacity="0.85" />
    <path d="M12 12C9 14.5 9 19.5 11.5 18.5C14 17.5 13 15 12 12Z" fill="#e24364" opacity="0.9" />
    <path d="M12 12C15 14.5 15 19.5 12.5 18.5C10 17.5 11 15 12 12Z" fill="#e24364" opacity="0.9" />
    <path d="M12 12C7.5 13 6.5 15 8.5 16C10.5 17 11.5 14 12 12Z" fill="#e05a76" opacity="0.85" />
    {/* Yellow Pistil/Stamen */}
    <path d="M12 12C12.5 9 14 6 15 4.5" stroke="#eab308" strokeWidth="2" strokeLinecap="round" />
    <circle cx="15" cy="4.5" r="2.5" fill="#facc15" />
    <circle cx="13.5" cy="6.5" r="1.5" fill="#facc15" />
    <circle cx="11.5" cy="8.5" r="1" fill="#facc15" />
  </svg>
);

const LeafSVG = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Tropical Fern/Palm leaf outline */}
    <path d="M2 22C6 18 18 6 22 2" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 16C11 13 15 13 16 11" stroke="#22c55e" strokeWidth="1.2" />
    <path d="M6 18C9 15 13 15 14 13" stroke="#22c55e" strokeWidth="1.2" />
    <path d="M10 14C13 11 17 11 18 9" stroke="#22c55e" strokeWidth="1.2" />
    <path d="M12 12C15 9 19 9 20 7" stroke="#22c55e" strokeWidth="1.2" />
    <path d="M14 10C17 7 21 7 22 5" stroke="#22c55e" strokeWidth="1.2" />
  </svg>
);

const ButterflySVG = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Butterfly (Yellow/Orange graphic) */}
    <path d="M10 8C9 5 5 4 6 8C7 12 10 10 10 8Z" fill="#f97316" />
    <path d="M10 8C11 5 15 4 14 8C13 12 10 10 10 8Z" fill="#f97316" />
    <path d="M10 8C9 10 7 12 8 13C9 14 10 11 10 8Z" fill="#fbbf24" />
    <path d="M10 8C11 10 13 12 12 13C11 14 10 11 10 8Z" fill="#fbbf24" />
    {/* Antennae */}
    <path d="M9 5C8.5 3 9 2.5 9 2" stroke="#4b5563" strokeWidth="0.8" />
    <path d="M11 5C11.5 3 11 2.5 11 2" stroke="#4b5563" strokeWidth="0.8" />
  </svg>
);

const UmbrellaSVG = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C8.5 2 6 4.5 6 8C6 11.5 8.5 14 12 14C15.5 14 18 11.5 18 8C18 4.5 15.5 2 12 2Z" fill="#f59e0b" opacity="0.9" />
    <path d="M12 14V22" stroke="#a16207" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M8.5 8C9.5 5 10.7 3.3 12 2" stroke="#fef3c7" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M15.5 8C14.5 5 13.3 3.3 12 2" stroke="#fef3c7" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M12 14L9.2 18.5" stroke="#b45309" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M12 14L14.8 18.5" stroke="#b45309" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

const KiteSVG = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 19L11 3L19 19L11 14L3 19Z" fill="#ef4444" opacity="0.9" />
    <path d="M11 14V3" stroke="#fbbf24" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M11 14L7 16.5" stroke="#fbbf24" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M11 14L15 16.5" stroke="#fbbf24" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M11 3L10.2 5.8" stroke="#fff7ed" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

const TrishawSVG = () => (
  <svg viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Traditional Penang Beca/Trishaw outline */}
    {/* Wheels */}
    <circle cx="25" cy="45" r="10" stroke="currentColor" strokeWidth="2" />
    <circle cx="25" cy="45" r="2" fill="currentColor" />
    <circle cx="75" cy="45" r="10" stroke="currentColor" strokeWidth="2" />
    <circle cx="75" cy="45" r="2" fill="currentColor" />
    <circle cx="45" cy="45" r="8" stroke="currentColor" strokeWidth="1.5" />
    
    {/* Passenger Carriage (front/middle structure) */}
    <path d="M15 35H38C38 35 42 20 30 18C18 16 12 25 15 35Z" stroke="currentColor" strokeWidth="2" fill="var(--color-cream-card)" />
    {/* Carriage Hood/Canopy */}
    <path d="M12 22C18 12 35 12 35 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    
    {/* Frame/Rider Area */}
    <line x1="38" y1="35" x2="65" y2="35" stroke="currentColor" strokeWidth="2" />
    <line x1="65" y1="35" x2="75" y2="45" stroke="currentColor" strokeWidth="2" />
    <line x1="60" y1="25" x2="65" y2="35" stroke="currentColor" strokeWidth="2" />
    {/* Seat post */}
    <line x1="60" y1="25" x2="52" y2="38" stroke="currentColor" strokeWidth="2" />
    {/* Rider Seat */}
    <path d="M57 25H63" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    {/* Handlebars */}
    <path d="M48 20H54V24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    
    {/* Connecting lines */}
    <line x1="25" y1="45" x2="45" y2="45" stroke="currentColor" strokeWidth="1.5" />
    <line x1="45" y1="45" x2="65" y2="35" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export function HangingLanterns() {
  return (
    <>
      <div className="lantern-container lantern-left">
        <LanternSVG />
        <LanternSVG className="delayed" />
      </div>
      <div className="lantern-container lantern-right">
        <LanternSVG className="delayed" />
        <LanternSVG />
      </div>
    </>
  );
}

export function NatureFloaters() {
  const [floaters, setFloaters] = useState([]);

  useEffect(() => {
    const items = [...Array(12)].map((_, i) => {
      const types = ['hibiscus', 'leaf', 'butterfly', 'kite', 'umbrella'];
      const type = types[Math.floor(Math.random() * types.length)];
      return {
        id: i,
        type,
        left: Math.random() * 95 + '%',
        delay: Math.random() * 15 + 's',
        duration: (10 + Math.random() * 10) + 's',
        size: (0.7 + Math.random() * 0.8)
      };
    });
    setFloaters(items);
  }, []);

  return (
    <>
      {floaters.map(item => (
        <div
          key={item.id}
          className={`nature-floater nature-floater--${item.type}`}
          style={{
            left: item.left,
            animationDelay: item.delay,
            animationDuration: item.duration,
            bottom: '-50px',
            ['--floater-scale']: item.size,
            animationName: item.type === 'kite'
              ? 'kite-drift'
              : item.type === 'umbrella'
                ? 'umbrella-sway'
                : 'float-and-fade'
          }}
        >
          {item.type === 'hibiscus' && <HibiscusSVG />}
          {item.type === 'leaf' && <LeafSVG />}
          {item.type === 'butterfly' && <ButterflySVG />}
          {item.type === 'umbrella' && <UmbrellaSVG />}
          {item.type === 'kite' && <KiteSVG />}
        </div>
      ))}
    </>
  );
}

export function TrishawDivider() {
  return (
    <div className="trishaw-divider-container" style={{ margin: '40px 0' }}>
      <div className="trishaw-road-line"></div>
      <div className="trishaw-svg-wrapper">
        <TrishawSVG />
      </div>
      <div style={{ position: 'absolute', right: '30px', bottom: '10px', fontSize: '9px', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 'bold', letterSpacing: '1px' }}>
        Heritage Ride George Town &mdash;&mdash;&gt;
      </div>
    </div>
  );
}

// Steam overlay component for warm food items
export function CookingSteam() {
  return (
    <div className="steam-effect">
      <div className="steam-line"></div>
      <div className="steam-line"></div>
      <div className="steam-line"></div>
    </div>
  );
}
