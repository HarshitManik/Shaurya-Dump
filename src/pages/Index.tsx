import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import LiveDashboard from '@/components/sections/LiveDashboard';
import SensorIntegration from '@/components/sections/SensorIntegration';
import MLTransparency from '@/components/sections/MLTransparency';
import ClinicalWorkflow from '@/components/sections/ClinicalWorkflow';
import ImpactMetrics from '@/components/sections/ImpactMetrics';
import TechnicalDeepDive from '@/components/sections/TechnicalDeepDive';
import TrustElements from '@/components/sections/TrustElements';
import Footer from '@/components/sections/Footer';

const Index: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <LiveDashboard />
      <SensorIntegration />
      <MLTransparency />
      <ClinicalWorkflow />
      <ImpactMetrics />
      <TechnicalDeepDive />
      <TrustElements />
      <Footer />
    </div>
  );
};

export default Index;
