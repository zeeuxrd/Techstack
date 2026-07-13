import React, { useEffect } from 'react';

export default function DetailsPanel({ skill, onClose }) {
  // Prevent body scrolling when the drawer is open
  useEffect(() => {
    if (skill) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [skill]);

  if (!skill) return null;

  const { text, bg, color, category, description, details } = skill;

  return (
    <div 
      className="details-backdrop"
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(15, 15, 17, 0.15)',
        backdropFilter: 'blur(5px)',
        WebkitBackdropFilter: 'blur(5px)',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'flex-end',
        animation: 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
      }}
    >
      {/* Side Drawer Content */}
      <div 
        className="details-drawer"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking drawer
        style={{
          width: '100%',
          maxWidth: '450px',
          height: '100%',
          backgroundColor: '#fbfbfa',
          borderLeft: '1px solid rgba(0,0,0,0.08)',
          boxShadow: '-10px 0 40px rgba(0,0,0,0.08)',
          padding: '2.5rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          animation: 'slideLeft 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards'
        }}
      >
        {/* Upper section */}
        <div>
          {/* Close button */}
          <button 
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '25px',
              right: '25px',
              border: 'none',
              background: 'rgba(0,0,0,0.05)',
              color: 'var(--color-text-dark)',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              fontSize: '1.2rem',
              fontWeight: 500,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'var(--transition-smooth)'
            }}
            className="close-btn"
          >
            ✕
          </button>

          {/* Category Tag */}
          <div style={{
            fontSize: '0.75rem',
            fontWeight: 800,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--color-text-dark)',
            opacity: 0.4,
            marginBottom: '1.5rem',
            fontFamily: 'var(--font-display)'
          }}>
            Challenge Node &bull; {category}
          </div>

          {/* Skill Representation Pill */}
          <div style={{ marginBottom: '2.5rem', display: 'flex' }}>
            <div style={{
              backgroundColor: bg,
              color: color,
              padding: '0.8rem 1.8rem',
              borderRadius: '40px',
              fontSize: '1.4rem',
              fontWeight: 800,
              fontFamily: 'var(--font-sans)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              display: 'inline-flex',
              alignItems: 'center'
            }}>
              {text}
            </div>
          </div>

          {/* Description */}
          <div style={{ marginBottom: '2rem' }}>
            <h4 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: '1.1rem',
              textTransform: 'uppercase',
              marginBottom: '0.5rem',
              letterSpacing: '0.02em',
              opacity: 0.8
            }}>
              Core Purpose
            </h4>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '1.05rem',
              lineHeight: 1.6,
              color: '#3a3a3e',
              fontWeight: 500
            }}>
              {description}
            </p>
          </div>

          {/* Timeline details */}
          <div style={{
            padding: '1.5rem',
            backgroundColor: 'rgba(0,0,0,0.02)',
            borderRadius: '12px',
            border: '1px solid rgba(0,0,0,0.03)'
          }}>
            <h4 style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: '1.1rem',
              textTransform: 'uppercase',
              marginBottom: '0.6rem',
              letterSpacing: '0.02em',
              opacity: 0.8
            }}>
              Day 10 Implementation
            </h4>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '1rem',
              lineHeight: 1.6,
              color: '#4e4e54'
            }}>
              {details}
            </p>
          </div>
        </div>

        {/* Action / Learn More Footer */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          marginTop: '2rem'
        }}>
          <button 
            onClick={onClose}
            style={{
              backgroundColor: 'var(--color-text-dark)',
              color: '#ffffff',
              border: 'none',
              padding: '16px 20px',
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: '0.95rem',
              letterSpacing: '0.05em',
              borderRadius: '8px',
              cursor: 'pointer',
              width: '100%',
              textTransform: 'uppercase',
              transition: 'var(--transition-smooth)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}
            className="action-btn"
          >
            Acknowledge Node
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideLeft {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }

        .close-btn:hover {
          background-color: rgba(0,0,0,0.1) !important;
          transform: scale(1.05);
        }

        .action-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(0,0,0,0.15) !important;
          filter: brightness(1.15);
        }

        .action-btn:active {
          transform: translateY(0);
        }

        /* Responsive Mobile Drawer Layout */
        @media (max-width: 600px) {
          .details-backdrop {
            justify-content: flex-end;
            align-items: flex-end;
          }
          .details-drawer {
            height: 80% !important;
            max-height: 80vh !important;
            border-left: none !important;
            border-top: 1px solid rgba(0,0,0,0.08);
            border-radius: 20px 20px 0 0;
            padding: 2rem 1.5rem !important;
            animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards !important;
          }
        }
      `}</style>
    </div>
  );
}
