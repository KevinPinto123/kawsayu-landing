import { LanguageProvider } from './contexts/LanguageContext';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Simulations3D from './components/Simulations3D';
import ScientificValidation from './components/ScientificValidation';
import EconomicCalculator from './components/EconomicCalculator';
import TechProcess from './components/TechProcess';
import LiveDashboard from './components/LiveDashboard';
import MicrogravityBenefits from './components/MicrogravityBenefits';
import Roadmap from './components/Roadmap';
import Team from './components/Team';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-space-dark">
        <Navigation />
        <Hero />
        <Problem />
        <Solution />
        <Simulations3D />
        <ScientificValidation />
        <EconomicCalculator />
        <TechProcess />
        <LiveDashboard />
        <MicrogravityBenefits />
        <Roadmap />
        <Team />
        <CallToAction />
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
