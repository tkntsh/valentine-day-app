import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import NameInput from './components/NameInput';
import PersonalizedMessage from './components/PersonalizedMessage';
import GiftReveal from './components/GiftReveal';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

/**
 * Main App Component
 * Orchestrates the Valentine's Day experience flow
 */
function App() {
  const [userName, setUserName] = useState('');
  const [showMessage, setShowMessage] = useState(false);
  const [showGift, setShowGift] = useState(false);

  const handleNameSubmit = (name) => {
    setUserName(name);
    setShowMessage(true);
  };

  const handleRevealGift = () => {
    setShowGift(true);
  };

  return (
    <>
      {/* Particle Background */}
      <div className="particles">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>

      {/* Theme Toggle */}
      <ThemeToggle />

      {/* Main Content */}
      <div className="app-container">
        <AnimatePresence mode="wait">
          {!showMessage ? (
            // Step 1: Name Input
            <NameInput key="name-input" onSubmit={handleNameSubmit} />
          ) : !showGift ? (
            // Step 2: Personalized Message
            <PersonalizedMessage
              key="message"
              name={userName}
              onRevealGift={handleRevealGift}
            />
          ) : (
            // Step 3: Gift Reveal
            <GiftReveal key="gift-reveal" />
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export default App;
