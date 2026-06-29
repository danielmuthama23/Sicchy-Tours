import { createContext, useContext, useState, useCallback } from 'react';

const AppCtx = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLang]           = useState('en');
  const [user, setUser]           = useState(null);       // null = logged out
  const [screen, setScreen]       = useState('home');     // home|detail|book|wishlist|planner|profile|auth
  const [authMode, setAuthMode]   = useState('signin');   // signin|signup
  const [selected, setSelected]   = useState(null);
  const [bookData, setBookData]   = useState(null);
  const [wishlist, setWishlist]   = useState([1, 3]);
  const [navTab, setNavTab]       = useState('explore');
  const [toast, setToast]         = useState(null);
  const [chatOpen, setChatOpen]   = useState(false);
  const [cityFilter, setCityFilter] = useState(null);
  const [category, setCategory]   = useState('All');
  const [search, setSearch]       = useState('');

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }, []);

  const toggleWishlist = useCallback((id) => {
    setWishlist(w => {
      const next = w.includes(id) ? w.filter(x => x !== id) : [...w, id];
      return next;
    });
  }, []);

  const login = useCallback((userData) => {
    setUser(userData);
    setScreen('home');
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setScreen('home');
  }, []);

  const goDetail = useCallback((exp) => {
    setSelected(exp);
    setScreen('detail');
  }, []);

  const goBook = useCallback((exp, guests, date, total) => {
    setBookData({ exp, guests, date, total });
    setScreen('book');
  }, []);

  const goHome = useCallback(() => {
    setScreen('home');
    setNavTab('explore');
  }, []);

  return (
    <AppCtx.Provider value={{
      lang, setLang,
      user, login, logout,
      screen, setScreen,
      authMode, setAuthMode,
      selected, setSelected,
      bookData, setBookData,
      wishlist, toggleWishlist,
      navTab, setNavTab,
      toast, showToast,
      chatOpen, setChatOpen,
      cityFilter, setCityFilter,
      category, setCategory,
      search, setSearch,
      goDetail, goBook, goHome,
    }}>
      {children}
    </AppCtx.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
