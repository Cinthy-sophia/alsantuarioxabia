import { useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Carta from './components/Carta';
import Historia from './components/Historia';
import Contacto from './components/Contacto';
import Footer from './components/Footer';
import ReservationModal from './components/ReservationModal';
import MobileActionBar from './components/MobileActionBar';
import { colors } from './theme';

function App() {
  const [showReservationModal, setShowReservationModal] = useState(false);
  const openReservationModal = () => setShowReservationModal(true);
  const closeReservationModal = () => setShowReservationModal(false);

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.cream }}>
      <ReservationModal open={showReservationModal} onClose={closeReservationModal} />
      <Nav onReserve={openReservationModal} />
      <Hero onReserve={openReservationModal} />
      <Carta />
      <Historia />
      <Contacto onReserve={openReservationModal} />
      <Footer />
      <MobileActionBar onReserve={openReservationModal} />
    </div>
  );
}

export default App;
