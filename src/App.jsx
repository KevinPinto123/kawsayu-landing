import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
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
    <div className="min-h-screen bg-space-dark">
      <Hero />
      <Problem />
      <Solution />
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
  );
}

export default App;
