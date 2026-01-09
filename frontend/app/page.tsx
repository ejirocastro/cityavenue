import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';

// Code splitting: Lazy load heavy components
const HeroSection = dynamic(() => import('@/components/HeroSection'), {
  loading: () => <div className="min-h-screen bg-[#EDE8E1] animate-pulse" />,
});

const AboutSection = dynamic(() => import('@/components/AboutSection'), {
  loading: () => <div className="min-h-screen bg-[#EDE8E1] animate-pulse" />,
});

const LampSection = dynamic(() => import('@/components/LampSection'), {
  loading: () => <div className="min-h-screen bg-[#EDE8E1] animate-pulse" />,
});

const Footer = dynamic(() => import('@/components/Footer'), {
  loading: () => <div className="min-h-[200px] bg-[#EDE8E1] animate-pulse" />,
});

export default function Home() {
  return (
    <div className="min-h-screen bg-[#EDE8E1]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <LampSection />
      </main>
      <Footer />
    </div>
  );
}
