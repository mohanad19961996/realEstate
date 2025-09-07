
import { ThemeProvider } from './contexts/theme-context';
import { LanguageProvider } from './contexts/language-context';
import { Navbar } from './components/navbar';
import { ThemePanel } from './components/theme-panel';
import { ProgressBar } from './components/progress-bar';
import { HeroSection } from './components/sections/hero-section';
import { GallerySection } from './components/sections/gallery-section';
import { FeaturedSection } from './components/sections/featured-section';
import { PropertiesSection } from './components/sections/properties-section';
import { LandsSection } from './components/sections/lands-section';
import { ServicesSection } from './components/sections/services-section';
import { BlogSection } from './components/sections/blog-section';
import { ProfessionalContactSection } from './components/sections/professional-contact-section';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-background">
          <ProgressBar />
          <Navbar />
          <ThemePanel />
          
          <main className="pt-16 md:pt-24 lg:pt-16">
            {/* Hero Section */}
            <HeroSection />
            
            {/* Gallery Section */}
            <GallerySection />
            
            {/* Featured Section */}
            <FeaturedSection />
            
            {/* Properties Section */}
            <PropertiesSection />
            
            {/* Lands Section */}
            <LandsSection />
            
            {/* Services Section */}
            <ServicesSection />
            
            {/* Blog Section */}
            <BlogSection />
            
            {/* Contact Section */}
            <ProfessionalContactSection />
          </main>
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}