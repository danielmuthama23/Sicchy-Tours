import { useState } from 'react';
import { AppProvider, useApp } from './hooks/useApp.jsx';
import AuthScreen      from './components/auth/AuthScreen.jsx';
import TopBar          from './components/layout/TopBar.jsx';
import BottomNav       from './components/layout/BottomNav.jsx';
import HomeScreen      from './components/marketplace/HomeScreen.jsx';
import DetailScreen    from './components/marketplace/DetailScreen.jsx';
import WishlistScreen  from './components/marketplace/WishlistScreen.jsx';
import MyTripsScreen   from './components/marketplace/MyTripsScreen.jsx';
import ProfileScreen   from './components/marketplace/ProfileScreen.jsx';
import BookingScreen   from './components/booking/BookingScreen.jsx';
import ChatOverlay     from './components/ai/ChatOverlay.jsx';
import { Toast }       from './components/layout/UI.jsx';

// Screens that use the shell (top bar + bottom nav)
const SHELL_SCREENS = ['home', 'wishlist', 'mytrips', 'profile'];

function Inner() {
  const { screen, toast, chatOpen, setChatOpen } = useApp();
  const [showChat, setShowChat] = useState(false);

  const openChat = () => setShowChat(true);
  const closeChat = () => setShowChat(false);

  // Full-page screens (no shell)
  if (screen === 'auth')   return <AuthScreen />;
  if (screen === 'detail') return (
    <div style={{ maxWidth: 680, margin: '0 auto', minHeight: '100vh' }}>
      <DetailScreen />
      {toast && <Toast msg={toast} />}
    </div>
  );
  if (screen === 'book') return (
    <div style={{ maxWidth: 680, margin: '0 auto', minHeight: '100vh' }}>
      <BookingScreen />
      {toast && <Toast msg={toast} />}
    </div>
  );

  // Shell screens
  return (
    <div style={{ maxWidth: 680, margin: '0 auto', minHeight: '100vh', background: '#F9FAFB', position: 'relative' }}>
      {showChat && <ChatOverlay onClose={closeChat} />}

      <TopBar onOpenChat={openChat} />

      <div style={{ paddingBottom: 20 }}>
        {screen === 'home'     && <HomeScreen />}
        {screen === 'wishlist' && <WishlistScreen />}
        {screen === 'mytrips'  && <MyTripsScreen />}
        {screen === 'profile'  && <ProfileScreen />}
      </div>

      <BottomNav />
      {toast && <Toast msg={toast} />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Inner />
    </AppProvider>
  );
}
