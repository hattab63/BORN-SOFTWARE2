
import React, { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import LandingPage from './components/LandingPage';
import DigitalBackground from './components/DigitalBackground';
import CustomCursor from './components/CustomCursor';
import CosmicFollow from './components/CosmicFollow';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Artificial delay for splash animation
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white">
      <CustomCursor />
      <div className="scanline"></div>
      
      {/* Background stays active throughout */}
      <DigitalBackground />
      <CosmicFollow />

      {loading ? (
        <SplashScreen />
      ) : (
        <LandingPage />
      )}
    </div>
  );
};

export default App;
