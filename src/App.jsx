import Navbar from './components/Navbar';
import HeroFold from './components/HeroFold';
import TranscreationTimeline from './components/TranscreationTimeline';
import ProcessAgent from './components/ProcessAgent';
import ApiPowerhouse from './components/ApiPowerhouse';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <Navbar />
      <main>
        <HeroFold />
        <TranscreationTimeline />
        <ProcessAgent />
        <ApiPowerhouse />
      </main>
      <Footer />
    </div>
  );
}
