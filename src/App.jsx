import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GymSection from './components/GymSection';
import ScheduleSection from './components/ScheduleSection';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0D0E] text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <GymSection />
        <ScheduleSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
