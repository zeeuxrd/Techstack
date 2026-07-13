import React from 'react';

export default function Pill({ skill, isSelected, onSelect }) {
  const { id, text, bg, color, desktopPos, mobilePos, delay, isDimmed } = skill;

  // Custom styling attributes to feed CSS custom properties
  const customStyles = {
    '--mobile-left': mobilePos.left,
    '--mobile-top': mobilePos.top,
    '--desktop-left': desktopPos.left,
    '--desktop-top': desktopPos.top,
    '--pill-bg': bg,
    '--pill-color': color,
    '--animation-delay': `${delay}s`,
    
    // Injecting standard inline styles for static fields
    backgroundColor: bg,
    color: color,
    cursor: 'pointer',
    pointerEvents: 'auto', // Enable pointer events for pills inside the disabled stack
    position: 'absolute',
    border: 'none',
    borderRadius: '40px',
    padding: '0.8rem 1.8rem',
    fontFamily: 'var(--font-accent)',
    fontSize: '18px',
    fontWeight: 400,
    boxShadow: isSelected ? '0 10px 25px rgba(0, 0, 0, 0.15)' : '0 4px 10px rgba(0,0,0,0.05)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'var(--transition-spring)',
    userSelect: 'none',
    opacity: isDimmed ? 0.15 : 1,
    transform: isDimmed 
      ? 'scale(0.92)' 
      : isSelected 
        ? 'translateY(-10px) scale(1.05)' 
        : 'none',
  };

  return (
    <button
      className={`pill-element ${isDimmed ? 'dimmed' : ''} ${isSelected ? 'selected' : ''}`}
      onClick={onSelect}
      style={customStyles}
    >
      {text}
      
      {/* Little selection dot marker if active */}
      {isSelected && (
        <span style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: color,
          marginLeft: '8px',
          display: 'inline-block',
          animation: 'scaleIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }} />
      )}

      <style>{`
        .pill-element {
          left: var(--mobile-left);
          top: var(--mobile-top);
          white-space: nowrap;
        }

        .pill-element:hover {
          transform: translateY(-8px) scale(1.04) rotate(-0.5deg) !important;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12) !important;
          z-index: 10;
        }

        .pill-element:active {
          transform: translateY(-3px) scale(0.98) !important;
        }

        @media (min-width: 901px) {
          .pill-element {
            left: var(--desktop-left);
            top: var(--desktop-top);
            padding: 0.9rem 2.2rem;
            font-size: 1.3rem;
          }
        }

        @media (max-width: 600px) {
          .pill-element {
            padding: 0.7rem 1.4rem;
            font-size: 1rem;
          }
        }
      `}</style>
    </button>
  );
}
