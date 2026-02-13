import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LandingPage from './pages/LandingPage';
import MemoryLane from './pages/MemoryLane';
import Occasions from './pages/Occasions';
import LoveLetter from './pages/LoveLetter';
import Header from './components/Header';

function AppContent() {
  const location = useLocation();

  return (
    <div className="min-h-screen w-full bg-surface relative overflow-hidden font-body text-stone-800">
      {/* Animated Background Gradient - Global */}
      <div className="fixed inset-0 bg-gradient-to-br from-secondary via-surface to-white animate-gradient-xy pointer-events-none opacity-60 z-0" />

      {/* Background Floating Elements (Subtle) - Global */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[45rem] h-[45rem] bg-rose-200/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[45rem] h-[45rem] bg-amber-100/30 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      <Header />

      <div className="relative z-10 w-full min-h-screen">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/memories" element={<MemoryLane />} />
            <Route path="/occasions" element={<Occasions />} />
            <Route path="/letter" element={<LoveLetter />} />
          </Routes>
        </AnimatePresence>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
