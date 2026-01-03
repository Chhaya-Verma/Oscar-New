import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import HowItWorks from '@/components/HowItWorks';

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <HowItWorks />
        </main>
      </div>
    </div>
  );
};

export default Index;