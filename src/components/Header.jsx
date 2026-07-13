import React, { useState } from 'react';

export default function Header({ 
  activeCategory, 
  onSelectCategory, 
  currentDay, 
  onChangeDay,
  menuOpen,
  setMenuOpen 
}) {
  const [showDaySelector, setShowDaySelector] = useState(false);
  const categories = ['ANIMATION', 'FUN & INTERESTING', 'CHALLENGING'];

  const handleDaySelect = (day) => {
    onChangeDay(day);
    setShowDaySelector(false);
  };

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0.5rem 0',
      position: 'relative',
      zIndex: 10,
      width: '100%'
    }}>
      {/* Left Area: Day Display & Dropdown selector */}
      <div style={{ position: 'relative' }}>
        <button 
          onClick={() => setShowDaySelector(!showDaySelector)}
          style={{
            fontFamily: 'var(--font-accent)',
            fontSize: '2rem',
            fontWeight: 500,
            textTransform: 'uppercase',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--color-text-dark)',
            padding: '5px 10px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'var(--transition-smooth)',
            userSelect: 'none'
          }}
          className="day-button"
        >
          DAY {currentDay}
          <span style={{ fontSize: '1rem', opacity: 0.5, transform: showDaySelector ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>▼</span>
        </button>

        {showDaySelector && (
          <div style={{
            position: 'absolute',
            top: '110%',
            left: 0,
            backgroundColor: '#ffffff',
            border: '1px solid rgba(0,0,0,0.1)',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
            padding: '12px',
            width: '240px',
            zIndex: 100,
            fontFamily: 'var(--font-sans)',
            animation: 'scaleIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards'
          }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, opacity: 0.5, marginBottom: '8px', textTransform: 'uppercase' }}>
              Select Challenge Day:
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px' }}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(day => (
                <button
                  key={day}
                  onClick={() => handleDaySelect(day)}
                  style={{
                    padding: '8px 0',
                    border: 'none',
                    borderRadius: '6px',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    backgroundColor: currentDay === day ? 'var(--color-text-dark)' : '#f0efea',
                    color: currentDay === day ? '#ffffff' : 'var(--color-text-dark)',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  {day}
                </button>
              ))}
            </div>
            <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>
                💡 Days 1-9 show the tech stack progression.
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Filter Navigation */}
      <nav className="desktop-nav" style={{
        display: 'flex',
        gap: '4rem',
        alignItems: 'center'
      }}>
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              style={{
                fontFamily: 'var(--font-accent)',
                fontSize: '1rem',
                fontWeight: 500,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--color-text-dark)',
                padding: '8px 0',
                position: 'relative',
                opacity: activeCategory === 'ALL' ? 1 : isActive ? 1 : 0.35,
                transition: 'var(--transition-smooth)'
              }}
            >
              {category}
              {isActive && (
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '100%',
                  height: '3px',
                  backgroundColor: 'var(--color-text-dark)',
                  borderRadius: '2px',
                  animation: 'scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }} />
              )}
            </button>
          );
        })}
      </nav>

      {/* Mobile Menu Trigger */}
      <button 
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          fontFamily: 'var(--font-accent)',
          fontSize: '0.9rem',
          fontWeight: 500,
          letterSpacing: '0.05em',
          backgroundColor: 'var(--color-text-dark)',
          color: '#ffffff',
          border: 'none',
          padding: '8px 20px',
          cursor: 'pointer',
          borderRadius: '4px',
          textTransform: 'uppercase',
          transition: 'var(--transition-smooth)',
          display: 'none' // Controlled via responsive CSS styles injected down
        }}
      >
        {menuOpen ? 'CLOSE' : 'MENU'}
      </button>

      {/* Mobile Dropdown Panel */}
      {menuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          right: 0,
          width: '100%',
          backgroundColor: 'var(--bg-paper)',
          borderBottom: '1px solid rgba(0,0,0,0.1)',
          padding: '1.5rem 1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          zIndex: 99,
          boxShadow: '0 10px 20px rgba(0,0,0,0.05)',
          animation: 'fadeInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
        }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, opacity: 0.5, letterSpacing: '0.05em' }}>CATEGORIES</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  onSelectCategory(category);
                  setMenuOpen(false);
                }}
                style={{
                  fontFamily: 'var(--font-accent)',
                  fontSize: '1rem',
                  fontWeight: 500,
                  textAlign: 'left',
                  textTransform: 'uppercase',
                  background: activeCategory === category ? '#eae9e2' : 'none',
                  border: 'none',
                  padding: '12px 16px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  color: 'var(--color-text-dark)',
                  opacity: activeCategory === 'ALL' || activeCategory === category ? 1 : 0.5,
                  transition: 'var(--transition-smooth)',
                  width: '100%'
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* CSS Injection for Desktop/Mobile responsive rules */}
      <style>{`
        @media (max-width: 900px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
        
        .day-button:hover {
          background-color: rgba(0,0,0,0.04) !important;
        }
      `}</style>
    </header>
  );
}
