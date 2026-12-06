import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AppStateProvider } from './context/AppStateContext';
import { Layout } from './components/Layout';
import { HomeStreamPage } from './pages/HomeStreamPage';
import { ExplorePage } from './pages/ExplorePage';
import { CreatePostPage } from './pages/CreatePostPage';
import { FashionCourtPage } from './pages/FashionCourtPage';
import { GistRoomPage } from './pages/GistRoomPage';
import { StyleFusionPage } from './pages/StyleFusionPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { SavedPage } from './pages/SavedPage';
import { ProfilePage } from './pages/ProfilePage';
import { AIPersonalitiesPage } from './pages/AIPersonalitiesPage';
import { SignInSetupPage } from './pages/SignInSetupPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function NotFoundView() {
  return (
    <section className="bg-[#191925] border border-white/[0.08] rounded-2xl p-10 text-center space-y-4">
      <h1 className="font-editorial text-3xl font-bold text-[#F8FAFC]">Page Not Found</h1>
      <p className="text-sm text-[#A1A1AA]">
        That fashion room does not exist yet. Head back to the main Outfit Stream.
      </p>
      <Link
        to="/"
        className="inline-block px-5 py-2.5 rounded-xl bg-[#9333EA] hover:bg-[#A855F7] text-xs font-semibold text-[#F8FAFC]"
      >
        Return to Stream
      </Link>
    </section>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<HomeStreamPage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/create" element={<CreatePostPage />} />
            <Route path="/court" element={<FashionCourtPage />} />
            <Route path="/gist" element={<GistRoomPage />} />
            <Route path="/fusion" element={<StyleFusionPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/saved" element={<SavedPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/profile/:username" element={<ProfilePage />} />
            <Route path="/ai-personalities" element={<AIPersonalitiesPage />} />
            <Route path="/sign-in" element={<SignInSetupPage />} />
            <Route path="/setup" element={<SignInSetupPage />} />
            <Route path="*" element={<NotFoundView />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppStateProvider>
  );
}
