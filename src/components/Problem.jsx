import { motion } from 'framer-motion';
import { DollarSign, Clock, Brain, Shield } from 'lucide-react';

const Problem = () => {
  const problems = [
    {
      icon: DollarSign,
      title: "Costos Astronómicos",
      stat: "$22,000 USD",
      description: "por kg de alimentos al espacio",
      source: "NASA ISS Program Office 2024",
      color: "text-red-400",
      bgColor: "bg-red-500/10"
    },
    {
      icon: Clock,
      title: "Dependencia Total",
      stat: "2,628 kg",
      description: "comida/persona para misión Marte 3 años. Imposible llevarlo todo desde Tierra",
      source: "NASA Mars Mission Planning",
      color: "text-orange-400",
      bgColor: "bg-orange-500/10"
    },
    {
      icon: Brain,
      title: "Impacto Psicológico",
      stat: "40%",
      description: "pérdida de nutrientes en alimentos liofilizados. 'Food fatigue' después de 90 días",
      source: "NASA Behavioral Health Studies",
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10"
    },
    {
      icon: Shield,
      title: "Riesgo Operacional",
      stat: "100%",
      description: "dependencia de resupply. Fallo = fin de misión. Ventanas limitadas",
      source: "ISS Operations Analysis",
      color: "text-red-500",
      bgColor: "bg-red-600/10"
    }
  ];

  return (
    <section id="problem" className="section-padding bg-gradient-to-b from-space-dark to-gray-900">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-space mb-6">
            El Desafío de <span className="gradient-text">Alimentar Misiones Espaciales</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Los costos y riesgos actuales hacen insostenible la exploración espacial de larga duración
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {problems.map((problem, index) => {
            const IconComponent = problem.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="glass-card p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className={`${problem.bgColor} w-16 h-16 rounded-full flex items-center justify-center mb-4`}>
                  <IconComponent className={`w-8 h-8 ${problem.color}`} />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-3">
                  {problem.title}
                </h3>
                
                <div className={`text-3xl font-bold font-mono ${problem.color} mb-2`}>
                  {problem.stat}
                </div>
                
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {problem.description}
                </p>
                
                <div className="text-xs text-gray-400 italic">
                  Fuente: {problem.source}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Featured Quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="glass-card p-8 border-neon-green/50 shadow-lg shadow-neon-green/20">
            <div className="text-center">
              <div className="text-6xl text-neon-green/30 mb-4">"</div>
              <blockquote className="text-2xl md:text-3xl font-medium text-white mb-6 italic">
                Food production is the #1 unsolved logistical challenge for sustainable deep space exploration
              </blockquote>
              <cite className="text-neon-green font-semibold">
                — NASA Mars Mission Planning Division
              </cite>
            </div>
          </div>
        </motion.div>

        {/* Critical Mission Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          <div className="text-center glass-card p-6 bg-red-500/5 border-red-500/30 hover:scale-105 transition-transform">
            <div className="text-4xl font-bold text-red-400 mb-2 font-mono">$50B+</div>
            <p className="text-gray-300 text-sm">Estimated total cost for Mars mission food logistics using current methods</p>
          </div>
          <div className="text-center glass-card p-6 bg-orange-500/5 border-orange-500/30 hover:scale-105 transition-transform">
            <div className="text-4xl font-bold text-orange-400 mb-2 font-mono">900+</div>
            <p className="text-gray-300 text-sm">Days journey to Mars - impossible to carry all required food from Earth</p>
          </div>
          <div className="text-center glass-card p-6 bg-yellow-500/5 border-yellow-500/30 hover:scale-105 transition-transform">
            <div className="text-4xl font-bold text-yellow-400 mb-2 font-mono">0%</div>
            <p className="text-gray-300 text-sm">Current food self-sufficiency capability in deep space missions</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Problem;