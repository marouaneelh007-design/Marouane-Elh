import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DailySpecials from './components/DailySpecials';
import Menu from './components/Menu';
import PitmasterChat from './components/PitmasterChat';
import ReservationForm from './components/ReservationForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-smoke-950 min-h-screen selection:bg-amber-900 selection:text-white">
      <Navbar />
      <Hero />
      <DailySpecials />
      <Menu />
      <ReservationForm />
      <Footer />
      <PitmasterChat />
    </div>
  );
};

export default App;