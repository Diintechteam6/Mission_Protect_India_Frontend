import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { SiteContentProvider } from './context/SiteContentContext';
import { Layout } from './components/Layout';
import { Preloader } from './components/Preloader';
import { AdminPage } from './pages/AdminPage';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CampaignsPage } from './pages/CampaignsPage';
import { ModiAnshPage } from './pages/ModiAnshPage';
import { NationalSecurityPage } from './pages/NationalSecurityPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { EventsPage } from './pages/EventsPage';
import { MediaGalleryPage } from './pages/MediaGalleryPage';
import { JoinUsPage } from './pages/JoinUsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <LanguageProvider>
      <SiteContentProvider>
        <Preloader />
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/campaigns" element={<CampaignsPage />} />
              <Route path="/modi-ansh" element={<ModiAnshPage />} />
              <Route path="/national-security" element={<NationalSecurityPage />} />
              <Route path="/activities" element={<ActivitiesPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/media" element={<MediaGalleryPage />} />
              <Route path="/join-us" element={<JoinUsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/admin/*" element={<AdminPage />} />
              <Route path="/superadmin" element={<AdminPage />} />
              <Route path="/superadmin/login" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </SiteContentProvider>
    </LanguageProvider>
  );
}
