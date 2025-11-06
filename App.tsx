import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Faculty from './components/Faculty';
import News from './components/News';
import Footer from './components/Footer';
import LegalInfo from './components/LegalInfo';
import TrialLesson from './components/TrialLesson';

function App() {
  const [isHighContrast, setIsHighContrast] = useState<boolean>(false);
  const [isLegalInfoVisible, setIsLegalInfoVisible] = useState<boolean>(false);

  useEffect(() => {
    const savedMode = localStorage.getItem('highContrast');
    const prefersHighContrast = window.matchMedia('(prefers-contrast: more)').matches;
    const initialMode = savedMode ? JSON.parse(savedMode) : prefersHighContrast;
    setIsHighContrast(initialMode);
  }, []);
  
  useEffect(() => {
    localStorage.setItem('highContrast', JSON.stringify(isHighContrast));
    if (isHighContrast) {
      document.documentElement.classList.add('high-contrast-html');
      document.body.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast-html');
      document.body.classList.remove('high-contrast');
    }
  }, [isHighContrast]);

  const toggleHighContrast = () => {
    setIsHighContrast(prev => !prev);
  };

  const showLegalInfo = () => {
    setIsLegalInfoVisible(true);
  };

  const hideLegalInfo = () => {
    setIsLegalInfoVisible(false);
  };

  return (
    <div className={`bg-gray-50 text-gray-800 transition-colors duration-300 ${isHighContrast ? 'high-contrast' : ''}`}>
      <Header 
        isHighContrast={isHighContrast} 
        toggleHighContrast={toggleHighContrast}
        showLegalInfo={showLegalInfo}
      />
      <main>
        <Hero />
        <About />
        <Programs />
        <Faculty />
        <News />
        <TrialLesson />
      </main>
      <Footer showLegalInfo={showLegalInfo} />
      {isLegalInfoVisible && <LegalInfo hideLegalInfo={hideLegalInfo} />}
    </div>
  );
}

export default App;