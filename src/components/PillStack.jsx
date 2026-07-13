import React, { useEffect, useRef } from 'react';
import Pill from './Pill';

export default function PillStack({ skills, onSelectSkill, selectedSkill }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const gsap = window.gsap;
    if (!gsap) return;

    const ctx = gsap.context(() => {
      const elements = containerRef.current.querySelectorAll('.pill-element');
      if (elements.length === 0) return;

      // Reset transforms before starting the animation, without wiping out React inline styles/CSS variables
      gsap.set(elements, { clearProps: "transform,opacity" });

      // Animate each pill cascading down from above with a snaky sway
      elements.forEach((el, index) => {
        gsap.fromTo(el,
          { 
            y: -700, 
            x: 0, 
            opacity: 0 
          },
          {
            y: 0,
            opacity: 1,
            duration: 2.2,
            ease: "power2.out",
            delay: index * 0.11, // Stagger delay to ripple the sway from top to bottom
            keyframes: [
              { x: -35, duration: 0.45, ease: "power1.inOut" },
              { x: 35, duration: 0.45, ease: "power1.inOut" },
              { x: -15, duration: 0.45, ease: "power1.inOut" },
              { x: 5, duration: 0.45, ease: "power1.inOut" },
              { x: 0, duration: 0.4, ease: "power2.out" }
            ]
          }
        );
      });
    }, containerRef);

    // Cleanup GSAP context on unmount
    return () => ctx.revert();
  }, [skills.length]); // Re-run when day or category filters change the skills count

  return (
    <div 
      ref={containerRef} 
      style={{
        position: 'relative',
        width: '100%',
        height: '650px',
        zIndex: 2,
        overflow: 'visible'
      }} 
      className="pill-stack-container"
    >
      {/* Render pills */}
      {skills.map((skill) => (
        <Pill
          key={skill.id}
          skill={skill}
          isSelected={selectedSkill?.id === skill.id}
          onSelect={() => onSelectSkill(skill)}
        />
      ))}

      <style>{`
        @media (max-width: 900px) {
          .pill-stack-container {
            height: 600px !important;
          }
        }
      `}</style>
    </div>
  );
}
