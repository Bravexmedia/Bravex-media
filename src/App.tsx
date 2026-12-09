import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandCarousel } from './components/BrandCarousel';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Process } from './components/Process';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#07040F] text-white overflow-x-clip">
      {/* Global subtle vertical atmospheric depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_80%_10%,rgba(148,29,245,0.16),transparent_40%),radial-gradient(circle_at_12%_48%,rgba(236,24,146,0.08),transparent_38%),radial-gradient(circle_at_85%_82%,rgba(104,24,244,0.12),transparent_42%)]"
      />

      <Navbar />

      <main>
        <Hero />
        <BrandCarousel />
        <Services />
        <WhyChooseUs />
        <Process />
        <CtaBanner />
      </main>

      <Footer />
    </div>
  );
}
