import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SERVICES } from './data/business';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES[0].shortLabel
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A1F33]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection onSelectService={setSelectedService} />
        <AboutSection />
        <ContactSection selectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}
