import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Rocket, Leaf, TrendingUp, Star } from 'lucide-react';

const EconomicCalculator = () => {
  const [missionDuration, setMissionDuration] = useState(24);
  const [crewSize, setCrewSize] = useState(4);
  const [kawsayuPercentage, setKawsayuPercentage] = useState(30);

  const [calculations, setCalculations] = useState({
    traditional: 0,
    kawsayu: 0,
    savings: 0,
    roi: 0,
    breakeven: 18
  });

  useEffect(() => {
    const days = missionDuration * 30; // Convert months to days
    const foodPerPersonPerDay = 1; // kg
    const costPerKg = 22000; // USD
    
    // Traditional method
    const traditionalCost = crewSize * days * foodPerPersonPerDay * costPerKg;
    
    // Kawsayu method
    const capex = 15.7; // Million USD
    const opexPerYear = 0.4; // Million USD per year
    const years = missionDuration / 12;
    const opexTotal = opexPerYear * years;
    const reducedResupply = traditionalCost * (1 - kawsayuPercentage / 100) * 0.7; // 70% of remaining
    const kawsayuTotal = (capex + opexTotal) * 1000000 + reducedResupply;
    
    // Calculations
    const savings = traditionalCost - kawsayuTotal;
    const roi = (savings / kawsayuTotal) * 100;
    
    setCalculations({
      traditional: traditionalCost,
      kawsayu: kawsayuTotal,
      savings: savings,
      roi: roi,
      breakeven: 18
    });
  }, [missionDuration, crewSize, kawsayuPercentage]);

  const formatCurrency = (amount) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    }
    return `$${(amount / 1000).toFixed(0)}K`;
  };

  const generateChartData = () => {
    const months = Array.from({ length: 37 }, (_, i) => i);
    const traditionalData = months.map(month => {
      const days = month * 30;
      return crewSize * days * 1 * 22000;
    });
    
    const kawsayuData = months.map(month => {
      if (month === 0) return 0;
      const years = month / 12;
      const capex = 15.7 * 1000000;
      const opex = 0.4 * 1000000 * years;
      const reducedResupply = traditionalData[month] * (1 - kawsayuPercentage / 100) * 0.7;
      return capex + opex + reducedResupply;
    });

    return { months, traditionalData, kawsayuData };
  };

  const chartData = generateChartData();

  return (
    <section id="calculator" className="section-padding bg-gradient-to-b from-space-dark to-gray-900">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-space mb-6">
            <span className="gradient-text">Impacto Económico</span> Real
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Calcula el ROI exacto de KAWSAYU para tu misión espacial
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="glass-card p-8 mb-12"
        >
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <label className="block text-white font-semibold mb-4">
                Duración Misión: <span className="text-neon-cyan">{missionDuration} meses</span>
              </label>
              <input
                type="range"
                min="3"
                max="36"
                value={missionDuration}
                onChange={(e) => setMissionDuration(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>3 meses</span>
                <span>36 meses</span>
              </div>
            </div>

            <div>
              <label className="block text-white font-semibold mb-4">
                Tamaño Tripulación: <span className="text-neon-purple">{crewSize} personas</span>
              </label>
              <input
                type="range"
                min="2"
                max="12"
                value={crewSize}
                onChange={(e) => setCrewSize(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>2 personas</span>
                <span>12 personas</span>
              </div>
            </div>

            <div>
              <label className="block text-white font-semibold mb-4">
                % Alimentos Kawsayu: <span className="text-neon-green">{kawsayuPercentage}%</span>
              </label>
              <input
                type="range"
                min="20"
                max="50"
                value={kawsayuPercentage}
                onChange={(e) => setKawsayuPercentage(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>20%</span>
                <span>50%</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Results Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="glass-card p-6 border-red-500/50 bg-red-500/5"
          >
            <div className="flex items-center gap-3 mb-4">
              <Rocket className="w-8 h-8 text-red-400" />
              <h3 className="text-xl font-bold text-white">Método Tradicional</h3>
            </div>
            <div className="text-3xl font-bold font-mono text-red-400 mb-2">
              {formatCurrency(calculations.traditional)}
            </div>
            <p className="text-gray-300 text-sm">
              {crewSize} personas × {missionDuration * 30} días × $22,000/kg
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="glass-card p-6 border-neon-green/50 bg-green-500/5"
          >
            <div className="flex items-center gap-3 mb-4">
              <Leaf className="w-8 h-8 text-neon-green" />
              <h3 className="text-xl font-bold text-white">Con Kawsayu</h3>
            </div>
            <div className="text-3xl font-bold font-mono text-neon-green mb-2">
              {formatCurrency(calculations.kawsayu)}
            </div>
            <div className="text-sm text-gray-300 space-y-1">
              <p>CAPEX: $15.7M</p>
              <p>OPEX: ${(0.4 * missionDuration / 12).toFixed(1)}M</p>
              <p>Resupply reducido: 70%</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="glass-card p-6 border-neon-cyan/50 bg-cyan-500/5"
          >
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-8 h-8 text-neon-cyan" />
              <h3 className="text-xl font-bold text-white">Ahorro Total</h3>
            </div>
            <div className="text-3xl font-bold font-mono text-neon-cyan mb-2">
              {formatCurrency(calculations.savings)}
            </div>
            <div className="text-sm text-gray-300 space-y-1">
              <p>ROI: {calculations.roi.toFixed(0)}%</p>
              <p>Breakeven: {calculations.breakeven} meses</p>
            </div>
          </motion.div>
        </div>

        {/* Chart Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="glass-card p-8"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Análisis de Costos Acumulados
          </h3>
          
          <div className="relative h-64 mb-6">
            <svg className="w-full h-full" viewBox="0 0 800 200">
              {/* Grid lines */}
              {[0, 1, 2, 3, 4].map(i => (
                <line
                  key={i}
                  x1="50"
                  y1={40 + i * 32}
                  x2="750"
                  y2={40 + i * 32}
                  stroke="#374151"
                  strokeWidth="1"
                  opacity="0.3"
                />
              ))}
              
              {/* Traditional cost line */}
              <polyline
                fill="none"
                stroke="#ef4444"
                strokeWidth="3"
                points={chartData.months.map((month, i) => 
                  `${50 + (month * 700 / 36)},${180 - (chartData.traditionalData[i] / Math.max(...chartData.traditionalData) * 140)}`
                ).join(' ')}
              />
              
              {/* Kawsayu cost line */}
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="3"
                points={chartData.months.map((month, i) => 
                  `${50 + (month * 700 / 36)},${180 - (chartData.kawsayuData[i] / Math.max(...chartData.traditionalData) * 140)}`
                ).join(' ')}
              />
              
              {/* Breakeven point */}
              <circle
                cx={50 + (18 * 700 / 36)}
                cy={180 - (chartData.traditionalData[18] / Math.max(...chartData.traditionalData) * 140)}
                r="6"
                fill="#06b6d4"
              />
              <Star
                className="w-4 h-4 text-neon-cyan"
                style={{
                  position: 'absolute',
                  left: `${50 + (18 * 700 / 36) - 8}px`,
                  top: `${180 - (chartData.traditionalData[18] / Math.max(...chartData.traditionalData) * 140) - 8}px`
                }}
              />
              
              {/* Labels */}
              <text x="50" y="195" fill="#9ca3af" fontSize="12">0</text>
              <text x="400" y="195" fill="#9ca3af" fontSize="12">18 meses</text>
              <text x="750" y="195" fill="#9ca3af" fontSize="12">36 meses</text>
            </svg>
          </div>
          
          <div className="flex justify-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-red-400"></div>
              <span className="text-gray-300">Método Tradicional</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-neon-green"></div>
              <span className="text-gray-300">Con Kawsayu</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-neon-cyan" />
              <span className="text-gray-300">Punto de Equilibrio</span>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <p className="text-sm text-gray-400 italic">
            Basado en datos NASA ISS Program Office & SpaceX Falcon 9 2024 pricing
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default EconomicCalculator;