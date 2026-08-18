import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { WelcomeScreen } from './components/WelcomeScreen';
import { AssessmentFlow } from './components/AssessmentFlow';
import { ResultsDashboard } from './components/ResultsDashboard';
import { MethodologyModal } from './components/MethodologyModal';
import { EmergencyModal } from './components/EmergencyModal';

export function App() {
  const [currentView, setCurrentView] = useState('welcome'); // 'welcome' | 'assessment' | 'results'
  const [answers, setAnswers] = useState({});
  const [theme, setTheme] = useState('light');
  const [isMethodologyOpen, setIsMethodologyOpen] = useState(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);

  // Sync theme with document attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleStart = () => {
    setAnswers({});
    setCurrentView('assessment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAssessmentComplete = (finalAnswers) => {
    setAnswers(finalAnswers);
    setCurrentView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentView('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-wrapper">
      {/* Top Header */}
      <Header
        onReset={handleReset}
        onOpenEmergency={() => setIsEmergencyOpen(true)}
        onOpenMethodology={() => setIsMethodologyOpen(true)}
        theme={theme}
        toggleTheme={toggleTheme}
        inAssessment={currentView !== 'welcome'}
      />

      {/* Main Content Body */}
      <main className="main-content">
        {currentView === 'welcome' && (
          <WelcomeScreen
            onStart={handleStart}
            onOpenMethodology={() => setIsMethodologyOpen(true)}
          />
        )}

        {currentView === 'assessment' && (
          <AssessmentFlow
            onComplete={handleAssessmentComplete}
          />
        )}

        {currentView === 'results' && (
          <ResultsDashboard
            answers={answers}
            onRestart={handleStart}
          />
        )}
      </main>

      {/* Modals */}
      <MethodologyModal
        isOpen={isMethodologyOpen}
        onClose={() => setIsMethodologyOpen(false)}
      />

      <EmergencyModal
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
      />
    </div>
  );
}

export default App;
