'use client';

import React from 'react';
import { X, Navigation, MapPin } from 'lucide-react';

interface MapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MapModal({ isOpen, onClose }: MapModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Close map modal">
          <X size={20} />
        </button>

        <h2 className="modal-title" style={{ marginBottom: '6px' }}>Our Location</h2>
        <p className="modal-subtitle">Find Little Penang in the heart of Sheffield City Centre.</p>

        {/* Customized Stylized Map Mockup Graphic */}
        <div className="map-mockup-wrapper">
          <div className="map-custom-graphic">
            {/* Roads */}
            <div className="map-road-h">
              <span style={{ fontSize: '9px', color: '#999', position: 'absolute', left: '10px', top: '12px', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.5px' }}>
                Fitzalan Square
              </span>
            </div>
            
            <div className="map-road-v">
              <span style={{ fontSize: '9px', color: '#999', position: 'absolute', left: '12px', top: '20px', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.5px', transform: 'rotate(90deg)' }}>
                Pond Street
              </span>
            </div>

            {/* Other Landmarks */}
            <div style={{ position: 'absolute', left: '10%', top: '15%', padding: '6px 12px', backgroundColor: '#d1e2c4', borderRadius: '4px', border: '1px solid #b8cca9', fontSize: '11px', fontWeight: '700', color: '#566649' }}>
              Sheffield Hallam Univ.
            </div>

            <div style={{ position: 'absolute', right: '10%', bottom: '15%', padding: '6px 12px', backgroundColor: '#e2d5c4', borderRadius: '4px', border: '1px solid #cca9a9', fontSize: '11px', fontWeight: '700', color: '#7a5a5a' }}>
              Train Station (5m walk)
            </div>

            {/* Pulse Pin */}
            <div className="map-destination-pin">
              <MapPin size={36} fill="var(--color-orange-red)" color="var(--color-text-light)" />
              <div className="map-pin-pulse"></div>
              
              <div style={{ backgroundColor: 'var(--color-green-dark)', color: 'var(--color-text-light)', padding: '4px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: '700', marginTop: '6px', whiteSpace: 'nowrap', boxShadow: '0 4px 8px rgba(0,0,0,0.2)' }}>
                Little Penang (Blend Hall)
              </div>
            </div>

          </div>
        </div>

        {/* Directions Details */}
        <div className="map-directions-details">
          <h4>How to Find Us</h4>
          <p style={{ marginBottom: '12px' }}>
            We are located inside the popular <strong>Blend Family Food Hall</strong> in Sheffield City Centre, just a few minutes walk from key spots:
          </p>
          <ul style={{ paddingLeft: '20px', fontSize: '14px', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li>🚶 <strong>By Foot:</strong> 5-minute walk from Sheffield Train Station, heading towards Fitzalan Square.</li>
            <li>🚗 <strong>Parking:</strong> Discounted parking is available at the Q-Park Castlegate (S1 2BQ). Ask our staff for the discount code.</li>
            <li>🚪 <strong>Entrance:</strong> Main glass doors on the corner of the food hall. Find our counter near the central craft beer bar!</li>
          </ul>
        </div>

        {/* Action Button to Open Google Maps */}
        <a 
          href="https://maps.google.com/?q=Blend+Family+Food+Hall+Sheffield" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn btn-secondary" 
          style={{ width: '100%', marginTop: '24px' }}
        >
          <Navigation size={14} style={{ marginRight: '6px' }} />
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
