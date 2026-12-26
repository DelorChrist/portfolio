import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import Services from './components/Services';
import About from './components/About';
import Projects from './components/Projects';
import ExperienceEducation from './components/ExperienceEducation';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import { ScrollProgressBar } from './components/Motion';
import { api } from './lib/api';
import { trackPortfolioVisit } from './lib/tracker';

function isAdminHash() {
  return window.location.hash.toLowerCase().startsWith('#/admin');
}

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(() => isAdminHash());
  const [adminStatus, setAdminStatus] = useState('checking'); // 'checking' | 'authed' | 'guest'
  const [splashDone, setSplashDone] = useState(false);

  const handleSplashComplete = useCallback(() => setSplashDone(true), []);

  useEffect(() => {
    const onHashChange = () => setIsAdminRoute(isAdminHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!isAdminRoute) {
      trackPortfolioVisit();
      return;
    }
    let cancelled = false;
    setAdminStatus('checking');
    api
      .getAdminMe()
      .then(() => {
        if (!cancelled) setAdminStatus('authed');
      })
      .catch(() => {
        if (!cancelled) setAdminStatus('guest');
      });
    return () => {
      cancelled = true;
    };
  }, [isAdminRoute]);

  if (isAdminRoute) {
    if (adminStatus === 'checking') {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#0E1111] text-sm text-[#A1A9A9]">
          Vérification de la session...
        </div>
      );
    }
    return adminStatus === 'authed' ? (
      <AdminDashboard onLogout={() => setAdminStatus('guest')} />
    ) : (
      <AdminLogin onSuccess={() => setAdminStatus('authed')} />
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <SplashScreen onComplete={handleSplashComplete} />
      <div className="min-h-screen bg-[#0E1111] text-[#F8FAFC]">
        <ScrollProgressBar />
        <Navbar />
        <main>
          <div className="flex flex-col lg:h-[calc(100svh-57px)] lg:min-h-[500px] lg:max-h-[900px]">
            <Hero key={splashDone ? 'hero-live' : 'hero-init'} />
            <TechMarquee />
          </div>
          <Services />
          <About />
          <Projects />
          <ExperienceEducation />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
