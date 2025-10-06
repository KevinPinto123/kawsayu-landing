import { motion } from 'framer-motion';
import { Droplets, Microscope, Ruler, Atom } from 'lucide-react';

const MicrogravityBenefits = () => {
  const benefits = [
    {
      icon: Droplets,
      title: "Distribución Uniforme Agua",
      emoji: "🌊",
      description: "Sin gravedad, el agua se distribuye uniformemente en las raíces, no se acumula en el fondo del contenedor",
      color: "text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: Microscope,
      title: "Mayor Superficie Fotosintética", 
      emoji: "🔬",
      description: "Las hojas crecen en 360°, maximizando la captación de luz LED desde todas las direcciones",
      color: "text-green-400",
      bgColor: "bg-green-500/10"
    },
    {
      icon: Ruler,
      title: "Crecimiento Axial",
      emoji: "📏", 
      description: "Ausencia de gravitropismo permite arquitecturas de cultivo más densas y eficientes",
      color: "text-purple-400",
      bgColor: "bg-purple-500/10"
    },
    {
      icon: Atom,
      title: "Mutaciones por Radiación",
      emoji: "⚛️",
      description: "Exposición controlada a radiación cósmica genera variedades más resistentes (investigación Nanoracks)",
      color: "text-orange-400",
      bgColor: "bg-orange-500/10"
    }
  ];

  return (
    <section id="benefits" className="section-padding relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-space-dark to-cyan-900/20">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                x: [0, Math.random() * 20 - 10, 0],
                opacity: [0.1, 0.6, 0.1],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>

      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-space mb-6">
            Beneficios de la <span className="gradient-text">Microgravedad</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            El entorno espacial ofrece ventajas únicas para el crecimiento de plantas
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className={`glass-card p-8 ${benefit.bgColor} border border-white/10 hover:shadow-xl transition-all duration-300`}
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 ${benefit.bgColor} rounded-full flex items-center justify-center mb-4`}>
                      <IconComponent className={`w-8 h-8 ${benefit.color}`} />
                    </div>
                    <div className="text-4xl text-center">
                      {benefit.emoji}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-4">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom research note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="glass-card p-6 border-neon-cyan/30 max-w-2xl mx-auto">
            <p className="text-gray-300 mb-2">
              <span className="text-neon-cyan font-semibold">Investigación validada:</span> 
              {" "}Experimentos de la NASA en ISS demuestran que las plantas en microgravedad 
              desarrollan sistemas radiculares más eficientes y mayor densidad de biomasa.
            </p>
            <p className="text-sm text-gray-400 italic">
              Fuente: NASA Advanced Plant Habitat & Nanoracks Space Agriculture Research
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MicrogravityBenefits;