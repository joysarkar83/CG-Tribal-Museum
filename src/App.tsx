import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { AboutPage } from './pages/AboutPage';
import { ArtifactsPage } from './pages/ArtifactsPage';
import { BookTicketPage } from './pages/BookTicketPage';
import { FreedomFighterCollectionPage } from './pages/FreedomFighterCollectionPage';
import { FreedomFighterGalleryPage } from './pages/FreedomFighterGalleryPage';
import { FreedomFighterMuseumPage } from './pages/FreedomFighterMuseumPage';
import { HomePage } from './pages/HomePage';
import { MessagePage } from './pages/MessagePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { TribalGalleryPage } from './pages/TribalGalleryPage';
import { TribalMuseumPage } from './pages/TribalMuseumPage';
import { VisionPage } from './pages/VisionPage';

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/vision" element={<VisionPage />} />
        <Route path="/message" element={<MessagePage />} />
        <Route path="/artifacts" element={<ArtifactsPage />} />
        <Route path="/tribal-museum" element={<TribalMuseumPage />} />
        <Route path="/tribal-gallery" element={<TribalGalleryPage />} />
        <Route path="/freedom-fighter-museum" element={<FreedomFighterMuseumPage />} />
        <Route path="/freedom-fighter-gallery" element={<FreedomFighterGalleryPage />} />
        <Route path="/freedom-fighter-collection" element={<FreedomFighterCollectionPage />} />
        <Route path="/book-ticket" element={<BookTicketPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
