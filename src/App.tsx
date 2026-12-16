import { useEffect, type ReactNode } from 'react';
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { GamePlayer } from './components/GamePlayer';
import { Navbar } from './components/Navbar';
import { LibraryProvider } from './context/LibraryContext';
import { GamesPage } from './pages/GamesPage';
import { HomePage } from './pages/HomePage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
    </>
  );
}

export default function App() {
  return (
    <LibraryProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route
            path="/"
            element={
              <SiteLayout>
                <HomePage />
              </SiteLayout>
            }
          />
          <Route
            path="/games"
            element={
              <SiteLayout>
                <GamesPage />
              </SiteLayout>
            }
          />
          <Route path="/play/:gameId" element={<GamePlayer />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </LibraryProvider>
  );
}
