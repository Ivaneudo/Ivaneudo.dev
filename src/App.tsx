import React from 'react';
import { Global } from '@emotion/react';
import { ThemeContextProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { GlobalStyle } from './styles/GlobalStyle';
import { BackgroundAnimation } from './components/BackgroundAnimation/BackgroundAnimation';
import { Navbar } from './components/Navbar/Navbar';
import { HeroSection } from './components/HeroSection/HeroSection';
import { ProjectsSection } from './components/ProjectsSection/ProjectsSection';
import { CertificatesSection } from './components/CertificatesSection/CertificatesSection'; // <- Importe aqui
import { AboutSection } from './components/AboutSection/AboutSection';
import { Footer } from './components/Footer/Footer';

const DevCms = import.meta.env.DEV
  ? React.lazy(() =>
      import('./components/DevCms/DevCms').then((module) => ({
        default: module.DevCms,
      }))
    )
  : null;

export const App: React.FC = () => {
  return (
    <ThemeContextProvider>
      <LanguageProvider>
        <Global styles={GlobalStyle} />
        <BackgroundAnimation />
        <Navbar />
        <main>
          <HeroSection />
          <ProjectsSection />
          <CertificatesSection /> {/* <- Seção inserida com fluidez */}
          <AboutSection />
        </main>
        <Footer />
        {import.meta.env.DEV && DevCms && (
          <React.Suspense fallback={null}>
            <DevCms />
          </React.Suspense>
        )}
      </LanguageProvider>
    </ThemeContextProvider>
  );
};

export default App;