import React from 'react';

export default function Title({ currentDay }) {
  return (
    <div style={{
      position: 'absolute',
      bottom: '5%',
      left: 0,
      width: '100%',
      zIndex: 1,
      pointerEvents: 'none',
      userSelect: 'none',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      color: 'var(--color-text-dark)',
      lineHeight: 0.82,
      letterSpacing: '-0.05em',
      textTransform: 'uppercase'
    }} className="title-container">
      
      {/* Desktop Layout Layout */}
      <h1 className="desktop-title" style={{
        fontSize: 'clamp(6rem, 12vw, 11rem)',
        margin: 0,
        padding: 0,
        display: 'block'
      }}>
        <div>30 DAYS</div>
        <div>CHALLENGE</div>
      </h1>

      {/* Mobile Layout Layout */}
      <h1 className="mobile-title" style={{
        fontSize: 'clamp(2.6rem, 15vw, 6.5rem)',
        margin: 0,
        padding: 0,
        display: 'none'
      }}>
        <div>30</div>
        <div>DAYS</div>
        <div>CHALLENGE</div>
      </h1>

      <style>{`
        @media (max-width: 900px) {
          .desktop-title {
            display: none !important;
          }
          .mobile-title {
            display: block !important;
          }
          .title-container {
            bottom: 4% !important;
          }
        }
      `}</style>
    </div>
  );
}
