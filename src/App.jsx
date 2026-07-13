import React, { useState } from 'react';
import Header from './components/Header';
import Title from './components/Title';
import PillStack from './components/PillStack';
import DetailsPanel from './components/DetailsPanel';
import { skillsData } from './data/skills';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [currentDay, setCurrentDay] = useState(10);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Filter skills based on both:
  // 1. Current day (e.g., lower days have fewer skills, simulating progression)
  // 2. Active category filter
  const getFilteredSkills = () => {
    // Slice skills to simulate timeline progress based on selected day
    // Day 1: 3 skills, Day 5: 8 skills, Day 10: all 15 skills
    const limit = currentDay === 1 ? 3 : currentDay <= 4 ? 6 : currentDay <= 7 ? 10 : skillsData.length;
    const dayFiltered = skillsData.slice(0, limit);

    if (activeCategory === 'ALL') {
      return dayFiltered;
    }
    return dayFiltered.map(skill => ({
      ...skill,
      // Keep it, but mark whether it is highlighted/active
      isDimmed: skill.category !== activeCategory
    }));
  };

  const handleSelectSkill = (skill) => {
    setSelectedSkill(skill);
  };

  const handleToggleCategory = (category) => {
    if (activeCategory === category) {
      setActiveCategory('ALL'); // Reset if clicked again
    } else {
      setActiveCategory(category);
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      padding: '2rem 1.5rem',
      position: 'relative',
      maxWidth: '1600px',
      margin: '0 auto',
      width: '100%'
    }}>
      <Header 
        activeCategory={activeCategory} 
        onSelectCategory={handleToggleCategory}
        currentDay={currentDay}
        onChangeDay={setCurrentDay}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />
      
      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        position: 'relative',
        minHeight: 'calc(100vh - 120px)',
        marginTop: '20px'
      }}>
        {/* Large Background-Layer Title */}
        <Title currentDay={currentDay} />

        {/* Curved Floating Pill Stack */}
        <PillStack 
          skills={getFilteredSkills()} 
          onSelectSkill={handleSelectSkill}
          selectedSkill={selectedSkill}
        />
      </main>

      {/* Slide-out details drawer */}
      <DetailsPanel 
        skill={selectedSkill} 
        onClose={() => setSelectedSkill(null)} 
      />
    </div>
  );
}
